# Git Hook Kurulumu

Bu depo başlangıçta Git deposu olmayabilir. Git başlatıldıktan sonra hook'ları etkinleştirmek için:

```sh
git config core.hooksPath .githooks
```

Bu ayar 2026-10-29 tarihinde yerel depoda etkinleştirildi.

- `pre-commit`: policy guard ve hızlı doğrulama.
- `pre-push`: tam kalite kapısı.
- Yerel hook atlanabilir; `.github/workflows/quality.yml` ikinci katmandır.
