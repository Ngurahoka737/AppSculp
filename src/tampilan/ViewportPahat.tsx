import { forwardRef, useEffect, useImperativeHandle, useRef } from 'react';
import type { PengaturanPahat } from '../pahat/JenisAlatPahat';
import { DuniaPahat } from '../viewport/DuniaPahat';

export type ViewportPahatHandle = {
  imporObj: () => void;
  eksporObj: () => void;
  undo: () => void;
};

type Props = {
  pengaturan: PengaturanPahat;
  onStatus: (pesan: string) => void;
};

export const ViewportPahat = forwardRef<ViewportPahatHandle, Props>(function ViewportPahat(
  { pengaturan, onStatus },
  ref,
) {
  const kanvasRef = useRef<HTMLCanvasElement | null>(null);
  const duniaRef = useRef<DuniaPahat | null>(null);

  useEffect(() => {
    if (!kanvasRef.current) return;

    const dunia = new DuniaPahat(kanvasRef.current, onStatus);
    duniaRef.current = dunia;
    dunia.mulai();

    return () => {
      dunia.hancurkan();
      duniaRef.current = null;
    };
  }, [onStatus]);

  useEffect(() => {
    duniaRef.current?.aturPengaturan(pengaturan);
  }, [pengaturan]);

  useImperativeHandle(ref, () => ({
    imporObj: () => duniaRef.current?.imporObj(),
    eksporObj: () => duniaRef.current?.eksporObj(),
    undo: () => duniaRef.current?.undo(),
  }));

  return <canvas className="kanvas-viewport" ref={kanvasRef} />;
});
