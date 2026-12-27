import * as THREE from 'three';

const PUTIH = 0xf7f4ee;
const ABU_TERANG = 0xd9d4c7;

function buatKotak(w, h, d, warna, x, y, z) {
  const mesh = new THREE.Mesh(
    new THREE.BoxGeometry(w, h, d),
    new THREE.MeshStandardMaterial({ color: warna, roughness: 0.6 })
  );
  mesh.position.set(x, y, z);
  mesh.castShadow = true;
  mesh.receiveShadow = true;
  return mesh;
}

export function buatLantai() {
  const lantai = new THREE.Mesh(
    new THREE.PlaneGeometry(20, 20),
    new THREE.MeshStandardMaterial({ color: ABU_TERANG, roughness: 0.7 })
  );
  lantai.rotation.x = -Math.PI / 2;
  lantai.receiveShadow = true;
  lantai.name = 'Lantai';
  return lantai;
}

export function buatDinding() {
  const grup = new THREE.Group();
  grup.name = 'Dinding';

  const tinggi = 4;
  grup.add(buatKotak(20, tinggi, 0.3, PUTIH, 0, tinggi / 2, -10));  // belakang
  grup.add(buatKotak(0.3, tinggi, 20, PUTIH, -10, tinggi / 2, 0)); // kiri
  grup.add(buatKotak(0.3, tinggi, 20, PUTIH, 10, tinggi / 2, 0));  // kanan
  return grup;
}