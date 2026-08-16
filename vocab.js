const CATEGORY_LABELS = {
  sapaan: 'Sapaan',
  angka: 'Angka',
  waktu: 'Waktu',
  keluarga: 'Keluarga',
  makanan: 'Makanan',
  tempat: 'Tempat',
  kata_kerja: 'Kata Kerja',
  kata_sifat: 'Kata Sifat',
  benda: 'Benda',
  transportasi: 'Transportasi',
  tubuh: 'Tubuh',
  warna: 'Warna',
  cuaca: 'Cuaca',
  pekerjaan: 'Pekerjaan',
  perasaan: 'Perasaan',
  masyarakat: 'Masyarakat',
  kesehatan: 'Kesehatan',
  alam: 'Alam',
};

const VOCABULARY = [
  ...VOCABULARY_N5.map(v => ({ ...v, level: 'n5' })),
  ...VOCABULARY_N4.map(v => ({ ...v, level: 'n4' })),
];

const VOCAB_COUNT = {
  n5: VOCABULARY_N5.length,
  n4: VOCABULARY_N4.length,
  total: VOCABULARY.length,
};

const N4_HEAVY_CATEGORIES = ['pekerjaan', 'perasaan', 'masyarakat', 'kesehatan', 'alam'];
