# Aplikasi Pahat Modern

Fondasi awal aplikasi sculpting web modern berbasis ide SculptGL, tetapi disusun ulang dengan struktur folder berbahasa Indonesia.

## Jalankan

```bash
npm install
npm run dev
```

## Struktur Awal

- `src/tampilan`: komponen React untuk layout dan viewport.
- `src/viewport`: dunia Three.js dan penghubung input ke sistem pahat.
- `src/kamera`: orbit, pan, dan zoom camera.
- `src/mesh`: struktur mesh yang akan dipahat.
- `src/pahat`: alat brush draw, smooth, move.
- `src/riwayat`: undo/redo.
- `src/impor-ekspor`: import/export OBJ minimal.

Tahap ini masih fondasi MVP. Tujuannya menjaga struktur jelas sebelum porting logika SculptGL yang lebih kompleks.
