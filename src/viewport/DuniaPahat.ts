import * as THREE from 'three';
import { OrbitCameraPahat } from '../kamera/OrbitCameraPahat';
import { buatMeshAwal, MeshPahat } from '../mesh/MeshPahat';
import type { PengaturanPahat } from '../pahat/JenisAlatPahat';
import { AlatPahat } from '../pahat/AlatPahat';
import { RiwayatPahat } from '../riwayat/RiwayatPahat';
import { eksporObjMinimal, imporObjMinimal } from '../impor-ekspor/ObjMinimal';

const pengaturanAwal: PengaturanPahat = {
  alatAktif: 'gambar',
  ukuranBrush: 48,
  kekuatanBrush: 0.45,
  simetriX: true,
};

export class DuniaPahat {
  private readonly renderer: THREE.WebGLRenderer;
  private readonly scene = new THREE.Scene();
  private readonly camera = new THREE.PerspectiveCamera(45, 1, 0.01, 100);
  private readonly raycaster = new THREE.Raycaster();
  private readonly pointer = new THREE.Vector2();
  private readonly cameraKontrol: OrbitCameraPahat;
  private readonly riwayat = new RiwayatPahat();
  private pengaturan = pengaturanAwal;
  private meshPahat: MeshPahat;
  private alatPahat: AlatPahat;
  private animasi = 0;
  private sedangPahat = false;

  constructor(
    private readonly kanvas: HTMLCanvasElement,
    private readonly onStatus: (pesan: string) => void,
  ) {
    this.renderer = new THREE.WebGLRenderer({ canvas: kanvas, antialias: true });
    this.renderer.setPixelRatio(Math.min(window.devicePixelRatio, 2));
    this.renderer.setClearColor(0x15191d);

    this.camera.position.set(0, 0.6, 3.2);
    this.cameraKontrol = new OrbitCameraPahat(this.camera, kanvas);
    this.meshPahat = buatMeshAwal();
    this.alatPahat = new AlatPahat(this.meshPahat, this.riwayat);
  }

  mulai() {
    this.scene.add(new THREE.HemisphereLight(0xf5fbff, 0x27313a, 2.6));
    this.scene.add(this.meshPahat.objek);
    this.kanvas.addEventListener('pointerdown', this.turunPointer);
    this.kanvas.addEventListener('pointermove', this.gerakPointer);
    window.addEventListener('pointerup', this.naikPointer);
    window.addEventListener('resize', this.ubahUkuran);
    this.ubahUkuran();
    this.render();
  }

  hancurkan() {
    cancelAnimationFrame(this.animasi);
    this.kanvas.removeEventListener('pointerdown', this.turunPointer);
    this.kanvas.removeEventListener('pointermove', this.gerakPointer);
    window.removeEventListener('pointerup', this.naikPointer);
    window.removeEventListener('resize', this.ubahUkuran);
    this.renderer.dispose();
  }

  aturPengaturan(pengaturan: PengaturanPahat) {
    this.pengaturan = pengaturan;
  }

  imporObj() {
    this.onStatus('Import OBJ disiapkan sebagai modul, implementasi dialog file masuk tahap berikutnya.');
  }

  eksporObj() {
    const data = eksporObjMinimal(this.meshPahat);
    const blob = new Blob([data], { type: 'text/plain;charset=utf-8' });
    const url = URL.createObjectURL(blob);
    const link = document.createElement('a');
    link.href = url;
    link.download = 'model-pahat.obj';
    link.click();
    URL.revokeObjectURL(url);
    this.onStatus('Model diekspor sebagai OBJ minimal.');
  }

  undo() {
    if (this.riwayat.undo(this.meshPahat)) {
      this.meshPahat.perbaruiGeometri();
      this.onStatus('Undo diterapkan.');
    }
  }

  private readonly turunPointer = (event: PointerEvent) => {
    if (event.button !== 0) return;
    this.sedangPahat = true;
    this.cameraKontrol.aktif = event.altKey || event.ctrlKey || event.metaKey;
    if (!this.cameraKontrol.aktif) this.pahat(event, true);
  };

  private readonly gerakPointer = (event: PointerEvent) => {
    if (!this.sedangPahat || this.cameraKontrol.aktif) return;
    this.pahat(event, false);
  };

  private readonly naikPointer = () => {
    this.sedangPahat = false;
    this.cameraKontrol.aktif = true;
  };

  private pahat(event: PointerEvent, mulaiStroke: boolean) {
    const rect = this.kanvas.getBoundingClientRect();
    this.pointer.x = ((event.clientX - rect.left) / rect.width) * 2 - 1;
    this.pointer.y = -((event.clientY - rect.top) / rect.height) * 2 + 1;
    this.raycaster.setFromCamera(this.pointer, this.camera);

    const kena = this.raycaster.intersectObject(this.meshPahat.objek, false)[0];
    if (!kena) return;

    this.alatPahat.pahat({
      titik: kena.point,
      normal: kena.face?.normal ?? new THREE.Vector3(0, 1, 0),
      kamera: this.camera,
      pengaturan: this.pengaturan,
      mulaiStroke,
    });
  }

  private readonly ubahUkuran = () => {
    const lebar = this.kanvas.clientWidth;
    const tinggi = this.kanvas.clientHeight;
    this.renderer.setSize(lebar, tinggi, false);
    this.camera.aspect = lebar / Math.max(tinggi, 1);
    this.camera.updateProjectionMatrix();
  };

  private readonly render = () => {
    this.animasi = requestAnimationFrame(this.render);
    this.cameraKontrol.perbarui();
    this.renderer.render(this.scene, this.camera);
  };
}

void imporObjMinimal;
