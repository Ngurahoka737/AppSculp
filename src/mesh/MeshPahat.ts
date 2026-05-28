import * as THREE from 'three';

export class MeshPahat {
  readonly objek: THREE.Mesh;

  constructor(readonly geometri: THREE.BufferGeometry) {
    const material = new THREE.MeshStandardMaterial({
      color: 0xb9c7d3,
      roughness: 0.72,
      metalness: 0.02,
      flatShading: false,
    });
    this.objek = new THREE.Mesh(geometri, material);
    this.objek.castShadow = true;
    this.objek.receiveShadow = true;
  }

  get posisi() {
    return this.geometri.getAttribute('position') as THREE.BufferAttribute;
  }

  perbaruiGeometri() {
    this.posisi.needsUpdate = true;
    this.geometri.computeVertexNormals();
    const normal = this.geometri.getAttribute('normal');
    if (normal) normal.needsUpdate = true;
    this.geometri.computeBoundingSphere();
    this.geometri.computeBoundingBox();
  }
}

export function buatMeshAwal() {
  const geometri = new THREE.SphereGeometry(1, 96, 48);
  geometri.deleteAttribute('uv');
  return new MeshPahat(geometri);
}
