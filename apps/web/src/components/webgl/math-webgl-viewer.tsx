'use client';

import React, { useEffect, useRef, useState } from 'react';
import { parseGlbBuffer, type ParsedGlbMesh } from './glb-parser';

export interface MathWebglViewerProps {
  readonly sceneFile: string;
  readonly locale: 'tr' | 'en';
  readonly title: string;
  readonly caption: string;
  readonly scaleFactor?: number;
}

const VERT_SRC = `
attribute vec3 aPosition;
attribute vec3 aNormal;
uniform mat4 uMvp;
uniform mat4 uModel;
varying vec3 vNormal;
varying vec3 vPos;
void main() {
  vec4 worldPos = uModel * vec4(aPosition, 1.0);
  vPos = worldPos.xyz;
  vNormal = normalize(mat3(uModel) * aNormal);
  gl_Position = uMvp * vec4(aPosition, 1.0);
}
`;

const FRAG_SRC = `
precision mediump float;
uniform vec4 uColor;
varying vec3 vNormal;
varying vec3 vPos;
void main() {
  vec3 n = normalize(vNormal);
  if (!gl_FrontFacing) n = -n;
  vec3 light1 = normalize(vec3(0.65, 0.85, 0.75));
  vec3 light2 = normalize(vec3(-0.6, -0.3, -0.7));
  float diff1 = max(dot(n, light1), 0.0);
  float diff2 = max(dot(n, light2), 0.0) * 0.35;
  vec3 ambient = uColor.rgb * 0.28;
  vec3 lit = ambient + uColor.rgb * (diff1 * 0.78 + diff2);
  gl_FragColor = vec4(lit, uColor.a);
}
`;

function mat4Multiply(a: Float32Array, b: Float32Array): Float32Array {
  const out = new Float32Array(16);
  for (let col = 0; col < 4; col += 1) {
    for (let row = 0; row < 4; row += 1) {
      out[col * 4 + row] =
        a[0 * 4 + row]! * b[col * 4 + 0]! +
        a[1 * 4 + row]! * b[col * 4 + 1]! +
        a[2 * 4 + row]! * b[col * 4 + 2]! +
        a[3 * 4 + row]! * b[col * 4 + 3]!;
    }
  }
  return out;
}

function mat4Perspective(fovRad: number, aspect: number, near: number, far: number): Float32Array {
  const f = 1 / Math.tan(fovRad / 2);
  const nf = 1 / (near - far);
  const m = new Float32Array(16);
  m[0] = f / aspect;
  m[5] = f;
  m[10] = (far + near) * nf;
  m[11] = -1;
  m[14] = 2 * far * near * nf;
  return m;
}

function mat4Translate(tx: number, ty: number, tz: number): Float32Array {
  const m = new Float32Array(16);
  m[0] = 1;
  m[5] = 1;
  m[10] = 1;
  m[15] = 1;
  m[12] = tx;
  m[13] = ty;
  m[14] = tz;
  return m;
}

function mat4Scale(s: number): Float32Array {
  const m = new Float32Array(16);
  m[0] = s;
  m[5] = s;
  m[10] = s;
  m[15] = 1;
  return m;
}

function mat4RotateX(rad: number): Float32Array {
  const c = Math.cos(rad);
  const s = Math.sin(rad);
  const m = new Float32Array(16);
  m[0] = 1;
  m[5] = c;
  m[6] = s;
  m[9] = -s;
  m[10] = c;
  m[15] = 1;
  return m;
}

function mat4RotateY(rad: number): Float32Array {
  const c = Math.cos(rad);
  const s = Math.sin(rad);
  const m = new Float32Array(16);
  m[0] = c;
  m[2] = -s;
  m[5] = 1;
  m[8] = s;
  m[10] = c;
  m[15] = 1;
  return m;
}

function compileShader(gl: WebGLRenderingContext, type: number, src: string): WebGLShader | null {
  const sh = gl.createShader(type);
  if (!sh) return null;
  gl.shaderSource(sh, src);
  gl.compileShader(sh);
  if (!gl.getShaderParameter(sh, gl.COMPILE_STATUS)) {
    gl.deleteShader(sh);
    return null;
  }
  return sh;
}

export function MathWebglViewer({
  sceneFile,
  locale,
  title,
  caption,
  scaleFactor = 1.0
}: MathWebglViewerProps) {
  const isTr = locale === 'tr';
  const canvasRef = useRef<HTMLCanvasElement | null>(null);
  const [status, setStatus] = useState<'loading' | 'ready' | 'fallback'>('loading');
  const [meshMeta, setMeshMeta] = useState<{ vertices: number; triangles: number } | null>(null);
  const [autoRotate, setAutoRotate] = useState<boolean>(() =>
    typeof window !== 'undefined'
      ? !window.matchMedia('(prefers-reduced-motion: reduce)').matches
      : true
  );
  const [wireframe, setWireframe] = useState<boolean>(false);
  const [distance, setDistance] = useState<number>(3.8);

  const rotRef = useRef({ yaw: 0.65, pitch: 0.42 });
  const dragRef = useRef<{ active: boolean; x: number; y: number }>({
    active: false,
    x: 0,
    y: 0
  });
  const autoRotateRef = useRef(autoRotate);
  const wireframeRef = useRef(wireframe);
  const distanceRef = useRef(distance);
  const scaleRef = useRef(scaleFactor);

  useEffect(() => {
    autoRotateRef.current = autoRotate;
  }, [autoRotate]);
  useEffect(() => {
    wireframeRef.current = wireframe;
  }, [wireframe]);
  useEffect(() => {
    distanceRef.current = distance;
  }, [distance]);
  useEffect(() => {
    scaleRef.current = Math.min(1.6, Math.max(0.6, scaleFactor));
  }, [scaleFactor]);

  useEffect(() => {
    let cancelled = false;
    let rafId = 0;

    const canvas = canvasRef.current;
    if (!canvas) return undefined;

    const basePath = (process.env.NEXT_PUBLIC_BASE_PATH ?? '').replace(/\/+$/, '');
    const assetUrl = `${basePath}/scenes/${sceneFile}`;

    const init = async () => {
      try {
        const gl = canvas.getContext('webgl', { antialias: true, alpha: false });
        if (!gl) throw new Error('WebGL unavailable');
        const res = await fetch(assetUrl);
        if (!res.ok) throw new Error(`HTTP ${res.status}`);
        const buf = await res.arrayBuffer();
        if (cancelled) return;
        const mesh: ParsedGlbMesh = parseGlbBuffer(buf);
        setMeshMeta({ vertices: mesh.vertexCount, triangles: mesh.triangleCount });

        const vs = compileShader(gl, gl.VERTEX_SHADER, VERT_SRC);
        const fs = compileShader(gl, gl.FRAGMENT_SHADER, FRAG_SRC);
        if (!vs || !fs) throw new Error('Shader compile failed');

        const prog = gl.createProgram();
        if (!prog) throw new Error('Program create failed');
        gl.attachShader(prog, vs);
        gl.attachShader(prog, fs);
        gl.linkProgram(prog);
        if (!gl.getProgramParameter(prog, gl.LINK_STATUS)) {
          throw new Error('Program link failed');
        }
        gl.useProgram(prog);

        const posBuf = gl.createBuffer();
        gl.bindBuffer(gl.ARRAY_BUFFER, posBuf);
        gl.bufferData(gl.ARRAY_BUFFER, mesh.positions, gl.STATIC_DRAW);
        const aPos = gl.getAttribLocation(prog, 'aPosition');
        gl.enableVertexAttribArray(aPos);
        gl.vertexAttribPointer(aPos, 3, gl.FLOAT, false, 0, 0);

        const normBuf = gl.createBuffer();
        gl.bindBuffer(gl.ARRAY_BUFFER, normBuf);
        gl.bufferData(gl.ARRAY_BUFFER, mesh.normals, gl.STATIC_DRAW);
        const aNorm = gl.getAttribLocation(prog, 'aNormal');
        gl.enableVertexAttribArray(aNorm);
        gl.vertexAttribPointer(aNorm, 3, gl.FLOAT, false, 0, 0);

        const idxBuf = gl.createBuffer();
        gl.bindBuffer(gl.ELEMENT_ARRAY_BUFFER, idxBuf);
        gl.bufferData(gl.ELEMENT_ARRAY_BUFFER, mesh.indices, gl.STATIC_DRAW);

        const uMvp = gl.getUniformLocation(prog, 'uMvp');
        const uModel = gl.getUniformLocation(prog, 'uModel');
        const uColor = gl.getUniformLocation(prog, 'uColor');

        gl.enable(gl.DEPTH_TEST);
        gl.clearColor(0.055, 0.09, 0.16, 1.0);
        setStatus('ready');

        const render = () => {
          if (cancelled) return;
          if (autoRotateRef.current && !dragRef.current.active) {
            rotRef.current.yaw += 0.008;
          }
          const dpr = Math.min(window.devicePixelRatio || 1, 2);
          const w = Math.max(300, Math.floor(canvas.clientWidth * dpr));
          const h = Math.max(240, Math.floor(canvas.clientHeight * dpr));
          if (canvas.width !== w || canvas.height !== h) {
            canvas.width = w;
            canvas.height = h;
          }
          gl.viewport(0, 0, w, h);
          gl.clear(gl.COLOR_BUFFER_BIT | gl.DEPTH_BUFFER_BIT);

          const proj = mat4Perspective((42 * Math.PI) / 180, w / h, 0.1, 50);
          const view = mat4Translate(0, 0, -distanceRef.current);
          const rotX = mat4RotateX(rotRef.current.pitch);
          const rotY = mat4RotateY(rotRef.current.yaw);
          const scl = mat4Scale(scaleRef.current);
          const model = mat4Multiply(mat4Multiply(rotX, rotY), scl);
          const mvp = mat4Multiply(proj, mat4Multiply(view, model));

          gl.uniformMatrix4fv(uModel, false, model);
          gl.uniformMatrix4fv(uMvp, false, mvp);
          gl.uniform4f(
            uColor,
            mesh.baseColor[0],
            mesh.baseColor[1],
            mesh.baseColor[2],
            mesh.baseColor[3]
          );

          gl.drawElements(
            wireframeRef.current ? gl.LINES : gl.TRIANGLES,
            mesh.indices.length,
            gl.UNSIGNED_SHORT,
            0
          );
          rafId = window.requestAnimationFrame(render);
        };
        rafId = window.requestAnimationFrame(render);
      } catch {
        if (!cancelled) setStatus('fallback');
      }
    };

    void init();
    return () => {
      cancelled = true;
      if (rafId) window.cancelAnimationFrame(rafId);
    };
  }, [sceneFile]);

  const handleResetCamera = () => {
    rotRef.current = { yaw: 0.65, pitch: 0.42 };
    setDistance(3.8);
  };

  return (
    <div className="rounded-2xl border border-slate-700 bg-slate-950 p-4 text-white">
      <div className="flex flex-wrap items-center justify-between gap-2 pb-3">
        <div>
          <h3 className="text-sm font-bold text-slate-100">{title}</h3>
          <p className="text-xs text-slate-300">{caption}</p>
        </div>

        <div className="flex flex-wrap items-center gap-2">
          <button
            type="button"
            onClick={() => setAutoRotate((v) => !v)}
            className="rounded-lg border border-slate-600 bg-slate-800 px-2.5 py-1 text-xs font-semibold text-slate-100 hover:bg-slate-700"
          >
            {autoRotate
              ? isTr
                ? 'Durdur'
                : 'Pause'
              : isTr
                ? 'Döndür'
                : 'Rotate'}
          </button>
          <button
            type="button"
            onClick={() => setWireframe((v) => !v)}
            className="rounded-lg border border-slate-600 bg-slate-800 px-2.5 py-1 text-xs font-semibold text-slate-100 hover:bg-slate-700"
          >
            {wireframe
              ? isTr
                ? 'Katı Yüzey'
                : 'Solid'
              : isTr
                ? 'Tel Kafes'
                : 'Wireframe'}
          </button>
          <button
            type="button"
            onClick={handleResetCamera}
            className="rounded-lg border border-slate-600 bg-slate-800 px-2.5 py-1 text-xs font-semibold text-slate-100 hover:bg-slate-700"
          >
            {isTr ? 'Kamerayı Sıfırla' : 'Reset Camera'}
          </button>
        </div>
      </div>

      {status === 'fallback' ? (
        <div
          role="status"
          className="rounded-xl border border-amber-500/40 bg-amber-950/40 p-4 text-xs text-amber-200"
        >
          {isTr
            ? 'WebGL 3B bağlamı veya .glb varlığı bu ortamda yüklenemedi; yukarıdaki etkileşimli 2B/izometrik SVG diyagramları tam işlevsel olarak çalışmaya devam eder.'
            : 'WebGL 3D context or .glb asset is unavailable in this environment; the interactive 2D/isometric SVG diagrams above remain fully functional.'}
        </div>
      ) : (
        <div className="relative overflow-hidden rounded-xl border border-slate-800">
          <canvas
            ref={canvasRef}
            aria-label={title}
            data-testid="webgl-glb-canvas"
            onPointerDown={(e) => {
              dragRef.current = { active: true, x: e.clientX, y: e.clientY };
            }}
            onPointerMove={(e) => {
              if (!dragRef.current.active) return;
              const dx = e.clientX - dragRef.current.x;
              const dy = e.clientY - dragRef.current.y;
              dragRef.current = { active: true, x: e.clientX, y: e.clientY };
              rotRef.current.yaw += dx * 0.01;
              rotRef.current.pitch = Math.max(
                -1.35,
                Math.min(1.35, rotRef.current.pitch + dy * 0.01)
              );
            }}
            onPointerUp={() => {
              dragRef.current.active = false;
            }}
            onPointerLeave={() => {
              dragRef.current.active = false;
            }}
            className="block h-72 w-full cursor-grab active:cursor-grabbing sm:h-80"
          />
          {status === 'loading' ? (
            <div className="absolute inset-0 flex items-center justify-center bg-slate-950/80 text-xs text-slate-300">
              {isTr ? '3B .glb sahnesi yükleniyor...' : 'Loading 3D .glb scene...'}
            </div>
          ) : null}
        </div>
      )}

      <div className="mt-3 flex flex-wrap items-center justify-between gap-2 text-[11px] text-slate-300">
        <span>
          {isTr
            ? 'Sürükleyerek döndürün · Sağ el sistemi (X, Y, Z) · glTF 2.0 (.glb)'
            : 'Drag to orbit · Right-handed (X, Y, Z) · glTF 2.0 (.glb)'}
        </span>
        {meshMeta ? (
          <span className="font-mono text-emerald-300">
            {sceneFile} · {meshMeta.vertices} v / {meshMeta.triangles} tris
          </span>
        ) : null}
      </div>
    </div>
  );
}
