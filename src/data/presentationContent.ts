export interface SlideMeta {
  id: number;
  shortTitle: string;
  title: string;
  presenter: string;
  roleLabel: string;
  targetDuration: string;
  speakerNotes: string[];
  transitionCue: string;
}

export const TEAM_MEMBERS = [
  {
    name: 'Aah Hayatul Karimah',
    nim: '1402026036',
    role: 'Presenter 1',
    sections: 'Pembukaan, Konsep & Terminologi Tree, Simulasi Pre-order, Ringkasan',
    share: '50%',
  },
  {
    name: 'Syifa Nur Fadhilah',
    nim: '1402026039',
    role: 'Presenter 2',
    sections: 'Simulasi In-order, Simulasi Post-order, Perbandingan & Q&A / Kuis',
    share: '50%',
  },
];

export const SLIDES: SlideMeta[] = [
  {
    id: 0,
    shortTitle: 'Cover',
    title: 'Simulasi Tree Traversal — Soal T4',
    presenter: 'Aya & Syifa',
    roleLabel: 'Pembukaan Bersama',
    targetDuration: '0:45',
    speakerNotes: [
      'Sapa dosen (Pak Elan Suherlan, M.Si) dan teman-teman.',
      'Perkenalkan Kelompok Nailong Kuning beserta NIM masing-masing.',
      'Sampaikan alur singkat: Konsep T4 → 3 Simulasi Rekursif → Perbandingan → Kuis & Q&A.',
    ],
    transitionCue: 'Lanjut ke Presenter 1 (Aya) untuk menjelaskan struktur Pohon T4.',
  },
  {
    id: 1,
    shortTitle: 'Konsep',
    title: 'Definisi, Terminologi & Jenis Tree',
    presenter: 'Aah Hayatul Karimah',
    roleLabel: 'Presenter 1',
    targetDuration: '1:45',
    speakerNotes: [
      'Klik tombol Root, Daun, dan Jalur Tinggi = 5 langsung di layar agar audiens melihat visualnya.',
      'Tekankan bahwa T4 adalah Binary Tree Umum (BUKAN BST) karena ada 3 di kiri 1 dan 10 di kanan 12.',
      'Sebutkan singkat konvensi tinggi = 5 sisi (atau 6 level simpul) agar tidak ambigu saat ditanya dosen.',
    ],
    transitionCue: 'Tetap di Presenter 1 (Aya) untuk simulasi traversal pertama: Pre-order.',
  },
  {
    id: 2,
    shortTitle: 'Pre-order',
    title: 'Simulasi Rekursif Pre-order',
    presenter: 'Aah Hayatul Karimah',
    roleLabel: 'Presenter 1',
    targetDuration: '1:45',
    speakerNotes: [
      'Jalankan mode Detail lalu tunjuk Call Stack: setiap simpul langsung dicetak saat fungsi dipanggil.',
      'Arahkan perhatian ke cabang kiri: 1 → 3 → 5 → 7 → 9 turun berurutan sebelum menyeberang ke 95.',
      'Sebutkan kegunaan nyata: kloning struktur tree, serialisasi JSON/XML, dan notasi prefix.',
    ],
    transitionCue: 'Serahkan ke Presenter 2 (Syifa): "Untuk In-order akan dilanjutkan oleh Syifa."',
  },
  {
    id: 3,
    shortTitle: 'In-order',
    title: 'Simulasi Rekursif In-order',
    presenter: 'Syifa Nur Fadhilah',
    roleLabel: 'Presenter 2',
    targetDuration: '1:45',
    speakerNotes: [
      'Jelaskan bahwa kita menunda cetak hingga seluruh subtree kiri selesai diproses.',
      'Demo toggle anak 65 (Kiri ↔ Kanan)! Tunjukkan bahwa hanya pasangan 65 & 70 yang bertukar posisi.',
      'Jelaskan kegunaan utama: pada BST, In-order selalu menghasilkan data terurut menaik (sorted).',
    ],
    transitionCue: 'Lanjut Presenter 2 (Syifa) ke simulasi terakhir: Post-order.',
  },
  {
    id: 4,
    shortTitle: 'Post-order',
    title: 'Simulasi Rekursif Post-order',
    presenter: 'Syifa Nur Fadhilah',
    roleLabel: 'Presenter 2',
    targetDuration: '1:30',
    speakerNotes: [
      'Soroti bahwa akar 1 selalu dicetak paling terakhir (#16) setelah semua keturunan selesai.',
      'Tunjukkan bahwa 65 tetap keluar sebelum 70 baik di sisi kiri maupun sisi kanan.',
      'Sebutkan kegunaan nyata: menghapus pohon dengan aman, evaluasi ekspresi postfix, hitung ukuran folder.',
    ],
    transitionCue: 'Ajak Presenter 1 (Aya) masuk bersama untuk membandingkan ketiga hasil.',
  },
  {
    id: 5,
    shortTitle: 'Ringkasan',
    title: 'Perbandingan & Kompleksitas',
    presenter: 'Aya & Syifa',
    roleLabel: 'Kolaborasi',
    targetDuration: '1:00',
    speakerNotes: [
      'Aya merangkum posisi akar 1 (Pertama / Tengah setelah kiri / Terakhir) & bukti kompleksitas O(n).',
      'Syifa menekankan pengaruh toggle 65 yang hanya berdampak pada In-order.',
      'Tunjukkan bahwa ruang rekursi maksimum O(h) = 6 stack frame pada jalur terpanjang T4.',
    ],
    transitionCue: 'Ajak kelas ikut mencoba Mini Kuis cepat & buka sesi Q&A Challenge.',
  },
  {
    id: 6,
    shortTitle: 'Kuis & Q&A',
    title: 'Mini Kuis & Q&A Challenge',
    presenter: 'Aya & Syifa',
    roleLabel: 'Sesi Interaktif',
    targetDuration: '1:00',
    speakerNotes: [
      'Ajak 1–2 teman menjawab cepat 4 soal kuis di layar agar suasana kelas hidup.',
      'Jika dosen melontarkan pertanyaan kritis, buka tab Bank Q&A Challenge untuk verifikasi visual.',
      'Dapat pula membuka pratinjau PDF soal asli T4 dari tombol Referensi Soal.',
    ],
    transitionCue: 'Lanjut ke penutup bersama.',
  },
  {
    id: 7,
    shortTitle: 'Penutup',
    title: 'Kesimpulan & Terima Kasih',
    presenter: 'Aya & Syifa',
    roleLabel: 'Penutup Bersama',
    targetDuration: '0:30',
    speakerNotes: [
      'Sampaikan 3 poin kesimpulan utama dengan percaya diri tanpa membaca teks panjang.',
      'Ucapkan terima kasih kepada Pak Elan Suherlan, M.Si dan rekan-rekan mahasiswa.',
      'Tutup dengan salam.',
    ],
    transitionCue: 'Presentasi selesai.',
  },
];

export interface QuizQuestion {
  id: number;
  question: string;
  options: string[];
  correctIndex: number;
  explanation: string;
  hint?: string;
}

export const QUIZ_QUESTIONS: QuizQuestion[] = [
  {
    id: 1,
    question: 'Pada Pohon T4, simpul manakah yang dicetak PERTAMA pada urutan In-order dan Post-order?',
    options: ['1 (Root)', '9 (Daun paling kiri)', '65 (Daun terdalam)', '10 (Daun paling kanan)'],
    correctIndex: 1,
    explanation: 'Keduanya menuntaskan subtree kiri terlebih dahulu. Karena rantai kiri turun 1 → 3 → 5 → 7 → 9, maka simpul 9 selalu keluar pertama.',
  },
  {
    id: 2,
    question: 'Jika anak tunggal 65 digeser dari KIRI ke KANAN dari simpul 70, traversal mana yang BERUBAH?',
    options: ['Pre-order saja', 'In-order saja', 'Post-order saja', 'Semua berubah'],
    correctIndex: 1,
    explanation: 'Hanya In-order yang berubah, menukar pasangan 65, 70 menjadi 70, 65. Pre-order (70, 65) dan Post-order (65, 70) tetap identik.',
  },
  {
    id: 3,
    question: 'Mengapa Pohon Biner T4 BUKAN merupakan Binary Search Tree (BST)?',
    options: [
      'Karena memiliki jumlah simpul genap (16)',
      'Karena terdapat cabang berderajat 1',
      'Karena anak kiri 1 adalah 3 (3 > 1) dan anak kanan 12 adalah 10 (10 < 12)',
      'Karena tinggi pohonnya adalah 5',
    ],
    correctIndex: 2,
    explanation: 'BST mewajibkan semua nilai di subtree kiri < root dan di kanan > root. Pada T4 aturan ini dilanggar di beberapa simpul.',
  },
  {
    id: 4,
    question: 'Traversal manakah yang paling tepat untuk menghapus seluruh simpul pohon dari memori dengan aman?',
    options: ['Pre-order', 'In-order', 'Post-order', 'Level-order'],
    correctIndex: 2,
    explanation: 'Post-order (Left → Right → Root) menghapus anak-anak terlebih dahulu sebelum parent, sehingga tidak memutus referensi atau menyisakan memory leak.',
  },
];

export interface QaChallengeItem {
  id: number;
  question: string;
  tag: string;
  shortAnswer: string;
  detail: string;
  insight: string;
}

export const QA_CHALLENGE: QaChallengeItem[] = [
  {
    id: 1,
    question: 'Mengapa Pohon T4 bukan BST? Apakah In-order tetap berguna?',
    tag: 'Konsep Tree',
    shortAnswer: 'Bukan BST karena aturan kiri < parent < kanan dilanggar.',
    detail: 'Contoh nyata di T4: di kiri root 1 ada 3, 5, 7, 9 (lebih besar dari 1). Di kanan 110 ada 12 (< 110), dan di kanan 12 ada 10 (< 12). In-order tetap berjalan valid untuk menelusuri pohon, hanya saja outputnya tidak terurut menaik.',
    insight: 'Apabila nilai pada pohon ingin terurut melalui In-order, data perlu dibangun ulang ke struktur BST (mis. AVl / Red-Black Tree agar tetap seimbang).',
  },
  {
    id: 2,
    question: 'Kenapa tinggi pohon T4 adalah 5, padahal ada 6 baris gambar?',
    tag: 'Terminologi',
    shortAnswer: 'Tinggi 5 dihitung dari jumlah sisi (edge) pada jalur terpanjang.',
    detail: 'Jalur terpanjang adalah 1 → 95 → 85 → 80 → 70 → 65 yang terdiri dari 5 sisi (level 0 sampai level 5). Sebagian buku teks menghitung berdasarkan jumlah simpul sehingga menyebutnya 6 level.',
    insight: 'Selalu sebutkan konvensi yang dipakai (edge-based: tinggi = 5, node-based: kedalaman level = 6) agar jawaban tidak ambigu.',
  },
  {
    id: 3,
    question: 'Di PDF soal, 65 digambar lurus di bawah 70. Mana yang benar: anak kiri atau anak kanan?',
    tag: 'Ambiguitas Soal',
    shortAnswer: 'Secara visual ambigu; aplikasi ini mendukung keduanya lewat toggle.',
    detail: 'Saat anak tunggal digambar vertikal tepat di bawah parent, konvensi umum kuliah sering menjadikannya anak kiri (menghasilkan ..., 65, 70, ...). Namun bila dosen menganggapnya anak kanan, In-order berubah menjadi ..., 70, 65, ...',
    insight: 'Pre-order dan Post-order tidak terpengaruh sama sekali oleh ambiguitas posisi anak tunggal.',
  },
  {
    id: 4,
    question: 'Bagaimana jika traversal dilakukan secara iteratif (tanpa rekursi)?',
    tag: 'Algoritma',
    shortAnswer: 'Gunakan struktur data Stack eksplisit untuk menggantikan Call Stack.',
    detail: 'Rekursi sebenarnya memakai Call Stack milik sistem. Untuk Pre-order iteratif, push kanan lalu kiri ke stack. Untuk Level-order (BFS) yang menelusuri per baris, gunakan Queue (FIFO).',
    insight: 'Pendekatan iteratif mencegah risiko stack overflow jika pohon sangat miring (skewed) dengan ribuan simpul.',
  },
  {
    id: 5,
    question: 'Berapa kompleksitas waktu dan ruang algoritma traversal pada T4?',
    tag: 'Kompleksitas',
    shortAnswer: 'Waktu O(n) dan Ruang tambahan O(h).',
    detail: 'Setiap dari 16 simpul dikunjungi tepat satu kali sehingga waktu = O(16) → O(n). Ruang rekursi bergantung pada tinggi pohon (kedalaman stack). Pada T4 maksimum 6 stack frame sekaligus (1 → 95 → 85 → 80 → 70 → 65).',
    insight: 'Pada kasus terburuk pohon miring penuh (linear), O(h) menjadi O(n). Pada pohon seimbang, O(h) = O(log n).',
  },
  {
    id: 6,
    question: 'Apa contoh penggunaan Pre-order, In-order, dan Post-order di dunia nyata?',
    tag: 'Aplikasi Nyata',
    shortAnswer: 'Pre: salin/ekspor, In: urutkan BST, Post: hapus/evaluasi.',
    detail: 'Pre-order dipakai membuat backup/clone pohon dan serialisasi konfigurasi karena parent dibuat lebih dulu sebelum anaknya. In-order dipakai membaca data terurut dari indeks database berbasis BST. Post-order dipakai menghitung total ukuran folder dan menghapus direktori dari file terdalam.',
    insight: 'Dalam compiler, Expression Tree menggunakan Pre-order (Prefix), In-order (Infix), dan Post-order (Postfix / RPN).',
  },
];

export const TRAVERSAL_META = {
  preorder: {
    name: 'Pre-order',
    orderLabel: 'Root → Left → Right',
    rootPosition: 'Pertama (#1)',
    child65Effect: 'Tetap sama (70 lalu 65)',
    uses: [
      { title: 'Kloning / Duplikasi Tree', desc: 'Membuat simpul induk lebih dulu sebelum menyalin cabangnya.' },
      { title: 'Serialisasi Struktur', desc: 'Menyimpan hierarki ke format teks agar mudah dibangun ulang.' },
      { title: 'Notasi Prefix Ekspresi', desc: 'Dipakai compiler untuk ekspresi Polandia (+ A B).' },
    ],
  },
  inorder: {
    name: 'In-order',
    orderLabel: 'Left → Root → Right',
    rootPosition: 'Tengah (setelah subtree kiri, #5)',
    child65Effect: 'Berubah! 65, 70 ↔ 70, 65',
    uses: [
      { title: 'Mengurutkan Data BST', desc: 'Menghasilkan urutan menaik (ascending) pada Binary Search Tree.' },
      { title: 'Notasi Infix Ekspresi', desc: 'Menampilkan ekspresi matematika alami (A + B).' },
      { title: 'Audit Simetri Cabang', desc: 'Memeriksa keseimbangan kiri dan kanan di sekitar setiap simpul.' },
    ],
  },
  postorder: {
    name: 'Post-order',
    orderLabel: 'Left → Right → Root',
    rootPosition: 'Terakhir (#16)',
    child65Effect: 'Tetap sama (65 lalu 70)',
    uses: [
      { title: 'Hapus / Dealokasi Tree', desc: 'Menghapus daun terlebih dahulu agar referensi parent tetap aman.' },
      { title: 'Evaluasi Postfix (RPN)', desc: 'Menghitung operasi matematika dari operand ke operator (A B +).' },
      { title: 'Total Ukuran Direktori', desc: 'Menjumlah ukuran seluruh subfolder sebelum folder induk.' },
    ],
  },
} as const;
