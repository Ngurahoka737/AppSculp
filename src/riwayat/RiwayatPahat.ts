import type { MeshPahat } from '../mesh/MeshPahat';

type Snapshot = Float32Array;

export class RiwayatPahat {
  private undoStack: Snapshot[] = [];
  private redoStack: Snapshot[] = [];
  private batas = 30;

  mulaiStroke(mesh: MeshPahat) {
    const posisi = mesh.posisi.array.slice() as Float32Array;
    this.undoStack.push(posisi);
    this.redoStack.length = 0;
    if (this.undoStack.length > this.batas) this.undoStack.shift();
  }

  undo(mesh: MeshPahat) {
    const snapshot = this.undoStack.pop();
    if (!snapshot) return false;
    this.redoStack.push(mesh.posisi.array.slice() as Float32Array);
    mesh.posisi.array.set(snapshot);
    return true;
  }

  redo(mesh: MeshPahat) {
    const snapshot = this.redoStack.pop();
    if (!snapshot) return false;
    this.undoStack.push(mesh.posisi.array.slice() as Float32Array);
    mesh.posisi.array.set(snapshot);
    return true;
  }
}
