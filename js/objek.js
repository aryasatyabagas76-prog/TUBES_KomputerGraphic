import * as THREE from 'three';

const PUTIH = 0xf7f4ee;
const ABU_TERANG = 0xd9d4c7;
const HIJAU = 0x2e7d32;
const HIJAU_TERANG = 0x66bb6a;

export function buatLampuMeja() {
  const grup = new THREE.Group();
  grup.name = 'Lampu Meja';

  const dasar = new THREE.Mesh(
    new THREE.CylinderGeometry(0.15, 0.18, 0.05, 24),
    new THREE.MeshStandardMaterial({ color: ABU_TUA })
  );
  const tiang = new THREE.Mesh(
    new THREE.CylinderGeometry(0.02, 0.02, 0.4, 12),
    new THREE.MeshStandardMaterial({ color: ABU_TUA })
  );
  tiang.position.y = 0.22;

  const kap = new THREE.Mesh(
    new THREE.CylinderGeometry(0.1, 0.18, 0.2, 24, 1, true),
    new THREE.MeshStandardMaterial({
      color: PUTIH,
      emissive: 0xfff3c4,
      emissiveIntensity: 0.6,
      side: THREE.DoubleSide,
    })
  );
  kap.position.y = 0.5;

  grup.add(dasar, tiang, kap);
  grup.position.set(0.8, 1.05, 0.2); // di atas permukaan meja baca
  return grup;
}

export function buatTanaman() {
  const grup = new THREE.Group();
  grup.name = 'Tanaman';

  const pot = new THREE.Mesh(
    new THREE.CylinderGeometry(0.3, 0.22, 0.5, 24),
    new THREE.MeshStandardMaterial({ color: CORAL })
  );
  pot.position.y = 0.25;

  const daun = new THREE.Mesh(
    new THREE.SphereGeometry(0.4, 16, 12),
    new THREE.MeshStandardMaterial({ color: HIJAU })
  );
  daun.position.y = 0.9;
  daun.scale.set(1, 1.3, 1);

  grup.add(pot, daun);
  grup.position.set(-9, 0, 7);
  return grup;
}

export function buatTanaman2() {
  const grup = new THREE.Group();
  grup.name = 'Tanaman 2';

  const pot = new THREE.Mesh(
    new THREE.CylinderGeometry(0.35, 0.3, 0.6, 24),
    new THREE.MeshStandardMaterial({ color: BIRU })
  );
  pot.position.y = 0.3;

  const batang = new THREE.Mesh(
    new THREE.CylinderGeometry(0.04, 0.04, 1.2, 8),
    new THREE.MeshStandardMaterial({ color: 0x5d4037 })
  );
  batang.position.y = 1.2;

  const daunUtama = new THREE.Mesh(
    new THREE.SphereGeometry(0.35, 16, 12),
    new THREE.MeshStandardMaterial({ color: HIJAU_TERANG })
  );
  daunUtama.position.y = 1.9;

  const daunKiri = new THREE.Mesh(
    new THREE.SphereGeometry(0.25, 16, 12),
    new THREE.MeshStandardMaterial({ color: HIJAU })
  );
  daunKiri.position.set(0.3, 1.5, 0.1);

  const daunKanan = new THREE.Mesh(
    new THREE.SphereGeometry(0.25, 16, 12),
    new THREE.MeshStandardMaterial({ color: HIJAU })
  );
  daunKanan.position.set(-0.3, 1.4, -0.1);

  grup.add(pot, batang, daunUtama, daunKiri, daunKanan);
  grup.position.set(9, 0, 7);
const KAYU_TERANG = 0xc9a77c;
const ABU_TUA = 0x424242;
const TEAL = 0x2a9d8f;
const CORAL = 0xe76f51;
const MUSTARD = 0xe9c46a;
const BIRU = 0x457b9d;

function buatKursi(x, z, rotasiY, warna) {
  const kursi = new THREE.Group();
  kursi.name = 'Kursi';

  kursi.add(buatKotak(0.6, 0.08, 0.6, warna, 0, 0.5, 0));      // dudukan
  kursi.add(buatKotak(0.6, 0.7, 0.08, warna, 0, 0.9, -0.26));  // sandaran
  [[-0.25, -0.25], [0.25, -0.25], [-0.25, 0.25], [0.25, 0.25]].forEach(([kx, kz]) => {
    kursi.add(buatKotak(0.07, 0.5, 0.07, ABU_TUA, kx, 0.25, kz)); // kaki
  });

  kursi.position.set(x, 0, z);
  kursi.rotation.y = rotasiY;
  return kursi;
}
}

export function buatMejaBaca() {
  const grup = new THREE.Group();
  grup.name = 'Meja Baca';

  grup.add(buatKotak(2.4, 0.1, 1.2, KAYU_TERANG, 0, 1.0, 0)); // permukaan
  [[-1.1, -0.5], [1.1, -0.5], [-1.1, 0.5], [1.1, 0.5]].forEach(([x, z]) => {
    grup.add(buatKotak(0.1, 1, 0.1, ABU_TUA, x, 0.5, z)); // kaki
  });

  grup.add(buatKursi(0, 1.2, 0, CORAL));
  grup.add(buatKursi(-1.7, 0, Math.PI / 2, TEAL));
  grup.add(buatKursi(1.7, 0, -Math.PI / 2, MUSTARD));
  grup.add(buatKursi(0, -1.2, Math.PI, BIRU));

  return grup;
}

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
