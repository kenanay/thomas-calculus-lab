export interface ParsedGlbMesh {
  readonly name: string;
  readonly positions: Float32Array;
  readonly normals: Float32Array;
  readonly indices: Uint16Array;
  readonly baseColor: readonly [number, number, number, number];
  readonly vertexCount: number;
  readonly triangleCount: number;
}

interface GltfAccessor {
  readonly bufferView: number;
  readonly byteOffset?: number;
  readonly componentType: number;
  readonly count: number;
  readonly type: string;
}

interface GltfBufferView {
  readonly byteOffset?: number;
  readonly byteLength: number;
}

interface GltfJson {
  readonly scenes?: readonly {readonly name?: string}[];
  readonly meshes?: readonly {
    readonly name?: string;
    readonly primitives?: readonly {
      readonly attributes?: {readonly POSITION?: number; readonly NORMAL?: number};
      readonly indices?: number;
      readonly material?: number;
    }[];
  }[];
  readonly materials?: readonly {
    readonly pbrMetallicRoughness?: {
      readonly baseColorFactor?: readonly number[];
    };
  }[];
  readonly bufferViews?: readonly GltfBufferView[];
  readonly accessors?: readonly GltfAccessor[];
}

export function parseGlbBuffer(buffer: ArrayBuffer): ParsedGlbMesh {
  if (buffer.byteLength < 20) {
    throw new Error('GLB buffer too small');
  }
  const view = new DataView(buffer);
  const magic = view.getUint32(0, true);
  const version = view.getUint32(4, true);
  if (magic !== 0x46546c67 || version !== 2) {
    throw new Error('Invalid glTF 2.0 binary header');
  }

  let offset = 12;
  let gltf: GltfJson | null = null;
  let binOffset = -1;
  let binLength = 0;

  while (offset + 8 <= buffer.byteLength) {
    const chunkLen = view.getUint32(offset, true);
    const chunkType = view.getUint32(offset + 4, true);
    const dataStart = offset + 8;
    if (chunkType === 0x4e4f534a) {
      const jsonBytes = new Uint8Array(buffer, dataStart, chunkLen);
      gltf = JSON.parse(new TextDecoder().decode(jsonBytes)) as GltfJson;
    } else if (chunkType === 0x004e4942) {
      binOffset = dataStart;
      binLength = chunkLen;
    }
    offset = dataStart + chunkLen;
  }

  if (!gltf || binOffset < 0 || binLength <= 0) {
    throw new Error('Missing JSON or BIN chunk in GLB');
  }

  const prim = gltf.meshes?.[0]?.primitives?.[0];
  const accessors = gltf.accessors ?? [];
  const views = gltf.bufferViews ?? [];
  if (!prim?.attributes || prim.attributes.POSITION === undefined || prim.attributes.NORMAL === undefined || prim.indices === undefined) {
    throw new Error('GLB primitive missing POSITION, NORMAL, or indices');
  }

  const readFloat32 = (accIdx: number): Float32Array => {
    const acc = accessors[accIdx]!;
    const bv = views[acc.bufferView]!;
    const start = binOffset + (bv.byteOffset ?? 0) + (acc.byteOffset ?? 0);
    const copy = buffer.slice(start, start + acc.count * 3 * 4);
    return new Float32Array(copy);
  };

  const readUint16 = (accIdx: number): Uint16Array => {
    const acc = accessors[accIdx]!;
    const bv = views[acc.bufferView]!;
    const start = binOffset + (bv.byteOffset ?? 0) + (acc.byteOffset ?? 0);
    const copy = buffer.slice(start, start + acc.count * 2);
    return new Uint16Array(copy);
  };

  const positions = readFloat32(prim.attributes.POSITION);
  const normals = readFloat32(prim.attributes.NORMAL);
  const indices = readUint16(prim.indices);

  const colorArr =
    gltf.materials?.[prim.material ?? 0]?.pbrMetallicRoughness?.baseColorFactor ?? [
      0.2, 0.72, 0.85, 1.0
    ];
  const baseColor: readonly [number, number, number, number] = [
    colorArr[0] ?? 0.2,
    colorArr[1] ?? 0.72,
    colorArr[2] ?? 0.85,
    colorArr[3] ?? 1.0
  ];

  return {
    name: gltf.scenes?.[0]?.name ?? gltf.meshes?.[0]?.name ?? 'scene',
    positions,
    normals,
    indices,
    baseColor,
    vertexCount: positions.length / 3,
    triangleCount: indices.length / 3
  };
}
