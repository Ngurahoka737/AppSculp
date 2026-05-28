export type JenisAlatPahat = 'gambar' | 'halus' | 'geser';

export type PengaturanPahat = {
  alatAktif: JenisAlatPahat;
  ukuranBrush: number;
  kekuatanBrush: number;
  simetriX: boolean;
};
