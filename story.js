const EPISODES_DATA = [
  {
    id: "ep1",
    number: "Episode 1",
    title: "Hari Pertama yang Dingin",
    desc: "Dipasangkan satu kelompok dengan Alya si jutek perfeksionis—4 hari penuh drama & 14 ujian kode keras.",
    available: true,
    startScene: "start",
    requires: null,
    trueEndingId: "true_ep1",
    gameOverScene: "bad_ending_polos"
  },
  {
    id: "ep2",
    number: "Episode 2",
    title: "Kode Singkat & Cemburu Halus",
    desc: "Kemunculan Clarissa bikin Alya ngambek lewat chat singkat menjelang malam minggu—14 ujian kepekaan.",
    available: true,
    startScene: "ep2_start",
    requires: "ep1",
    trueEndingId: "true_ep2",
    gameOverScene: "bad_ending_polos"
  },
  {
    id: "ep3",
    number: "Episode 3",
    title: "Belajar Bareng & Sang Rival",
    desc: "Sesi belajar menjelang UTS dan kemunculan Damar si bintang kampus.",
    available: true,
    startScene: "ep3_start",
    requires: "ep2",
    trueEndingId: "true_ep3",
    gameOverScene: "bad_ending_polos"
  },
  {
    id: "ep4",
    number: "Episode 4",
    title: "Pekan Ujian & Status Baru",
    desc: "Pekan UTS dimulai—pembuktian dan jawaban atas perasaan yang menggantung.",
    available: true,
    startScene: "ep4_start",
    requires: "ep3",
    trueEndingId: "true_ep4",
    gameOverScene: "bad_ending_polos"
  },
  {
    id: "ep5",
    number: "Episode 5",
    title: "Coming Soon: Bayangan di Tengah Panggung",
    desc: "COMING SOON — Proyek kampus mempertemukanmu satu tim inti dengan Clarissa. Seberapa kuat batas yang bisa kamu jaga?",
    available: false,
    startScene: "ep5_start",
    requires: "ep4"
  }
];

const ENDINGS_CATALOG = [
  {
    id: "true_ep1",
    title: "True Clear: Tarikan Ujung Jaket",
    type: "TRUE ENDING (EP 1)",
    desc: "Meruntuhkan tembok dingin Alya dan pulang berdua menembus hujan sore.",
    cg: "assets/cg/cg_true_ep1.jpg"
  },
  {
    id: "true_ep2",
    title: "True Clear: Helm Malam Minggu",
    type: "TRUE ENDING (EP 2)",
    desc: "Lolos jebakan chat singkat dan meredakan cemburu halus Alya di depan kafe malam.",
    cg: "assets/cg/cg_true_ep2.jpg"
  },
  {
    id: "true_ep3",
    title: "True Clear: Catatan Tangan",
    type: "TRUE ENDING (EP 3)",
    desc: "Mengungguli pesona Damar lewat ketulusan dan mengantar Alya pulang menjelang UTS.",
    cg: "assets/cg/cg_true_ep3.jpg"
  },
  {
    id: "true_ep4",
    title: "Status Baru: Resmi Milik Bersama",
    type: "TRUE ENDING (EP 4)",
    desc: "Ujian berhasil ditaklukkan dan keraguan terjawab di bawah lampu taman malam. Kamu dan Alya resmi berpacaran.",
    cg: "assets/cg/cg_true_ep4.jpg"
  },
  {
    id: "bad_ending_global",
    title: "Bad Ending: Gagal Baca Kode",
    type: "BAD ENDING",
    desc: "Terjebak jawaban kaku, gagal menenangkan suasana, atau membiarkan Alya menjauh.",
    cg: "assets/cg/cg_bad.jpg"
  }
];

// Merapikan data galeri lama agar tetap sinkron
const _savedEndings = JSON.parse(localStorage.getItem("vn_kodekeras_endings") || "[]");
if (_savedEndings.length > 0) {
  const _validIds = ENDINGS_CATALOG.map(e => e.id);
  const _hasOldBad = _savedEndings.some(id => !_validIds.includes(id));
  const _cleaned = _savedEndings.filter(id => _validIds.includes(id));
  if (_hasOldBad && !_cleaned.includes("bad_ending_global")) _cleaned.push("bad_ending_global");
  localStorage.setItem("vn_kodekeras_endings", JSON.stringify(_cleaned));
}

const STORY_DATA = {
  // =========================================================================
  // EPISODE 1: HARI PERTAMA YANG DINGIN (REVISI ANTI-TEBAK & BALANCED)
  // =========================================================================

  // --- HARI 1 — BABAK 1: PEMBAGIAN KELOMPOK MENDADAK DI LORONG KAMPUS ---
  start: {
    chapter: "Ep 1 — Hari 1: Kelompok Mendadak",
    bg: "assets/bg/Lorong_Kampus.jpg",
    char: "assets/char/kevin_tengil.png",
    speaker: "Narator",
    text: "Kamis pukul 11.45 siang, tepat setelah kelas Analisis Proses Bisnis bubar.",
    next: "ep1_02"
  },
  ep1_02: {
    chapter: "Ep 1 — Hari 1: Kelompok Mendadak",
    bg: "assets/bg/Lorong_Kampus.jpg",
    char: "assets/char/kevin_tengil.png",
    speaker: "Kevin",
    text: "Wahaha! Gila ya, dari satu kelas penuh, cuma lo doang yang sisa terakhir pas Pak Hendra ngacak kelompok!",
    next: "ep1_03"
  },
  ep1_03: {
    chapter: "Ep 1 — Hari 1: Kelompok Mendadak",
    bg: "assets/bg/Lorong_Kampus.jpg",
    char: "assets/char/kevin_tengil.png",
    speaker: "{mc}",
    text: "Apaan sih, Vin. Orang absenku emang paling bawah, wajarlah kebagian paling akhir.",
    next: "ep1_04"
  },
  ep1_04: {
    chapter: "Ep 1 — Hari 1: Kelompok Mendadak",
    bg: "assets/bg/Lorong_Kampus.jpg",
    char: "assets/char/kevin_senyum.png",
    speaker: "Kevin",
    text: "Masalahnya partner lo itu Alya, bro! Si kulkas dua pintu yang kalau revisi diagram bisa bikin anak orang nangis darah!",
    next: "ep1_05"
  },
  ep1_05: {
    chapter: "Ep 1 — Hari 1: Kelompok Mendadak",
    bg: "assets/bg/Lorong_Kampus.jpg",
    char: "assets/char/alya_ngambek.png",
    speaker: "Alya",
    text: "Kalau mau ngomongin orang, kecilin dikit suaranya, Vin. Kedengeran sampai ujung lorong tahu.",
    next: "ep1_06"
  },
  ep1_06: {
    chapter: "Ep 1 — Hari 1: Kelompok Mendadak",
    bg: "assets/bg/Lorong_Kampus.jpg",
    char: "assets/char/kevin_kaget.png",
    speaker: "Kevin",
    text: "E-eh, Al! Nggak kok, gue lagi muji lo rajin banget! Dah bro, gue duluan ke parkiran ya!",
    next: "ep1_07"
  },
  ep1_07: {
    chapter: "Ep 1 — Hari 1: Kelompok Mendadak",
    bg: "assets/bg/Lorong_Kampus.jpg",
    char: "assets/char/alya_datar.png",
    speaker: "{mc}",
    text: "Haha, kabur beneran dia. Halo, Al, aku {mc}. Kayaknya kita baru pertama kali satu tim ya?",
    next: "ep1_08"
  },
  ep1_08: {
    chapter: "Ep 1 — Hari 1: Kelompok Mendadak",
    bg: "assets/bg/Lorong_Kampus.jpg",
    char: "assets/char/alya_datar.png",
    speaker: "Alya",
    text: "Aku udah tahu namamu dari daftar absen. Denger ya, {mc}, aku paling anti sama partner yang cuma nitip nama atau kerjanya asal jadi.",
    next: "ep1_09"
  },
  ep1_09: {
    chapter: "Ep 1 — Hari 1: Kelompok Mendadak",
    bg: "assets/bg/Lorong_Kampus.jpg",
    char: "assets/char/alya_ngambek.png",
    speaker: "Alya",
    text: "Tugas besar ini harus presentasi Senin depan. Sanggup ikutin standar kerjaku atau mau bilang dari sekarang biar aku kerjain sendiri?",
    next: "ep1_trap1"
  },

  ep1_trap1: {
    chapter: "Ep 1 — Hari 1: Kelompok Mendadak",
    bg: "assets/bg/Lorong_Kampus.jpg",
    char: "assets/char/alya_ngambek.png",
    speaker: "{mc} (Batin)",
    thought: true,
    text: "(Alya menatapku lurus dengan alis berkerut, menunggu jawaban cepat.)",
    choices: [
      { text: "\"Galak-galak gini tetep manis kok, Al. Ayo mulai diskusi.\"", affection: 2, target: "ep1_t1_gombal_1" },
      { text: "\"Bagi dua aja porsinya sekarang dengan target jelas. Kalau aku telat, coret namaku.\"", affection: 8, target: "ep1_t1_ok_1" },
      { text: "\"Santai aja, Al, yang penting kan tugasnya kelar sebelum Senin.\"", affection: -15, target: "ep1_t1_bad_1" }
    ]
  },
  ep1_t1_ok_1: {
    chapter: "Ep 1 — Hari 1: Kelompok Mendadak",
    bg: "assets/bg/Lorong_Kampus.jpg",
    char: "assets/char/alya_kaget.png",
    speaker: "Alya",
    text: "Tegas juga... kirain kamu bakal tipe cowok santai yang suka nunda kerjaan.",
    next: "ep1_t1_ok_2"
  },
  ep1_t1_ok_2: {
    chapter: "Ep 1 — Hari 1: Kelompok Mendadak",
    bg: "assets/bg/Lorong_Kampus.jpg",
    char: "assets/char/alya_datar.png",
    speaker: "{mc}",
    text: "Nggaklah. Makin cepat beres, makin tenang juga weekend kita.",
    next: "ep1_t1_ok_3"
  },
  ep1_t1_ok_3: {
    chapter: "Ep 1 — Hari 1: Kelompok Mendadak",
    bg: "assets/bg/Lorong_Kampus.jpg",
    char: "assets/char/alya_senyum.png",
    speaker: "Alya",
    text: "Oke, aku pegang omonganmu. Ayo ke arah kantin dulu sebelum jam makan siang makin penuh.",
    next: "ep1_11"
  },
  ep1_t1_gombal_1: {
    chapter: "Ep 1 — Hari 1: Kelompok Mendadak",
    bg: "assets/bg/Lorong_Kampus.jpg",
    char: "assets/char/alya_salting.png",
    speaker: "Alya",
    text: "A-apaan sih baru kenalan udah ngelantur! Nggak mempan digombalin kayak gitu!",
    next: "ep1_t1_gombal_2"
  },
  ep1_t1_gombal_2: {
    chapter: "Ep 1 — Hari 1: Kelompok Mendadak",
    bg: "assets/bg/Lorong_Kampus.jpg",
    char: "assets/char/alya_salting.png",
    speaker: "{mc}",
    text: "Haha, biar nggak tegang aja mukamu, Al. Serius amat dari tadi.",
    next: "ep1_t1_gombal_3"
  },
  ep1_t1_gombal_3: {
    chapter: "Ep 1 — Hari 1: Kelompok Mendadak",
    bg: "assets/bg/Lorong_Kampus.jpg",
    char: "assets/char/alya_datar.png",
    speaker: "Alya",
    text: "Udah, nggak usah nyengir. Ayo jalan ke arah kantin dulu!",
    next: "ep1_11"
  },
  ep1_t1_bad_1: {
    chapter: "Ep 1 — Hari 1: Kelompok Mendadak",
    bg: "assets/bg/Lorong_Kampus.jpg",
    char: "assets/char/alya_ngambek.png",
    speaker: "Alya",
    text: "'Santai aja'? Mental mepet deadline kayak gitu yang paling bikin kerjaan berantakan.",
    next: "ep1_t1_bad_2"
  },
  ep1_t1_bad_2: {
    chapter: "Ep 1 — Hari 1: Kelompok Mendadak",
    bg: "assets/bg/Lorong_Kampus.jpg",
    char: "assets/char/alya_ngambek.png",
    speaker: "{mc}",
    text: "Maksudku bukan nunda, Al, cuma biar kita nggak panik aja—",
    next: "ep1_t1_bad_3"
  },
  ep1_t1_bad_3: {
    chapter: "Ep 1 — Hari 1: Kelompok Mendadak",
    bg: "assets/bg/Lorong_Kampus.jpg",
    char: "assets/char/alya_datar.png",
    speaker: "Alya",
    text: "Terserah. Pokoknya ikutin jadwal yang aku bikin. Ayo jalan.",
    next: "ep1_11"
  },

  // --- HARI 1 — BABAK 2: CLARISSA NYAPA & SINDIRAN ANAK KELAS ---
  ep1_11: {
    chapter: "Ep 1 — Hari 1: Depan Kantin",
    bg: "assets/bg/Lorong_Kampus.jpg",
    char: "assets/char/clarissa_senyum.png",
    speaker: "Clarissa",
    text: "Eh, {mc}! Kebetulan ketemu di sini! Catatan praktikum kemarin yang kamu pinjemin rapi banget, makasih ya!",
    next: "ep1_12"
  },
  ep1_12: {
    chapter: "Ep 1 — Hari 1: Depan Kantin",
    bg: "assets/bg/Lorong_Kampus.jpg",
    char: "assets/char/clarissa_senyum.png",
    speaker: "{mc}",
    text: "Sama-sama, Ris. Aman kan isinya kebaca semua?",
    next: "ep1_13"
  },
  ep1_13: {
    chapter: "Ep 1 — Hari 1: Depan Kantin",
    bg: "assets/bg/Lorong_Kampus.jpg",
    char: "assets/char/clarissa_manja.png",
    speaker: "Clarissa",
    text: "Kebaca banget! Eh, halo Alya! Kalian satu kelompok tugas besar ya? Semangat ya kalian berdua, aku duluan!",
    next: "ep1_14"
  },
  ep1_14: {
    chapter: "Ep 1 — Hari 1: Depan Kantin",
    bg: "assets/bg/Lorong_Kampus.jpg",
    char: "assets/char/alya_datar.png",
    speaker: "Alya",
    text: "Hm... rajin juga kamu minjemin catatan ke kelas sebelah.",
    next: "ep1_15"
  },
  ep1_15: {
    chapter: "Ep 1 — Hari 1: Depan Kantin",
    bg: "assets/bg/Lorong_Kampus.jpg",
    char: "assets/char/alya_datar.png",
    speaker: "Rina (Teman Kelas)",
    text: "Wih, Alya dipasangkan sama {mc}! Awas lho, Al, dia kan terkenal santai, kuat nggak tuh ngimbangin perfeksionismu?",
    next: "ep1_16"
  },
  ep1_16: {
    chapter: "Ep 1 — Hari 1: Depan Kantin",
    bg: "assets/bg/Lorong_Kampus.jpg",
    char: "assets/char/alya_ngambek.png",
    speaker: "Alya",
    text: "Apa urusannya sama kalian? Ayo masuk kantin, {mc}, nggak usah ladenin.",
    next: "ep1_trap2"
  },

  ep1_trap2: {
    chapter: "Ep 1 — Hari 1: Depan Kantin",
    bg: "assets/bg/Lorong_Kampus.jpg",
    char: "assets/char/alya_datar.png",
    speaker: "{mc} (Batin)",
    thought: true,
    text: "(Rina masih tersenyum mengejek di depan pintu kantin, sementara Alya sudah melangkah duluan.)",
    choices: [
      { text: "\"Doain aja deh, Rin, semoga aku selamat sampai Senin depan.\"", affection: -15, target: "ep1_t2_bad_1" },
      { text: "\"Justru karena partnernya Alya, aku bakal kerja dua kali lebih serius.\"", affection: 3, target: "ep1_t2_gombal_1" },
      { text: "\"Tenang, Rin, lihat aja nilai kelompok kami Senin nanti.\"", affection: 8, target: "ep1_t2_ok_1" }
    ]
  },
  ep1_t2_ok_1: {
    chapter: "Ep 1 — Hari 1: Depan Kantin",
    bg: "assets/bg/Lorong_Kampus.jpg",
    char: "assets/char/alya_salting.png",
    speaker: "Rina (Teman Kelas)",
    text: "Wih, belain partnernya langsung! Oke deh, ditunggu presentasinya Senin!",
    next: "ep1_t2_ok_2"
  },
  ep1_t2_ok_2: {
    chapter: "Ep 1 — Hari 1: Depan Kantin",
    bg: "assets/bg/Lorong_Kampus.jpg",
    char: "assets/char/alya_senyum.png",
    speaker: "Alya",
    text: "Lumayan juga jawabanmu tadi... aku paling malas kalau anak kelas mulai sok tahu urusan kelompok orang.",
    next: "ep1_t2_ok_3"
  },
  ep1_t2_ok_3: {
    chapter: "Ep 1 — Hari 1: Depan Kantin",
    bg: "assets/bg/Lorong_Kampus.jpg",
    char: "assets/char/alya_senyum.png",
    speaker: "{mc}",
    text: "Biarin aja, nanti hasilnya yang ngomong. Yuk cari meja kosong.",
    next: "ep1_22"
  },
  ep1_t2_gombal_1: {
    chapter: "Ep 1 — Hari 1: Depan Kantin",
    bg: "assets/bg/Lorong_Kampus.jpg",
    char: "assets/char/alya_salting.png",
    speaker: "Rina (Teman Kelas)",
    text: "Cieee, baru juga sepuluh menit udah manis banget omongannya!",
    next: "ep1_t2_gombal_2"
  },
  ep1_t2_gombal_2: {
    chapter: "Ep 1 — Hari 1: Depan Kantin",
    bg: "assets/bg/Lorong_Kampus.jpg",
    char: "assets/char/alya_salting.png",
    speaker: "Alya",
    text: "D-diem kalian! Ayo masuk kantin sekarang, {mc}!",
    next: "ep1_t2_gombal_3"
  },
  ep1_t2_gombal_3: {
    chapter: "Ep 1 — Hari 1: Depan Kantin",
    bg: "assets/bg/Lorong_Kampus.jpg",
    char: "assets/char/alya_datar.png",
    speaker: "{mc}",
    text: "Iya, iya, jalan nih.",
    next: "ep1_22"
  },
  ep1_t2_bad_1: {
    chapter: "Ep 1 — Hari 1: Depan Kantin",
    bg: "assets/bg/Lorong_Kampus.jpg",
    char: "assets/char/alya_ngambek.png",
    speaker: "Rina (Teman Kelas)",
    text: "Hahaha! Denger tuh, Al, partnermu sendiri udah pasrah duluan!",
    next: "ep1_t2_bad_2"
  },
  ep1_t2_bad_2: {
    chapter: "Ep 1 — Hari 1: Depan Kantin",
    bg: "assets/bg/Lorong_Kampus.jpg",
    char: "assets/char/alya_ngambek.png",
    speaker: "Alya",
    text: "Kalau kamu nganggep sekelompok sama aku itu siksaan, nggak usah bercanda di depan orang lain.",
    next: "ep1_t2_bad_3"
  },
  ep1_t2_bad_3: {
    chapter: "Ep 1 — Hari 1: Depan Kantin",
    bg: "assets/bg/Lorong_Kampus.jpg",
    char: "assets/char/alya_datar.png",
    speaker: "{mc}",
    text: "Eh, bukan gitu maksudku, Al—aku cuma nyautin candaan Rina doang!",
    next: "ep1_22"
  },

  // --- HARI 1 — BABAK 3: KODE "NGGAK LAPER" DI KANTIN ---
  ep1_22: {
    chapter: "Ep 1 — Hari 1: Kantin Kampus",
    bg: "assets/bg/Kantin.jpg",
    char: "assets/char/alya_datar.png",
    speaker: "Narator",
    text: "Di sudut kantin, Alya langsung membuka modul sambil menekan perutnya pelan tanpa melirik daftar menu.",
    next: "ep1_23"
  },
  ep1_23: {
    chapter: "Ep 1 — Hari 1: Kantin Kampus",
    bg: "assets/bg/Kantin.jpg",
    char: "assets/char/alya_datar.png",
    speaker: "{mc}",
    text: "Udah jam dua belas lewat nih, Al. Kamu mau pesan makan apa biar sekalian aku antriin?",
    next: "ep1_24"
  },
  ep1_24: {
    chapter: "Ep 1 — Hari 1: Kantin Kampus",
    bg: "assets/bg/Kantin.jpg",
    char: "assets/char/alya_lelah.png",
    speaker: "Alya",
    text: "Nggak usah, aku nggak laper. Kamu aja yang makan cepetan biar kita bisa bahas pembagian bab.",
    next: "ep1_25"
  },
  ep1_25: {
    chapter: "Ep 1 — Hari 1: Kantin Kampus",
    bg: "assets/bg/Kantin.jpg",
    char: "assets/char/alya_lelah.png",
    speaker: "{mc}",
    text: "Serius nggak laper? Dari tadi pagi kelas Pak Hendra kan tiga SKS penuh.",
    next: "ep1_26"
  },
  ep1_26: {
    chapter: "Ep 1 — Hari 1: Kantin Kampus",
    bg: "assets/bg/Kantin.jpg",
    char: "assets/char/alya_salting.png",
    speaker: "Alya",
    text: "Iya, nggak usah bawel! Udah sana antri keburu rame!",
    next: "ep1_trap3"
  },

  ep1_trap3: {
    chapter: "Ep 1 — Hari 1: Kantin Kampus",
    bg: "assets/bg/Kantin.jpg",
    char: "assets/char/alya_lelah.png",
    speaker: "{mc} (Batin)",
    thought: true,
    text: "(Wajah Alya terlihat pucat dan suaranya terdengar lebih pelan dari tadi di lorong.)",
    choices: [
      { text: "\"Nanti kalau kamu lemes aku malah nggak fokus kerja lho.\"", affection: -10, target: "ep1_t3_gombal_1" },
      { text: "\"Perutmu udah bunyi gitu, Al. Aku pesenin roti bakar sama teh hangat ya—biar otak kita jalan pas diskusi.\"", affection: 8, target: "ep1_t3_ok_1" },
      { text: "\"Oke deh, aku pesen buatku dulu. Kalau berubah pikiran bilang ya.\"", affection: -15, target: "ep1_t3_bad_1" }
    ]
  },
  ep1_t3_ok_1: {
    chapter: "Ep 1 — Hari 1: Kantin Kampus",
    bg: "assets/bg/Kantin.jpg",
    char: "assets/char/alya_kaget.png",
    speaker: "Alya",
    text: "Loh, kan aku udah bilang nggak pesan! Ngapain beli dua porsi sih?!",
    next: "ep1_t3_ok_2"
  },
  ep1_t3_ok_2: {
    chapter: "Ep 1 — Hari 1: Kantin Kampus",
    bg: "assets/bg/Kantin.jpg",
    char: "assets/char/alya_salting.png",
    speaker: "{mc}",
    text: "Anggap aja investasi biar tugas kelompok kita lancar, Al. Besok gantian kamu yang traktir kopi.",
    next: "ep1_t3_ok_3"
  },
  ep1_t3_ok_3: {
    chapter: "Ep 1 — Hari 1: Kantin Kampus",
    bg: "assets/bg/Kantin.jpg",
    char: "assets/char/alya_senyum.png",
    speaker: "Alya",
    text: "Pemaksaan banget sih... Ya udah aku makan, besok aku ganti kopinya. Makasih, {mc}.",
    next: "ep1_32"
  },
  ep1_t3_gombal_1: {
    chapter: "Ep 1 — Hari 1: Kantin Kampus",
    bg: "assets/bg/Kantin.jpg",
    char: "assets/char/alya_ngambek.png",
    speaker: "Alya",
    text: "Emangnya aku beban yang bikin kamu nggak fokus?! Nggak usah ngomong gitu deh!",
    next: "ep1_t3_gombal_2"
  },
  ep1_t3_gombal_2: {
    chapter: "Ep 1 — Hari 1: Kantin Kampus",
    bg: "assets/bg/Kantin.jpg",
    char: "assets/char/alya_canggung.png",
    speaker: "{mc}",
    text: "Bukan gitu maksudku, Al—aku bawain teh hangat aja satu ya?",
    next: "ep1_t3_gombal_3"
  },
  ep1_t3_gombal_3: {
    chapter: "Ep 1 — Hari 1: Kantin Kampus",
    bg: "assets/bg/Kantin.jpg",
    char: "assets/char/alya_datar.png",
    speaker: "Alya",
    text: "Terserah. Nanti aku ganti uangnya.",
    next: "ep1_32"
  },
  ep1_t3_bad_1: {
    chapter: "Ep 1 — Hari 1: Kantin Kampus",
    bg: "assets/bg/Kantin.jpg",
    char: "assets/char/alya_lelah.png",
    speaker: "Alya",
    text: "Iya, makan aja.",
    next: "ep1_t3_bad_2"
  },
  ep1_t3_bad_2: {
    chapter: "Ep 1 — Hari 1: Kantin Kampus",
    bg: "assets/bg/Kantin.jpg",
    char: "assets/char/alya_lelah.png",
    speaker: "{mc}",
    text: "Enak banget nih mie ayamnya. Kamu beneran cuma liatin catatan terus?",
    next: "ep1_t3_bad_3"
  },
  ep1_t3_bad_3: {
    chapter: "Ep 1 — Hari 1: Kantin Kampus",
    bg: "assets/bg/Kantin.jpg",
    char: "assets/char/alya_ngambek.png",
    speaker: "Alya",
    text: "Biar cepet kelar diskusinya. Nggak usah ngobrol sambil makan.",
    next: "ep1_32"
  },

  // --- HARI 1 — BABAK 4: PEMBAGIAN KERJA & RENCANA BESOK ---
  ep1_32: {
    chapter: "Ep 1 — Hari 1: Kantin Kampus",
    bg: "assets/bg/Kantin.jpg",
    char: "assets/char/alya_datar.png",
    speaker: "Alya",
    text: "Oke, lihat soal studi kasusnya. Ada dua bagian besar: pemodelan diagram BPMN sama analisis tabel risiko.",
    next: "ep1_33"
  },
  ep1_33: {
    chapter: "Ep 1 — Hari 1: Kantin Kampus",
    bg: "assets/bg/Kantin.jpg",
    char: "assets/char/alya_datar.png",
    speaker: "{mc}",
    text: "Lumayan panjang juga ya studi kasusnya. Biasanya kamu lebih suka pegang bagian yang mana, Al?",
    next: "ep1_34"
  },
  ep1_34: {
    chapter: "Ep 1 — Hari 1: Kantin Kampus",
    bg: "assets/bg/Kantin.jpg",
    char: "assets/char/alya_datar.png",
    speaker: "Alya",
    text: "Aku biasa bikin diagram prosesnya. Terus bagian analisis tabel sama nyusun kesimpulan kamu sanggup?",
    next: "ep1_trap4"
  },

  ep1_trap4: {
    chapter: "Ep 1 — Hari 1: Kantin Kampus",
    bg: "assets/bg/Kantin.jpg",
    char: "assets/char/alya_datar.png",
    speaker: "{mc} (Batin)",
    thought: true,
    text: "(Alya mengetukkan ujung pulpen ke meja sambil menunggu jawabanku.)",
    choices: [
      { text: "\"Sanggup. Tapi nanti bagian transisi ke diagrammu kita review bareng biar nggak jomplang.\"", affection: 8, target: "ep1_t4_ok_1" },
      { text: "\"Buat kamu apa sih yang nggak sanggup, Al. Beres pokoknya.\"", affection: 2, target: "ep1_t4_gombal_1" },
      { text: "\"Gimana kalau aku bagian bikin slide presentasi aja biar pas?\"", affection: -15, target: "ep1_t4_bad_1" }
    ]
  },
  ep1_t4_ok_1: {
    chapter: "Ep 1 — Hari 1: Kantin Kampus",
    bg: "assets/bg/Kantin.jpg",
    char: "assets/char/alya_senyum.png",
    speaker: "Alya",
    text: "Setuju. Besok Jumat habis kelas jam tiga langsung ketemu di kafe seberang kampus ya buat nyatuin bagiannya.",
    next: "ep1_t4_ok_2"
  },
  ep1_t4_ok_2: {
    chapter: "Ep 1 — Hari 1: Kantin Kampus",
    bg: "assets/bg/Kantin.jpg",
    char: "assets/char/alya_senyum.png",
    speaker: "{mc}",
    text: "Siap, Al. Malam ini aku mulai cicil kerangkanya dulu.",
    next: "ep1_t4_ok_3"
  },
  ep1_t4_ok_3: {
    chapter: "Ep 1 — Hari 1: Kantin Kampus",
    bg: "assets/bg/Kantin.jpg",
    char: "assets/char/alya_datar.png",
    speaker: "Alya",
    text: "Bagus. Jangan lupa simpan nomor WA-ku di grup kelas tadi.",
    next: "ep1_42"
  },
  ep1_t4_gombal_1: {
    chapter: "Ep 1 — Hari 1: Kantin Kampus",
    bg: "assets/bg/Kantin.jpg",
    char: "assets/char/alya_salting.png",
    speaker: "Alya",
    text: "Ini tugas kuliah, bukan buat aku pribadi! Nggak usah pakai nada kayak gitu!",
    next: "ep1_t4_gombal_2"
  },
  ep1_t4_gombal_2: {
    chapter: "Ep 1 — Hari 1: Kantin Kampus",
    bg: "assets/bg/Kantin.jpg",
    char: "assets/char/alya_datar.png",
    speaker: "{mc}",
    text: "Iya, bos. Besok jam tiga sore di kafe seberang kampus ya?",
    next: "ep1_t4_gombal_3"
  },
  ep1_t4_gombal_3: {
    chapter: "Ep 1 — Hari 1: Kantin Kampus",
    bg: "assets/bg/Kantin.jpg",
    char: "assets/char/alya_senyum.png",
    speaker: "Alya",
    text: "Iya, jangan telat.",
    next: "ep1_42"
  },
  ep1_t4_bad_1: {
    chapter: "Ep 1 — Hari 1: Kantin Kampus",
    bg: "assets/bg/Kantin.jpg",
    char: "assets/char/alya_ngambek.png",
    speaker: "Alya",
    text: "Slide presentasi itu kerjaan terakhir sepuluh menit. Berarti semua isi analisis aku yang nanggung?",
    next: "ep1_t4_bad_2"
  },
  ep1_t4_bad_2: {
    chapter: "Ep 1 — Hari 1: Kantin Kampus",
    bg: "assets/bg/Kantin.jpg",
    char: "assets/char/alya_ngambek.png",
    speaker: "{mc}",
    text: "Eh, maksudku aku bantu isi juga kok dikit-dikit...",
    next: "ep1_t4_bad_3"
  },
  ep1_t4_bad_3: {
    chapter: "Ep 1 — Hari 1: Kantin Kampus",
    bg: "assets/bg/Kantin.jpg",
    char: "assets/char/alya_datar.png",
    speaker: "Alya",
    text: "Nggak usah 'dikit-dikit'. Besok jam tiga di kafe seberang, kita kerjain bareng di depan mata.",
    next: "ep1_42"
  },

  // --- HARI 2 — BABAK 5: JUMAT SORE DI KAFE & KOREKSI DIAGRAM ALYA ---
  ep1_42: {
    chapter: "Ep 1 — Hari 2: Kerja Bareng di Kafe",
    bg: "assets/bg/Cafe.jpg",
    char: "assets/char/alya_datar.png",
    speaker: "Narator",
    text: "Jumat pukul 15.10 sore di kafe seberang kampus. Dua laptop terbuka di meja pojok.",
    next: "ep1_43"
  },
  ep1_43: {
    chapter: "Ep 1 — Hari 2: Kerja Bareng di Kafe",
    bg: "assets/bg/Cafe.jpg",
    char: "assets/char/alya_datar.png",
    speaker: "Alya",
    text: "Nih, diagram utamaku udah 70%. Coba kamu cocokin sama nomor kode di tabel analisismu.",
    next: "ep1_44"
  },
  ep1_44: {
    chapter: "Ep 1 — Hari 2: Kerja Bareng di Kafe",
    bg: "assets/bg/Cafe.jpg",
    char: "assets/char/alya_datar.png",
    speaker: "{mc}",
    text: "Bentar aku cek dulu... Wah, rapi banget visualnya, Al. Cuma di bagian validasi pembayaran ini panahnya muter balik tanpa gerbang keluar...",
    next: "ep1_45"
  },
  ep1_45: {
    chapter: "Ep 1 — Hari 2: Kerja Bareng di Kafe",
    bg: "assets/bg/Cafe.jpg",
    char: "assets/char/alya_ngambek.png",
    speaker: "Alya",
    text: "Maksudmu bagianku salah? Aku udah cek dua kali lho alurnya. Kalau kamu punya versi sendiri, ya udah terserah kamu mau ganti.",
    next: "ep1_trap5"
  },

  ep1_trap5: {
    chapter: "Ep 1 — Hari 2: Kerja Bareng di Kafe",
    bg: "assets/bg/Cafe.jpg",
    char: "assets/char/alya_datar.png",
    speaker: "{mc} (Batin)",
    thought: true,
    text: "(Alya langsung menarik laptopnya sedikit ke arahnya begitu aku menunjuk titik validasi itu.)",
    choices: [
      { text: "\"Saking fokusnya lihat kamu, aku malah nemu satu panah kelewat nih.\"", affection: -15, target: "ep1_t5_gombal_1" },
      { text: "\"Alurnya masih muter, Al. Pakai format punyaku aja biar aman.\"", affection: -15, target: "ep1_t5_bad_1" },
      { text: "\"Bukan salah, udah rapi kok. Tinggal tambah satu gerbang keluar biar pas sama tabelku.\"", affection: 9, target: "ep1_t5_ok_1" }
    ]
  },
  ep1_t5_ok_1: {
    chapter: "Ep 1 — Hari 2: Kerja Bareng di Kafe",
    bg: "assets/bg/Cafe.jpg",
    char: "assets/char/alya_kaget.png",
    speaker: "Alya",
    text: "Mana? Coba tunjuk... Eh, iya ya! Kalau nggak dikasih gerbang keluar di sini, alurnya muter terus!",
    next: "ep1_t5_ok_2"
  },
  ep1_t5_ok_2: {
    chapter: "Ep 1 — Hari 2: Kerja Bareng di Kafe",
    bg: "assets/bg/Cafe.jpg",
    char: "assets/char/alya_senyum.png",
    speaker: "Alya",
    text: "Untung kamu teliti ngecek sambungannya, {mc}. Enak juga kalau ada yang koreksi tanpa nyalah-nyalahin.",
    next: "ep1_t5_ok_3"
  },
  ep1_t5_ok_3: {
    chapter: "Ep 1 — Hari 2: Kerja Bareng di Kafe",
    bg: "assets/bg/Cafe.jpg",
    char: "assets/char/alya_senyum.png",
    speaker: "{mc}",
    text: "Namanya juga satu tim, Al. Saling nutupin celah kecil.",
    next: "ep1_53"
  },
  ep1_t5_gombal_1: {
    chapter: "Ep 1 — Hari 2: Kerja Bareng di Kafe",
    bg: "assets/bg/Cafe.jpg",
    char: "assets/char/alya_ngambek.png",
    speaker: "Alya",
    text: "Aku lagi serius ngecek alur tugas, bukan buat digombalin! Nggak usah becanda kalau lagi kerja!",
    next: "ep1_t5_gombal_2"
  },
  ep1_t5_gombal_2: {
    chapter: "Ep 1 — Hari 2: Kerja Bareng di Kafe",
    bg: "assets/bg/Cafe.jpg",
    char: "assets/char/alya_datar.png",
    speaker: "{mc}",
    text: "Maaf, Al, serius nih—di titik validasi ini tinggal tambah gerbang keluar aja.",
    next: "ep1_t5_gombal_3"
  },
  ep1_t5_gombal_3: {
    chapter: "Ep 1 — Hari 2: Kerja Bareng di Kafe",
    bg: "assets/bg/Cafe.jpg",
    char: "assets/char/alya_datar.png",
    speaker: "Alya",
    text: "Ya udah, aku benerin sendiri.",
    next: "ep1_53"
  },
  ep1_t5_bad_1: {
    chapter: "Ep 1 — Hari 2: Kerja Bareng di Kafe",
    bg: "assets/bg/Cafe.jpg",
    char: "assets/char/alya_ngambek.png",
    speaker: "Alya",
    text: "Oh, jadi kerjaanku dari tadi siang dianggap nggak kepakai?",
    next: "ep1_t5_bad_2"
  },
  ep1_t5_bad_2: {
    chapter: "Ep 1 — Hari 2: Kerja Bareng di Kafe",
    bg: "assets/bg/Cafe.jpg",
    char: "assets/char/alya_ngambek.png",
    speaker: "{mc}",
    text: "Bukan gitu, Al, maksudku biar kita nggak kerja dua kali...",
    next: "ep1_t5_bad_3"
  },
  ep1_t5_bad_3: {
    chapter: "Ep 1 — Hari 2: Kerja Bareng di Kafe",
    bg: "assets/bg/Cafe.jpg",
    char: "assets/char/alya_datar.png",
    speaker: "Alya",
    text: "Ya udah, aku benerin sendiri bagian ini. Nggak usah diganti.",
    next: "ep1_53"
  },

  // --- HARI 2 — BABAK 6: DILEMA CLARISSA MAMPIR KE MEJA ---
  ep1_53: {
    chapter: "Ep 1 — Hari 2: Kerja Bareng di Kafe",
    bg: "assets/bg/Cafe.jpg",
    char: "assets/char/clarissa_senyum.png",
    speaker: "Clarissa",
    text: "Loh, {mc}? Alya? Kalian ngerjain tugas Pak Hendra di sini juga?",
    next: "ep1_54"
  },
  ep1_54: {
    chapter: "Ep 1 — Hari 2: Kerja Bareng di Kafe",
    bg: "assets/bg/Cafe.jpg",
    char: "assets/char/clarissa_manja.png",
    speaker: "Clarissa",
    text: "{mc}, boleh minta tolong sebentar nggak? Query database punyaku error terus padahal deadline praktikumnya jam empat sore ini~",
    next: "ep1_55"
  },
  ep1_55: {
    chapter: "Ep 1 — Hari 2: Kerja Bareng di Kafe",
    bg: "assets/bg/Cafe.jpg",
    char: "assets/char/alya_datar.png",
    speaker: "Alya",
    text: "Bantuin aja dulu kalau mau, {mc}. Aku masih ngerapihin simbol diagram kok.",
    next: "ep1_56"
  },
  ep1_56: {
    chapter: "Ep 1 — Hari 2: Kerja Bareng di Kafe",
    bg: "assets/bg/Cafe.jpg",
    char: "assets/char/clarissa_senyum.png",
    speaker: "Dinda (Teman Kelas)",
    text: "Iya, sebentar aja kok, Al, meja kami di sebelah situ doang.",
    next: "ep1_trap6"
  },

  ep1_trap6: {
    chapter: "Ep 1 — Hari 2: Kerja Bareng di Kafe",
    bg: "assets/bg/Cafe.jpg",
    char: "assets/char/alya_datar.png",
    speaker: "{mc} (Batin)",
    thought: true,
    text: "(Clarissa menunggu di samping meja, sementara Alya menatap lurus ke layar laptopnya tanpa bersuara.)",
    choices: [
      { text: "\"Bentar ya, Al, aku bantu cek lima menit aja karena deadline Clarissa jam empat. Habis itu langsung balik.\"", affection: 0, target: "ep1_t6_dilemma_1" },
      { text: "\"Maaf ya, Ris, hari ini aku udah dikontrak eksklusif sama Alya.\"", affection: -12, target: "ep1_t6_gombal_1" },
      { text: "\"Kirim screenshot error-nya ke WA aja ya, Ris, malam ini aku cek. Sekarang aku lagi ngejar target bareng Alya.\"", affection: 8, target: "ep1_t6_ok_1" }
    ]
  },
  ep1_t6_ok_1: {
    chapter: "Ep 1 — Hari 2: Kerja Bareng di Kafe",
    bg: "assets/bg/Cafe.jpg",
    char: "assets/char/clarissa_senyum.png",
    speaker: "Clarissa",
    text: "Oke siap, {mc}! Nanti malem aku kirim ya, semangat kalian berdua!",
    next: "ep1_t6_ok_2"
  },
  ep1_t6_ok_2: {
    chapter: "Ep 1 — Hari 2: Kerja Bareng di Kafe",
    bg: "assets/bg/Cafe.jpg",
    char: "assets/char/alya_salting.png",
    speaker: "Alya",
    text: "Kirain kamu bakal langsung nyamperin meja mereka.",
    next: "ep1_t6_ok_3"
  },
  ep1_t6_ok_3: {
    chapter: "Ep 1 — Hari 2: Kerja Bareng di Kafe",
    bg: "assets/bg/Cafe.jpg",
    char: "assets/char/alya_senyum.png",
    speaker: "{mc}",
    text: "Prioritas utamaku kan nyelesain kelompok kita dulu, Al.",
    next: "ep1_64"
  },
  ep1_t6_dilemma_1: {
    chapter: "Ep 1 — Hari 2: Kerja Bareng di Kafe",
    bg: "assets/bg/Cafe.jpg",
    char: "assets/char/clarissa_senyum.png",
    speaker: "Clarissa",
    text: "Makasih banget, {mc}! Cuma lima menit kok beneran!",
    next: "ep1_t6_dilemma_2"
  },
  ep1_t6_dilemma_2: {
    chapter: "Ep 1 — Hari 2: Kerja Bareng di Kafe",
    bg: "assets/bg/Cafe.jpg",
    char: "assets/char/alya_datar.png",
    speaker: "{mc}",
    text: "Beress, cuma salah tanda petik di query-nya, Ris. Aku balik ke meja Alya dulu ya!",
    next: "ep1_t6_dilemma_3"
  },
  ep1_t6_dilemma_3: {
    chapter: "Ep 1 — Hari 2: Kerja Bareng di Kafe",
    bg: "assets/bg/Cafe.jpg",
    char: "assets/char/alya_datar.png",
    speaker: "Alya",
    text: "Tepat lima menit beneran. Oke, lanjut ke bagian lampiran.",
    next: "ep1_64"
  },
  ep1_t6_gombal_1: {
    chapter: "Ep 1 — Hari 2: Kerja Bareng di Kafe",
    bg: "assets/bg/Cafe.jpg",
    char: "assets/char/clarissa_canggung.png",
    speaker: "Clarissa",
    text: "Eh... iya deh, maaf ganggu ya. Aku balik ke mejaku!",
    next: "ep1_t6_gombal_2"
  },
  ep1_t6_gombal_2: {
    chapter: "Ep 1 — Hari 2: Kerja Bareng di Kafe",
    bg: "assets/bg/Cafe.jpg",
    char: "assets/char/alya_ngambek.png",
    speaker: "Alya",
    text: "Kontrak eksklusif apaan sih?! Jangan bikin gosip aneh-aneh di depan anak kelas!",
    next: "ep1_t6_gombal_3"
  },
  ep1_t6_gombal_3: {
    chapter: "Ep 1 — Hari 2: Kerja Bareng di Kafe",
    bg: "assets/bg/Cafe.jpg",
    char: "assets/char/alya_datar.png",
    speaker: "{mc}",
    text: "Iya, maaf, Al. Yuk lanjut lagi.",
    next: "ep1_64"
  },

  // --- HARI 2 — BABAK 7: INSIDEN LAPTOP CRASH & FILE HILANG ---
  ep1_64: {
    chapter: "Ep 1 — Hari 2: Kerja Bareng di Kafe",
    bg: "assets/bg/Cafe.jpg",
    char: "assets/char/alya_kaget.png",
    speaker: "Alya",
    text: "Eh?! Kok layarnya muter putih gini?! Jangan close, jangan close—",
    next: "ep1_65"
  },
  ep1_65: {
    chapter: "Ep 1 — Hari 2: Kerja Bareng di Kafe",
    bg: "assets/bg/Cafe.jpg",
    char: "assets/char/alya_lelah.png",
    speaker: "Alya",
    text: "Ya ampun... aplikasi editornya nutup sendiri! Bagian lampiran yang barusan aku rapihin setengah jam belum sempat aku klik save, {mc}!",
    next: "ep1_66"
  },
  ep1_66: {
    chapter: "Ep 1 — Hari 2: Kerja Bareng di Kafe",
    bg: "assets/bg/Cafe.jpg",
    char: "assets/char/alya_lelah.png",
    speaker: "Narator",
    text: "Jari-jari Alya gemetar di atas keyboard sementara matanya menatap layar yang kosong.",
    next: "ep1_67"
  },
  ep1_67: {
    chapter: "Ep 1 — Hari 2: Kerja Bareng di Kafe",
    bg: "assets/bg/Cafe.jpg",
    char: "assets/char/alya_lelah.png",
    speaker: "Alya",
    text: "Maaf banget... tadi aku yang paling galak nyuruh kamu rapi, eh sekarang aku sendiri yang ceroboh lupa save...",
    next: "ep1_trap7"
  },

  ep1_trap7: {
    chapter: "Ep 1 — Hari 2: Kerja Bareng di Kafe",
    bg: "assets/bg/Cafe.jpg",
    char: "assets/char/alya_lelah.png",
    speaker: "{mc} (Batin)",
    thought: true,
    text: "(Alya menunduk menatap meja, suaranya terdengar bergetar saat meminta maaf.)",
    choices: [
      { text: "\"Nggak apa-apa, yang penting jangan senyummu yang ilang dari layar.\"", affection: -15, target: "ep1_t7_gombal_1" },
      { text: "\"Makanya lain kali nyalain autosave, Al, biar nggak kejadian kayak gini.\"", affection: -15, target: "ep1_t7_bad_1" },
      { text: "\"Tarik napas dulu, Al, bukan salahmu. Tadi draf awalmu udah sempat aku simpan salinannya.\"", affection: 10, target: "ep1_t7_ok_1" }
    ]
  },
  ep1_t7_ok_1: {
    chapter: "Ep 1 — Hari 2: Kerja Bareng di Kafe",
    bg: "assets/bg/Cafe.jpg",
    char: "assets/char/alya_kaget.png",
    speaker: "Alya",
    text: "B-beneran kamu simpan backup-nya di laptopmu?! Ya ampun, lega banget... makasih banyak, {mc}!",
    next: "ep1_t7_ok_2"
  },
  ep1_t7_ok_2: {
    chapter: "Ep 1 — Hari 2: Kerja Bareng di Kafe",
    bg: "assets/bg/Cafe.jpg",
    char: "assets/char/alya_salting.png",
    speaker: "{mc}",
    text: "Tinggal tambahin tiga kotak terakhir aja kok, lima menit juga kelar.",
    next: "ep1_t7_ok_3"
  },
  ep1_t7_ok_3: {
    chapter: "Ep 1 — Hari 2: Kerja Bareng di Kafe",
    bg: "assets/bg/Cafe.jpg",
    char: "assets/char/alya_senyum.png",
    speaker: "Alya",
    text: "Kamu beneran siap banget sih kalau kerja tim... aku sampai nggak nyangka.",
    next: "ep1_74"
  },
  ep1_t7_gombal_1: {
    chapter: "Ep 1 — Hari 2: Kerja Bareng di Kafe",
    bg: "assets/bg/Cafe.jpg",
    char: "assets/char/alya_ngambek.png",
    speaker: "Alya",
    text: "File kerjaanku baru aja ilang dan kamu masih sempet gombal?! Nggak lucu tahu nggak!",
    next: "ep1_t7_gombal_2"
  },
  ep1_t7_gombal_2: {
    chapter: "Ep 1 — Hari 2: Kerja Bareng di Kafe",
    bg: "assets/bg/Cafe.jpg",
    char: "assets/char/alya_lelah.png",
    speaker: "{mc}",
    text: "Maaf, Al, maksudku biar kamu nggak panik. Sini aku bantu ketik ulang.",
    next: "ep1_t7_gombal_3"
  },
  ep1_t7_gombal_3: {
    chapter: "Ep 1 — Hari 2: Kerja Bareng di Kafe",
    bg: "assets/bg/Cafe.jpg",
    char: "assets/char/alya_datar.png",
    speaker: "Alya",
    text: "Iya, diktein aja poinnya cepetan.",
    next: "ep1_74"
  },
  ep1_t7_bad_1: {
    chapter: "Ep 1 — Hari 2: Kerja Bareng di Kafe",
    bg: "assets/bg/Cafe.jpg",
    char: "assets/char/alya_lelah.png",
    speaker: "Alya",
    text: "Iya, salahku. Nggak usah diceramahin, aku juga tahu.",
    next: "ep1_t7_bad_2"
  },
  ep1_t7_bad_2: {
    chapter: "Ep 1 — Hari 2: Kerja Bareng di Kafe",
    bg: "assets/bg/Cafe.jpg",
    char: "assets/char/alya_lelah.png",
    speaker: "{mc}",
    text: "Bukan ceramah, Al, maksudku biar aman aja ke depannya...",
    next: "ep1_t7_bad_3"
  },
  ep1_t7_bad_3: {
    chapter: "Ep 1 — Hari 2: Kerja Bareng di Kafe",
    bg: "assets/bg/Cafe.jpg",
    char: "assets/char/alya_ngambek.png",
    speaker: "Alya",
    text: "Diem dulu bentar, aku mau fokus ketik ulang sebelum lupa.",
    next: "ep1_74"
  },

  // --- HARI 2 — BABAK 8: ALYA MEMBUKA ALASAN SIKAP JUTEKNYA ---
  ep1_74: {
    chapter: "Ep 1 — Hari 2: Kerja Bareng di Kafe",
    bg: "assets/bg/Cafe.jpg",
    char: "assets/char/alya_senyum.png",
    speaker: "Alya",
    text: "Huuuh... akhirnya 90% kelar juga! Besok tinggal finalisasi dikit sama latihan presentasi.",
    next: "ep1_75"
  },
  ep1_75: {
    chapter: "Ep 1 — Hari 2: Kerja Bareng di Kafe",
    bg: "assets/bg/Cafe.jpg",
    char: "assets/char/alya_lelah.png",
    speaker: "Alya",
    text: "Maaf ya, {mc}, kemarin di lorong aku ngomongnya ketus banget ke kamu.",
    next: "ep1_76"
  },
  ep1_76: {
    chapter: "Ep 1 — Hari 2: Kerja Bareng di Kafe",
    bg: "assets/bg/Cafe.jpg",
    char: "assets/char/alya_lelah.png",
    speaker: "Alya",
    text: "Semester lalu aku dapet partner yang cuma nitip nama dan ngilang pas revisi, sampai aku sendirian yang dimarahin dosen.",
    next: "ep1_77"
  },
  ep1_77: {
    chapter: "Ep 1 — Hari 2: Kerja Bareng di Kafe",
    bg: "assets/bg/Cafe.jpg",
    char: "assets/char/alya_canggung.png",
    speaker: "Alya",
    text: "Sejak itu, tiap dipasangkan sama orang baru, aku otomatis pasang tameng galak duluan biar nggak dimanfaatin lagi...",
    next: "ep1_trap8"
  },

  ep1_trap8: {
    chapter: "Ep 1 — Hari 2: Kerja Bareng di Kafe",
    bg: "assets/bg/Cafe.jpg",
    char: "assets/char/alya_canggung.png",
    speaker: "{mc} (Batin)",
    thought: true,
    text: "(Alya menatap cangkir kopinya sambil meremas ujung lengan kemejanya.)",
    choices: [
      { text: "\"Tenang, Al, aku beda kok. Kamu nggak perlu jaga jarak lagi.\"", affection: -15, target: "ep1_t8_bad_1" },
      { text: "\"Wajar kamu waspada kalau pernah dikecewain. Nggak perlu maksa percaya, nilai aja dari hasil kerjaku.\"", affection: 9, target: "ep1_t8_ok_1" },
      { text: "\"Untung aku sekelompok sama kamu, jadi tahu sisi lembutnya.\"", affection: -12, target: "ep1_t8_gombal_1" }
    ]
  },
  ep1_t8_ok_1: {
    chapter: "Ep 1 — Hari 2: Kerja Bareng di Kafe",
    bg: "assets/bg/Cafe.jpg",
    char: "assets/char/alya_salting.png",
    speaker: "Alya",
    text: "Makasih udah ngerti tanpa maksa, {mc}... jujur hasil kerjamu dari kemarin udah bikin aku tenang kok.",
    next: "ep1_t8_ok_2"
  },
  ep1_t8_ok_2: {
    chapter: "Ep 1 — Hari 2: Kerja Bareng di Kafe",
    bg: "assets/bg/Cafe.jpg",
    char: "assets/char/alya_senyum.png",
    speaker: "{mc}",
    text: "Aslinya kamu nggak segalak rumor yang Kevin ceritain juga.",
    next: "ep1_t8_ok_3"
  },
  ep1_t8_ok_3: {
    chapter: "Ep 1 — Hari 2: Kerja Bareng di Kafe",
    bg: "assets/bg/Cafe.jpg",
    char: "assets/char/alya_senyum.png",
    speaker: "Alya",
    text: "Awas aja si Kevin nanti di kelas! Yuk pulang, udah hampir magrib.",
    next: "ep1_84"
  },
  ep1_t8_gombal_1: {
    chapter: "Ep 1 — Hari 2: Kerja Bareng di Kafe",
    bg: "assets/bg/Cafe.jpg",
    char: "assets/char/alya_datar.png",
    speaker: "Alya",
    text: "Aku lagi cerita serius, {mc}, bukan lagi mancing pujian...",
    next: "ep1_t8_gombal_2"
  },
  ep1_t8_gombal_2: {
    chapter: "Ep 1 — Hari 2: Kerja Bareng di Kafe",
    bg: "assets/bg/Cafe.jpg",
    char: "assets/char/alya_canggung.png",
    speaker: "{mc}",
    text: "Maaf, Al, aku cuma seneng kamu mau cerita jujur. Yuk beresin barang, udah sore.",
    next: "ep1_t8_gombal_3"
  },
  ep1_t8_gombal_3: {
    chapter: "Ep 1 — Hari 2: Kerja Bareng di Kafe",
    bg: "assets/bg/Cafe.jpg",
    char: "assets/char/alya_datar.png",
    speaker: "Alya",
    text: "Besok Sabtu sore jadi ngecek finalisasi kan? Kabarin aja.",
    next: "ep1_84"
  },
  ep1_t8_bad_1: {
    chapter: "Ep 1 — Hari 2: Kerja Bareng di Kafe",
    bg: "assets/bg/Cafe.jpg",
    char: "assets/char/alya_datar.png",
    speaker: "Alya",
    text: "Gampang banget ngomong 'nggak perlu jaga jarak' kalau belum pernah ngerasain posisiku.",
    next: "ep1_t8_bad_2"
  },
  ep1_t8_bad_2: {
    chapter: "Ep 1 — Hari 2: Kerja Bareng di Kafe",
    bg: "assets/bg/Cafe.jpg",
    char: "assets/char/alya_datar.png",
    speaker: "{mc}",
    text: "Maksudku biar kita lebih santai aja kerjanya, Al...",
    next: "ep1_t8_bad_3"
  },
  ep1_t8_bad_3: {
    chapter: "Ep 1 — Hari 2: Kerja Bareng di Kafe",
    bg: "assets/bg/Cafe.jpg",
    char: "assets/char/alya_ngambek.png",
    speaker: "Alya",
    text: "Udah sore, aku pulang duluan. Besok kabarin aja jam berapa.",
    next: "ep1_84"
  },

  // --- HARI 3 — BABAK 9: SABTU SIANG & KOMUNIKASI LANGSUNG SOAL "GPP." ---
  ep1_84: {
    chapter: "Ep 1 — Hari 3: Teror Chat Singkat",
    bg: "assets/bg/Kamar_Siang.jpg",
    speaker: "Narator",
    text: "Sabtu pukul 13.30 siang. Ponselmu ramai oleh notifikasi grup kelas sebelum chat Alya masuk.",
    next: "ep1_85"
  },
  ep1_85: {
    chapter: "Ep 1 — Hari 3: Teror Chat Singkat",
    bg: "assets/bg/Kamar_Siang.jpg",
    speaker: "Chat Kevin (Grup)",
    text: "\"Woy {mc}, mabar bentar yuk mumpung Sabtu! Jangan nugas mulu sama si bos!\"",
    next: "ep1_86"
  },
  ep1_86: {
    chapter: "Ep 1 — Hari 3: Teror Chat Singkat",
    bg: "assets/bg/Kamar_Siang.jpg",
    speaker: "Chat Clarissa (Grup)",
    text: "\"Makasih banyak ya {mc} buat penjelasan query semalam, langsung jalan kodenya!\"",
    next: "ep1_87"
  },
  ep1_87: {
    chapter: "Ep 1 — Hari 3: Teror Chat Singkat",
    bg: "assets/bg/Kamar_Siang.jpg",
    speaker: "{mc}",
    text: "Waduh, baru bangun siang langsung rame begini grup kelas. Eh, ada chat pribadi dari Alya lima menit lalu!",
    next: "ep1_88"
  },
  ep1_88: {
    chapter: "Ep 1 — Hari 3: Teror Chat Singkat",
    bg: "assets/bg/Kamar_Siang.jpg",
    speaker: "Chat Alya",
    text: "\"Oh, sibuk balesin grup kelas ya. Yaudah gpp, santai aja.\"",
    next: "ep1_trap9"
  },

  ep1_trap9: {
    chapter: "Ep 1 — Hari 3: Teror Chat Singkat",
    bg: "assets/bg/Kamar_Siang.jpg",
    speaker: "{mc} (Batin)",
    thought: true,
    text: "(Pesan Alya masuk lima menit setelah chat Clarissa muncul di grup kelas.)",
    choices: [
      { text: "Balas: \"Jangan ngambek dong, Al, nanti manisnya ilang pas ketemu.\"", affection: -12, target: "ep1_t9_gombal_1" },
      { text: "Balas: \"Baru megang HP, Al. Kalau kamu kesal soal chat grup tadi, bilang langsung aja—aku siap jalan ke kafe sekarang.\"", affection: 9, target: "ep1_t9_ok_1" },
      { text: "Balas: \"Iya, Al, barusan Clarissa makasih doang di grup. Jam empat ya?\"", affection: -15, target: "ep1_t9_bad_1" }
    ]
  },
  ep1_t9_ok_1: {
    chapter: "Ep 1 — Hari 3: Teror Chat Singkat",
    bg: "assets/bg/Kamar_Siang.jpg",
    speaker: "Chat Alya",
    text: "\"...Bukan marah kok, cuma kirain kamu lupa jadwal kita sore ini. Ya udah, ketemu di kafe biasa jam setengah empat.\"",
    next: "ep1_t9_ok_2"
  },
  ep1_t9_ok_2: {
    chapter: "Ep 1 — Hari 3: Teror Chat Singkat",
    bg: "assets/bg/Kamar_Siang.jpg",
    speaker: "{mc}",
    text: "Ditanya langsung ternyata langsung cair juga. OTW mandi dulu.",
    next: "ep1_94"
  },
  ep1_t9_gombal_1: {
    chapter: "Ep 1 — Hari 3: Teror Chat Singkat",
    bg: "assets/bg/Kamar_Siang.jpg",
    speaker: "Chat Alya",
    text: "\"Nggak usah ngalihin topik pakai gombal. Setengah empat di kafe, jangan telat.\"",
    next: "ep1_t9_gombal_2"
  },
  ep1_t9_gombal_2: {
    chapter: "Ep 1 — Hari 3: Teror Chat Singkat",
    bg: "assets/bg/Kamar_Siang.jpg",
    speaker: "{mc}",
    text: "Waduh, malah kena semprot singkat...",
    next: "ep1_94"
  },
  ep1_t9_bad_1: {
    chapter: "Ep 1 — Hari 3: Teror Chat Singkat",
    bg: "assets/bg/Kamar_Siang.jpg",
    speaker: "Chat Alya",
    text: "\"Nggak perlu dijelasin soal Clarissa, aku nggak nanya. Jam empat aja.\"",
    next: "ep1_t9_bad_2"
  },
  ep1_t9_bad_2: {
    chapter: "Ep 1 — Hari 3: Teror Chat Singkat",
    bg: "assets/bg/Kamar_Siang.jpg",
    speaker: "{mc}",
    text: "Aduh, malah makin singkat balesannya...",
    next: "ep1_94"
  },

  // --- HARI 3 — BABAK 10: SABTU SORE DI KAFE & OUTFIT SANTAI ALYA ---
  ep1_94: {
    chapter: "Ep 1 — Hari 3: Finalisasi Akhir Pekan",
    bg: "assets/bg/Cafe.jpg",
    char: "assets/char/alya_salting.png",
    speaker: "Narator",
    text: "Pukul 15.35 sore di kafe. Alya datang tanpa lanyard kampus, terlihat jauh lebih santai.",
    next: "ep1_95"
  },
  ep1_95: {
    chapter: "Ep 1 — Hari 3: Finalisasi Akhir Pekan",
    bg: "assets/bg/Cafe.jpg",
    char: "assets/char/alya_salting.png",
    speaker: "Alya",
    text: "Nih, es kopi sesuai janjiku kemarin karena udah dibeliin roti bakar.",
    next: "ep1_96"
  },
  ep1_96: {
    chapter: "Ep 1 — Hari 3: Finalisasi Akhir Pekan",
    bg: "assets/bg/Cafe.jpg",
    char: "assets/char/alya_senyum.png",
    speaker: "{mc}",
    text: "Wah, beneran diinget dong. Makasih banyak, Al!",
    next: "ep1_97"
  },
  ep1_97: {
    chapter: "Ep 1 — Hari 3: Finalisasi Akhir Pekan",
    bg: "assets/bg/Cafe.jpg",
    char: "assets/char/alya_canggung.png",
    speaker: "Alya",
    text: "Eh, ngomong-ngomong... aku kelihatan aneh nggak sih kalau nggak pakai seragam kampus kayak gini?",
    next: "ep1_trap10"
  },

  ep1_trap10: {
    chapter: "Ep 1 — Hari 3: Finalisasi Akhir Pekan",
    bg: "assets/bg/Cafe.jpg",
    char: "assets/char/alya_canggung.png",
    speaker: "{mc} (Batin)",
    thought: true,
    text: "(Alya merapikan ujung lengan sweternya sambil melirik ke arah lain.)",
    choices: [
      { text: "\"Biasa aja sih, mirip kayak anak kuliahan pas akhir pekan pada umumnya.\"", affection: -15, target: "ep1_t10_bad_1" },
      { text: "\"Bahaya sih, Al, aura 'bos galak'-nya ilang jadi bikin susah fokus ke laptop.\"", affection: 4, target: "ep1_t10_gombal_1" },
      { text: "\"Nggak aneh sama sekali, justru kelihatan lebih santai dan cocok banget.\"", affection: 8, target: "ep1_t10_ok_1" }
    ]
  },
  ep1_t10_ok_1: {
    chapter: "Ep 1 — Hari 3: Finalisasi Akhir Pekan",
    bg: "assets/bg/Cafe.jpg",
    char: "assets/char/alya_salting.png",
    speaker: "Alya",
    text: "M-masa sih? Padahal aku cuma asal ambil di lemari lho tadi...",
    next: "ep1_t10_ok_2"
  },
  ep1_t10_ok_2: {
    chapter: "Ep 1 — Hari 3: Finalisasi Akhir Pekan",
    bg: "assets/bg/Cafe.jpg",
    char: "assets/char/alya_senyum.png",
    speaker: "{mc}",
    text: "Serius, aura 'bos galak'-nya langsung ilang separuh.",
    next: "ep1_t10_ok_3"
  },
  ep1_t10_ok_3: {
    chapter: "Ep 1 — Hari 3: Finalisasi Akhir Pekan",
    bg: "assets/bg/Cafe.jpg",
    char: "assets/char/alya_senyum.png",
    speaker: "Alya",
    text: "Enak aja bilang bos galak! Udah ayo cek halaman terakhir biar bisa langsung kita upload.",
    next: "ep1_104"
  },
  ep1_t10_gombal_1: {
    chapter: "Ep 1 — Hari 3: Finalisasi Akhir Pekan",
    bg: "assets/bg/Cafe.jpg",
    char: "assets/char/alya_salting.png",
    speaker: "Alya",
    text: "D-dasar gombal! Nggak usah muji berlebihan deh!",
    next: "ep1_t10_gombal_2"
  },
  ep1_t10_gombal_2: {
    chapter: "Ep 1 — Hari 3: Finalisasi Akhir Pekan",
    bg: "assets/bg/Cafe.jpg",
    char: "assets/char/alya_senyum.png",
    speaker: "{mc}",
    text: "Jujur lho padahal. Yuk cek file finalnya.",
    next: "ep1_t10_gombal_3"
  },
  ep1_t10_gombal_3: {
    chapter: "Ep 1 — Hari 3: Finalisasi Akhir Pekan",
    bg: "assets/bg/Cafe.jpg",
    char: "assets/char/alya_senyum.png",
    speaker: "Alya",
    text: "Iya, sini geser laptopmu.",
    next: "ep1_104"
  },
  ep1_t10_bad_1: {
    chapter: "Ep 1 — Hari 3: Finalisasi Akhir Pekan",
    bg: "assets/bg/Cafe.jpg",
    char: "assets/char/alya_datar.png",
    speaker: "Alya",
    text: "Oh... iya sih, emang baju rumahan biasa.",
    next: "ep1_t10_bad_2"
  },
  ep1_t10_bad_2: {
    chapter: "Ep 1 — Hari 3: Finalisasi Akhir Pekan",
    bg: "assets/bg/Cafe.jpg",
    char: "assets/char/alya_datar.png",
    speaker: "{mc}",
    text: "Hehe, rapi kok maksudku. Langsung cek bagian kesimpulan yuk?",
    next: "ep1_t10_bad_3"
  },
  ep1_t10_bad_3: {
    chapter: "Ep 1 — Hari 3: Finalisasi Akhir Pekan",
    bg: "assets/bg/Cafe.jpg",
    char: "assets/char/alya_ngambek.png",
    speaker: "Alya",
    text: "Iya, cepetan biar cepet pulang.",
    next: "ep1_104"
  },

  // --- HARI 3 — BABAK 11: DIGODAIN KEVIN & RINA SAAT KELUAR KAFE ---
  ep1_104: {
    chapter: "Ep 1 — Hari 3: Finalisasi Akhir Pekan",
    bg: "assets/bg/Cafe.jpg",
    char: "assets/char/alya_senyum.png",
    speaker: "Alya",
    text: "Klik submit... dan terkirim! Dua hari lebih awal dari deadline hari Senin!",
    next: "ep1_105"
  },
  ep1_105: {
    chapter: "Ep 1 — Hari 3: Finalisasi Akhir Pekan",
    bg: "assets/bg/Cafe.jpg",
    char: "assets/char/kevin_tengil.png",
    speaker: "Kevin",
    text: "Cieee! Sabtu sore berdua di kafe, pakai baju santai lagi! Bilangnya nugas padahal ngedate!",
    next: "ep1_106"
  },
  ep1_106: {
    chapter: "Ep 1 — Hari 3: Finalisasi Akhir Pekan",
    bg: "assets/bg/Cafe.jpg",
    char: "assets/char/kevin_senyum.png",
    speaker: "Rina (Teman Kelas)",
    text: "Tuh kan bener tebakanku, Vin! Cocok banget lagi sebelahan gitu!",
    next: "ep1_107"
  },
  ep1_107: {
    chapter: "Ep 1 — Hari 3: Finalisasi Akhir Pekan",
    bg: "assets/bg/Cafe.jpg",
    char: "assets/char/alya_salting.png",
    speaker: "Alya",
    text: "A-apaan sih kalian berdua?! Kami barusan beneran upload tugas kelompok! Jangan nyebar gosip!",
    next: "ep1_108"
  },
  ep1_108: {
    chapter: "Ep 1 — Hari 3: Finalisasi Akhir Pekan",
    bg: "assets/bg/Cafe.jpg",
    char: "assets/char/kevin_tengil.png",
    speaker: "Kevin",
    text: "Iya deh percaya! Dah, lanjutin aja berduanya, kami cabut dulu!",
    next: "ep1_109"
  },
  ep1_109: {
    chapter: "Ep 1 — Hari 3: Finalisasi Akhir Pekan",
    bg: "assets/bg/Cafe.jpg",
    char: "assets/char/alya_salting.png",
    speaker: "Alya",
    text: "Malu banget tahu nggak sih... Eh, kok tadi kamu diem aja nggak ikut nyangkal pas digodain Kevin?",
    next: "ep1_trap11"
  },

  ep1_trap11: {
    chapter: "Ep 1 — Hari 3: Finalisasi Akhir Pekan",
    bg: "assets/bg/Cafe.jpg",
    char: "assets/char/alya_salting.png",
    speaker: "{mc} (Batin)",
    thought: true,
    text: "(Wajah Alya masih memerah setelah Kevin dan Rina pergi menjauh.)",
    choices: [
      { text: "\"Makin dibantah makin diledekin Kevin. Lagian aku juga nyaman kerja bareng kamu.\"", affection: 8, target: "ep1_t11_ok_1" },
      { text: "\"Soalnya dalam hati aku emang nganggep ini ngedate bonus nugas, Al.\"", affection: -10, target: "ep1_t11_gombal_1" },
      { text: "\"Ngapain ditanggepin, orang satu kelas juga tahu kita cuma nugas.\"", affection: -15, target: "ep1_t11_bad_1" }
    ]
  },
  ep1_t11_ok_1: {
    chapter: "Ep 1 — Hari 3: Finalisasi Akhir Pekan",
    bg: "assets/bg/Cafe.jpg",
    char: "assets/char/alya_salting.png",
    speaker: "Alya",
    text: "B-bisa-bisanya ngomong gitu dengan muka polos... bikin tambah salah tingkah aja!",
    next: "ep1_t11_ok_2"
  },
  ep1_t11_ok_2: {
    chapter: "Ep 1 — Hari 3: Finalisasi Akhir Pekan",
    bg: "assets/bg/Cafe.jpg",
    char: "assets/char/alya_senyum.png",
    speaker: "{mc}",
    text: "Haha, jangan lupa Senin pagi kita presentasi urutan kedua ya.",
    next: "ep1_t11_ok_3"
  },
  ep1_t11_ok_3: {
    chapter: "Ep 1 — Hari 3: Finalisasi Akhir Pekan",
    bg: "assets/bg/Cafe.jpg",
    char: "assets/char/alya_senyum.png",
    speaker: "Alya",
    text: "Iya, siap! Sampai ketemu Senin di kampus, {mc}.",
    next: "ep1_115"
  },
  ep1_t11_gombal_1: {
    chapter: "Ep 1 — Hari 3: Finalisasi Akhir Pekan",
    bg: "assets/bg/Cafe.jpg",
    char: "assets/char/alya_ngambek.png",
    speaker: "Alya",
    text: "Ngedate tanpa izin apaan sih! Jangan bikin aku makin malu sama anak kelas!",
    next: "ep1_t11_gombal_2"
  },
  ep1_t11_gombal_2: {
    chapter: "Ep 1 — Hari 3: Finalisasi Akhir Pekan",
    bg: "assets/bg/Cafe.jpg",
    char: "assets/char/alya_datar.png",
    speaker: "{mc}",
    text: "Bercanda doang, Al, biar nggak tegang. Hati-hati pulangnya ya.",
    next: "ep1_t11_gombal_3"
  },
  ep1_t11_gombal_3: {
    chapter: "Ep 1 — Hari 3: Finalisasi Akhir Pekan",
    bg: "assets/bg/Cafe.jpg",
    char: "assets/char/alya_datar.png",
    speaker: "Alya",
    text: "Iya, sampai Senin.",
    next: "ep1_115"
  },
  ep1_t11_bad_1: {
    chapter: "Ep 1 — Hari 3: Finalisasi Akhir Pekan",
    bg: "assets/bg/Cafe.jpg",
    char: "assets/char/alya_datar.png",
    speaker: "Alya",
    text: "Oh... iya, bener juga. Cuma tugas kelompok biasa.",
    next: "ep1_t11_bad_2"
  },
  ep1_t11_bad_2: {
    chapter: "Ep 1 — Hari 3: Finalisasi Akhir Pekan",
    bg: "assets/bg/Cafe.jpg",
    char: "assets/char/alya_datar.png",
    speaker: "{mc}",
    text: "Nah iya kan. Sampai Senin di kelas ya, Al!",
    next: "ep1_t11_bad_3"
  },
  ep1_t11_bad_3: {
    chapter: "Ep 1 — Hari 3: Finalisasi Akhir Pekan",
    bg: "assets/bg/Cafe.jpg",
    char: "assets/char/alya_lelah.png",
    speaker: "Alya",
    text: "Iya. Duluan.",
    next: "ep1_115"
  },

  // --- HARI 4 — BABAK 12: SENIN PRESENTASI SUKSES & JEBAKAN "TERSERAH" ---
  ep1_115: {
    chapter: "Ep 1 — Hari 4: Presentasi & Hujan Sore",
    bg: "assets/bg/Lorong_Kampus.jpg",
    char: "assets/char/alya_senyum.png",
    speaker: "Narator",
    text: "Senin pukul 16.15 sore. Presentasi kelompok kalian baru saja mendapat nilai tertinggi di kelas.",
    next: "ep1_116"
  },
  ep1_116: {
    chapter: "Ep 1 — Hari 4: Presentasi & Hujan Sore",
    bg: "assets/bg/Lorong_Kampus.jpg",
    char: "assets/char/kevin_kaget.png",
    speaker: "Kevin",
    text: "Gila, dipuji langsung sama Pak Hendra! Gue akuin deh, {mc}, lo beneran bisa ngimbangin Alya!",
    next: "ep1_117"
  },
  ep1_117: {
    chapter: "Ep 1 — Hari 4: Presentasi & Hujan Sore",
    bg: "assets/bg/Lorong_Kampus.jpg",
    char: "assets/char/alya_senyum.png",
    speaker: "Alya",
    text: "Tuh kan, makanya jangan suka ngeremehin kelompok kami, Vin!",
    next: "ep1_118"
  },
  ep1_118: {
    chapter: "Ep 1 — Hari 4: Presentasi & Hujan Sore",
    bg: "assets/bg/Lorong_Kampus.jpg",
    char: "assets/char/kevin_senyum.png",
    speaker: "Kevin",
    text: "Ampun bos! Gue cabut duluan ya, udah gerimis tuh di luar!",
    next: "ep1_119"
  },
  ep1_119: {
    chapter: "Ep 1 — Hari 4: Presentasi & Hujan Sore",
    bg: "assets/bg/Lorong_Kampus.jpg",
    char: "assets/char/alya_senyum.png",
    speaker: "Alya",
    text: "Rasanya lega banget beban satu minggu akhirnya beres! Eh, mumpung masih sore, mau mampir nyari minum sebentar nggak? Terserah kamu aja sih ke mana, aku ngikut.",
    next: "ep1_trap12"
  },

  ep1_trap12: {
    chapter: "Ep 1 — Hari 4: Presentasi & Hujan Sore",
    bg: "assets/bg/Lorong_Kampus.jpg",
    char: "assets/char/alya_senyum.png",
    speaker: "{mc} (Batin)",
    thought: true,
    text: "(Alya memeluk map presentasinya sambil berdiri di sampingku di dekat pintu keluar.)",
    choices: [
      { text: "\"Aku ngikut kamu aja, Al. Kamu yang lebih hafal tempat enak sekitar sini.\"", affection: -15, target: "ep1_t12_bad_1" },
      { text: "\"Ke tempat yang adem biar bisa ngobrol lama sama kamu, Al.\"", affection: 3, target: "ep1_t12_gombal_1" },
      { text: "\"Aku lagi pengin es krim habis presentasi—ke kedai deket gerbang yuk?\"", affection: 8, target: "ep1_t12_ok_1" }
    ]
  },
  ep1_t12_ok_1: {
    chapter: "Ep 1 — Hari 4: Presentasi & Hujan Sore",
    bg: "assets/bg/Lorong_Kampus.jpg",
    char: "assets/char/alya_salting.png",
    speaker: "Alya",
    text: "Eh, es krim? Boleh banget! Kebetulan aku lagi pengin yang manis-manis habis presentasi!",
    next: "ep1_t12_ok_2"
  },
  ep1_t12_ok_2: {
    chapter: "Ep 1 — Hari 4: Presentasi & Hujan Sore",
    bg: "assets/bg/Lorong_Kampus.jpg",
    char: "assets/char/alya_senyum.png",
    speaker: "{mc}",
    text: "Pas banget berarti pilihanku. Yuk ke arah parkiran depan!",
    next: "ep1_126"
  },
  ep1_t12_gombal_1: {
    chapter: "Ep 1 — Hari 4: Presentasi & Hujan Sore",
    bg: "assets/bg/Lorong_Kampus.jpg",
    char: "assets/char/alya_salting.png",
    speaker: "Alya",
    text: "Ngaco terus alesannya! Ya udah ke kedai deket gerbang aja!",
    next: "ep1_t12_gombal_2"
  },
  ep1_t12_gombal_2: {
    chapter: "Ep 1 — Hari 4: Presentasi & Hujan Sore",
    bg: "assets/bg/Lorong_Kampus.jpg",
    char: "assets/char/alya_senyum.png",
    speaker: "{mc}",
    text: "Siap, jalan!",
    next: "ep1_126"
  },
  ep1_t12_bad_1: {
    chapter: "Ep 1 — Hari 4: Presentasi & Hujan Sore",
    bg: "assets/bg/Lorong_Kampus.jpg",
    char: "assets/char/alya_datar.png",
    speaker: "Alya",
    text: "Kalau dilempar balik ke aku, aku juga bingung. Nggak usah jadi deh kalau gitu.",
    next: "ep1_t12_bad_2"
  },
  ep1_t12_bad_2: {
    chapter: "Ep 1 — Hari 4: Presentasi & Hujan Sore",
    bg: "assets/bg/Lorong_Kampus.jpg",
    char: "assets/char/alya_lelah.png",
    speaker: "{mc}",
    text: "Eh, jangan gitu dong, Al—ya udah ke kedai es krim depan aja yuk?",
    next: "ep1_126"
  },

  // --- HARI 4 — BABAK 13: HUJAN DERAS DI PARKIRAN & RASA SUNGKAN ---
  ep1_126: {
    chapter: "Ep 1 — Hari 4: Hujan di Parkiran",
    bg: "assets/bg/Lorong_Kampus.jpg",
    char: "assets/char/alya_kaget.png",
    speaker: "Narator",
    text: "Begitu sampai di teras dekat parkiran, gerimis mendadak berubah menjadi hujan deras.",
    next: "ep1_127"
  },
  ep1_127: {
    chapter: "Ep 1 — Hari 4: Hujan di Parkiran",
    bg: "assets/bg/Lorong_Kampus.jpg",
    char: "assets/char/alya_lelah.png",
    speaker: "Alya",
    text: "Yah, deres banget... aplikasi ojolku muter terus nggak dapet driver karena jam bubaran kuliah.",
    next: "ep1_128"
  },
  ep1_128: {
    chapter: "Ep 1 — Hari 4: Hujan di Parkiran",
    bg: "assets/bg/Lorong_Kampus.jpg",
    char: "assets/char/alya_datar.png",
    speaker: "Alya",
    text: "Kamu bawa motor kan, {mc}? Udah kamu pulang duluan aja mumpung hujannya belum makin malem. Kosku arahnya muter, nanti kamu malah basah kuyup.",
    next: "ep1_trap13"
  },

  ep1_trap13: {
    chapter: "Ep 1 — Hari 4: Hujan di Parkiran",
    bg: "assets/bg/Lorong_Kampus.jpg",
    char: "assets/char/alya_lelah.png",
    speaker: "{mc} (Batin)",
    thought: true,
    text: "(Hujan semakin deras dan langit mulai gelap, sementara layar ponsel Alya masih mencari driver.)",
    choices: [
      { text: "\"Mana tega ninggalin cewek secantik kamu sendirian pas hujan deras gini.\"", affection: -12, target: "ep1_t13_gombal_1" },
      { text: "\"Batalin ojolnya, Al. Di jok motorku ada jas hujan cadangan, aku anter sampai depan kos.\"", affection: 9, target: "ep1_t13_ok_1" },
      { text: "\"Oke, Al, di teras aman kan? Aku pantau lewat chat sampai ojolmu dapet ya.\"", affection: -15, target: "ep1_t13_bad_1" }
    ]
  },
  ep1_t13_ok_1: {
    chapter: "Ep 1 — Hari 4: Hujan di Parkiran",
    bg: "assets/bg/Lorong_Kampus.jpg",
    char: "assets/char/alya_kaget.png",
    speaker: "Alya",
    text: "Kamu nyimpen jas hujan cadangan di jok motor? Rapi banget sih persiapannya...",
    next: "ep1_t13_ok_2"
  },
  ep1_t13_ok_2: {
    chapter: "Ep 1 — Hari 4: Hujan di Parkiran",
    bg: "assets/bg/Lorong_Kampus.jpg",
    char: "assets/char/alya_salting.png",
    speaker: "{mc}",
    text: "Buat jaga-jaga musim hujan, Al. Muter dikit doang kok ke arah kosmu.",
    next: "ep1_t13_ok_3"
  },
  ep1_t13_ok_3: {
    chapter: "Ep 1 — Hari 4: Hujan di Parkiran",
    bg: "assets/bg/Lorong_Kampus.jpg",
    char: "assets/char/alya_senyum.png",
    speaker: "Alya",
    text: "...Ya udah deh, aku batalin ojolnya. Makasih banyak ya, {mc}.",
    next: "ep1_136"
  },
  ep1_t13_gombal_1: {
    chapter: "Ep 1 — Hari 4: Hujan di Parkiran",
    bg: "assets/bg/Lorong_Kampus.jpg",
    char: "assets/char/alya_ngambek.png",
    speaker: "Alya",
    text: "Jangan gombal di tengah hujan! Aku serius nggak mau ngerepotin kamu!",
    next: "ep1_t13_gombal_2"
  },
  ep1_t13_gombal_2: {
    chapter: "Ep 1 — Hari 4: Hujan di Parkiran",
    bg: "assets/bg/Lorong_Kampus.jpg",
    char: "assets/char/alya_datar.png",
    speaker: "{mc}",
    text: "Tenang, Al, di jok ada jas hujan cadangan kok. Ayo aku anter pulang.",
    next: "ep1_t13_gombal_3"
  },
  ep1_t13_gombal_3: {
    chapter: "Ep 1 — Hari 4: Hujan di Parkiran",
    bg: "assets/bg/Lorong_Kampus.jpg",
    char: "assets/char/alya_datar.png",
    speaker: "Alya",
    text: "Ya udah aku batalin ojolnya sekarang.",
    next: "ep1_136"
  },
  ep1_t13_bad_1: {
    chapter: "Ep 1 — Hari 4: Hujan di Parkiran",
    bg: "assets/bg/Lorong_Kampus.jpg",
    char: "assets/char/alya_datar.png",
    speaker: "Alya",
    text: "Oh... iya, aman kok. Hati-hati di jalan, {mc}.",
    next: "ep1_t13_bad_2"
  },
  ep1_t13_bad_2: {
    chapter: "Ep 1 — Hari 4: Hujan di Parkiran",
    bg: "assets/bg/Lorong_Kampus.jpg",
    char: "assets/char/alya_lelah.png",
    speaker: "Narator",
    text: "Kamu pulang lebih dulu, sementara Alya menunggu sendirian di teras kampus sampai malam.",
    next: "ending_sopan_fatal"
  },

  // --- HARI 4 — BABAK 14: KLIMAKS TARIKAN UJUNG JAKET DI PARKIRAN ---
  ep1_136: {
    chapter: "Ep 1 — Hari 4: Tarikan Ujung Jaket",
    bg: "assets/bg/Lorong_Kampus.jpg",
    char: "assets/char/alya_senyum.png",
    speaker: "Narator",
    text: "Di parkiran motor, Alya sudah mengenakan jas hujan bening dari jok motormu.",
    next: "ep1_137"
  },
  ep1_137: {
    chapter: "Ep 1 — Hari 4: Tarikan Ujung Jaket",
    bg: "assets/bg/Lorong_Kampus.jpg",
    char: "assets/char/alya_salting.png",
    speaker: "Alya",
    text: "{mc}... tunggu sebentar sebelum naik motor.",
    next: "ep1_138"
  },
  ep1_138: {
    chapter: "Ep 1 — Hari 4: Tarikan Ujung Jaket",
    bg: "assets/bg/Lorong_Kampus.jpg",
    char: "assets/char/alya_canggung.png",
    speaker: "{mc}",
    text: "Kenapa, Al? Jas hujannya kebesaran ya?",
    next: "ep1_139"
  },
  ep1_139: {
    chapter: "Ep 1 — Hari 4: Tarikan Ujung Jaket",
    bg: "assets/bg/Lorong_Kampus.jpg",
    char: "assets/char/alya_salting.png",
    speaker: "Alya",
    text: "Bukan itu... Padahal hari pertama aku judes banget ke kamu, kenapa kamu tetep sabar bantuin dari awal sampai bela-belain nganter pulang hujan-hujan gini?",
    next: "ep1_trap14"
  },

  ep1_trap14: {
    chapter: "Ep 1 — Hari 4: Tarikan Ujung Jaket",
    bg: "assets/bg/Lorong_Kampus.jpg",
    char: "assets/char/alya_salting.png",
    speaker: "{mc} (Batin)",
    thought: true,
    text: "(Jemarinya memegang pelan ujung lengan jaketmu saat dia menatapku di bawah atap parkiran.)",
    choices: [
      { text: "\"Soalnya sejak hari pertama aku udah betah banget godain kamu pas lagi judes.\"", affection: -15, target: "ending_gombal_fatal" },
      { text: "\"Karena di balik sikap galakmu aku lihat kamu tulus, Al—dan aku memang pengin kenal kamu lebih dekat.\"", affection: 10, target: "ending_true_ep1" },
      { text: "\"Karena kita satu tim, Al. Kamu pulang aman, urusan kelompok kita tuntas.\"", affection: -15, target: "ending_friendzone" }
    ]
  },

  ending_true_ep1: {
    chapter: "TRUE CLEAR — EPISODE 1",
    cg: "assets/cg/cg_true_ep1.jpg",
    endingId: "true_ep1",
    speaker: "Alya",
    text: "...Bisa-bisanya kamu ngomong gitu pas lagi hujan gini. Baru kenal seminggu aja udah bikin aku salah tingkah tahu nggak sih?",
    next: "ending_true_ep1_2"
  },
  ending_true_ep1_2: {
    chapter: "TRUE CLEAR — EPISODE 1",
    cg: "assets/cg/cg_true_ep1.jpg",
    endingId: "true_ep1",
    speaker: "Alya",
    text: "Makasih banyak buat minggu ini, {mc}. Yuk jalan—nanti jas hujannya aku cuciin biar wangi pas aku balikin besok!",
    next: "ending_true_summary"
  },
  ending_true_summary: {
    chapter: "TRUE CLEAR — EPISODE 1",
    cg: "assets/cg/cg_true_ep1.jpg",
    endingId: "true_ep1",
    speaker: "SISTEM",
    text: "[TRUE CLEAR EPISODE 1] Tembok dingin Alya berhasil kamu runtuhkan! Dia tersenyum hangat sambil memegang ujung jaketmu sebelum kalian menembus hujan sore.",
    isEnding: true
  },
  ending_gombal_fatal: {
    chapter: "BAD ENDING: DIANGGAP BERCANDA",
    cg: "assets/cg/cg_bad.jpg",
    endingId: "bad_ending_global",
    speaker: "SISTEM",
    text: "[BAD ENDING] Saat Alya bertanya dengan tulus, jawaban bernada bercanda membuatnya ragu bahwa kamu benar-benar serius.",
    isEnding: true
  },
  ending_friendzone: {
    chapter: "BAD ENDING: SEBATAS TEMAN KELOMPOK",
    cg: "assets/cg/cg_bad.jpg",
    endingId: "bad_ending_global",
    speaker: "SISTEM",
    text: "[BAD ENDING] Jawabanmu yang kaku dan formal membuat Alya kembali menutup diri dan menganggapmu murni partner tugas biasa.",
    isEnding: true
  },
  ending_sopan_fatal: {
    chapter: "BAD ENDING: SOPAN TAPI SALAH",
    cg: "assets/cg/cg_bad.jpg",
    endingId: "bad_ending_global",
    speaker: "SISTEM",
    text: "[BAD ENDING] Meninggalkan Alya sendirian di teras saat hujan deras membuat tembok dinginnya kembali tertutup rapat keesokan harinya.",
    isEnding: true
  },
  bad_ending_polos: {
    chapter: "BAD ENDING: MENTAL RUNTUH",
    cg: "assets/cg/cg_bad.jpg",
    endingId: "bad_ending_global",
    speaker: "SISTEM",
    text: "[GAME OVER - Hati 0%] Rentetan jawaban kaku, bercanda di saat yang salah, dan kurang peka bikin Alya kehilangan respek. Dia memilih menjauh begitu tugas selesai.",
    isEnding: true
  },

 // =========================================================================
  // EPISODE 2: BATAS YANG DIUJI (REVISI ANTI-TEBAK & BALANCED)
  // =========================================================================

  // --- HARI 1 — BABAK 1: SELASA PAGI & JAS HUJAN WANGI ---
  ep2_start: {
    chapter: "Ep 2 — Hari 1: Rumor Lorong Kampus",
    bg: "assets/bg/Lorong_Kampus.jpg",
    char: "assets/char/alya_salting.png",
    speaker: "Narator",
    text: "Selasa pukul 09.15 pagi. Alya menunggumu di dekat papan pengumuman sambil memegang paper bag rapi.",
    next: "ep2_02"
  },
  ep2_02: {
    chapter: "Ep 2 — Hari 1: Rumor Lorong Kampus",
    bg: "assets/bg/Lorong_Kampus.jpg",
    char: "assets/char/alya_salting.png",
    speaker: "Alya",
    text: "Nih, jas hujanmu yang kemarin. Udah aku cuci dan keringin biar nggak bau apek di jok motormu.",
    next: "ep2_03"
  },
  ep2_03: {
    chapter: "Ep 2 — Hari 1: Rumor Lorong Kampus",
    bg: "assets/bg/Lorong_Kampus.jpg",
    char: "assets/char/alya_senyum.png",
    speaker: "{mc}",
    text: "Wah, lipatannya rapi banget sampai kayak baru beli. Makasih banyak, Al.",
    next: "ep2_04"
  },
  ep2_04: {
    chapter: "Ep 2 — Hari 1: Rumor Lorong Kampus",
    bg: "assets/bg/Lorong_Kampus.jpg",
    char: "assets/char/kevin_tengil.png",
    speaker: "Kevin",
    text: "Waduh, pagi-pagi udah tukeran barang berdua! Satu kelas udah pada heboh kemarin kalian pulang hujan-hujanan bareng!",
    next: "ep2_05"
  },
  ep2_05: {
    chapter: "Ep 2 — Hari 1: Rumor Lorong Kampus",
    bg: "assets/bg/Lorong_Kampus.jpg",
    char: "assets/char/alya_salting.png",
    speaker: "Alya",
    text: "Diem nggak, Vin?! Aku cuma balikin jas hujan pinjeman, jangan dibikin gosip aneh-aneh!",
    next: "ep2_06"
  },
  ep2_06: {
    chapter: "Ep 2 — Hari 1: Rumor Lorong Kampus",
    bg: "assets/bg/Lorong_Kampus.jpg",
    char: "assets/char/kevin_senyum.png",
    speaker: "Kevin",
    text: "Iya, iya, gue masuk kelas duluan deh daripada kena semprot!",
    next: "ep2_07"
  },
  ep2_07: {
    chapter: "Ep 2 — Hari 1: Rumor Lorong Kampus",
    bg: "assets/bg/Lorong_Kampus.jpg",
    char: "assets/char/alya_canggung.png",
    speaker: "Alya",
    text: "Gara-gara Kevin, anak kelas pasti makin suka ngeliatin kita berdua...",
    next: "ep2_trap1"
  },

  ep2_trap1: {
    chapter: "Ep 2 — Hari 1: Rumor Lorong Kampus",
    bg: "assets/bg/Lorong_Kampus.jpg",
    char: "assets/char/alya_canggung.png",
    speaker: "{mc} (Batin)",
    thought: true,
    text: "(Alya menunduk sedikit sambil merapikan tali tasnya setelah Kevin masuk ke kelas.)",
    choices: [
      { text: "\"Wangi banget jas hujannya, jadi sayang mau dipake lagi pas hujan.\"", affection: 3, target: "ep2_t1_gombal_1" },
      { text: "\"Santai aja, Al, cuma jas hujan murah kok, nggak usah dibalikin serapi ini.\"", affection: -15, target: "ep2_t1_bad_1" },
      { text: "\"Biarin aja omongan Kevin, Al. Makasih udah nyuciin rapi—kalau hujan lagi dan butuh tebengan, bilang aja.\"", affection: 8, target: "ep2_t1_ok_1" }
    ]
  },
  ep2_t1_ok_1: {
    chapter: "Ep 2 — Hari 1: Rumor Lorong Kampus",
    bg: "assets/bg/Lorong_Kampus.jpg",
    char: "assets/char/alya_senyum.png",
    speaker: "Alya",
    text: "...Iya, makasih juga udah nawarin. Yuk masuk kelas, bentar lagi absen.",
    next: "ep2_t1_ok_2"
  },
  ep2_t1_ok_2: {
    chapter: "Ep 2 — Hari 1: Rumor Lorong Kampus",
    bg: "assets/bg/Lorong_Kampus.jpg",
    char: "assets/char/alya_senyum.png",
    speaker: "{mc}",
    text: "Ayo, kita duduk barisan tengah aja.",
    next: "ep2_11"
  },
  ep2_t1_gombal_1: {
    chapter: "Ep 2 — Hari 1: Rumor Lorong Kampus",
    bg: "assets/bg/Lorong_Kampus.jpg",
    char: "assets/char/alya_salting.png",
    speaker: "Alya",
    text: "Apaan sih, ya dipake lah kalau hujan! Udah ayo masuk kelas sebelum dosen dateng!",
    next: "ep2_t1_gombal_2"
  },
  ep2_t1_gombal_2: {
    chapter: "Ep 2 — Hari 1: Rumor Lorong Kampus",
    bg: "assets/bg/Lorong_Kampus.jpg",
    char: "assets/char/alya_datar.png",
    speaker: "{mc}",
    text: "Haha, iya siap, jalan.",
    next: "ep2_11"
  },
  ep2_t1_bad_1: {
    chapter: "Ep 2 — Hari 1: Rumor Lorong Kampus",
    bg: "assets/bg/Lorong_Kampus.jpg",
    char: "assets/char/alya_datar.png",
    speaker: "Alya",
    text: "Oh... ya udah, lain kali nggak usah aku repot-repot nyuciin kalau gitu. Ayo masuk.",
    next: "ep2_t1_bad_2"
  },
  ep2_t1_bad_2: {
    chapter: "Ep 2 — Hari 1: Rumor Lorong Kampus",
    bg: "assets/bg/Lorong_Kampus.jpg",
    char: "assets/char/alya_ngambek.png",
    speaker: "{mc}",
    text: "Eh, bukan gitu maksudku, Al—aku ngehargain banget kok...",
    next: "ep2_11"
  },

  // --- HARI 1 — BABAK 2: DILEMA CLARISSA DI DEPAN PINTU KELAS ---
  ep2_11: {
    chapter: "Ep 2 — Hari 1: Pertanyaan di Depan Kelas",
    bg: "assets/bg/Lorong_Kampus.jpg",
    char: "assets/char/clarissa_senyum.png",
    speaker: "Clarissa",
    text: "Eh, {mc}! Pas banget belum masuk kelas! Boleh minta tolong cek relasi tabel ERD punyaku sebentar nggak? Lima menit lagi dikumpulin!",
    next: "ep2_12"
  },
  ep2_12: {
    chapter: "Ep 2 — Hari 1: Pertanyaan di Depan Kelas",
    bg: "assets/bg/Lorong_Kampus.jpg",
    char: "assets/char/clarissa_manja.png",
    speaker: "Clarissa",
    text: "Soalnya penjelasanmu kemarin gampang banget dipahamin. Boleh ya?",
    next: "ep2_13"
  },
  ep2_13: {
    chapter: "Ep 2 — Hari 1: Pertanyaan di Depan Kelas",
    bg: "assets/bg/Lorong_Kampus.jpg",
    char: "assets/char/alya_datar.png",
    speaker: "Alya",
    text: "Aku masuk duluan nyariin kursi buat kita ya, {mc}.",
    next: "ep2_trap2"
  },

  ep2_trap2: {
    chapter: "Ep 2 — Hari 1: Pertanyaan di Depan Kelas",
    bg: "assets/bg/Lorong_Kampus.jpg",
    char: "assets/char/alya_datar.png",
    speaker: "{mc} (Batin)",
    thought: true,
    text: "(Clarissa menyodorkan map lembar tugasnya, sementara Alya sudah memegang gagang pintu kelas.)",
    choices: [
      { text: "\"Oke, Ris, ayo ke bangku koridor ujung biar leluasa ngeceknya—Al, aku nyusul belakangan ya!\"", affection: -15, target: "ep2_t2_bad_1" },
      { text: "\"Boleh lihat sebentar di depan pintu ini aja ya, Ris? Tiga menit langsung aku masuk kelas bareng Alya.\"", affection: 0, target: "ep2_t2_dilemma_1" },
      { text: "\"Kirim foto halaman tabelnya ke chat aja ya, Ris, istirahat nanti aku koreksiin. Sekarang aku mau masuk kelas bareng Alya.\"", affection: 8, target: "ep2_t2_ok_1" }
    ]
  },
  ep2_t2_ok_1: {
    chapter: "Ep 2 — Hari 1: Pertanyaan di Depan Kelas",
    bg: "assets/bg/Lorong_Kampus.jpg",
    char: "assets/char/clarissa_senyum.png",
    speaker: "Clarissa",
    text: "Oke siap, {mc}! Nanti siang aku kirim ya, makasih!",
    next: "ep2_t2_ok_2"
  },
  ep2_t2_ok_2: {
    chapter: "Ep 2 — Hari 1: Pertanyaan di Depan Kelas",
    bg: "assets/bg/Lorong_Kampus.jpg",
    char: "assets/char/alya_senyum.png",
    speaker: "Alya",
    text: "Nggak enak sama Clarissa kalau ditunda?",
    next: "ep2_t2_ok_3"
  },
  ep2_t2_ok_3: {
    chapter: "Ep 2 — Hari 1: Pertanyaan di Depan Kelas",
    bg: "assets/bg/Lorong_Kampus.jpg",
    char: "assets/char/alya_senyum.png",
    speaker: "{mc}",
    text: "Nggak kok, batas waktunya memang istirahat siang nanti. Ayo masuk.",
    next: "ep2_22"
  },
  ep2_t2_dilemma_1: {
    chapter: "Ep 2 — Hari 1: Pertanyaan di Depan Kelas",
    bg: "assets/bg/Lorong_Kampus.jpg",
    char: "assets/char/clarissa_senyum.png",
    speaker: "Clarissa",
    text: "Makasih banyak, {mc}! Oh cuma salah arah panah kardinalitasnya ya, langsung paham!",
    next: "ep2_t2_dilemma_2"
  },
  ep2_t2_dilemma_2: {
    chapter: "Ep 2 — Hari 1: Pertanyaan di Depan Kelas",
    bg: "assets/bg/Lorong_Kampus.jpg",
    char: "assets/char/alya_datar.png",
    speaker: "{mc}",
    text: "Sama-sama, Ris. Aku masuk dulu ya!",
    next: "ep2_t2_dilemma_3"
  },
  ep2_t2_dilemma_3: {
    chapter: "Ep 2 — Hari 1: Pertanyaan di Depan Kelas",
    bg: "assets/bg/Lorong_Kampus.jpg",
    char: "assets/char/alya_datar.png",
    speaker: "Alya",
    text: "Cepet juga. Nih, kursimu di sebelahku.",
    next: "ep2_22"
  },
  ep2_t2_bad_1: {
    chapter: "Ep 2 — Hari 1: Pertanyaan di Depan Kelas",
    bg: "assets/bg/Lorong_Kampus.jpg",
    char: "assets/char/clarissa_senyum.png",
    speaker: "Clarissa",
    text: "Asik, makasih banget, {mc}! Yuk duduk di sana!",
    next: "ep2_t2_bad_2"
  },
  ep2_t2_bad_2: {
    chapter: "Ep 2 — Hari 1: Pertanyaan di Depan Kelas",
    bg: "assets/bg/Lorong_Kampus.jpg",
    char: "assets/char/alya_ngambek.png",
    speaker: "Alya",
    text: "Nggak usah buru-buru nyusul juga nggak apa-apa.",
    next: "ep2_t2_bad_3"
  },
  ep2_t2_bad_3: {
    chapter: "Ep 2 — Hari 1: Pertanyaan di Depan Kelas",
    bg: "assets/bg/Lorong_Kampus.jpg",
    char: "assets/char/alya_datar.png",
    speaker: "Narator",
    text: "Kamu baru masuk kelas sepuluh menit kemudian, dan Alya sudah meletakkan tasnya di kursi kosong di sampingnya agar tidak ditempati orang lain, namun ekspresinya dingin.",
    next: "ep2_22"
  },

  // --- HARI 1 — BABAK 3: ISTIRAHAT DI KANTIN & OBROLAN SOAL BATAS ---
  ep2_22: {
    chapter: "Ep 2 — Hari 1: Obrolan di Kantin",
    bg: "assets/bg/Kantin.jpg",
    char: "assets/char/alya_datar.png",
    speaker: "Narator",
    text: "Jam istirahat makan siang di kantin. Alya mengaduk es tehnya perlahan sambil sesekali melirik ponselmu.",
    next: "ep2_23"
  },
  ep2_23: {
    chapter: "Ep 2 — Hari 1: Obrolan di Kantin",
    bg: "assets/bg/Kantin.jpg",
    char: "assets/char/alya_datar.png",
    speaker: "Alya",
    text: "{mc}, aku perhatiin kamu tuh gampang banget ya dimintain tolong sama siapa aja di kampus.",
    next: "ep2_24"
  },
  ep2_24: {
    chapter: "Ep 2 — Hari 1: Obrolan di Kantin",
    bg: "assets/bg/Kantin.jpg",
    char: "assets/char/alya_canggung.png",
    speaker: "Alya",
    text: "Nggak salah sih bantu temen... cuma kadang orang lain suka salah nangkep dikiranya kamu ngasih perhatian khusus.",
    next: "ep2_trap3"
  },

  ep2_trap3: {
    chapter: "Ep 2 — Hari 1: Obrolan di Kantin",
    bg: "assets/bg/Kantin.jpg",
    char: "assets/char/alya_canggung.png",
    speaker: "{mc} (Batin)",
    thought: true,
    text: "(Alya menatap gelas di depannya dengan nada suara yang lebih pelan dari biasanya.)",
    choices: [
      { text: "\"Ramah ke semua orang sih iya, tapi yang bikin aku betah duduk lama cuma kamu, Al.\"", affection: -12, target: "ep2_t3_gombal_1" },
      { text: "\"Masukanmu bener juga, Al. Aku emang perlu lebih tegas ngasih batas biar nggak bikin salah paham—termasuk jaga kenyamananmu.\"", affection: 9, target: "ep2_t3_ok_1" },
      { text: "\"Ya masa temen minta tolong harus aku cuekin? Jangan terlalu dipikirin lah, Al.\"", affection: -15, target: "ep2_t3_bad_1" }
    ]
  },
  ep2_t3_ok_1: {
    chapter: "Ep 2 — Hari 1: Obrolan di Kantin",
    bg: "assets/bg/Kantin.jpg",
    char: "assets/char/alya_salting.png",
    speaker: "Alya",
    text: "B-bukan cuma soal kenyamananku kok... aku cuma nggak mau kamu dimanfaatin orang lain. Makasih udah mau dengerin.",
    next: "ep2_t3_ok_2"
  },
  ep2_t3_ok_2: {
    chapter: "Ep 2 — Hari 1: Obrolan di Kantin",
    bg: "assets/bg/Kantin.jpg",
    char: "assets/char/alya_senyum.png",
    speaker: "{mc}",
    text: "Justru enak punya partner yang berani negur jujur kayak kamu.",
    next: "ep2_32"
  },
  ep2_t3_gombal_1: {
    chapter: "Ep 2 — Hari 1: Obrolan di Kantin",
    bg: "assets/bg/Kantin.jpg",
    char: "assets/char/alya_ngambek.png",
    speaker: "Alya",
    text: "Nah, omongan manis kayak gitu tuh yang bikin orang gampang salah paham! Jangan dibiasain!",
    next: "ep2_t3_gombal_2"
  },
  ep2_t3_gombal_2: {
    chapter: "Ep 2 — Hari 1: Obrolan di Kantin",
    bg: "assets/bg/Kantin.jpg",
    char: "assets/char/alya_datar.png",
    speaker: "{mc}",
    text: "Iya, maaf, Al, aku tangkep maksudmu kok.",
    next: "ep2_32"
  },
  ep2_t3_bad_1: {
    chapter: "Ep 2 — Hari 1: Obrolan di Kantin",
    bg: "assets/bg/Kantin.jpg",
    char: "assets/char/alya_datar.png",
    speaker: "Alya",
    text: "Oh, ya udah. Anggap aja aku nggak ngomong apa-apa barusan.",
    next: "ep2_t3_bad_2"
  },
  ep2_t3_bad_2: {
    chapter: "Ep 2 — Hari 1: Obrolan di Kantin",
    bg: "assets/bg/Kantin.jpg",
    char: "assets/char/alya_lelah.png",
    speaker: "{mc}",
    text: "Aduh, malah jadi canggung gini suasananya...",
    next: "ep2_32"
  },

  // --- HARI 1 — BABAK 4: TAWARAN LOMBA ANALISIS SISTEM ---
  ep2_32: {
    chapter: "Ep 2 — Hari 1: Obrolan di Kantin",
    bg: "assets/bg/Kantin.jpg",
    char: "assets/char/alya_datar.png",
    speaker: "Alya",
    text: "Eh, ngomong-ngomong soal kuliah... tadi pagi Kak Damar dari himpunan ngajak aku gabung tim lomba Business Case tingkat nasional.",
    next: "ep2_33"
  },
  ep2_33: {
    chapter: "Ep 2 — Hari 1: Obrolan di Kantin",
    bg: "assets/bg/Kantin.jpg",
    char: "assets/char/alya_canggung.png",
    speaker: "Alya",
    text: "Menurutmu aku ambil nggak ya? Takutnya jadwal latihannya bentrok sama tugas semester ini.",
    next: "ep2_trap4"
  },

  ep2_trap4: {
    chapter: "Ep 2 — Hari 1: Obrolan di Kantin",
    bg: "assets/bg/Kantin.jpg",
    char: "assets/char/alya_canggung.png",
    speaker: "{mc} (Batin)",
    thought: true,
    text: "(Alya menatapku menunggu tanggapan sambil memegang brosur lomba di tangannya.)",
    choices: [
      { text: "\"Ambil aja, Al. Kemampuan analisismu udah terbukti—kalau butuh teman latihan presentasi, aku siap bantu.\"", affection: 8, target: "ep2_t4_ok_1" },
      { text: "\"Kalau pesertanya kamu, jurinya pasti langsung terpana sebelum kamu buka slide pertama.\"", affection: 3, target: "ep2_t4_gombal_1" },
      { text: "\"Mending nggak usah deh, Al, nanti tugas kuliah kita malah keteteran kalau kamu sibuk lomba.\"", affection: -15, target: "ep2_t4_bad_1" }
    ]
  },
  ep2_t4_ok_1: {
    chapter: "Ep 2 — Hari 1: Obrolan di Kantin",
    bg: "assets/bg/Kantin.jpg",
    char: "assets/char/alya_senyum.png",
    speaker: "Alya",
    text: "Serius? Oke deh, nanti sore aku konfirmasi ke Kak Damar kalau aku ikut!",
    next: "ep2_t4_ok_2"
  },
  ep2_t4_ok_2: {
    chapter: "Ep 2 — Hari 1: Obrolan di Kantin",
    bg: "assets/bg/Kantin.jpg",
    char: "assets/char/alya_senyum.png",
    speaker: "{mc}",
    text: "Mantap, kabarin aja kalau butuh partner sparring tanya jawab.",
    next: "ep2_42"
  },
  ep2_t4_gombal_1: {
    chapter: "Ep 2 — Hari 1: Obrolan di Kantin",
    bg: "assets/bg/Kantin.jpg",
    char: "assets/char/alya_salting.png",
    speaker: "Alya",
    text: "Juri lomba itu nilai data, bukan muka! Tapi ya udah, kayaknya bakal aku ambil.",
    next: "ep2_t4_gombal_2"
  },
  ep2_t4_gombal_2: {
    chapter: "Ep 2 — Hari 1: Obrolan di Kantin",
    bg: "assets/bg/Kantin.jpg",
    char: "assets/char/alya_senyum.png",
    speaker: "{mc}",
    text: "Nah gitu dong, gas aja!",
    next: "ep2_42"
  },
  ep2_t4_bad_1: {
    chapter: "Ep 2 — Hari 1: Obrolan di Kantin",
    bg: "assets/bg/Kantin.jpg",
    char: "assets/char/alya_ngambek.png",
    speaker: "Alya",
    text: "Aku nanya pendapatmu bukan buat dilarang. Manajemen waktuku selama ini nggak pernah berantakan kok.",
    next: "ep2_t4_bad_2"
  },
  ep2_t4_bad_2: {
    chapter: "Ep 2 — Hari 1: Obrolan di Kantin",
    bg: "assets/bg/Kantin.jpg",
    char: "assets/char/alya_datar.png",
    speaker: "{mc}",
    text: "Eh, maksudku biar kamu nggak kecapekan aja, Al...",
    next: "ep2_42"
  },

  // --- HARI 2 — BABAK 5: KAMIS SORE & PESAN SINGKAT TANPA KABAR ---
  ep2_42: {
    chapter: "Ep 2 — Hari 2: Janji Sore yang Tertunda",
    bg: "assets/bg/Kamar_Siang.jpg",
    speaker: "Narator",
    text: "Kamis pukul 17.15 sore. Kamu baru selesai membantu Kevin memperbaiki file presentasinya yang rusak di lab, dan baru sadar belum mengabari Alya.",
    next: "ep2_43"
  },
  ep2_43: {
    chapter: "Ep 2 — Hari 2: Janji Sore yang Tertunda",
    bg: "assets/bg/Kamar_Siang.jpg",
    speaker: "{mc}",
    text: "Astaga, udah jam lima lewat! Padahal tadi siang bilang mau pulang bareng jam setengah lima. Ada dua chat masuk dari Alya...",
    next: "ep2_44"
  },
  ep2_44: {
    chapter: "Ep 2 — Hari 2: Janji Sore yang Tertunda",
    bg: "assets/bg/Kamar_Siang.jpg",
    speaker: "Chat Alya (16.35)",
    text: "\"{mc}, jadi bareng ke gerbang depan nggak? Aku udah selesai kelas.\"",
    next: "ep2_45"
  },
  ep2_45: {
    chapter: "Ep 2 — Hari 2: Janji Sore yang Tertunda",
    bg: "assets/bg/Kamar_Siang.jpg",
    speaker: "Chat Alya (17.05)",
    text: "\"Oh masih sibuk ya. Nggak ada apa-apa kok, aku udah naik ojol duluan.\"",
    next: "ep2_trap5"
  },

  ep2_trap5: {
    chapter: "Ep 2 — Hari 2: Janji Sore yang Tertunda",
    bg: "assets/bg/Kamar_Siang.jpg",
    speaker: "{mc} (Batin)",
    thought: true,
    text: "(Dua pesan Alya berjarak tiga puluh menit, dan status terakhirnya terlihat satu menit lalu.)",
    choices: [
      { text: "Balas: \"Oke siap, Al! Hati-hati di jalan ya, kabarin kalau udah sampai kos.\"", affection: -15, target: "ep2_t5_bad_1" },
      { text: "Balas: \"Maaf banget, Al, tadi file Kevin error di lab dan aku salah karena nggak ngabarin. Kamu kesal aku bikin nunggu ya? Besok aku traktir kopi buat nebus.\"", affection: 9, target: "ep2_t5_ok_1" },
      { text: "Balas: \"Jangan pulang buru-buru dong, nanti soreku jadi sepi tanpa kamu.\"", affection: -12, target: "ep2_t5_gombal_1" }
    ]
  },
  ep2_t5_ok_1: {
    chapter: "Ep 2 — Hari 2: Janji Sore yang Tertunda",
    bg: "assets/bg/Kamar_Siang.jpg",
    speaker: "Chat Alya",
    text: "\"...Lain kali kalau ketahan kasih kabar singkat aja biar aku nggak nunggu di lobi. Ya udah, besok kopi di kafe biasa.\"",
    next: "ep2_t5_ok_2"
  },
  ep2_t5_ok_2: {
    chapter: "Ep 2 — Hari 2: Janji Sore yang Tertunda",
    bg: "assets/bg/Kamar_Siang.jpg",
    speaker: "{mc}",
    text: "Untung langsung minta maaf jujur. Besok nggak boleh telat ngabarin lagi.",
    next: "ep2_53"
  },
  ep2_t5_gombal_1: {
    chapter: "Ep 2 — Hari 2: Janji Sore yang Tertunda",
    bg: "assets/bg/Kamar_Siang.jpg",
    speaker: "Chat Alya",
    text: "\"Aku udah nunggu setengah jam tanpa kabar, nggak usah dibales bercanda gitu.\"",
    next: "ep2_t5_gombal_2"
  },
  ep2_t5_gombal_2: {
    chapter: "Ep 2 — Hari 2: Janji Sore yang Tertunda",
    bg: "assets/bg/Kamar_Siang.jpg",
    speaker: "{mc}",
    text: "Waduh, salah langkah banget ngirim kalimat barusan...",
    next: "ep2_53"
  },
  ep2_t5_bad_1: {
    chapter: "Ep 2 — Hari 2: Janji Sore yang Tertunda",
    bg: "assets/bg/Kamar_Siang.jpg",
    speaker: "Chat Alya",
    text: "\"Iya.\"",
    next: "ep2_t5_bad_2"
  },
  ep2_t5_bad_2: {
    chapter: "Ep 2 — Hari 2: Janji Sore yang Tertunda",
    bg: "assets/bg/Kamar_Siang.jpg",
    speaker: "{mc}",
    text: "Cuma dibales satu kata sama titik...",
    next: "ep2_53"
  },

  // --- HARI 3 — BABAK 6: JUMAT DI KAFE & PULPEN YANG DITEKAN KERAS ---
  ep2_53: {
    chapter: "Ep 2 — Hari 3: Suasana Panas di Kafe",
    bg: "assets/bg/Cafe.jpg",
    char: "assets/char/alya_datar.png",
    speaker: "Narator",
    text: "Jumat pukul 15.30 sore di kafe. Baru lima menit duduk, Clarissa melambai dari meja seberang lalu notifikasi chat-nya muncul di layar ponselmu yang tergeletak di meja.",
    next: "ep2_54"
  },
  ep2_54: {
    chapter: "Ep 2 — Hari 3: Suasana Panas di Kafe",
    bg: "assets/bg/Cafe.jpg",
    char: "assets/char/alya_ngambek.png",
    speaker: "Narator",
    text: "Alya melirik layar ponselmu sekilas, lalu menekan ujung pulpennya ke buku catatan sampai kertasnya nyaris berlubang.",
    next: "ep2_55"
  },
  ep2_55: {
    chapter: "Ep 2 — Hari 3: Suasana Panas di Kafe",
    bg: "assets/bg/Cafe.jpg",
    char: "assets/char/alya_ngambek.png",
    speaker: "Alya",
    text: "Bales aja dulu chat-nya. Aku gpp kok, lagi nyatet poin rapat lomba aja.",
    next: "ep2_trap6"
  },

  ep2_trap6: {
    chapter: "Ep 2 — Hari 3: Suasana Panas di Kafe",
    bg: "assets/bg/Cafe.jpg",
    char: "assets/char/alya_ngambek.png",
    speaker: "{mc} (Batin)",
    thought: true,
    text: "(Buku catatan Alya tergores bekas tekanan pulpen yang dalam dan rahangnya tampak mengeras.)",
    choices: [
      { text: "\"Suasana kafe langsung berasa mendung kalau muka kamu ditekuk gitu, Al.\"", affection: -15, target: "ep2_t6_gombal_1" },
      { text: "\"Beneran nggak apa-apa? Syukurlah, kirain kamu marah gara-gara chat Clarissa barusan.\"", affection: -15, target: "ep2_t6_bad_1" },
      { text: "\"Al, kelihatan banget kamu lagi nggak nyaman. Chat itu cuma nanya info kelas, dan sekarang aku taruh HP di tas biar fokus ngobrol sama kamu.\"", affection: 9, target: "ep2_t6_ok_1" }
    ]
  },
  ep2_t6_ok_1: {
    chapter: "Ep 2 — Hari 3: Suasana Panas di Kafe",
    bg: "assets/bg/Cafe.jpg",
    char: "assets/char/alya_kaget.png",
    speaker: "Alya",
    text: "...Nggak perlu sampai dimasukin tas juga kali, {mc}. Aku cuma agak sensitif aja kalau orang lain gampang nyela waktu kita.",
    next: "ep2_t6_ok_2"
  },
  ep2_t6_ok_2: {
    chapter: "Ep 2 — Hari 3: Suasana Panas di Kafe",
    bg: "assets/bg/Cafe.jpg",
    char: "assets/char/alya_senyum.png",
    speaker: "{mc}",
    text: "Justru itu cara paling gampang biar nggak ada gangguan. Ayo cerita soal rapat lombamu tadi.",
    next: "ep2_64"
  },
  ep2_t6_gombal_1: {
    chapter: "Ep 2 — Hari 3: Suasana Panas di Kafe",
    bg: "assets/bg/Cafe.jpg",
    char: "assets/char/alya_ngambek.png",
    speaker: "Alya",
    text: "Nggak usah nyalahin ekspresi mukaku! Kalau mau main HP ya main aja!",
    next: "ep2_t6_gombal_2"
  },
  ep2_t6_gombal_2: {
    chapter: "Ep 2 — Hari 3: Suasana Panas di Kafe",
    bg: "assets/bg/Cafe.jpg",
    char: "assets/char/alya_datar.png",
    speaker: "{mc}",
    text: "Maaf, Al, aku silent HP-ku sekarang kok.",
    next: "ep2_64"
  },
  ep2_t6_bad_1: {
    chapter: "Ep 2 — Hari 3: Suasana Panas di Kafe",
    bg: "assets/bg/Cafe.jpg",
    char: "assets/char/alya_ngambek.png",
    speaker: "Alya",
    text: "Siapa juga yang marah soal Clarissa? Nggak usah ge-er.",
    next: "ep2_t6_bad_2"
  },
  ep2_t6_bad_2: {
    chapter: "Ep 2 — Hari 3: Suasana Panas di Kafe",
    bg: "assets/bg/Cafe.jpg",
    char: "assets/char/alya_datar.png",
    speaker: "{mc}",
    text: "Aduh, makin salah ngomong...",
    next: "ep2_64"
  },

  // --- HARI 3 — BABAK 7: SUASANA MENCAIR DI MEJA KAFE ---
  ep2_64: {
    chapter: "Ep 2 — Hari 3: Suasana Panas di Kafe",
    bg: "assets/bg/Cafe.jpg",
    char: "assets/char/alya_senyum.png",
    speaker: "Alya",
    text: "Eh, aku perhatiin dari minggu lalu tiap ke sini pesananmu selalu Americano dingin tanpa gula.",
    next: "ep2_65"
  },
  ep2_65: {
    chapter: "Ep 2 — Hari 3: Suasana Panas di Kafe",
    bg: "assets/bg/Cafe.jpg",
    char: "assets/char/alya_senyum.png",
    speaker: "Alya",
    text: "Nggak bosen apa minum yang pahit terus tiap ketemu?",
    next: "ep2_trap7"
  },

  ep2_trap7: {
    chapter: "Ep 2 — Hari 3: Suasana Panas di Kafe",
    bg: "assets/bg/Cafe.jpg",
    char: "assets/char/alya_senyum.png",
    speaker: "{mc} (Batin)",
    thought: true,
    text: "(Alya menopang dagu dengan satu tangan sambil tersenyum tipis melihat gelas kopiku.)",
    choices: [
      { text: "\"Soalnya kalau udah nemu rasa yang pas, aku nggak gampang bosen. Kamu sendiri kenapa selalu matcha?\"", affection: 8, target: "ep2_t7_ok_1" },
      { text: "\"Pahit kopinya langsung ilang tiap ngeliat kamu senyum di depanku, Al.\"", affection: 3, target: "ep2_t7_gombal_1" },
      { text: "\"Biar cepet aja pesennya, males baca menu lama-lama kayak kamu.\"", affection: -15, target: "ep2_t7_bad_1" }
    ]
  },
  ep2_t7_ok_1: {
    chapter: "Ep 2 — Hari 3: Suasana Panas di Kafe",
    bg: "assets/bg/Cafe.jpg",
    char: "assets/char/alya_senyum.png",
    speaker: "Alya",
    text: "Soalnya matcha tuh bikin kepala adem habis mikir diagram seharian. Kapan-kapan cobain deh!",
    next: "ep2_t7_ok_2"
  },
  ep2_t7_ok_2: {
    chapter: "Ep 2 — Hari 3: Suasana Panas di Kafe",
    bg: "assets/bg/Cafe.jpg",
    char: "assets/char/alya_senyum.png",
    speaker: "{mc}",
    text: "Boleh, besok-besok aku coba pesen yang sama kayak punyamu.",
    next: "ep2_74"
  },
  ep2_t7_gombal_1: {
    chapter: "Ep 2 — Hari 3: Suasana Panas di Kafe",
    bg: "assets/bg/Cafe.jpg",
    char: "assets/char/alya_salting.png",
    speaker: "Alya",
    text: "Klisé banget sih kalimatnya! Tapi lumayan bikin mood-ku balik.",
    next: "ep2_t7_gombal_2"
  },
  ep2_t7_gombal_2: {
    chapter: "Ep 2 — Hari 3: Suasana Panas di Kafe",
    bg: "assets/bg/Cafe.jpg",
    char: "assets/char/alya_senyum.png",
    speaker: "{mc}",
    text: "Yang penting udah nggak ditekuk lagi mukanya.",
    next: "ep2_74"
  },
  ep2_t7_bad_1: {
    chapter: "Ep 2 — Hari 3: Suasana Panas di Kafe",
    bg: "assets/bg/Cafe.jpg",
    char: "assets/char/alya_ngambek.png",
    speaker: "Alya",
    text: "Aku milih menu teliti biar nggak nyesel, bukan lama!",
    next: "ep2_t7_bad_2"
  },
  ep2_t7_bad_2: {
    chapter: "Ep 2 — Hari 3: Suasana Panas di Kafe",
    bg: "assets/bg/Cafe.jpg",
    char: "assets/char/alya_datar.png",
    speaker: "{mc}",
    text: "Haha iya, becanda doang, Al.",
    next: "ep2_74"
  },

  // --- HARI 3 — BABAK 8: AJAKAN MALAM MINGGU TANPA TUGAS ---
  ep2_74: {
    chapter: "Ep 2 — Hari 3: Rencana Malam Minggu",
    bg: "assets/bg/Cafe.jpg",
    char: "assets/char/alya_senyum.png",
    speaker: "{mc}",
    text: "Eh, Al, dari minggu lalu kita ketemunya bahas tugas sama revisi terus. Besok Sabtu malam jalan yuk, murni santai tanpa bawa laptop.",
    next: "ep2_75"
  },
  ep2_75: {
    chapter: "Ep 2 — Hari 3: Rencana Malam Minggu",
    bg: "assets/bg/Cafe.jpg",
    char: "assets/char/alya_salting.png",
    speaker: "Alya",
    text: "M-malam minggu? Boleh sih... emangnya kamu udah kepikiran mau ke mana?",
    next: "ep2_trap8"
  },

  ep2_trap8: {
    chapter: "Ep 2 — Hari 3: Rencana Malam Minggu",
    bg: "assets/bg/Cafe.jpg",
    char: "assets/char/alya_salting.png",
    speaker: "{mc} (Batin)",
    thought: true,
    text: "(Alya merapikan bukunya ke dalam tas sambil menatapku menunggu kepastian.)",
    choices: [
      { text: "\"Terserah kamu aja penginnya ke mana, nanti aku tinggal ngikut.\"", affection: -15, target: "ep2_t8_bad_1" },
      { text: "\"Ke pameran buku sama kuliner malam di dekat pusat kota jam tujuh besok, habis itu cari makan hangat. Gimana?\"", affection: 9, target: "ep2_t8_ok_1" },
      { text: "\"Ke mana aja bebas, yang penting duduknya sebelahan sama kamu.\"", affection: -10, target: "ep2_t8_gombal_1" }
    ]
  },
  ep2_t8_ok_1: {
    chapter: "Ep 2 — Hari 3: Rencana Malam Minggu",
    bg: "assets/bg/Cafe.jpg",
    char: "assets/char/alya_senyum.png",
    speaker: "Alya",
    text: "Pameran buku? Wah, aku udah lama pengin ke sana! Oke, jam tujuh besok jemput di depan kos ya!",
    next: "ep2_t8_ok_2"
  },
  ep2_t8_ok_2: {
    chapter: "Ep 2 — Hari 3: Rencana Malam Minggu",
    bg: "assets/bg/Cafe.jpg",
    char: "assets/char/alya_senyum.png",
    speaker: "{mc}",
    text: "Deal! Besok aku jemput tepat jam tujuh.",
    next: "ep2_84"
  },
  ep2_t8_gombal_1: {
    chapter: "Ep 2 — Hari 3: Rencana Malam Minggu",
    bg: "assets/bg/Cafe.jpg",
    char: "assets/char/alya_datar.png",
    speaker: "Alya",
    text: "Kalau nggak ada tujuan jelas malah muter-muter di jalan doang. Ya udah besok kabarin aja jadinya ke mana.",
    next: "ep2_t8_gombal_2"
  },
  ep2_t8_gombal_2: {
    chapter: "Ep 2 — Hari 3: Rencana Malam Minggu",
    bg: "assets/bg/Cafe.jpg",
    char: "assets/char/alya_canggung.png",
    speaker: "{mc}",
    text: "Ke pameran buku di pusat kota aja, Al. Jam tujuh besok ya!",
    next: "ep2_84"
  },
  ep2_t8_bad_1: {
    chapter: "Ep 2 — Hari 3: Rencana Malam Minggu",
    bg: "assets/bg/Cafe.jpg",
    char: "assets/char/alya_ngambek.png",
    speaker: "Alya",
    text: "Yang ngajak kan kamu, masa aku yang disuruh mikir tempatnya? Nggak jelas ah.",
    next: "ep2_t8_bad_2"
  },
  ep2_t8_bad_2: {
    chapter: "Ep 2 — Hari 3: Rencana Malam Minggu",
    bg: "assets/bg/Cafe.jpg",
    char: "assets/char/alya_datar.png",
    speaker: "{mc}",
    text: "Eh, ke pameran buku pusat kota maksudku! Besok jam tujuh ya!",
    next: "ep2_84"
  },

  // --- HARI 4 — BABAK 9: SABTU SIANG & JEBAKAN "GPP BATALIN AJA" ---
  ep2_84: {
    chapter: "Ep 2 — Hari 4: Ujian Malam Minggu",
    bg: "assets/bg/Kamar_Siang.jpg",
    speaker: "Narator",
    text: "Sabtu pukul 14.00 siang. Kevin ramai mengajak nongkrong di grup kelas, dan Clarissa ikut menandai namamu.",
    next: "ep2_85"
  },
  ep2_85: {
    chapter: "Ep 2 — Hari 4: Ujian Malam Minggu",
    bg: "assets/bg/Kamar_Siang.jpg",
    speaker: "Chat Clarissa (Grup)",
    text: "\"@{mc} ikut nongkrong ke mall nggak nanti sore? Anak-anak butuh yang ngerti rute nih!\"",
    next: "ep2_86"
  },
  ep2_86: {
    chapter: "Ep 2 — Hari 4: Ujian Malam Minggu",
    bg: "assets/bg/Kamar_Siang.jpg",
    speaker: "Chat Alya",
    text: "\"Anak-anak pada ngajak jalan sore ini. Kalau kamu mau ikut mereka, gpp kok, jadwal kita malem ini batalin aja.\"",
    next: "ep2_trap9"
  },

  ep2_trap9: {
    chapter: "Ep 2 — Hari 4: Ujian Malam Minggu",
    bg: "assets/bg/Kamar_Siang.jpg",
    speaker: "{mc} (Batin)",
    thought: true,
    text: "(Chat pribadi dari Alya masuk dua menit setelah nama saya ditandai di grup kelas.)",
    choices: [
      { text: "Balas: \"Serius nggak apa-apa, Al? Ya udah jadwal kita geser minggu depan aja ya biar aku bisa nemenin anak-anak.\"", affection: -20, target: "ep2_t9_bad_1" },
      { text: "Balas: \"Nggak bakal aku batalin, Al. Malam minggu ini udah aku kosongin khusus buat janji kita berdua.\"", affection: 9, target: "ep2_t9_ok_1" },
      { text: "Balas: \"Mana mungkin aku milih mereka kalau bidadarinya udah nungguin aku malam ini.\"", affection: -12, target: "ep2_t9_gombal_1" }
    ]
  },
  ep2_t9_ok_1: {
    chapter: "Ep 2 — Hari 4: Ujian Malam Minggu",
    bg: "assets/bg/Kamar_Siang.jpg",
    speaker: "Chat Alya",
    text: "\"...Oke, aku pegang omonganmu. Sampai ketemu jam tujuh nanti.\"",
    next: "ep2_t9_ok_2"
  },
  ep2_t9_ok_2: {
    chapter: "Ep 2 — Hari 4: Ujian Malam Minggu",
    bg: "assets/bg/Kamar_Siang.jpg",
    speaker: "{mc}",
    text: "Beres. Langsung tolak ajakan grup biar jelas.",
    next: "ep2_94"
  },
  ep2_t9_gombal_1: {
    chapter: "Ep 2 — Hari 4: Ujian Malam Minggu",
    bg: "assets/bg/Kamar_Siang.jpg",
    speaker: "Chat Alya",
    text: "\"Nggak usah pakai panggilan aneh-aneh gitu. Pokoknya jam tujuh jangan telat.\"",
    next: "ep2_t9_gombal_2"
  },
  ep2_t9_gombal_2: {
    chapter: "Ep 2 — Hari 4: Ujian Malam Minggu",
    bg: "assets/bg/Kamar_Siang.jpg",
    speaker: "{mc}",
    text: "Aman, yang penting tetap jadi jalan.",
    next: "ep2_94"
  },
  ep2_t9_bad_1: {
    chapter: "Ep 2 — Hari 4: Ujian Malam Minggu",
    bg: "assets/bg/Kamar_Siang.jpg",
    speaker: "Chat Alya",
    text: "\"Oke.\"",
    next: "ep2_t9_bad_2"
  },
  ep2_t9_bad_2: {
    chapter: "Ep 2 — Hari 4: Ujian Malam Minggu",
    bg: "assets/bg/Kamar_Siang.jpg",
    speaker: "Narator",
    text: "Setelah membalas satu kata itu, Alya tidak lagi membalas pesanmu sepanjang minggu dan kembali bersikap dingin seperti hari pertama kuliah.",
    next: "ending_ep2_gpp"
  },

  // --- HARI 4 — BABAK 10: SABTU MALAM & PENUTUPAN JALAN MENUJU KOS ---
  ep2_94: {
    chapter: "Ep 2 — Hari 4: Malam Minggu di Perjalanan",
    bg: "assets/bg/Kamar_Siang.jpg",
    speaker: "Narator",
    text: "Sabtu pukul 18.45 malam. Di tengah perjalanan menuju kos Alya, jalan utama mendadak ditutup karena ada perbaikan saluran air.",
    next: "ep2_95"
  },
  ep2_95: {
    chapter: "Ep 2 — Hari 4: Malam Minggu di Perjalanan",
    bg: "assets/bg/Kamar_Siang.jpg",
    speaker: "{mc}",
    text: "Waduh, harus muter lewat jalan belakang ini. Estimasi sampai kos Alya bakal mundur sekitar lima belas menit...",
    next: "ep2_trap10"
  },

  ep2_trap10: {
    chapter: "Ep 2 — Hari 4: Malam Minggu di Perjalanan",
    bg: "assets/bg/Kamar_Siang.jpg",
    speaker: "{mc} (Batin)",
    thought: true,
    text: "(Jam di dashboard motor menunjukkan pukul 18.47 sementara jalur alternatif mulai padat.)",
    choices: [
      { text: "Kirim chat cepat: \"Al, jalan utama ditutup ada perbaikan, aku muter lewat jalan belakang—kemungkinan telat 15 menit. Maaf banget ya!\"", affection: 8, target: "ep2_t10_ok_1" },
      { text: "Kirim chat: \"Macetnya parah, tapi demi ketemu kamu motor pun serasa terbang.\"", affection: 2, target: "ep2_t10_gombal_1" },
      { text: "Tidak kirim pesan supaya fokus nyetir dan langsung minta maaf pas sampai aja.", affection: -15, target: "ep2_t10_bad_1" }
    ]
  },
  ep2_t10_ok_1: {
    chapter: "Ep 2 — Hari 4: Malam Minggu di Perjalanan",
    bg: "assets/bg/Kamar_Siang.jpg",
    speaker: "Chat Alya",
    text: "\"Oke, hati-hati di jalan, nggak usah ngebut. Aku tunggu di ruang tamu dulu.\"",
    next: "ep2_t10_ok_2"
  },
  ep2_t10_ok_2: {
    chapter: "Ep 2 — Hari 4: Malam Minggu di Perjalanan",
    bg: "assets/bg/Kamar_Siang.jpg",
    speaker: "{mc}",
    text: "Syukurlah dia nggak nunggu di luar kedinginan.",
    next: "ep2_104"
  },
  ep2_t10_gombal_1: {
    chapter: "Ep 2 — Hari 4: Malam Minggu di Perjalanan",
    bg: "assets/bg/Kamar_Siang.jpg",
    speaker: "Chat Alya",
    text: "\"Nggak usah ngebut, hati-hati di jalan.\"",
    next: "ep2_t10_gombal_2"
  },
  ep2_t10_gombal_2: {
    chapter: "Ep 2 — Hari 4: Malam Minggu di Perjalanan",
    bg: "assets/bg/Kamar_Siang.jpg",
    speaker: "{mc}",
    text: "Gas pelan tapi pasti.",
    next: "ep2_104"
  },
  ep2_t10_bad_1: {
    chapter: "Ep 2 — Hari 4: Malam Minggu di Perjalanan",
    bg: "assets/bg/Kamar_Siang.jpg",
    speaker: "Narator",
    text: "Kamu memilih terus melaju tanpa memberi kabar hingga tiba pukul 19.18.",
    next: "ep2_t10_bad_2"
  },
  ep2_t10_bad_2: {
    chapter: "Ep 2 — Hari 4: Malam Minggu di Perjalanan",
    bg: "assets/bg/Kamar_Siang.jpg",
    speaker: "{mc}",
    text: "Akhirnya sampai juga depan gerbang kos Alya.",
    next: "ep2_104"
  },

  // --- HARI 4 — BABAK 11: TIBA TELAT DI DEPAN KOS ALYA ---
  ep2_104: {
    chapter: "Ep 2 — Hari 4: Depan Gerbang Kos",
    bg: "assets/bg/Lorong_Kampus.jpg",
    char: "assets/char/alya_ngambek.png",
    speaker: "Narator",
    text: "Pukul 19.18 malam. Alya berdiri di teras depan kos mengenakan jaket rajut krem, menatap jam tangannya.",
    next: "ep2_105"
  },
  ep2_105: {
    chapter: "Ep 2 — Hari 4: Depan Gerbang Kos",
    bg: "assets/bg/Lorong_Kampus.jpg",
    char: "assets/char/alya_ngambek.png",
    speaker: "Alya",
    text: "Telat delapan belas menit dari janji awal, {mc}.",
    next: "ep2_trap11"
  },

  ep2_trap11: {
    chapter: "Ep 2 — Hari 4: Depan Gerbang Kos",
    bg: "assets/bg/Lorong_Kampus.jpg",
    char: "assets/char/alya_ngambek.png",
    speaker: "{mc} (Batin)",
    thought: true,
    text: "(Angin malam cukup dingin dan Alya melipat kedua tangannya di depan dada.)",
    choices: [
      { text: "\"Maaf telat, Al—tapi lihat kamu dandan rapi gini rasanya macet tadi langsung ilang.\"", affection: -15, target: "ep2_t11_gombal_1" },
      { text: "\"Namanya juga malam minggu, Al, wajarlah jalanan macet di mana-mana.\"", affection: -15, target: "ep2_t11_bad_1" },
      { text: "\"Maaf banget bikin kamu nunggu, Al. Ini aku bawain teh hangat botol biar kamu nggak kedinginan di jalan.\"", affection: 9, target: "ep2_t11_ok_1" }
    ]
  },
  ep2_t11_ok_1: {
    chapter: "Ep 2 — Hari 4: Depan Gerbang Kos",
    bg: "assets/bg/Lorong_Kampus.jpg",
    char: "assets/char/alya_salting.png",
    speaker: "Alya",
    text: "Sempet-sempetnya mampir beli minuman hangat... ya udah, dimaafin. Makasih, {mc}.",
    next: "ep2_t11_ok_2"
  },
  ep2_t11_ok_2: {
    chapter: "Ep 2 — Hari 4: Depan Gerbang Kos",
    bg: "assets/bg/Lorong_Kampus.jpg",
    char: "assets/char/alya_senyum.png",
    speaker: "{mc}",
    text: "Nih helm-nya, yuk berangkat ke pameran buku.",
    next: "ep2_115"
  },
  ep2_t11_gombal_1: {
    chapter: "Ep 2 — Hari 4: Depan Gerbang Kos",
    bg: "assets/bg/Lorong_Kampus.jpg",
    char: "assets/char/alya_ngambek.png",
    speaker: "Alya",
    text: "Nggak usah nutupin telat pakai gombal! Cepetan jalan keburu acaranya tutup!",
    next: "ep2_t11_gombal_2"
  },
  ep2_t11_gombal_2: {
    chapter: "Ep 2 — Hari 4: Depan Gerbang Kos",
    bg: "assets/bg/Lorong_Kampus.jpg",
    char: "assets/char/alya_datar.png",
    speaker: "{mc}",
    text: "Iya, maaf, Al. Yuk naik.",
    next: "ep2_115"
  },
  ep2_t11_bad_1: {
    chapter: "Ep 2 — Hari 4: Depan Gerbang Kos",
    bg: "assets/bg/Lorong_Kampus.jpg",
    char: "assets/char/alya_ngambek.png",
    speaker: "Alya",
    text: "Kalau tahu malam minggu macet harusnya berangkat lebih awal, bukan nyalahin jalanan.",
    next: "ep2_t11_bad_2"
  },
  ep2_t11_bad_2: {
    chapter: "Ep 2 — Hari 4: Depan Gerbang Kos",
    bg: "assets/bg/Lorong_Kampus.jpg",
    char: "assets/char/alya_datar.png",
    speaker: "{mc}",
    text: "Iya, salahku, Al. Ayo berangkat sekarang.",
    next: "ep2_115"
  },

  // --- HARI 4 — BABAK 12: KAFE BUKU & OBROLAN SANTAI ---
  ep2_115: {
    chapter: "Ep 2 — Hari 4: Sudut Kafe Buku",
    bg: "assets/bg/Cafe.jpg",
    char: "assets/char/alya_senyum.png",
    speaker: "Narator",
    text: "Setelah berkeliling pameran buku, kalian duduk di kafe lantai dua sambil memesan makan malam.",
    next: "ep2_116"
  },
  ep2_116: {
    chapter: "Ep 2 — Hari 4: Sudut Kafe Buku",
    bg: "assets/bg/Cafe.jpg",
    char: "assets/char/alya_senyum.png",
    speaker: "Alya",
    text: "Nih, aku nemu buku referensi studi kasus bisnis yang dari bulan lalu aku cari! Tapi harganya lumayan juga sih...",
    next: "ep2_trap12"
  },

  ep2_trap12: {
    chapter: "Ep 2 — Hari 4: Sudut Kafe Buku",
    bg: "assets/bg/Cafe.jpg",
    char: "assets/char/alya_senyum.png",
    speaker: "{mc} (Batin)",
    thought: true,
    text: "(Alya membolak-balik daftar isi buku tersebut dengan mata berbinar sambil melirik label harga di sampul belakang.)",
    choices: [
      { text: "\"Beli aja, Al, nanti kalau kamu udah jadi analis sukses jangan lupa traktir aku balik.\"", affection: 3, target: "ep2_t12_gombal_1" },
      { text: "\"Buku tebel gitu paling ujung-ujungnya cuma jadi pajangan rak kos.\"", affection: -15, target: "ep2_t12_bad_1" },
      { text: "\"Kalau isinya kepake banget buat lombamu, ambil aja—aku bantu patungan setengah ya biar bisa dipelajari bareng.\"", affection: 8, target: "ep2_t12_ok_1" }
    ]
  },
  ep2_t12_ok_1: {
    chapter: "Ep 2 — Hari 4: Sudut Kafe Buku",
    bg: "assets/bg/Cafe.jpg",
    char: "assets/char/alya_salting.png",
    speaker: "Alya",
    text: "Eh, beneran patungan? Ya udah nanti kita gantian baca per bab ya!",
    next: "ep2_t12_ok_2"
  },
  ep2_t12_ok_2: {
    chapter: "Ep 2 — Hari 4: Sudut Kafe Buku",
    bg: "assets/bg/Cafe.jpg",
    char: "assets/char/alya_senyum.png",
    speaker: "{mc}",
    text: "Siap, kamu dulu yang baca minggu ini.",
    next: "ep2_122"
  },
  ep2_t12_gombal_1: {
    chapter: "Ep 2 — Hari 4: Sudut Kafe Buku",
    bg: "assets/bg/Cafe.jpg",
    char: "assets/char/alya_senyum.png",
    speaker: "Alya",
    text: "Aamiin! Oke deh aku ambil bukunya!",
    next: "ep2_t12_gombal_2"
  },
  ep2_t12_gombal_2: {
    chapter: "Ep 2 — Hari 4: Sudut Kafe Buku",
    bg: "assets/bg/Cafe.jpg",
    char: "assets/char/alya_senyum.png",
    speaker: "{mc}",
    text: "Mantap, investasi ilmu tuh.",
    next: "ep2_122"
  },
  ep2_t12_bad_1: {
    chapter: "Ep 2 — Hari 4: Sudut Kafe Buku",
    bg: "assets/bg/Cafe.jpg",
    char: "assets/char/alya_ngambek.png",
    speaker: "Alya",
    text: "Aku kalau beli buku selalu aku baca sampai habis ya, nggak kayak kamu.",
    next: "ep2_t12_bad_2"
  },
  ep2_t12_bad_2: {
    chapter: "Ep 2 — Hari 4: Sudut Kafe Buku",
    bg: "assets/bg/Cafe.jpg",
    char: "assets/char/alya_datar.png",
    speaker: "{mc}",
    text: "Haha iya percaya kok, Al.",
    next: "ep2_122"
  },

  // --- HARI 4 — BABAK 13: KERAGUAN ALYA SOAL LOMBA & KAK DAMAR ---
  ep2_122: {
    chapter: "Ep 2 — Hari 4: Sudut Kafe Buku",
    bg: "assets/bg/Cafe.jpg",
    char: "assets/char/alya_lelah.png",
    speaker: "Alya",
    text: "Jujur... besok pagi aku mulai latihan perdana sama timnya Kak Damar, dan aku agak minder karena anggotanya senior semua.",
    next: "ep2_123"
  },
  ep2_123: {
    chapter: "Ep 2 — Hari 4: Sudut Kafe Buku",
    bg: "assets/bg/Cafe.jpg",
    char: "assets/char/alya_canggung.png",
    speaker: "Alya",
    text: "Terus aku juga kepikiran... kalau jadwal latihanku padet, kamu nggak bakal ngerasa dijauhin kan?",
    next: "ep2_trap13"
  },

  ep2_trap13: {
    chapter: "Ep 2 — Hari 4: Sudut Kafe Buku",
    bg: "assets/bg/Cafe.jpg",
    char: "assets/char/alya_canggung.png",
    speaker: "{mc} (Batin)",
    thought: true,
    text: "(Alya menggenggam cangkirnya dengan kedua tangan sambil menatap meja.)",
    choices: [
      { text: "\"Nggak usah ikut lomba juga di mataku kamu udah juara satu kok, Al.\"", affection: -12, target: "ep2_t13_gombal_1" },
      { text: "\"Fokus aja kejar peluangmu, Al. Aku bangga kamu berani maju, dan aku nggak bakal minder atau nuntut—kalau capek latihan, kabarin aja.\"", affection: 9, target: "ep2_t13_ok_1" },
      { text: "\"Ya kalau kamu ragu sama kemampuanmu sendiri, mending mundur sebelum mulai daripada malu.\"", affection: -15, target: "ep2_t13_bad_1" }
    ]
  },
  ep2_t13_ok_1: {
    chapter: "Ep 2 — Hari 4: Sudut Kafe Buku",
    bg: "assets/bg/Cafe.jpg",
    char: "assets/char/alya_salting.png",
    speaker: "Alya",
    text: "Denger kamu ngomong gitu bikin bebanku langsung ringan banget... makasih selalu dukung langkahku, {mc}.",
    next: "ep2_t13_ok_2"
  },
  ep2_t13_ok_2: {
    chapter: "Ep 2 — Hari 4: Sudut Kafe Buku",
    bg: "assets/bg/Cafe.jpg",
    char: "assets/char/alya_senyum.png",
    speaker: "{mc}",
    text: "Semangat buat latihan besok pagi. Yuk pulang keburu makin malem.",
    next: "ep2_129"
  },
  ep2_t13_gombal_1: {
    chapter: "Ep 2 — Hari 4: Sudut Kafe Buku",
    bg: "assets/bg/Cafe.jpg",
    char: "assets/char/alya_datar.png",
    speaker: "Alya",
    text: "Aku lagi butuh masukan beneran, bukan rayuan...",
    next: "ep2_t13_gombal_2"
  },
  ep2_t13_gombal_2: {
    chapter: "Ep 2 — Hari 4: Sudut Kafe Buku",
    bg: "assets/bg/Cafe.jpg",
    char: "assets/char/alya_canggung.png",
    speaker: "{mc}",
    text: "Maaf, Al, maksudku maju terus aja, aku dukung penuh. Yuk pulang.",
    next: "ep2_129"
  },
  ep2_t13_bad_1: {
    chapter: "Ep 2 — Hari 4: Sudut Kafe Buku",
    bg: "assets/bg/Cafe.jpg",
    char: "assets/char/alya_ngambek.png",
    speaker: "Alya",
    text: "Nggak nyangka kamu bakal ngomong sepesimis itu. Udah yuk pulang.",
    next: "ep2_t13_bad_2"
  },
  ep2_t13_bad_2: {
    chapter: "Ep 2 — Hari 4: Sudut Kafe Buku",
    bg: "assets/bg/Cafe.jpg",
    char: "assets/char/alya_datar.png",
    speaker: "{mc}",
    text: "Aduh, keceplosan banget barusan...",
    next: "ep2_129"
  },

  // --- HARI 4 — BABAK 14: KLIMAKS DEPAN GERBANG KOS ---
  ep2_129: {
    chapter: "Ep 2 — Hari 4: Kejelasan Malam Minggu",
    bg: "assets/bg/Lorong_Kampus.jpg",
    char: "assets/char/alya_salting.png",
    speaker: "Narator",
    text: "Pukul 21.30 malam di depan gerbang kos Alya. Suasana jalan sudah sepi.",
    next: "ep2_130"
  },
  ep2_130: {
    chapter: "Ep 2 — Hari 4: Kejelasan Malam Minggu",
    bg: "assets/bg/Lorong_Kampus.jpg",
    char: "assets/char/alya_canggung.png",
    speaker: "Alya",
    text: "Makasih buat malam ini, {mc}. Beneran seru banget jalan tanpa mikirin tugas sama sekali.",
    next: "ep2_131"
  },
  ep2_131: {
    chapter: "Ep 2 — Hari 4: Kejelasan Malam Minggu",
    bg: "assets/bg/Lorong_Kampus.jpg",
    char: "assets/char/alya_salting.png",
    speaker: "Alya",
    text: "Cuma... aku nggak mau nebak-nebak lagi. Kita jalan berdua malam minggu ini, sebenarnya statusku di matamu apa?",
    next: "ep2_trap14"
  },

  ep2_trap14: {
    chapter: "Ep 2 — Hari 4: Kejelasan Malam Minggu",
    bg: "assets/bg/Lorong_Kampus.jpg",
    char: "assets/char/alya_salting.png",
    speaker: "{mc} (Batin)",
    thought: true,
    text: "(Alya berdiri tepat di depan gerbang kosnya, menatapku tanpa mengalihkan pandangan.)",
    choices: [
      { text: "\"Kamu itu alasan kenapa malam mingguku nggak pernah sepi lagi, Al.\"", affection: -15, target: "ending_gombal_fatal_ep2" },
      { text: "\"Kamu partner terbaik sekaligus teman paling nyambung di kampus, Al.\"", affection: -15, target: "ending_ep2_temen" },
      { text: "\"Bukan sekadar teman lagi, Al. Aku suka sama kamu, dan aku pengin kita jalan bareng secara resmi.\"", affection: 10, target: "ending_true_ep2" }
    ]
  },

  ending_true_ep2: {
    chapter: "TRUE CLEAR — EPISODE 2",
    cg: "assets/cg/cg_true_ep2.jpg",
    endingId: "true_ep2",
    speaker: "Alya",
    text: "...Akhirnya ngomong jelas juga. Kirain aku bakal disuruh nebak-nebak kode terus sampai semester depan.",
    next: "ending_true_ep2_2"
  },
  ending_true_ep2_2: {
    chapter: "TRUE CLEAR — EPISODE 2",
    cg: "assets/cg/cg_true_ep2.jpg",
    endingId: "true_ep2",
    speaker: "Alya",
    text: "Iya, {mc}... aku juga mau. Udah sana pulang, besok pagi kabarin ya!",
    next: "ending_true_ep2_summary"
  },
  ending_true_ep2_summary: {
    chapter: "TRUE CLEAR — EPISODE 2",
    cg: "assets/cg/cg_true_ep2.jpg",
    endingId: "true_ep2",
    speaker: "SISTEM",
    text: "[TRUE CLEAR EPISODE 2] Komunikasi jujur dan ketegasanmu menjaga batas membuat Alya yakin melangkah ke hubungan yang lebih serius!",
    isEnding: true
  },
  ending_gombal_fatal_ep2: {
    chapter: "BAD ENDING: JAWABAN MENGAMBANG",
    cg: "assets/cg/cg_bad.jpg",
    endingId: "bad_ending_global",
    speaker: "SISTEM",
    text: "[BAD ENDING] Saat Alya meminta kepastian status, jawabanmu yang kembali berputar pada rayuan membuatnya memilih mundur.",
    isEnding: true
  },
  ending_ep2_temen: {
    chapter: "BAD ENDING: ZONA PERTEMANAN",
    cg: "assets/cg/cg_bad.jpg",
    endingId: "bad_ending_global",
    speaker: "SISTEM",
    text: "[BAD ENDING] Menganggapnya sebatas teman kampus memupus harapan Alya malam itu juga.",
    isEnding: true
  },
  ending_ep2_gpp: {
    chapter: "BAD ENDING: JEBAKAN KATA 'GPP'",
    cg: "assets/cg/cg_bad.jpg",
    endingId: "bad_ending_global",
    speaker: "SISTEM",
    text: "[BAD ENDING] Membatalkan janji malam minggu karena menganggap kata 'gpp' sebagai izin membuat Alya kecewa berat dan menutup hatinya.",
    isEnding: true
  },

 // =========================================================================
  // EPISODE 3: LANGKAH YANG SEJALAN (REVISI ANTI-TEBAK & BALANCED)
  // =========================================================================

  // --- HARI 1 — BABAK 1: SENIN PAGI SETELAH RESMI JADIAN ---
  ep3_start: {
    chapter: "Ep 3 — Hari 1: Babak Baru di Kampus",
    bg: "assets/bg/Lorong_Kampus.jpg",
    char: "assets/char/alya_senyum.png",
    speaker: "Narator",
    text: "Senin pukul 08.40 pagi. Alya sudah menunggumu di dekat tangga lantai dua sambil memegang dua gelas kopi kaleng.",
    next: "ep3_02"
  },
  ep3_02: {
    chapter: "Ep 3 — Hari 1: Babak Baru di Kampus",
    bg: "assets/bg/Lorong_Kampus.jpg",
    char: "assets/char/alya_salting.png",
    speaker: "Alya",
    text: "Pagi, {mc}. Kebetulan tadi mampir minimarket depan, jadi sekalian beliin buat kamu.",
    next: "ep3_03"
  },
  ep3_03: {
    chapter: "Ep 3 — Hari 1: Babak Baru di Kampus",
    bg: "assets/bg/Lorong_Kampus.jpg",
    char: "assets/char/alya_senyum.png",
    speaker: "{mc}",
    text: "Pagi, Al. Perhatian banget sih hari pertama masuk kuliah minggu ini.",
    next: "ep3_04"
  },
  ep3_04: {
    chapter: "Ep 3 — Hari 1: Babak Baru di Kampus",
    bg: "assets/bg/Lorong_Kampus.jpg",
    char: "assets/char/kevin_tengil.png",
    speaker: "Kevin",
    text: "Woy, woy! Pagi-pagi udah bagi-bagi kopi berdua aja! Akhirnya resmi juga nih dua orang yang kemarin ngakunya cuma partner tugas?",
    next: "ep3_05"
  },
  ep3_05: {
    chapter: "Ep 3 — Hari 1: Babak Baru di Kampus",
    bg: "assets/bg/Lorong_Kampus.jpg",
    char: "assets/char/alya_salting.png",
    speaker: "Alya",
    text: "Suaramu bisa dikecilin dikit nggak sih, Vin?! Anak-anak baru pada dateng tahu!",
    next: "ep3_06"
  },
  ep3_06: {
    chapter: "Ep 3 — Hari 1: Babak Baru di Kampus",
    bg: "assets/bg/Lorong_Kampus.jpg",
    char: "assets/char/kevin_senyum.png",
    speaker: "Kevin",
    text: "Haha, selamat deh buat kalian berdua! Gue duluan masuk kelas biar nggak jadi nyamuk!",
    next: "ep3_trap1"
  },

  ep3_trap1: {
    chapter: "Ep 3 — Hari 1: Babak Baru di Kampus",
    bg: "assets/bg/Lorong_Kampus.jpg",
    char: "assets/char/alya_salting.png",
    speaker: "{mc} (Batin)",
    thought: true,
    text: "(Pipi Alya memerah sambil menatap kaleng kopi di tangannya setelah Kevin masuk ke kelas.)",
    choices: [
      { text: "\"Biarin aja, Vin, susah emang kalau baru jadian sama primadona kelas.\"", affection: 3, target: "ep3_t1_gombal_1" },
      { text: "\"Biasa aja kali, Vin, jangan dibesar-besarin nanti orang lain nggak enak.\"", affection: -15, target: "ep3_t1_bad_1" },
      { text: "\"Nggak ada yang perlu ditutup-tutupin juga kan, Al? Santai aja.\"", affection: 8, target: "ep3_t1_ok_1" }
    ]
  },
  ep3_t1_ok_1: {
    chapter: "Ep 3 — Hari 1: Babak Baru di Kampus",
    bg: "assets/bg/Lorong_Kampus.jpg",
    char: "assets/char/alya_senyum.png",
    speaker: "Alya",
    text: "I-iya sih... cuma kaget aja satu kelas langsung heboh pagi-pagi. Yuk masuk sebelum dosen dateng.",
    next: "ep3_t1_ok_2"
  },
  ep3_t1_ok_2: {
    chapter: "Ep 3 — Hari 1: Babak Baru di Kampus",
    bg: "assets/bg/Lorong_Kampus.jpg",
    char: "assets/char/alya_senyum.png",
    speaker: "{mc}",
    text: "Ayo, makasih kopinya ya, Al.",
    next: "ep3_11"
  },
  ep3_t1_gombal_1: {
    chapter: "Ep 3 — Hari 1: Babak Baru di Kampus",
    bg: "assets/bg/Lorong_Kampus.jpg",
    char: "assets/char/alya_salting.png",
    speaker: "Alya",
    text: "Primadona apaan sih! Jangan ikut-ikutan Kevin deh! Ayo masuk kelas!",
    next: "ep3_t1_gombal_2"
  },
  ep3_t1_gombal_2: {
    chapter: "Ep 3 — Hari 1: Babak Baru di Kampus",
    bg: "assets/bg/Lorong_Kampus.jpg",
    char: "assets/char/alya_senyum.png",
    speaker: "{mc}",
    text: "Haha, iya siap, jalan.",
    next: "ep3_11"
  },
  ep3_t1_bad_1: {
    chapter: "Ep 3 — Hari 1: Babak Baru di Kampus",
    bg: "assets/bg/Lorong_Kampus.jpg",
    char: "assets/char/alya_datar.png",
    speaker: "Alya",
    text: "Oh... kamu malu ya kalau orang lain tahu? Ya udah, jalan duluan aja kalau gitu.",
    next: "ep3_t1_bad_2"
  },
  ep3_t1_bad_2: {
    chapter: "Ep 3 — Hari 1: Babak Baru di Kampus",
    bg: "assets/bg/Lorong_Kampus.jpg",
    char: "assets/char/alya_canggung.png",
    speaker: "{mc}",
    text: "Eh, bukan gitu maksudku, Al—aku cuma nggak mau Kevin berisik aja...",
    next: "ep3_11"
  },

  // --- HARI 1 — BABAK 2: DILEMA BATAS SAAT CLARISSA MENYAPA ---
  ep3_11: {
    chapter: "Ep 3 — Hari 1: Ujian Batas Baru",
    bg: "assets/bg/Lorong_Kampus.jpg",
    char: "assets/char/clarissa_senyum.png",
    speaker: "Clarissa",
    text: "Eh, {mc}, Alya! Selamat ya kalian berdua, cocok banget deh!",
    next: "ep3_12"
  },
  ep3_12: {
    chapter: "Ep 3 — Hari 1: Ujian Batas Baru",
    bg: "assets/bg/Lorong_Kampus.jpg",
    char: "assets/char/clarissa_manja.png",
    speaker: "Clarissa",
    text: "Ngomong-ngomong, {mc}, minggu depan kan UTS Basis Data. Sore ini kamu ada waktu nggak buat ngajarin aku materi normalisasi di perpustakaan?",
    next: "ep3_13"
  },
  ep3_13: {
    chapter: "Ep 3 — Hari 1: Ujian Batas Baru",
    bg: "assets/bg/Lorong_Kampus.jpg",
    char: "assets/char/alya_datar.png",
    speaker: "Alya",
    text: "Aku masuk ke dalam dulu ya, mau naruh tas.",
    next: "ep3_trap2"
  },

  ep3_trap2: {
    chapter: "Ep 3 — Hari 1: Ujian Batas Baru",
    bg: "assets/bg/Lorong_Kampus.jpg",
    char: "assets/char/alya_datar.png",
    speaker: "{mc} (Batin)",
    thought: true,
    text: "(Clarissa tersenyum menunggu jawaban di depan pintu kelas, sementara Alya melangkah masuk tanpa menoleh.)",
    choices: [
      { text: "\"Makasih selamatnya, Ris. Kalau soal Basis Data, nanti aku share rangkuman catatanku ke grup kelas aja ya biar semua kebagian—sore ini aku udah ada janji sama Alya.\"", affection: 8, target: "ep3_t2_ok_1" },
      { text: "\"Boleh, Ris, tapi aku cuma bisa bantu dua puluh menit di perpustakaan sebelum jam tiga soalnya habis itu udah janji sama Alya.\"", affection: 0, target: "ep3_t2_dilemma_1" },
      { text: "\"Waduh, sejak resmi sama Alya jadwal konsultasiku langsung ditutup total nih, Ris.\"", affection: -12, target: "ep3_t2_gombal_1" }
    ]
  },
  ep3_t2_ok_1: {
    chapter: "Ep 3 — Hari 1: Ujian Batas Baru",
    bg: "assets/bg/Lorong_Kampus.jpg",
    char: "assets/char/clarissa_senyum.png",
    speaker: "Clarissa",
    text: "Wah, makasih banyak kalau di-share ke grup! Aku duluan ke kelasku ya!",
    next: "ep3_t2_ok_2"
  },
  ep3_t2_ok_2: {
    chapter: "Ep 3 — Hari 1: Ujian Batas Baru",
    bg: "assets/bg/Lorong_Kampus.jpg",
    char: "assets/char/alya_senyum.png",
    speaker: "Alya",
    text: "Solusi yang adil sih... semua anak kelas kebantu tanpa harus ketemu berdua.",
    next: "ep3_22"
  },
  ep3_t2_dilemma_1: {
    chapter: "Ep 3 — Hari 1: Ujian Batas Baru",
    bg: "assets/bg/Lorong_Kampus.jpg",
    char: "assets/char/clarissa_senyum.png",
    speaker: "Clarissa",
    text: "Oke siap, dua puluh menit juga cukup kok! Makasih ya, {mc}!",
    next: "ep3_t2_dilemma_2"
  },
  ep3_t2_dilemma_2: {
    chapter: "Ep 3 — Hari 1: Ujian Batas Baru",
    bg: "assets/bg/Lorong_Kampus.jpg",
    char: "assets/char/alya_datar.png",
    speaker: "Alya",
    text: "Jangan lupa batas waktunya aja nanti sore.",
    next: "ep3_22"
  },
  ep3_t2_gombal_1: {
    chapter: "Ep 3 — Hari 1: Ujian Batas Baru",
    bg: "assets/bg/Lorong_Kampus.jpg",
    char: "assets/char/clarissa_canggung.png",
    speaker: "Clarissa",
    text: "Eh... iya deh, maaf ganggu ya. Aku duluan!",
    next: "ep3_t2_gombal_2"
  },
  ep3_t2_gombal_2: {
    chapter: "Ep 3 — Hari 1: Ujian Batas Baru",
    bg: "assets/bg/Lorong_Kampus.jpg",
    char: "assets/char/alya_ngambek.png",
    speaker: "Alya",
    text: "Nggak usah pakai namaku buat alasan nolak orang kayak gitu, {mc}. Kesannya aku yang posesif.",
    next: "ep3_22"
  },

  // --- HARI 1 — BABAK 3: KELUHAN BASIS DATA & JADWAL KAK DAMAR ---
  ep3_22: {
    chapter: "Ep 3 — Hari 1: Bentrok Jadwal Sore",
    bg: "assets/bg/Kantin.jpg",
    char: "assets/char/alya_lelah.png",
    speaker: "Narator",
    text: "Jam istirahat makan siang di kantin. Alya membuka buku catatan Basis Data sambil memijat pelipisnya.",
    next: "ep3_23"
  },
  ep3_23: {
    chapter: "Ep 3 — Hari 1: Bentrok Jadwal Sore",
    bg: "assets/bg/Kantin.jpg",
    char: "assets/char/alya_lelah.png",
    speaker: "Alya",
    text: "Huuuh... materi query bertingkat di Basis Data ini bikin pusing banget.",
    next: "ep3_24"
  },
  ep3_24: {
    chapter: "Ep 3 — Hari 1: Bentrok Jadwal Sore",
    bg: "assets/bg/Kantin.jpg",
    char: "assets/char/alya_canggung.png",
    speaker: "Alya",
    text: "Mana jadwal latihan lomba bareng Kak Damar ambil jam sore terus minggu ini, jadi aku bingung kapan ngejar materi UTS-nya...",
    next: "ep3_trap3"
  },

  ep3_trap3: {
    chapter: "Ep 3 — Hari 1: Bentrok Jadwal Sore",
    bg: "assets/bg/Kantin.jpg",
    char: "assets/char/alya_lelah.png",
    speaker: "{mc} (Batin)",
    thought: true,
    text: "(Alya menghela napas panjang saat menyebut materi Basis Data dan jadwal Kak Damar yang sore terus.)",
    choices: [
      { text: "\"Makanya kemarin kan aku bilang nggak usah ambil lomba dulu kalau ujung-ujungnya keteteran.\"", affection: -15, target: "ep3_t3_bad_1" },
      { text: "\"Nggak usah pusingin tabel database, Al, yang penting relasi hati kita udah one-to-one.\"", affection: -12, target: "ep3_t3_gombal_1" },
      { text: "\"Sini aku bantu bedah pola query-nya per bagian, Al. Kalau sore kamu latihan lomba, kita cicil malam lewat call singkat aja biar nggak numpuk.\"", affection: 9, target: "ep3_t3_ok_1" }
    ]
  },
  ep3_t3_ok_1: {
    chapter: "Ep 3 — Hari 1: Bentrok Jadwal Sore",
    bg: "assets/bg/Kantin.jpg",
    char: "assets/char/alya_senyum.png",
    speaker: "Alya",
    text: "Beneran mau bantuin ngebedah soalnya? Kalau dicicil per malam gitu pasti jauh lebih keburu!",
    next: "ep3_t3_ok_2"
  },
  ep3_t3_ok_2: {
    chapter: "Ep 3 — Hari 1: Bentrok Jadwal Sore",
    bg: "assets/bg/Kantin.jpg",
    char: "assets/char/alya_senyum.png",
    speaker: "{mc}",
    text: "Beres. Mulai sekarang kita bahas satu bab dulu mumpung jam istirahat.",
    next: "ep3_32"
  },
  ep3_t3_gombal_1: {
    chapter: "Ep 3 — Hari 1: Bentrok Jadwal Sore",
    bg: "assets/bg/Kantin.jpg",
    char: "assets/char/alya_ngambek.png",
    speaker: "Alya",
    text: "Aku lagi stres mikirin nilai UTS lho, {mc}, bukan lagi minta digombalin!",
    next: "ep3_t3_gombal_2"
  },
  ep3_t3_gombal_2: {
    chapter: "Ep 3 — Hari 1: Bentrok Jadwal Sore",
    bg: "assets/bg/Kantin.jpg",
    char: "assets/char/alya_datar.png",
    speaker: "{mc}",
    text: "Maaf, Al, sini mana bagian query yang bikin bingung.",
    next: "ep3_32"
  },
  ep3_t3_bad_1: {
    chapter: "Ep 3 — Hari 1: Bentrok Jadwal Sore",
    bg: "assets/bg/Kantin.jpg",
    char: "assets/char/alya_ngambek.png",
    speaker: "Alya",
    text: "Nggak usah diungkit lagi, aku juga lagi nyari solusinya sendiri.",
    next: "ep3_t3_bad_2"
  },
  ep3_t3_bad_2: {
    chapter: "Ep 3 — Hari 1: Bentrok Jadwal Sore",
    bg: "assets/bg/Kantin.jpg",
    char: "assets/char/alya_datar.png",
    speaker: "{mc}",
    text: "Iya maaf, Al, sini aku bantu jelasin bagian yang susah.",
    next: "ep3_32"
  },

  // --- HARI 1 — BABAK 4: ISTIRAHAT SETELAH PAHAM MATERI ---
  ep3_32: {
    chapter: "Ep 3 — Hari 1: Bentrok Jadwal Sore",
    bg: "assets/bg/Kantin.jpg",
    char: "assets/char/alya_senyum.png",
    speaker: "Alya",
    text: "Oh, ternyata sub-query itu bacanya dari dalam kurung ke luar dulu! Jauh lebih masuk akal daripada penjelasan di slide!",
    next: "ep3_33"
  },
  ep3_33: {
    chapter: "Ep 3 — Hari 1: Bentrok Jadwal Sore",
    bg: "assets/bg/Kantin.jpg",
    char: "assets/char/alya_senyum.png",
    speaker: "Alya",
    text: "Enak juga diajarin langsung sama kamu, {mc}.",
    next: "ep3_trap4"
  },

  ep3_trap4: {
    chapter: "Ep 3 — Hari 1: Bentrok Jadwal Sore",
    bg: "assets/bg/Kantin.jpg",
    char: "assets/char/alya_senyum.png",
    speaker: "{mc} (Batin)",
    thought: true,
    text: "(Alya menutup buku catatannya dengan senyum lega setelah berhasil menyelesaikan dua contoh soal.)",
    choices: [
      { text: "\"Kalau muridnya langsung senyum cerah gini, tiap hari buka les privat juga aku sanggup.\"", affection: 3, target: "ep3_t4_gombal_1" },
      { text: "\"Tuh kan langsung nangkep. Kamu istirahat bentar sebelum lanjut latihan tim lomba sore ini.\"", affection: 8, target: "ep3_t4_ok_1" },
      { text: "\"Gitu doang padahal dasar banget, tadi kamu aja yang terlalu panik duluan.\"", affection: -15, target: "ep3_t4_bad_1" }
    ]
  },
  ep3_t4_ok_1: {
    chapter: "Ep 3 — Hari 1: Bentrok Jadwal Sore",
    bg: "assets/bg/Kantin.jpg",
    char: "assets/char/alya_senyum.png",
    speaker: "Alya",
    text: "Iya, makasih banyak ya, {mc}. Nanti malam aku kabarin kalau latihan sama tim udah kelar.",
    next: "ep3_t4_ok_2"
  },
  ep3_t4_ok_2: {
    chapter: "Ep 3 — Hari 1: Bentrok Jadwal Sore",
    bg: "assets/bg/Kantin.jpg",
    char: "assets/char/alya_senyum.png",
    speaker: "{mc}",
    text: "Siap, semangat latihannya!",
    next: "ep3_42"
  },
  ep3_t4_gombal_1: {
    chapter: "Ep 3 — Hari 1: Bentrok Jadwal Sore",
    bg: "assets/bg/Kantin.jpg",
    char: "assets/char/alya_salting.png",
    speaker: "Alya",
    text: "Les privat apaan sih! Ya udah aku siap-siap ke ruang himpunan dulu ya!",
    next: "ep3_t4_gombal_2"
  },
  ep3_t4_gombal_2: {
    chapter: "Ep 3 — Hari 1: Bentrok Jadwal Sore",
    bg: "assets/bg/Kantin.jpg",
    char: "assets/char/alya_senyum.png",
    speaker: "{mc}",
    text: "Oke, hati-hati, Al!",
    next: "ep3_42"
  },
  ep3_t4_bad_1: {
    chapter: "Ep 3 — Hari 1: Bentrok Jadwal Sore",
    bg: "assets/bg/Kantin.jpg",
    char: "assets/char/alya_ngambek.png",
    speaker: "Alya",
    text: "Nggak semua orang langsung paham sekali baca ya. Aku ke ruang himpunan duluan.",
    next: "ep3_t4_bad_2"
  },
  ep3_t4_bad_2: {
    chapter: "Ep 3 — Hari 1: Bentrok Jadwal Sore",
    bg: "assets/bg/Kantin.jpg",
    char: "assets/char/alya_datar.png",
    speaker: "{mc}",
    text: "Aduh, keceplosan lagi...",
    next: "ep3_42"
  },

  // --- HARI 2 — BABAK 5: RABU SORE & RASA BERSALAH KARENA SIBUK ---
  ep3_42: {
    chapter: "Ep 3 — Hari 2: Pulang Latihan Lomba",
    bg: "assets/bg/Cafe.jpg",
    char: "assets/char/alya_lelah.png",
    speaker: "Narator",
    text: "Rabu pukul 17.20 sore di kafe. Alya baru tiba setelah rapat lomba molor dua puluh menit.",
    next: "ep3_43"
  },
  ep3_43: {
    chapter: "Ep 3 — Hari 2: Pulang Latihan Lomba",
    bg: "assets/bg/Cafe.jpg",
    char: "assets/char/alya_lelah.png",
    speaker: "Alya",
    text: "Maaf banget kamu jadi nunggu dua puluh menit, {mc}... tadi Kak Damar minta simulasi presentasi diulang dua kali.",
    next: "ep3_44"
  },
  ep3_44: {
    chapter: "Ep 3 — Hari 2: Pulang Latihan Lomba",
    bg: "assets/bg/Cafe.jpg",
    char: "assets/char/alya_canggung.png",
    speaker: "Alya",
    text: "Aku ngerasa nggak enak banget minggu ini waktuku lebih banyak kesita buat lomba daripada ketemu kamu...",
    next: "ep3_trap5"
  },

  ep3_trap5: {
    chapter: "Ep 3 — Hari 2: Pulang Latihan Lomba",
    bg: "assets/bg/Cafe.jpg",
    char: "assets/char/alya_lelah.png",
    speaker: "{mc} (Batin)",
    thought: true,
    text: "(Alya meletakkan tasnya dengan napas terengah, bahunya tampak turun saat duduk di depanku.)",
    choices: [
      { text: "\"Nungguin bidadari sibuk mah mau sejam juga nggak bakal kerasa capek, Al.\"", affection: -12, target: "ep3_t5_gombal_1" },
      { text: "\"Nggak perlu minta maaf terus, Al. Kamu lagi berjuang bawa nama kampus—sekarang makan dulu baru kita ngobrol santai.\"", affection: 9, target: "ep3_t5_ok_1" },
      { text: "\"Iya sih, minggu ini kerasa banget kamu lebih sering ngabisin waktu sama timnya Kak Damar.\"", affection: -15, target: "ep3_t5_bad_1" }
    ]
  },
  ep3_t5_ok_1: {
    chapter: "Ep 3 — Hari 2: Pulang Latihan Lomba",
    bg: "assets/bg/Cafe.jpg",
    char: "assets/char/alya_senyum.png",
    speaker: "Alya",
    text: "Makasih udah ngertiin posisiku tanpa bikin aku makin merasa bersalah, {mc}...",
    next: "ep3_t5_ok_2"
  },
  ep3_t5_ok_2: {
    chapter: "Ep 3 — Hari 2: Pulang Latihan Lomba",
    bg: "assets/bg/Cafe.jpg",
    char: "assets/char/alya_senyum.png",
    speaker: "{mc}",
    text: "Santai aja, tadi juga udah aku pesenin matcha hangat biar kamu nggak kecapekan.",
    next: "ep3_53"
  },
  ep3_t5_gombal_1: {
    chapter: "Ep 3 — Hari 2: Pulang Latihan Lomba",
    bg: "assets/bg/Cafe.jpg",
    char: "assets/char/alya_datar.png",
    speaker: "Alya",
    text: "Aku serius minta maaf karena bikin kamu nunggu, jangan dibercandain gitu...",
    next: "ep3_t5_gombal_2"
  },
  ep3_t5_gombal_2: {
    chapter: "Ep 3 — Hari 2: Pulang Latihan Lomba",
    bg: "assets/bg/Cafe.jpg",
    char: "assets/char/alya_canggung.png",
    speaker: "{mc}",
    text: "Iya, Al, maksudku aku beneran nggak masalah nunggu kok.",
    next: "ep3_53"
  },
  ep3_t5_bad_1: {
    chapter: "Ep 3 — Hari 2: Pulang Latihan Lomba",
    bg: "assets/bg/Cafe.jpg",
    char: "assets/char/alya_lelah.png",
    speaker: "Alya",
    text: "...Iya, aku sadar kok. Maaf kalau bikin kamu kecewa.",
    next: "ep3_t5_bad_2"
  },
  ep3_t5_bad_2: {
    chapter: "Ep 3 — Hari 2: Pulang Latihan Lomba",
    bg: "assets/bg/Cafe.jpg",
    char: "assets/char/alya_datar.png",
    speaker: "{mc}",
    text: "Waduh, mukanya langsung makin murung...",
    next: "ep3_53"
  },

  // --- HARI 2 — BABAK 6: ALYA INSECURE SOAL KAK DAMAR & TIM SENIOR ---
  ep3_53: {
    chapter: "Ep 3 — Hari 2: Keraguan di Balik Ambisi",
    bg: "assets/bg/Cafe.jpg",
    char: "assets/char/alya_lelah.png",
    speaker: "Alya",
    text: "Tadi di rapat, bagian analisis finansial yang aku susun direvisi hampir setengahnya sama Kak Damar...",
    next: "ep3_54"
  },
  ep3_54: {
    chapter: "Ep 3 — Hari 2: Keraguan di Balik Ambisi",
    bg: "assets/bg/Cafe.jpg",
    char: "assets/char/alya_canggung.png",
    speaker: "Alya",
    text: "Dia emang pinter banget dan pengalamannya udah banyak. Kadang aku mikir, jangan-jangan aku cuma jadi beban di tim itu ya?",
    next: "ep3_trap6"
  },

  ep3_trap6: {
    chapter: "Ep 3 — Hari 2: Keraguan di Balik Ambisi",
    bg: "assets/bg/Cafe.jpg",
    char: "assets/char/alya_canggung.png",
    speaker: "{mc} (Batin)",
    thought: true,
    text: "(Alya menatap permukaan gelas di depannya sambil memainkan sedotan tanpa mengangkat kepala.)",
    choices: [
      { text: "\"Ya wajar kalau ide senior lebih dipakai, kamu kan baru pertama kali ikut lomba nasional.\"", affection: -15, target: "ep3_t6_bad_1" },
      { text: "\"Di mataku kamu udah paling jenius sedunia, nggak usah dengerin revisian Kak Damar.\"", affection: -15, target: "ep3_t6_gombal_1" },
      { text: "\"Direvisi bukan berarti idemu jelek, Al, justru karena dianggap layak dikembangkan. Kamu punya ketelitian yang nggak dimiliki semua orang di tim itu.\"", affection: 9, target: "ep3_t6_ok_1" }
    ]
  },
  ep3_t6_ok_1: {
    chapter: "Ep 3 — Hari 2: Keraguan di Balik Ambisi",
    bg: "assets/bg/Cafe.jpg",
    char: "assets/char/alya_kaget.png",
    speaker: "Alya",
    text: "Bener juga ya... kalau nggak kepake pasti langsung diganti total, bukan dikasih catatan pengembangan.",
    next: "ep3_t6_ok_2"
  },
  ep3_t6_ok_2: {
    chapter: "Ep 3 — Hari 2: Keraguan di Balik Ambisi",
    bg: "assets/bg/Cafe.jpg",
    char: "assets/char/alya_senyum.png",
    speaker: "Alya",
    text: "Makasih ya, {mc}, cara pandangmu selalu bikin kepalaku dingin lagi.",
    next: "ep3_64"
  },
  ep3_t6_gombal_1: {
    chapter: "Ep 3 — Hari 2: Keraguan di Balik Ambisi",
    bg: "assets/bg/Cafe.jpg",
    char: "assets/char/alya_datar.png",
    speaker: "Alya",
    text: "Kalau nggak dengerin ketua tim ya berantakan dong lombanya. Nggak usah ngomong berlebihan gitu.",
    next: "ep3_t6_gombal_2"
  },
  ep3_t6_gombal_2: {
    chapter: "Ep 3 — Hari 2: Keraguan di Balik Ambisi",
    bg: "assets/bg/Cafe.jpg",
    char: "assets/char/alya_canggung.png",
    speaker: "{mc}",
    text: "Maaf, Al, maksudku jangan raguin kemampuanmu sendiri.",
    next: "ep3_64"
  },
  ep3_t6_bad_1: {
    chapter: "Ep 3 — Hari 2: Keraguan di Balik Ambisi",
    bg: "assets/bg/Cafe.jpg",
    char: "assets/char/alya_ngambek.png",
    speaker: "Alya",
    text: "Berarti bener dong aku cuma anak bawang di sana. Makasih kejujurannya.",
    next: "ep3_t6_bad_2"
  },
  ep3_t6_bad_2: {
    chapter: "Ep 3 — Hari 2: Keraguan di Balik Ambisi",
    bg: "assets/bg/Cafe.jpg",
    char: "assets/char/alya_datar.png",
    speaker: "{mc}",
    text: "Eh, bukan gitu maksudku, Al...",
    next: "ep3_64"
  },

  // --- HARI 2 — BABAK 7: SIMULASI PRESENTASI LOMBA ---
  ep3_64: {
    chapter: "Ep 3 — Hari 2: Latihan Simulasi Juri",
    bg: "assets/bg/Cafe.jpg",
    char: "assets/char/alya_senyum.png",
    speaker: "{mc}",
    text: "Mumpung masih di kafe, coba presentasiin bagianmu ke aku sekarang. Anggap aja aku juri paling kritis.",
    next: "ep3_65"
  },
  ep3_65: {
    chapter: "Ep 3 — Hari 2: Latihan Simulasi Juri",
    bg: "assets/bg/Cafe.jpg",
    char: "assets/char/alya_senyum.png",
    speaker: "Alya",
    text: "Boleh! Dengerin baik-baik ya, jangan ketawa pas aku mulai masuk bagian proyeksi risiko!",
    next: "ep3_66"
  },
  ep3_66: {
    chapter: "Ep 3 — Hari 2: Latihan Simulasi Juri",
    bg: "assets/bg/Cafe.jpg",
    char: "assets/char/alya_senyum.png",
    speaker: "Narator",
    text: "Selama tiga menit, Alya memaparkan struktur alur bisnisnya dengan runtut dan jelas.",
    next: "ep3_trap7"
  },

  ep3_trap7: {
    chapter: "Ep 3 — Hari 2: Latihan Simulasi Juri",
    bg: "assets/bg/Cafe.jpg",
    char: "assets/char/alya_senyum.png",
    speaker: "{mc} (Batin)",
    thought: true,
    text: "(Alya berdiri sedikit tegak sambil memegang catatan poin presentasi dan menatapku menunggu komentar.)",
    choices: [
      { text: "\"Argumen datamu udah kuat, Al, tinggal pelanin tempo bicaramu pas bagian kesimpulan biar makin ngena.\"", affection: 8, target: "ep3_t7_ok_1" },
      { text: "\"Kalau aku jurinya, baru kamu berdiri aja udah langsung aku kasih piala juara satu.\"", affection: 3, target: "ep3_t7_gombal_1" },
      { text: "\"Masih kaku banget nadanya, kalau di depan juri beneran bisa langsung dicecar habis.\"", affection: -15, target: "ep3_t7_bad_1" }
    ]
  },
  ep3_t7_ok_1: {
    chapter: "Ep 3 — Hari 2: Latihan Simulasi Juri",
    bg: "assets/bg/Cafe.jpg",
    char: "assets/char/alya_senyum.png",
    speaker: "Alya",
    text: "Noted! Emang kalau udah masuk kesimpulan aku suka kecepetan ngomongnya. Makasih masukannya, pak juri!",
    next: "ep3_t7_ok_2"
  },
  ep3_t7_ok_2: {
    chapter: "Ep 3 — Hari 2: Latihan Simulasi Juri",
    bg: "assets/bg/Cafe.jpg",
    char: "assets/char/alya_senyum.png",
    speaker: "{mc}",
    text: "Sama-sama. Besok tinggal poles sedikit di bagian transisi slide.",
    next: "ep3_74"
  },
  ep3_t7_gombal_1: {
    chapter: "Ep 3 — Hari 2: Latihan Simulasi Juri",
    bg: "assets/bg/Cafe.jpg",
    char: "assets/char/alya_salting.png",
    speaker: "Alya",
    text: "Nggak objektif banget jurinya! Tapi makasih udah mau dengerin latihanku.",
    next: "ep3_t7_gombal_2"
  },
  ep3_t7_gombal_2: {
    chapter: "Ep 3 — Hari 2: Latihan Simulasi Juri",
    bg: "assets/bg/Cafe.jpg",
    char: "assets/char/alya_senyum.png",
    speaker: "{mc}",
    text: "Yang penting mentalmu udah jauh lebih siap sekarang.",
    next: "ep3_74"
  },
  ep3_t7_bad_1: {
    chapter: "Ep 3 — Hari 2: Latihan Simulasi Juri",
    bg: "assets/bg/Cafe.jpg",
    char: "assets/char/alya_ngambek.png",
    speaker: "Alya",
    text: "Ya udah, namanya juga baru latihan.",
    next: "ep3_t7_bad_2"
  },
  ep3_t7_bad_2: {
    chapter: "Ep 3 — Hari 2: Latihan Simulasi Juri",
    bg: "assets/bg/Cafe.jpg",
    char: "assets/char/alya_datar.png",
    speaker: "{mc}",
    text: "Bukan gitu maksudku, Al—aku cuma mau ngasih simulasi tekanan aja...",
    next: "ep3_74"
  },

  // --- HARI 3 — BABAK 8: KAMIS MALAM & CHAT REVISI DARI KAK DAMAR ---
  ep3_74: {
    chapter: "Ep 3 — Hari 3: Ujian Kepercayaan",
    bg: "assets/bg/Kamar_Siang.jpg",
    speaker: "Narator",
    text: "Kamis pukul 21.15 malam. Kamu sedang menelepon Alya membahas persiapan UTS sebelum terdengar nada notifikasi masuk di ponselnya.",
    next: "ep3_75"
  },
  ep3_75: {
    chapter: "Ep 3 — Hari 3: Ujian Kepercayaan",
    bg: "assets/bg/Kamar_Siang.jpg",
    speaker: "Suara Alya (Telepon)",
    text: "Eh, bentar ya, {mc}... Kak Damar barusan chat, katanya berkas proposal lomba harus di-upload besok jam tujuh pagi dan ada satu grafik yang perlu dicek bareng lima belas menit.",
    next: "ep3_76"
  },
  ep3_76: {
    chapter: "Ep 3 — Hari 3: Ujian Kepercayaan",
    bg: "assets/bg/Kamar_Siang.jpg",
    speaker: "Suara Alya (Telepon)",
    text: "Gimana ya? Padahal kita lagi ngobrol...",
    next: "ep3_trap8"
  },

  ep3_trap8: {
    chapter: "Ep 3 — Hari 3: Ujian Kepercayaan",
    bg: "assets/bg/Kamar_Siang.jpg",
    speaker: "{mc} (Batin)",
    thought: true,
    text: "(Alya terdiam sejenak di seberang panggilan setelah membacakan isi pesan tersebut.)",
    choices: [
      { text: "\"Malam-malam begini masih dicariin Kak Damar juga? Nggak ada waktu lain apa?\"", affection: -15, target: "ep3_t8_bad_1" },
      { text: "\"Bilang aja lagi teleponan sama cowok paling ganteng sekampus, besok pagi baru dibales.\"", affection: -12, target: "ep3_t8_gombal_1" },
      { text: "\"Nggak apa-apa, Al, urus dulu revisi grafiknya mumpung besok pagi deadline. Kalau udah beres dan belum ngantuk, kabarin aja ya.\"", affection: 9, target: "ep3_t8_ok_1" }
    ]
  },
  ep3_t8_ok_1: {
    chapter: "Ep 3 — Hari 3: Ujian Kepercayaan",
    bg: "assets/bg/Kamar_Siang.jpg",
    speaker: "Suara Alya (Telepon)",
    text: "Makasih banyak ya, {mc}, kamu beneran dewasa banget nyikapinnya. Nggak sampai dua puluh menit aku telepon balik!",
    next: "ep3_t8_ok_2"
  },
  ep3_t8_ok_2: {
    chapter: "Ep 3 — Hari 3: Ujian Kepercayaan",
    bg: "assets/bg/Kamar_Siang.jpg",
    speaker: "{mc}",
    text: "Oke, semangat beresin grafiknya!",
    next: "ep3_84"
  },
  ep3_t8_gombal_1: {
    chapter: "Ep 3 — Hari 3: Ujian Kepercayaan",
    bg: "assets/bg/Kamar_Siang.jpg",
    speaker: "Suara Alya (Telepon)",
    text: "Ini deadline berkas lomba beneran lho, {mc}, nggak lucu kalau aku bales kayak gitu.",
    next: "ep3_t8_gombal_2"
  },
  ep3_t8_gombal_2: {
    chapter: "Ep 3 — Hari 3: Ujian Kepercayaan",
    bg: "assets/bg/Kamar_Siang.jpg",
    speaker: "{mc}",
    text: "Iya bercanda, Al, buruan cek dulu sama timmu.",
    next: "ep3_84"
  },
  ep3_t8_bad_1: {
    chapter: "Ep 3 — Hari 3: Ujian Kepercayaan",
    bg: "assets/bg/Kamar_Siang.jpg",
    speaker: "Suara Alya (Telepon)",
    text: "Ini murni urusan berkas lomba besok pagi, {mc}. Ya udah aku tutup dulu buat ngecek file-nya.",
    next: "ep3_t8_bad_2"
  },
  ep3_t8_bad_2: {
    chapter: "Ep 3 — Hari 3: Ujian Kepercayaan",
    bg: "assets/bg/Kamar_Siang.jpg",
    speaker: "{mc}",
    text: "Waduh, malah bikin suasana jadi tegang...",
    next: "ep3_84"
  },

  // --- HARI 4 — BABAK 9: JUMAT SORE & KODE "GPP AKU MASIH KUAT" ---
  ep3_84: {
    chapter: "Ep 3 — Hari 4: Batas Tenaga",
    bg: "assets/bg/Lorong_Kampus.jpg",
    char: "assets/char/alya_lelah.png",
    speaker: "Narator",
    text: "Jumat pukul 16.00 sore di lorong kampus. Berkas lomba sudah resmi terkirim, namun wajah Alya tampak pucat karena kurang tidur.",
    next: "ep3_85"
  },
  ep3_85: {
    chapter: "Ep 3 — Hari 4: Batas Tenaga",
    bg: "assets/bg/Lorong_Kampus.jpg",
    char: "assets/char/alya_lelah.png",
    speaker: "Alya",
    text: "Habis ini aku mau langsung ke perpustakaan buat nyalin catatan Basis Data biar weekend tinggal ngafalin...",
    next: "ep3_86"
  },
  ep3_86: {
    chapter: "Ep 3 — Hari 4: Batas Tenaga",
    bg: "assets/bg/Lorong_Kampus.jpg",
    char: "assets/char/alya_lelah.png",
    speaker: "Alya",
    text: "Gpp kok, aku masih kuat sampai sore.",
    next: "ep3_trap9"
  },

  ep3_trap9: {
    chapter: "Ep 3 — Hari 4: Batas Tenaga",
    bg: "assets/bg/Lorong_Kampus.jpg",
    char: "assets/char/alya_lelah.png",
    speaker: "{mc} (Batin)",
    thought: true,
    text: "(Kantung mata Alya terlihat jelas dan langkahnya sedikit melambat saat berjalan keluar dari ruang kelas.)",
    choices: [
      { text: "\"Jangan sakit dong, nanti siapa yang bikin jantungku deg-degan tiap hari di kampus?\"", affection: -15, target: "ep3_t9_gombal_1" },
      { text: "\"Al, mukamu udah pucet banget—jangan dipaksa kalau badanmu butuh istirahat. Aku anter pulang sekarang, biar ringkasan catatannya nanti malam aku yang kirimin.\"", affection: 9, target: "ep3_t9_ok_1" },
      { text: "\"Oke deh kalau masih kuat, semangat ya di perpustakaan, nanti kabarin kalau udah pulang.\"", affection: -15, target: "ep3_t9_bad_1" }
    ]
  },
  ep3_t9_ok_1: {
    chapter: "Ep 3 — Hari 4: Batas Tenaga",
    bg: "assets/bg/Lorong_Kampus.jpg",
    char: "assets/char/alya_salting.png",
    speaker: "Alya",
    text: "...Kamu selalu tahu kapan aku lagi maksain diri ya. Ya udah, aku ikut pulang sekarang, makasih banyak, {mc}.",
    next: "ep3_t9_ok_2"
  },
  ep3_t9_ok_2: {
    chapter: "Ep 3 — Hari 4: Batas Tenaga",
    bg: "assets/bg/Lorong_Kampus.jpg",
    char: "assets/char/alya_senyum.png",
    speaker: "{mc}",
    text: "Sip, kesehatanmu nomor satu menjelang minggu ujian.",
    next: "ep3_94"
  },
  ep3_t9_gombal_1: {
    chapter: "Ep 3 — Hari 4: Batas Tenaga",
    bg: "assets/bg/Lorong_Kampus.jpg",
    char: "assets/char/alya_ngambek.png",
    speaker: "Alya",
    text: "Kepalaku lagi agak pusing, {mc}, jangan dijadiin bahan gombal dulu.",
    next: "ep3_t9_gombal_2"
  },
  ep3_t9_gombal_2: {
    chapter: "Ep 3 — Hari 4: Batas Tenaga",
    bg: "assets/bg/Lorong_Kampus.jpg",
    char: "assets/char/alya_lelah.png",
    speaker: "{mc}",
    text: "Maaf, Al, ayo aku anter pulang sekarang biar kamu istirahat.",
    next: "ep3_94"
  },
  ep3_t9_bad_1: {
    chapter: "Ep 3 — Hari 4: Batas Tenaga",
    bg: "assets/bg/Lorong_Kampus.jpg",
    char: "assets/char/alya_lelah.png",
    speaker: "Alya",
    text: "Iya. Duluan ya.",
    next: "ep3_t9_bad_2"
  },
  ep3_t9_bad_2: {
    chapter: "Ep 3 — Hari 4: Batas Tenaga",
    bg: "assets/bg/Lorong_Kampus.jpg",
    char: "assets/char/alya_lelah.png",
    speaker: "{mc}",
    text: "Aduh, kelihatan banget padahal dia kecapekan...",
    next: "ep3_94"
  },

  // --- HARI 5 — BABAK 10: MINGGU MALAM PUKUL 23.10 & DILEMA BEGADANG UTS ---
  ep3_94: {
    chapter: "Ep 3 — Hari 5: Malam Sebelum UTS",
    bg: "assets/bg/Kamar_Siang.jpg",
    speaker: "Narator",
    text: "Minggu pukul 23.10 malam. Besok pagi pukul 08.00 adalah jadwal ujian tengah semester Basis Data.",
    next: "ep3_95"
  },
  ep3_95: {
    chapter: "Ep 3 — Hari 5: Malam Sebelum UTS",
    bg: "assets/bg/Kamar_Siang.jpg",
    speaker: "Chat Alya (23.10)",
    text: "\"{mc}, masih melek nggak? Aku masih kurang yakin sama bagian trigger dan stored procedure, temenin bahas sampai jam satu malam yuk?\"",
    next: "ep3_96"
  },
  ep3_96: {
    chapter: "Ep 3 — Hari 5: Malam Sebelum UTS",
    bg: "assets/bg/Kamar_Siang.jpg",
    speaker: "{mc}",
    text: "Padahal ujian besok mulai jam delapan pagi, dan dia sudah belajar sejak sore tadi...",
    next: "ep3_trap10"
  },

  ep3_trap10: {
    chapter: "Ep 3 — Hari 5: Malam Sebelum UTS",
    bg: "assets/bg/Kamar_Siang.jpg",
    speaker: "{mc} (Batin)",
    thought: true,
    text: "(Jam di layar ponsel menunjukkan pukul 23.10, dan Alya baru saja mengirim foto catatan yang masih penuh coretan.)",
    choices: [
      { text: "Balas: \"Al, kamu udah paham konsep intinya dari kemarin. Tutup bukunya sekarang dan tidur sebelum jam setengah dua belas—otakmu butuh istirahat biar besok pagi nggak blank pas ujian.\"", affection: 9, target: "ep3_t10_ok_1" },
      { text: "Balas: \"Kita bahas dua contoh singkat maksimal lima belas menit aja ya, habis itu janji langsung tidur biar besok nggak kesiangan.\"", affection: 0, target: "ep3_t10_dilemma_1" },
      { text: "Balas: \"Begadang sampai subuh pun aku temenin asal yang nemenin kamu, Al.\"", affection: -15, target: "ep3_t10_gombal_1" }
    ]
  },
  ep3_t10_ok_1: {
    chapter: "Ep 3 — Hari 5: Malam Sebelum UTS",
    bg: "assets/bg/Kamar_Siang.jpg",
    speaker: "Chat Alya",
    text: "\"...Bener juga sih, kalau kurang tidur malah susah mikir besok pagi. Ya udah aku beresin buku terus tidur sekarang. Makasih udah ngingetin, {mc}.\"",
    next: "ep3_t10_ok_2"
  },
  ep3_t10_ok_2: {
    chapter: "Ep 3 — Hari 5: Malam Sebelum UTS",
    bg: "assets/bg/Kamar_Siang.jpg",
    speaker: "{mc}",
    text: "Bagus, akhirnya dia mau istirahat juga.",
    next: "ep3_104"
  },
  ep3_t10_dilemma_1: {
    chapter: "Ep 3 — Hari 5: Malam Sebelum UTS",
    bg: "assets/bg/Kamar_Siang.jpg",
    speaker: "Chat Alya",
    text: "\"Oke deal, lima belas menit aja biar aku tenang tidurnya!\"",
    next: "ep3_t10_dilemma_2"
  },
  ep3_t10_dilemma_2: {
    chapter: "Ep 3 — Hari 5: Malam Sebelum UTS",
    bg: "assets/bg/Kamar_Siang.jpg",
    speaker: "{mc}",
    text: "Tepat lima belas menit langsung suruh tidur.",
    next: "ep3_104"
  },
  ep3_t10_gombal_1: {
    chapter: "Ep 3 — Hari 5: Malam Sebelum UTS",
    bg: "assets/bg/Kamar_Siang.jpg",
    speaker: "Chat Alya",
    text: "\"Jangan ngajarin begadang sampai subuh dong, nanti kita berdua malah telat ujian!\"",
    next: "ep3_t10_gombal_2"
  },
  ep3_t10_gombal_2: {
    chapter: "Ep 3 — Hari 5: Malam Sebelum UTS",
    bg: "assets/bg/Kamar_Siang.jpg",
    speaker: "{mc}",
    text: "Waduh, malah kena tegur balik...",
    next: "ep3_104"
  },

  // --- HARI 6 — BABAK 11: SENIN PAGI TEPAT SEBELUM RUANG UJIAN ---
  ep3_104: {
    chapter: "Ep 3 — Hari 6: Detik Menjelang Ujian",
    bg: "assets/bg/Lorong_Kampus.jpg",
    char: "assets/char/alya_canggung.png",
    speaker: "Narator",
    text: "Senin pukul 07.45 pagi di depan ruang ujian. Pengawas sudah mulai memanggil mahasiswa untuk masuk ruangan.",
    next: "ep3_105"
  },
  ep3_105: {
    chapter: "Ep 3 — Hari 6: Detik Menjelang Ujian",
    bg: "assets/bg/Lorong_Kampus.jpg",
    char: "assets/char/alya_canggung.png",
    speaker: "Alya",
    text: "{mc}, kok mendadak jantungku deg-degan banget ya? Rasanya semua sintaks yang aku baca semalam tiba-tiba nge-blank...",
    next: "ep3_trap11"
  },

  ep3_trap11: {
    chapter: "Ep 3 — Hari 6: Detik Menjelang Ujian",
    bg: "assets/bg/Lorong_Kampus.jpg",
    char: "assets/char/alya_canggung.png",
    speaker: "{mc} (Batin)",
    thought: true,
    text: "(Alya menggenggam kartu ujiannya erat-erat sambil terus membolak-balik catatan kecil dengan napas cepat.)",
    choices: [
      { text: "\"Tuh kan, makanya jangan terlalu dipikirin berat-berat, sekarang malah lupa semua.\"", affection: -15, target: "ep3_t11_bad_1" },
      { text: "\"Tarik napas, lihat mukaku aja, nanti rumusnya otomatis muncul di kepalamu.\"", affection: -15, target: "ep3_t11_gombal_1" },
      { text: "\"Tutup dulu catatannya, Al. Kamu udah latihan berkali-kali minggu ini—tarik napas pelan, fokus kerjain dari soal yang paling gampang dulu.\"", affection: 9, target: "ep3_t11_ok_1" }
    ]
  },
  ep3_t11_ok_1: {
    chapter: "Ep 3 — Hari 6: Detik Menjelang Ujian",
    bg: "assets/bg/Lorong_Kampus.jpg",
    char: "assets/char/alya_senyum.png",
    speaker: "Alya",
    text: "Huuuh... iya, bener. Aku pasti bisa. Semangat juga buat ujianmu, {mc}!",
    next: "ep3_t11_ok_2"
  },
  ep3_t11_ok_2: {
    chapter: "Ep 3 — Hari 6: Detik Menjelang Ujian",
    bg: "assets/bg/Lorong_Kampus.jpg",
    char: "assets/char/alya_senyum.png",
    speaker: "{mc}",
    text: "Semangat, Al. Ketemu di kantin habis ujian selesai!",
    next: "ep3_115"
  },
  ep3_t11_gombal_1: {
    chapter: "Ep 3 — Hari 6: Detik Menjelang Ujian",
    bg: "assets/bg/Lorong_Kampus.jpg",
    char: "assets/char/alya_ngambek.png",
    speaker: "Alya",
    text: "Nggak ngaruh tahu nggak sih! Udah ah aku masuk ruangan duluan!",
    next: "ep3_t11_gombal_2"
  },
  ep3_t11_gombal_2: {
    chapter: "Ep 3 — Hari 6: Detik Menjelang Ujian",
    bg: "assets/bg/Lorong_Kampus.jpg",
    char: "assets/char/alya_canggung.png",
    speaker: "{mc}",
    text: "Semangat ujiannya, Al!",
    next: "ep3_115"
  },
  ep3_t11_bad_1: {
    chapter: "Ep 3 — Hari 6: Detik Menjelang Ujian",
    bg: "assets/bg/Lorong_Kampus.jpg",
    char: "assets/char/alya_ngambek.png",
    speaker: "Alya",
    text: "Bukannya nenangin malah bikin makin panik... aku masuk duluan.",
    next: "ep3_t11_bad_2"
  },
  ep3_t11_bad_2: {
    chapter: "Ep 3 — Hari 6: Detik Menjelang Ujian",
    bg: "assets/bg/Lorong_Kampus.jpg",
    char: "assets/char/alya_canggung.png",
    speaker: "{mc}",
    text: "Aduh, salah ngomong pas dia lagi tegang...",
    next: "ep3_115"
  },

  // --- HARI 6 — BABAK 12: UJIAN LANCAR & LOLOS FINAL LOMBA ---
  ep3_115: {
    chapter: "Ep 3 — Hari 6: Kabar Gembira Siang Hari",
    bg: "assets/bg/Kantin.jpg",
    char: "assets/char/alya_senyum.png",
    speaker: "Narator",
    text: "Pukul 10.30 pagi di kantin. Soal UTS ternyata banyak yang mirip dengan latihan yang kalian bedah kemarin, dan layar ponsel Alya mendadak menyala.",
    next: "ep3_116"
  },
  ep3_116: {
    chapter: "Ep 3 — Hari 6: Kabar Gembira Siang Hari",
    bg: "assets/bg/Kantin.jpg",
    char: "assets/char/alya_kaget.png",
    speaker: "Alya",
    text: "{mc}! Lihat pengumuman di grup lomba—timku sama Kak Damar lolos ke babak final nasional!",
    next: "ep3_117"
  },
  ep3_117: {
    chapter: "Ep 3 — Hari 6: Kabar Gembira Siang Hari",
    bg: "assets/bg/Kantin.jpg",
    char: "assets/char/kevin_senyum.png",
    speaker: "Kevin",
    text: "Wih, gokil! Udah ujian lancar, tembus final nasional pula! Traktiran es teh satu meja nih, Al!",
    next: "ep3_trap12"
  },

  ep3_trap12: {
    chapter: "Ep 3 — Hari 6: Kabar Gembira Siang Hari",
    bg: "assets/bg/Kantin.jpg",
    char: "assets/char/alya_senyum.png",
    speaker: "{mc} (Batin)",
    thought: true,
    text: "(Alya menatap layar ponselnya dengan mata berbinar lalu tersenyum lebar ke arahku.)",
    choices: [
      { text: "\"Udah jago query, lolos final lomba nasional pula—makin bangga punya pacar kayak kamu, Al.\"", affection: 3, target: "ep3_t12_gombal_1" },
      { text: "\"Selamat, Al! Kerja kerasmu begadang dan latihan minggu ini beneran terbayar lunas.\"", affection: 8, target: "ep3_t12_ok_1" },
      { text: "\"Berarti minggu depan makin sibuk lagi dong jadwalmu sama Kak Damar?\"", affection: -15, target: "ep3_t12_bad_1" }
    ]
  },
  ep3_t12_ok_1: {
    chapter: "Ep 3 — Hari 6: Kabar Gembira Siang Hari",
    bg: "assets/bg/Kantin.jpg",
    char: "assets/char/alya_senyum.png",
    speaker: "Alya",
    text: "Makasih banyak, {mc}! Ini juga berkat kamu yang selalu bantu nenangin dan nemenin belajar!",
    next: "ep3_t12_ok_2"
  },
  ep3_t12_ok_2: {
    chapter: "Ep 3 — Hari 6: Kabar Gembira Siang Hari",
    bg: "assets/bg/Kantin.jpg",
    char: "assets/char/alya_senyum.png",
    speaker: "{mc}",
    text: "Biar Kevin aku yang traktir es teh, kamu duduk santai aja.",
    next: "ep3_122"
  },
  ep3_t12_gombal_1: {
    chapter: "Ep 3 — Hari 6: Kabar Gembira Siang Hari",
    bg: "assets/bg/Kantin.jpg",
    char: "assets/char/alya_salting.png",
    speaker: "Alya",
    text: "D-diem ah ada Kevin di sebelah! Tapi makasih, {mc}!",
    next: "ep3_t12_gombal_2"
  },
  ep3_t12_gombal_2: {
    chapter: "Ep 3 — Hari 6: Kabar Gembira Siang Hari",
    bg: "assets/bg/Kantin.jpg",
    char: "assets/char/alya_senyum.png",
    speaker: "{mc}",
    text: "Haha, selamat sekali lagi ya, Al.",
    next: "ep3_122"
  },
  ep3_t12_bad_1: {
    chapter: "Ep 3 — Hari 6: Kabar Gembira Siang Hari",
    bg: "assets/bg/Kantin.jpg",
    char: "assets/char/alya_datar.png",
    speaker: "Alya",
    text: "Baru aja seneng dapet pengumuman lolos final, langsung disindir soal jadwal...",
    next: "ep3_t12_bad_2"
  },
  ep3_t12_bad_2: {
    chapter: "Ep 3 — Hari 6: Kabar Gembira Siang Hari",
    bg: "assets/bg/Kantin.jpg",
    char: "assets/char/alya_canggung.png",
    speaker: "{mc}",
    text: "Eh, maksudku selamat ya, Al, bukan nyindir...",
    next: "ep3_122"
  },

  // --- HARI 7 — BABAK 13: RABU SORE & OBROLAN JUJUR SOAL MASA DEPAN ---
  ep3_122: {
    chapter: "Ep 3 — Hari 7: Melangkah Bersama",
    bg: "assets/bg/Cafe.jpg",
    char: "assets/char/alya_senyum.png",
    speaker: "Narator",
    text: "Rabu pukul 16.30 sore di kafe biasa. Pekan UTS telah usai dan suasana terasa jauh lebih tenang.",
    next: "ep3_123"
  },
  ep3_123: {
    chapter: "Ep 3 — Hari 7: Melangkah Bersama",
    bg: "assets/bg/Cafe.jpg",
    char: "assets/char/alya_canggung.png",
    speaker: "Alya",
    text: "{mc}, kalau semester depan aku makin aktif ikut lomba atau kepanitiaan, kamu jujur nggak bakal keberatan kan?",
    next: "ep3_124"
  },
  ep3_124: {
    chapter: "Ep 3 — Hari 7: Melangkah Bersama",
    bg: "assets/bg/Cafe.jpg",
    char: "assets/char/alya_canggung.png",
    speaker: "Alya",
    text: "Soalnya aku nggak mau ambisiku malah bikin kamu ngerasa dinomorduakan...",
    next: "ep3_trap13"
  },

  ep3_trap13: {
    chapter: "Ep 3 — Hari 7: Melangkah Bersama",
    bg: "assets/bg/Cafe.jpg",
    char: "assets/char/alya_canggung.png",
    speaker: "{mc} (Batin)",
    thought: true,
    text: "(Alya meletakkan kedua tangannya di atas meja, menatapku dengan ekspresi serius.)",
    choices: [
      { text: "\"Nggak usah mikir kejauhan, Al, yang penting hari ini kita mesra terus.\"", affection: -15, target: "ep3_t13_gombal_1" },
      { text: "\"Aku justru suka lihat kamu punya target jelas, Al. Selama kita saling ngabarin dan nyisihin waktu walau sebentar, sibuk bukan alasan buat renggang.\"", affection: 9, target: "ep3_t13_ok_1" },
      { text: "\"Ya memang harus milih prioritas sih, kalau semuanya dikejar pasti ada yang dikorbanin.\"", affection: -15, target: "ep3_t13_bad_1" }
    ]
  },
  ep3_t13_ok_1: {
    chapter: "Ep 3 — Hari 7: Melangkah Bersama",
    bg: "assets/bg/Cafe.jpg",
    char: "assets/char/alya_senyum.png",
    speaker: "Alya",
    text: "Denger jawabanmu bikin aku makin yakin... aku juga bakal selalu dukung proyek dan target kuliahmu, {mc}.",
    next: "ep3_t13_ok_2"
  },
  ep3_t13_ok_2: {
    chapter: "Ep 3 — Hari 7: Melangkah Bersama",
    bg: "assets/bg/Cafe.jpg",
    char: "assets/char/alya_senyum.png",
    speaker: "{mc}",
    text: "Deal. Yuk balik ke kampus bentar ambil jaketku yang ketinggalan di loker.",
    next: "ep3_129"
  },
  ep3_t13_gombal_1: {
    chapter: "Ep 3 — Hari 7: Melangkah Bersama",
    bg: "assets/bg/Cafe.jpg",
    char: "assets/char/alya_datar.png",
    speaker: "Alya",
    text: "Aku lagi ngajak diskusi serius soal ke depannya lho, {mc}, bukan main-main...",
    next: "ep3_t13_gombal_2"
  },
  ep3_t13_gombal_2: {
    chapter: "Ep 3 — Hari 7: Melangkah Bersama",
    bg: "assets/bg/Cafe.jpg",
    char: "assets/char/alya_canggung.png",
    speaker: "{mc}",
    text: "Maaf, Al, maksudku aku dukung penuh langkahmu kok. Yuk balik ke kampus ambil jaketku dulu.",
    next: "ep3_129"
  },
  ep3_t13_bad_1: {
    chapter: "Ep 3 — Hari 7: Melangkah Bersama",
    bg: "assets/bg/Cafe.jpg",
    char: "assets/char/alya_datar.png",
    speaker: "Alya",
    text: "Jadi maksudmu aku harus ngorbanin salah satunya? Ya udah yuk balik ke kampus dulu.",
    next: "ep3_t13_bad_2"
  },
  ep3_t13_bad_2: {
    chapter: "Ep 3 — Hari 7: Melangkah Bersama",
    bg: "assets/bg/Cafe.jpg",
    char: "assets/char/alya_canggung.png",
    speaker: "{mc}",
    text: "Aduh, salah tangkep dia...",
    next: "ep3_129"
  },

  // --- HARI 7 — BABAK 14: KLIMAKS AKHIR CERITA DI LORONG SENJA ---
  ep3_129: {
    chapter: "Ep 3 — Hari 7: Janji di Lorong Senja",
    bg: "assets/bg/Lorong_Kampus.jpg",
    char: "assets/char/alya_senyum.png",
    speaker: "Narator",
    text: "Pukul 17.30 sore. Lorong lantai dua kampus sudah sepi dengan cahaya senja masuk dari jendela besar.",
    next: "ep3_130"
  },
  ep3_130: {
    chapter: "Ep 3 — Hari 7: Janji di Lorong Senja",
    bg: "assets/bg/Lorong_Kampus.jpg",
    char: "assets/char/alya_salting.png",
    speaker: "Alya",
    text: "Ingat nggak sih beberapa minggu lalu di lorong ini aku judes banget pas pertama kali dipasangkan sama kamu?",
    next: "ep3_131"
  },
  ep3_131: {
    chapter: "Ep 3 — Hari 7: Janji di Lorong Senja",
    bg: "assets/bg/Lorong_Kampus.jpg",
    char: "assets/char/alya_senyum.png",
    speaker: "Alya",
    text: "Sekarang rasanya beda banget. {mc}, ke depannya kita jalanin semuanya bareng-bareng dengan jujur dan saling percaya ya?",
    next: "ep3_trap14"
  },

  ep3_trap14: {
    chapter: "Ep 3 — Hari 7: Janji di Lorong Senja",
    bg: "assets/bg/Lorong_Kampus.jpg",
    char: "assets/char/alya_senyum.png",
    speaker: "{mc} (Batin)",
    thought: true,
    text: "(Cahaya sore masuk melalui jendela lorong saat Alya menatapku tenang sambil menggenggam tanganku.)",
    choices: [
      { text: "\"Pokoknya ke mana pun kamu melangkah, aku bakal selalu jadi pengagum rahasia nomor satumu, Al.\"", affection: -15, target: "ending_gombal_fatal_ep3" },
      { text: "\"Aku siap, Al. Kita nggak perlu jalan terburu-buru—yang penting saling percaya, saling dukung, dan terus bertumbuh bareng.\"", affection: 10, target: "ending_true_ep3" },
      { text: "\"Kita jalanin aja dulu tanpa target apa-apa, lihat nanti gimana ke depannya.\"", affection: -15, target: "ending_ep3_ragu" }
    ]
  },

  ending_true_ep3: {
    chapter: "TRUE CLEAR — EPISODE 3 (GRAND FINALE)",
    cg: "assets/cg/cg_true_ep3.jpg",
    endingId: "true_ep3",
    speaker: "Alya",
    text: "Iya, {mc}... pelan-pelan tapi pasti, asalkan bareng kamu. Makasih udah jadi partner terbaikku di kampus maupun di luar kampus.",
    next: "ending_true_ep3_2"
  },
  ending_true_ep3_2: {
    chapter: "TRUE CLEAR — EPISODE 3 (GRAND FINALE)",
    cg: "assets/cg/cg_true_ep3.jpg",
    endingId: "true_ep3",
    speaker: "Alya",
    text: "Yuk pulang sebelum gelap—besok pagi jangan lupa sarapan bareng sebelum kelas pertama!",
    next: "ending_true_ep3_summary"
  },
  ending_true_ep3_summary: {
    chapter: "TRUE CLEAR — EPISODE 3 (GRAND FINALE)",
    cg: "assets/cg/cg_true_ep3.jpg",
    endingId: "true_ep3",
    speaker: "SISTEM",
    text: "[GRAND TRUE CLEAR] Selamat! Kamu berhasil menamatkan seluruh episode dengan komunikasi jujur, empati yang tepat, dan komitmen yang matang bersama Alya.",
    isEnding: true
  },
  ending_gombal_fatal_ep3: {
    chapter: "BAD ENDING: TIDAK PERNAH SERIUS",
    cg: "assets/cg/cg_bad.jpg",
    endingId: "bad_ending_global",
    speaker: "SISTEM",
    text: "[BAD ENDING] Di saat Alya mengajak membangun komitmen yang nyata, jawabanmu yang kembali berlindung di balik rayuan membuatnya ragu melangkah lebih jauh.",
    isEnding: true
  },
  ending_ep3_ragu: {
    chapter: "BAD ENDING: TANPA ARAH JELAS",
    cg: "assets/cg/cg_bad.jpg",
    endingId: "bad_ending_global",
    speaker: "SISTEM",
    text: "[BAD ENDING] Sikapmu yang ragu memberi kepastian membuat Alya memilih fokus mengejar targetnya sendiri tanpa menggantungkan harapan padamu.",
    isEnding: true
  },
  // ==========================================
  // EPISODE 4: PEKAN UJIAN & STATUS BARU
  // ==========================================
  ep4_start: {
    chapter: "Ep 4 — Hari 1: Pekan Ujian Dimulai",
    bg: "assets/bg/Lorong_Kampus.jpg",
    char: "assets/char/kevin_tengil.png",
    speaker: "Narator",
    text: "Hari pertama Pekan Ujian Tengah Semester tiba. Lorong kampus pagi ini jauh lebih hening dari biasanya—dipenuhi mahasiswa yang sibuk menghafal catatan terakhir.",
    next: "ep4_pagi_2"
  },
  ep4_pagi_2: {
    chapter: "Ep 4 — Hari 1: Pekan Ujian Dimulai",
    bg: "assets/bg/Lorong_Kampus.jpg",
    char: "assets/char/kevin_senyum.png",
    speaker: "Kevin",
    text: "Bro, gila sih! Denger-denger kuis pemanasan kemarin nilai Damar nyaris sempurna. Dosen sampai muji dia di grup angkatan!",
    next: "ep4_pagi_3"
  },
  ep4_pagi_3: {
    chapter: "Ep 4 — Hari 1: Pekan Ujian Dimulai",
    bg: "assets/bg/Lorong_Kampus.jpg",
    char: "assets/char/alya_ngambek.png",
    speaker: "Alya",
    text: "Berisik banget sih pagi-pagi, Vin! Nih, {mc}, baca ringkasan studi kasus yang kemarin kita bahas. Jangan ge-er, aku cuma nggak mau partner belajarku nilainya anjlok!",
    next: "ep4_damar_1"
  },
  ep4_damar_1: {
    chapter: "Ep 4 — Hari 1: Pekan Ujian Dimulai",
    bg: "assets/bg/Lorong_Kampus.jpg",
    char: "assets/char/damar_senyum.png",
    speaker: "Damar",
    text: "Pagi, Alya, {mc}. Semangat buat ujian hari ini ya. Oh iya Al, nanti siang habis ujian selesai, mau makan siang bareng sekalian bahas referensi lomba?",
    next: "ep4_choice_1"
  },
  ep4_choice_1: {
    chapter: "Ep 4 — Hari 1: Pekan Ujian Dimulai",
    bg: "assets/bg/Lorong_Kampus.jpg",
    char: "assets/char/alya_datar.png",
    speaker: "{mc} (Batin)",
    thought: true,
    text: "(Alya melirik sekilas ke arahku, menunggu reaksiku di depan Damar. Apa yang harus kukatakan?)",
    choices: [
      {
        text: "Tetap tenang dan hargai waktu belajar bareng Alya sebelum masuk kelas",
        affection: 10,
        target: "ep4_c1_baik"
      },
      {
        text: "Balas menyindir Damar dengan nada ketus di depan Alya",
        affection: -5,
        target: "ep4_c1_ketus"
      },
      {
        text: "Minder dan langsung mempersilakan Alya pergi sama Damar",
        affection: -10,
        target: "ep4_c1_minder"
      }
    ]
  },
  ep4_c1_baik: {
    chapter: "Ep 4 — Hari 1: Pekan Ujian Dimulai",
    bg: "assets/bg/Lorong_Kampus.jpg",
    char: "assets/char/alya_senyum.png",
    speaker: "{mc}",
    text: "Makasih, Mar. Kita juga udah siap kok—berkat catatan rangkuman Alya semalam. Ayo Al, keburu bel masuk.",
    next: "ep4_ujian_1"
  },
  ep4_c1_ketus: {
    chapter: "Ep 4 — Hari 1: Pekan Ujian Dimulai",
    bg: "assets/bg/Lorong_Kampus.jpg",
    char: "assets/char/alya_ngambek.png",
    speaker: "Alya",
    text: "Apaan sih kamu, {mc}? Orang nanya baik-baik malah dijawab judes. Ayo masuk kelas sekarang!",
    next: "ep4_ujian_1"
  },
  ep4_c1_minder: {
    chapter: "Ep 4 — Hari 1: Pekan Ujian Dimulai",
    bg: "assets/bg/Lorong_Kampus.jpg",
    char: "assets/char/alya_ngambek.png",
    speaker: "Alya",
    text: "Kok kamu malah nyuruh-nyuruh aku sih?! Terserah kamu deh!",
    next: "ep4_ujian_1"
  },
  ep4_ujian_1: {
    chapter: "Ep 4 — Ruang Ujian UTS",
    bg: "assets/bg/Lorong_Kampus.jpg",
    speaker: "Narator",
    text: "Dua jam berlalu di dalam ruang ujian yang sunyi. Soal studi kasus logika di halaman terakhir ternyata persis dengan pola latihan yang dibedah bersama Alya kemarin.",
    next: "ep4_ujian_2"
  },
  ep4_ujian_2: {
    chapter: "Ep 4 — Ruang Ujian UTS",
    bg: "assets/bg/Lorong_Kampus.jpg",
    speaker: "{mc} (Batin)",
    thought: true,
    text: "(Semua alur logikanya masuk akal. Tinggal rapikan bagian akhir... selesai!)",
    next: "ep4_kantin_1"
  },
  ep4_kantin_1: {
    chapter: "Ep 4 — Rekap Nilai di Kantin",
    bg: "assets/bg/Kantin.jpg",
    char: "assets/char/kevin_senyum.png",
    speaker: "Kevin",
    text: "GOKIL, {mc}! Papan rekap nilai sementara udah keluar di portal! Nilai studi kasus kamu tembus 96, cuma selisih tipis banget sama Damar!",
    next: "ep4_kantin_damar"
  },
  ep4_kantin_damar: {
    chapter: "Ep 4 — Rekap Nilai di Kantin",
    bg: "assets/bg/Kantin.jpg",
    char: "assets/char/damar_senyum.png",
    speaker: "Damar",
    text: "Selamat, {mc}. Solusi algoritma kamu tadi lebih efisien dari punyaku. Pantes Alya milih belajar bareng kamu. Kayaknya ajakan makan siangku tadi pending dulu ya, Al. Duluan!",
    next: "ep4_choice_2"
  },
  ep4_choice_2: {
    chapter: "Ep 4 — Rekap Nilai di Kantin",
    bg: "assets/bg/Kantin.jpg",
    char: "assets/char/alya_salting.png",
    speaker: "Alya",
    text: "T-tuh kan! Apa kubilang, kalau kamu serius belajar juga pasti bisa. Jangan senyum-senyum gitu ah!",
    choices: [
      {
        text: "Goda Alya dan ajak dia keluar malam ini buat merayakan hasil UTS",
        affection: 10,
        target: "ep4_c2_ajak"
      },
      {
        text: "Sok jual mahal dan bilang semua itu murni karena otakmu sendiri",
        affection: -5,
        target: "ep4_c2_gengsi"
      }
    ]
  },
  ep4_c2_ajak: {
    chapter: "Ep 4 — Rekap Nilai di Kantin",
    bg: "assets/bg/Kantin.jpg",
    char: "assets/char/alya_senyum.png",
    speaker: "Alya",
    text: "B-boleh sih... lagian kepalaku juga capek habis mikir terus. Nanti malam jam tujuh jemput aku ya, jangan telat!",
    next: "ep4_cafe_1"
  },
  ep4_c2_gengsi: {
    chapter: "Ep 4 — Rekap Nilai di Kantin",
    bg: "assets/bg/Kantin.jpg",
    char: "assets/char/alya_ngambek.png",
    speaker: "Alya",
    text: "Oh gitu?! Ya udah, besok-besok nggak usah minta rangkuman lagi ke aku! Tapi nanti malam tetap temenin aku ngopi, titik!",
    next: "ep4_cafe_1"
  },
  ep4_cafe_1: {
    chapter: "Ep 4 — Malam Perayaan di Kafe",
    bg: "assets/bg/Cafe.jpg",
    char: "assets/char/alya_senyum.png",
    speaker: "Narator",
    text: "Malam harinya, suasana kafe terasa hangat dengan lampu temaram. Tanpa tumpukan diktat kuliah di atas meja, Alya terlihat jauh lebih tenang dan manis dari biasanya.",
    next: "ep4_cafe_2"
  },
  ep4_cafe_2: {
    chapter: "Ep 4 — Malam Perayaan di Kafe",
    bg: "assets/bg/Cafe.jpg",
    char: "assets/char/alya_datar.png",
    speaker: "Alya",
    text: "Jujur, kemarin aku sempat takut kamu bakal nyerah pas dibanding-bandingin sama Damar. Aku bawel dan suka marah-marah ke kamu tuh karena aku peduli, {mc}.",
    next: "ep4_cafe_3"
  },
  ep4_cafe_3: {
    chapter: "Ep 4 — Malam Perayaan di Kafe",
    bg: "assets/bg/Cafe.jpg",
    char: "assets/char/alya_salting.png",
    speaker: "Alya",
    text: "Cuma... kadang aku capek kalau orang-orang tahunya kita cuma 'partner belajar' atau 'teman satu kelas' doang.",
    next: "ep4_choice_3"
  },
  ep4_choice_3: {
    chapter: "Ep 4 — Malam Perayaan di Kafe",
    bg: "assets/bg/Cafe.jpg",
    char: "assets/char/alya_datar.png",
    speaker: "{mc} (Batin)",
    thought: true,
    text: "(Tatapan Alya tertuju lurus ke cangkir kopinya, menunggu kejujuranku.)",
    choices: [
      {
        text: "Akui bahwa alasanmu berjuang keras di UTS ini karena ingin pantas di samping Alya",
        affection: 15,
        target: "ep4_c3_jujur"
      },
      {
        text: "Alihkan pembicaraan ke rencana liburan semester karena gugup",
        affection: -10,
        target: "ep4_c3_ngeles"
      }
    ]
  },
  ep4_c3_jujur: {
    chapter: "Ep 4 — Malam Perayaan di Kafe",
    bg: "assets/bg/Cafe.jpg",
    char: "assets/char/alya_salting.png",
    speaker: "Alya",
    text: "Kamu tuh... kalau ngomong suka bikin orang nggak bisa bales marah tahu nggak?! Ayo keluar, udaranya mulai pengap di dalam.",
    next: "ep4_jalan_1"
  },
  ep4_c3_ngeles: {
    chapter: "Ep 4 — Malam Perayaan di Kafe",
    bg: "assets/bg/Cafe.jpg",
    char: "assets/char/alya_ngambek.png",
    speaker: "Alya",
    text: "Hmph. Selalu aja muter-muter kalau diajak ngomong serius. Ayo pulang aja deh.",
    next: "ep4_jalan_1"
  },
  ep4_jalan_1: {
    chapter: "Ep 4 — Kepastian di Taman Malam",
    bg: "assets/bg/Taman_Malam.jpg",
    char: "assets/char/alya_datar.png",
    speaker: "Narator",
    text: "Kami berjalan berdampingan menyusuri trotoar malam yang diterangi lampu jalan. Angin malam berembus pelan, membuat langkah Alya mendadak melambat.",
    next: "ep4_jalan_2"
  },
  ep4_jalan_2: {
    chapter: "Ep 4 — Kepastian di Taman Malam",
    bg: "assets/bg/Taman_Malam.jpg",
    char: "assets/char/alya_datar.png",
    speaker: "Alya",
    text: "{mc}... berhenti bentar di taman depan yuk. Aku mau nanya satu hal terakhir sebelum kita pulang.",
    next: "ep4_taman_1"
  },
  ep4_taman_1: {
    chapter: "Ep 4 — Kepastian di Taman Malam",
    bg: "assets/bg/Taman_Malam.jpg",
    char: "assets/char/alya_salting.png",
    speaker: "Alya",
    text: "Ujian tengah semester udah kelar. Pembuktian kamu juga udah jelas. Sekarang tinggal satu hal yang masih gantung: kita ini sebenarnya apa, {mc}?",
    next: "ep4_choice_4"
  },
  ep4_choice_4: {
    chapter: "Ep 4 — Kepastian di Taman Malam",
    bg: "assets/bg/Taman_Malam.jpg",
    char: "assets/char/alya_netral.png",
    speaker: "{mc} (Batin)",
    thought: true,
    text: "(Di bawah lampu taman malam yang tenang, tidak ada lagi alasan untuk bersembunyi di balik gengsi.)",
    choices: [
      {
        text: "\"Aku nggak mau cuma jadi teman belajar. Jadi pacarku, Al.\"",
        affection: 20,
        target: "ending_true_ep4"
      },
      {
        text: "\"Jalanin aja dulu kayak sekarang, nggak usah buru-buru kasih status.\"",
        affection: -20,
        target: "ep4_gantung_1"
      }
    ]
  },
  ending_true_ep4: {
    chapter: "TRUE CLEAR — EPISODE 4",
    cg: "assets/cg/cg_true_ep4.jpg",
    endingId: "true_ep4",
    speaker: "Alya",
    text: "Eh—?! B-bisa nggak sih ngomongnya pelan-pelan?! Jantungku hampir copot tahu nggak!",
    next: "ending_true_ep4_2"
  },
  ending_true_ep4_2: {
    chapter: "TRUE CLEAR — EPISODE 4",
    cg: "assets/cg/cg_true_ep4.jpg",
    endingId: "true_ep4",
    speaker: "Alya",
    text: "Lama banget sih nembaknya, dasar cowok nggak peka... Iya, aku mau. Mulai malam ini kamu resmi punyaku, jangan berani-berani genit sama cewek lain di kampus!",
    next: "ending_true_ep4_summary"
  },
  ending_true_ep4_summary: {
    chapter: "TRUE CLEAR — EPISODE 4",
    cg: "assets/cg/cg_true_ep4.jpg",
    endingId: "true_ep4",
    speaker: "SISTEM",
    text: "[TRUE CLEAR EPISODE 4] Status Baru: Resmi Milik Bersama! Ujian telah terlewati dan status hubungan kini jelas—namun tantangan baru bernama Clarissa sudah menunggu di kampus.",
    isEnding: true
  },
  ep4_gantung_1: {
    chapter: "Ep 4 — Kepastian di Taman Malam",
    bg: "assets/bg/Taman_Malam.jpg",
    char: "assets/char/alya_ngambek.png",
    speaker: "Alya",
    text: "Oh... jadi selama ini cuma aku yang berharap lebih ya? Maaf udah ganggu waktu kamu, {mc}. Aku pulang duluan.",
    next: "bad_ending_polos"
  }
};