import * as THREE from 'three';

const PUTIH = 0xf7f4ee;
const ABU_TERANG = 0xd9d4c7;
const ABU = 0x9e9e9e;
const ABU_TUA = 0x424242;
const KAYU = 0x8d6e4f;
const KAYU_TERANG = 0xc9a77c;
const TEAL = 0x2a9d8f;
const CORAL = 0xe76f51;
const MUSTARD = 0xe9c46a;
const BIRU = 0x457b9d;
const HIJAU = 0x2e7d32;
const HIJAU_TERANG = 0x66bb6a;
const PINK_LEMBUT = 0xf4a6b8;
const HIJAU_TUA_PAPAN = 0x2f4f4f;
const PALET_BUKU = [0xecf0f1, 0x2a9d8f, 0xe76f51, 0x457b9d, 0xe9c46a, 0xf4a6b8, 0x34495e, 0xffffff];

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

function silinder(rAtas, rBawah, tinggi, segmen, warna, x, y, z) {
  const mesh = new THREE.Mesh(
    new THREE.CylinderGeometry(rAtas, rBawah, tinggi, segmen),
    new THREE.MeshStandardMaterial({ color: warna, roughness: 0.6 })
  );
  mesh.position.set(x, y, z);
  mesh.castShadow = true;
  mesh.receiveShadow = true;
  return mesh;
}

// Angka acak dengan seed supaya susunan buku sama setiap kali halaman dibuka
function acakDenganSeed(seed) {
  let s = seed;
  return () => {
    s = (s * 9301 + 49297) % 233280;
    return s / 233280;
  };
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
  grup.add(buatKotak(20, tinggi, 0.3, PUTIH, 0, tinggi / 2, -10));
  grup.add(buatKotak(0.3, tinggi, 20, PUTIH, -10, tinggi / 2, 0));
  grup.add(buatKotak(0.3, tinggi, 20, PUTIH, 10, tinggi / 2, 0));
  return grup;
}

export function buatBingkaiFoto(urlFoto, x = 0.5, y = 2.4, z = -9.8, rotasiY = 0) {
  const grup = new THREE.Group();
  grup.name = 'Bingkai Foto';

  const lebar = 1.2, tinggi = 1.5;

  grup.add(buatKotak(lebar + 0.1, tinggi + 0.1, 0.05, KAYU, 0, 0, 0));

  const texture = new THREE.TextureLoader().load(urlFoto);
  texture.colorSpace = THREE.SRGBColorSpace;

  const foto = new THREE.Mesh(
    new THREE.PlaneGeometry(lebar, tinggi),
    new THREE.MeshStandardMaterial({ map: texture, roughness: 0.5 })
  );
  foto.position.z = 0.03;
  grup.add(foto);

  grup.position.set(x, y, z);
  grup.rotation.y = rotasiY;
  return grup;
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

function buatKursi(x, z, warna) {
  const kursi = new THREE.Group();
  kursi.name = 'Kursi';

  kursi.add(buatKotak(0.6, 0.08, 0.6, warna, 0, 0.5, 0));
  kursi.add(buatKotak(0.6, 0.7, 0.08, warna, 0, 0.9, -0.26));
  [[-0.25, -0.25], [0.25, -0.25], [-0.25, 0.25], [0.25, 0.25]].forEach(([kx, kz]) => {
    kursi.add(buatKotak(0.07, 0.5, 0.07, ABU_TUA, kx, 0.25, kz));
  });

  kursi.position.set(x, 0, z);
  kursi.lookAt(0, 0, 0);
  return kursi;
}

export function buatMejaBaca() {
  const grup = new THREE.Group();
  grup.name = 'Meja Baca';

  grup.add(buatKotak(2.4, 0.1, 1.2, KAYU_TERANG, 0, 1.0, 0));
  [[-1.1, -0.5], [1.1, -0.5], [-1.1, 0.5], [1.1, 0.5]].forEach(([x, z]) => {
    grup.add(buatKotak(0.1, 1, 0.1, ABU_TUA, x, 0.5, z));
  });

  grup.add(buatKursi(0, 1.2, CORAL));
  grup.add(buatKursi(-1.7, 0, TEAL));
  grup.add(buatKursi(1.7, 0, MUSTARD));
  grup.add(buatKursi(0, -1.2, BIRU));

  return grup;
}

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
  grup.position.set(0.8, 1.05, 0.2);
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
  return grup;
}

export function buatJendela() {
  const grup = new THREE.Group();
  grup.name = 'Jendela';

  const kaca = new THREE.Mesh(
    new THREE.BoxGeometry(0.05, 2.2, 3),
    new THREE.MeshStandardMaterial({ color: 0xbfe3ff, transparent: true, opacity: 0.4 })
  );
  kaca.position.set(9.8, 2.2, -2);

  grup.add(kaca);
  grup.add(buatKotak(0.08, 0.1, 3.1, ABU_TUA, 9.8, 3.3, -2));
  grup.add(buatKotak(0.08, 0.1, 3.1, ABU_TUA, 9.8, 1.1, -2));
  grup.add(buatKotak(0.08, 2.2, 0.1, ABU_TUA, 9.8, 2.2, -3.5));
  grup.add(buatKotak(0.08, 2.2, 0.1, ABU_TUA, 9.8, 2.2, -0.5));
  grup.add(buatKotak(0.05, 3, 0.5, PINK_LEMBUT, 9.7, 2.3, -3.8));
  grup.add(buatKotak(0.05, 3, 0.5, PINK_LEMBUT, 9.7, 2.3, -0.2));
  return grup;
}

export function buatAC() {
  const grup = new THREE.Group();
  grup.name = 'AC';

  grup.add(buatKotak(1.6, 0.4, 0.35, PUTIH, -4, 3.2, -9.68));
  grup.add(buatKotak(1.4, 0.06, 0.02, ABU, -4, 3.0, -9.5));
  return grup;
}

export function buatPapanTulis() {
  const grup = new THREE.Group();
  grup.name = 'Papan Tulis';

  grup.add(buatKotak(3.1, 1.7, 0.04, KAYU_TERANG, 4, 2.2, -9.82));
  grup.add(buatKotak(2.9, 1.5, 0.03, HIJAU_TUA_PAPAN, 4, 2.2, -9.79));
  return grup;
}

export function buatMejaPetugas() {
  const grup = new THREE.Group();
  grup.name = 'Meja Petugas';

  grup.add(buatKotak(2.2, 0.08, 0.8, KAYU, 0, 0.9, 0));
  [[-1, -0.35], [1, -0.35], [-1, 0.35], [1, 0.35]].forEach(([x, z]) => {
    grup.add(buatKotak(0.08, 0.9, 0.08, ABU_TUA, x, 0.45, z));
  });
  grup.add(buatKotak(0.4, 0.22, 0.3, CORAL, 0.5, 1.02, 0.05));

  grup.position.set(4, 0, -8.6);
  return grup;
}

export function buatSofa() {
  const grup = new THREE.Group();
  grup.name = 'Sofa';

  grup.add(buatKotak(2.2, 0.4, 0.9, TEAL, 0, 0.2, 0));
  grup.add(buatKotak(2, 0.25, 0.75, 0x52b8a8, 0, 0.52, 0.05));
  grup.add(buatKotak(2.2, 0.6, 0.2, TEAL, 0, 0.7, -0.35));
  grup.add(buatKotak(0.2, 0.5, 0.9, TEAL, -1.1, 0.45, 0));
  grup.add(buatKotak(0.2, 0.5, 0.9, TEAL, 1.1, 0.45, 0));
  grup.add(buatKotak(0.35, 0.35, 0.12, CORAL, -0.7, 0.8, -0.2));
  grup.add(buatKotak(0.35, 0.35, 0.12, MUSTARD, 0.7, 0.8, -0.2));

  grup.position.set(7, 0, 4);
  return grup;
}

export function buatKarpet() {
  const grup = new THREE.Group();
  grup.name = 'Karpet';

  const karpet = new THREE.Mesh(
    new THREE.PlaneGeometry(5, 3.5),
    new THREE.MeshStandardMaterial({ color: MUSTARD, roughness: 1 })
  );
  karpet.rotation.x = -Math.PI / 2;
  karpet.position.set(0, 0.01, 0.8);
  karpet.receiveShadow = true;

  grup.add(karpet);
  return grup;
}

export function buatPouf(x, z, warna) {
  const grup = new THREE.Group();
  grup.name = 'Pouf';

  grup.add(silinder(0.55, 0.55, 0.55, 32, warna, 0, 0.275, 0));
  grup.position.set(x, 0, z);
  return grup;
}

export function buatLampuLantai() {
  const grup = new THREE.Group();
  grup.name = 'Lampu Lantai';

  grup.add(silinder(0.25, 0.25, 0.05, 24, ABU_TUA, 0, 0.025, 0));
  grup.add(silinder(0.03, 0.03, 2.6, 12, ABU_TUA, 0, 1.3, 0));

  const kap = silinder(0.25, 0.4, 0.5, 24, 0xfff3c4, 0, 2.7, 0);
  kap.material = new THREE.MeshStandardMaterial({
    color: 0xfff3c4,
    emissive: 0xffe08a,
    emissiveIntensity: 0.5,
    side: THREE.DoubleSide,
  });
  grup.add(kap);

  grup.position.set(8.5, 0, -7);
  return grup;
}

export function buatLampuDinding() {
  const grup = new THREE.Group();
  grup.name = 'Lampu Dinding';

  grup.add(buatKotak(0.1, 0.4, 0.2, ABU_TUA, 0.05, 0, 0));

  const kap = silinder(0.15, 0.2, 0.3, 16, PUTIH, 0.25, 0, 0);
  kap.rotation.z = Math.PI / 2;
  kap.material = new THREE.MeshStandardMaterial({
    color: PUTIH,
    emissive: 0xfff3c4,
    emissiveIntensity: 0.5,
  });
  grup.add(kap);

  grup.position.set(-9.85, 2.6, 5);
  return grup;
}

export function buatPoster(x, y, warna) {
  const grup = new THREE.Group();
  grup.name = 'Poster';

  grup.add(buatKotak(1.2, 1.6, 0.04, KAYU_TERANG, 0, 0, 0));
  grup.add(buatKotak(1, 1.4, 0.03, warna, 0, 0, 0.03));

  grup.position.set(x, y, -9.8);
  return grup;
}

export function buatBingkaiLukisan(x, y, warna) {
  const grup = new THREE.Group();
  grup.name = 'Bingkai Lukisan';

  grup.add(buatKotak(1.3, 1.6, 0.05, KAYU, 0, 0, 0));
  grup.add(buatKotak(1.1, 1.4, 0.03, warna, 0, 0, 0.03));

  grup.position.set(x, y, -9.8);
  return grup;
}

export function buatJam() {
  const grup = new THREE.Group();
  grup.name = 'Jam Dinding';

  const badan = silinder(0.4, 0.4, 0.08, 32, PUTIH, 0, 0, 0);
  badan.rotation.x = Math.PI / 2;
  grup.add(badan);
  grup.add(buatKotak(0.03, 0.3, 0.02, ABU_TUA, 0, 0.08, 0.05));

  grup.position.set(-1.8, 3.3, -9.8);
  return grup;

}

  export function buatPapanNama(teks, x, y, z) {
  const grup = new THREE.Group();
  grup.name = 'Papan Nama';

  // Bingkai kayu tipis di belakang papan
  grup.add(buatKotak(1.3, 0.35, 0.05, KAYU, 0, 0, 0));

  // Tulisan dibuat dari canvas supaya bisa berisi teks bebas
  const canvas = document.createElement('canvas');
  canvas.width = 512;
  canvas.height = 128;
  const ctx = canvas.getContext('2d');
  ctx.fillStyle = '#f7f4ee';
  ctx.fillRect(0, 0, canvas.width, canvas.height);
  ctx.fillStyle = '#333333';
  ctx.font = 'bold 40px sans-serif';
  ctx.textAlign = 'center';
  ctx.textBaseline = 'middle';
  ctx.fillText(teks, canvas.width / 2, canvas.height / 2);

  const texture = new THREE.CanvasTexture(canvas);
  texture.colorSpace = THREE.SRGBColorSpace;

  const papan = new THREE.Mesh(
    new THREE.PlaneGeometry(1.2, 0.27),
    new THREE.MeshStandardMaterial({ map: texture, roughness: 0.5 })
  );
  papan.position.z = 0.03;
  grup.add(papan);

  grup.position.set(x, y, z);
  return grup;
}
  