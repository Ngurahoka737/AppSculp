import * as THREE from 'three';
import { MeshPahat } from '../mesh/MeshPahat';

export function eksporObjMinimal(mesh: MeshPahat) {
  const posisi = mesh.posisi;
  const indeks = mesh.geometri.index;
  let data = 'o model_pahat\n';

  for (let i = 0; i < posisi.count; i += 1) {
    data += `v ${posisi.getX(i)} ${posisi.getY(i)} ${posisi.getZ(i)}\n`;
  }

  if (indeks) {
    for (let i = 0; i < indeks.count; i += 3) {
      data += `f ${indeks.getX(i) + 1} ${indeks.getX(i + 1) + 1} ${indeks.getX(i + 2) + 1}\n`;
    }
  } else {
    for (let i = 0; i < posisi.count; i += 3) {
      data += `f ${i + 1} ${i + 2} ${i + 3}\n`;
    }
  }

  return data;
}

export function imporObjMinimal(data: string) {
  const vertices: number[] = [];
  const indices: number[] = [];

  for (const baris of data.split('\n')) {
    const bagian = baris.trim().split(/\s+/);
    if (bagian[0] === 'v') {
      vertices.push(Number(bagian[1]), Number(bagian[2]), Number(bagian[3]));
    } else if (bagian[0] === 'f') {
      const face = bagian.slice(1).map((nilai) => Number(nilai.split('/')[0]) - 1);
      for (let i = 1; i < face.length - 1; i += 1) {
        indices.push(face[0], face[i], face[i + 1]);
      }
    }
  }

  const geometri = new THREE.BufferGeometry();
  geometri.setAttribute('position', new THREE.BufferAttribute(new Float32Array(vertices), 3));
  geometri.setIndex(indices);
  geometri.computeVertexNormals();
  return new MeshPahat(geometri);
}
