import * as THREE from 'three';

export class OrbitCameraPahat {
  aktif = true;
  private readonly target = new THREE.Vector3(0, 0, 0);
  private readonly spherical = new THREE.Spherical(3.2, Math.PI / 2.35, 0);
  private pointerAktif = false;
  private pointerX = 0;
  private pointerY = 0;

  constructor(
    private readonly camera: THREE.PerspectiveCamera,
    private readonly kanvas: HTMLCanvasElement,
  ) {
    kanvas.addEventListener('pointerdown', this.turunPointer);
    kanvas.addEventListener('pointermove', this.gerakPointer);
    kanvas.addEventListener('wheel', this.rodaMouse, { passive: false });
    window.addEventListener('pointerup', this.naikPointer);
  }

  perbarui() {
    const posisi = new THREE.Vector3().setFromSpherical(this.spherical).add(this.target);
    this.camera.position.copy(posisi);
    this.camera.lookAt(this.target);
  }

  private readonly turunPointer = (event: PointerEvent) => {
    if (!this.aktif && !event.altKey && !event.ctrlKey && !event.metaKey) return;
    this.pointerAktif = true;
    this.pointerX = event.clientX;
    this.pointerY = event.clientY;
  };

  private readonly gerakPointer = (event: PointerEvent) => {
    if (!this.pointerAktif) return;
    const dx = event.clientX - this.pointerX;
    const dy = event.clientY - this.pointerY;
    this.pointerX = event.clientX;
    this.pointerY = event.clientY;

    if (event.shiftKey || event.button === 1) {
      this.pan(dx, dy);
    } else {
      this.spherical.theta -= dx * 0.006;
      this.spherical.phi = THREE.MathUtils.clamp(this.spherical.phi - dy * 0.006, 0.08, Math.PI - 0.08);
    }
  };

  private readonly naikPointer = () => {
    this.pointerAktif = false;
  };

  private readonly rodaMouse = (event: WheelEvent) => {
    event.preventDefault();
    this.spherical.radius = THREE.MathUtils.clamp(this.spherical.radius + event.deltaY * 0.003, 0.45, 20);
  };

  private pan(dx: number, dy: number) {
    const arah = new THREE.Vector3();
    this.camera.getWorldDirection(arah);
    const kanan = new THREE.Vector3().crossVectors(arah, this.camera.up).normalize();
    const atas = new THREE.Vector3().crossVectors(kanan, arah).normalize();
    const skala = this.spherical.radius * 0.0015;
    this.target.addScaledVector(kanan, -dx * skala);
    this.target.addScaledVector(atas, dy * skala);
  }
}
