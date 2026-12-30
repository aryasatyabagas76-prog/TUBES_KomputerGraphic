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

const KAYU = 0x8d6e4f;
const PALET_BUKU = [0xecf0f1, 0x2a9d8f, 0xe76f51, 0x457b9d, 0xe9c46a, 0xf4a6b8, 0x34495e, 0xffffff];

// Angka acak dengan seed supaya susunan buku sama setiap kali halaman dibuka
function acakDenganSeed(seed) {
  let s = seed;
  return () => {
    s = (s * 9301 + 49297) % 233280;
    return s / 233280;
  };
}

export function buatRakBuku() {
  const grup = new THREE.Group();
  grup.name = 'Rak Buku';

  const lebar = 3, tinggi = 4, dalam = 1;

  grup.add(buatKotak(0.1, tinggi, dalam, KAYU, -lebar / 2, tinggi / 2, 0));
  grup.add(buatKotak(0.1, tinggi, dalam, KAYU, lebar / 2, tinggi / 2, 0));
  grup.add(buatKotak(lebar, 0.1, dalam, KAYU, 0, 0.05, 0));
  for (let i = 1; i <= 3; i++) {
    grup.add(buatKotak(lebar, 0.08, dalam, KAYU, 0, i * (tinggi / 4), 0));
  }

  const acak = acakDenganSeed(7);
  for (let rak = 0; rak < 3; rak++) {
    const yRak = (rak + 1) * (tinggi / 4) + 0.3;
    let x = -lebar / 2 + 0.2;
    while (x < lebar / 2 - 0.3) {
      const tebal = 0.12 + acak() * 0.1;
      const tinggiBuku = 0.5 + acak() * 0.2;
      const warna = PALET_BUKU[Math.floor(acak() * PALET_BUKU.length)];
      grup.add(buatKotak(tebal, tinggiBuku, 0.7, warna, x + tebal / 2, yRak, 0));
      x += tebal + 0.02;
    }
  }

  grup.position.set(-7, 0, -9.5);
  return grup;
}

itu tambahin di objek.js