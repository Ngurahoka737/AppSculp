import * as THREE from 'three';
import type { MeshPahat } from '../mesh/MeshPahat';
import type { PengaturanPahat } from './JenisAlatPahat';
import { RiwayatPahat } from '../riwayat/RiwayatPahat';

type KonteksPahat = {
  titik: THREE.Vector3;
  normal: THREE.Vector3;
  kamera: THREE.Camera;
  pengaturan: PengaturanPahat;
  mulaiStroke: boolean;
};

export class AlatPahat {
  private posisiAwalMove: Float32Array | null = null;
  private titikAwalMove = new THREE.Vector3();

  constructor(
    private readonly mesh: MeshPahat,
    private readonly riwayat: RiwayatPahat,
  ) {}

  pahat(konteks: KonteksPahat) {
    const posisi = this.mesh.posisi;
    if (konteks.mulaiStroke) {
      this.riwayat.mulaiStroke(this.mesh);
      this.posisiAwalMove = posisi.array.slice() as Float32Array;
      this.titikAwalMove.copy(konteks.titik);
    }

    this.terapkanStroke(konteks.titik, konteks.normal, konteks.pengaturan, posisi, false);
    if (konteks.pengaturan.simetriX) {
      const titikCermin = konteks.titik.clone();
      titikCermin.x *= -1;
      const normalCermin = konteks.normal.clone();
      normalCermin.x *= -1;
      this.terapkanStroke(titikCermin, normalCermin, konteks.pengaturan, posisi, true);
    }

    this.mesh.perbaruiGeometri();
  }

  private terapkanStroke(
    titik: THREE.Vector3,
    normal: THREE.Vector3,
    pengaturan: PengaturanPahat,
    posisi: THREE.BufferAttribute,
    simetri: boolean,
  ) {
    const radius = pengaturan.ukuranBrush / 90;
    const radius2 = radius * radius;
    const kuat = pengaturan.kekuatanBrush;
    const arah = normal.clone().normalize();

    for (let i = 0; i < posisi.count; i += 1) {
      const vx = posisi.getX(i);
      const vy = posisi.getY(i);
      const vz = posisi.getZ(i);
      const dx = vx - titik.x;
      const dy = vy - titik.y;
      const dz = vz - titik.z;
      const jarak2 = dx * dx + dy * dy + dz * dz;
      if (jarak2 > radius2) continue;

      const jarak = Math.sqrt(jarak2) / radius;
      const falloff = 1 - (3 * jarak * jarak - 2 * jarak * jarak * jarak);

      if (pengaturan.alatAktif === 'halus') {
        const target = titik.clone().add(new THREE.Vector3(dx, dy, dz).normalize().multiplyScalar(radius));
        posisi.setXYZ(
          i,
          THREE.MathUtils.lerp(vx, target.x, falloff * kuat * 0.08),
          THREE.MathUtils.lerp(vy, target.y, falloff * kuat * 0.08),
          THREE.MathUtils.lerp(vz, target.z, falloff * kuat * 0.08),
        );
      } else if (pengaturan.alatAktif === 'geser') {
        const tanda = simetri ? -1 : 1;
        posisi.setXYZ(i, vx + tanda * falloff * kuat * 0.015, vy, vz);
      } else {
        const jarakDorong = falloff * kuat * radius * 0.08;
        posisi.setXYZ(i, vx + arah.x * jarakDorong, vy + arah.y * jarakDorong, vz + arah.z * jarakDorong);
      }
    }
  }
}
