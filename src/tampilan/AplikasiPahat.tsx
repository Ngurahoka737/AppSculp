import { Download, MousePointer2, Move3D, Rotate3D, Save, Waves } from 'lucide-react';
import { useMemo, useRef, useState } from 'react';
import { ViewportPahat, type ViewportPahatHandle } from '../tampilan/ViewportPahat';
import type { JenisAlatPahat } from '../pahat/JenisAlatPahat';

const daftarAlat: Array<{ id: JenisAlatPahat; label: string; ikon: React.ReactNode }> = [
  { id: 'gambar', label: 'Brush draw', ikon: <MousePointer2 size={20} /> },
  { id: 'halus', label: 'Smooth brush', ikon: <Waves size={20} /> },
  { id: 'geser', label: 'Move brush', ikon: <Move3D size={20} /> },
];

export function AplikasiPahat() {
  const viewportRef = useRef<ViewportPahatHandle>(null);
  const [alatAktif, setAlatAktif] = useState<JenisAlatPahat>('gambar');
  const [ukuranBrush, setUkuranBrush] = useState(48);
  const [kekuatanBrush, setKekuatanBrush] = useState(45);
  const [simetriX, setSimetriX] = useState(true);
  const [status, setStatus] = useState('Viewport awal siap. Tahap ini menyiapkan fondasi MVP.');

  const pengaturan = useMemo(
    () => ({
      alatAktif,
      ukuranBrush,
      kekuatanBrush: kekuatanBrush / 100,
      simetriX,
    }),
    [alatAktif, ukuranBrush, kekuatanBrush, simetriX],
  );

  return (
    <main className="aplikasi">
      <nav className="bilah-alat" aria-label="Alat pahat">
        {daftarAlat.map((alat) => (
          <button
            className={`tombol-alat ${alatAktif === alat.id ? 'aktif' : ''}`}
            key={alat.id}
            title={alat.label}
            aria-label={alat.label}
            onClick={() => setAlatAktif(alat.id)}
            type="button"
          >
            {alat.ikon}
          </button>
        ))}
        <button
          className="tombol-alat"
          title="Undo"
          aria-label="Undo"
          onClick={() => viewportRef.current?.undo()}
          type="button"
        >
          <Rotate3D size={20} />
        </button>
      </nav>

      <section className="area-viewport">
        <ViewportPahat ref={viewportRef} pengaturan={pengaturan} onStatus={setStatus} />
        <p className="status">{status}</p>
      </section>

      <aside className="panel-kanan">
        <section className="kelompok-kontrol">
          <h2 className="judul-kontrol">Brush</h2>
          <label className="baris-kontrol">
            Ukuran: {ukuranBrush}px
            <input
              min="8"
              max="160"
              type="range"
              value={ukuranBrush}
              onChange={(event) => setUkuranBrush(Number(event.target.value))}
            />
          </label>
          <label className="baris-kontrol">
            Kekuatan: {kekuatanBrush}%
            <input
              min="1"
              max="100"
              type="range"
              value={kekuatanBrush}
              onChange={(event) => setKekuatanBrush(Number(event.target.value))}
            />
          </label>
          <label className="baris-kontrol">
            <span>
              <input
                checked={simetriX}
                type="checkbox"
                onChange={(event) => setSimetriX(event.target.checked)}
              />{' '}
              Simetri X
            </span>
          </label>
        </section>

        <section className="kelompok-kontrol">
          <h2 className="judul-kontrol">File</h2>
          <div className="aksi-file">
            <button className="tombol-teks" onClick={() => viewportRef.current?.imporObj()} type="button">
              <Download size={16} /> OBJ
            </button>
            <button className="tombol-teks" onClick={() => viewportRef.current?.eksporObj()} type="button">
              <Save size={16} /> OBJ
            </button>
          </div>
        </section>
      </aside>
    </main>
  );
}
