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
    available: false,
    startScene: "ep4_start",
    requires: "ep3"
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
  // EPISODE 1: HARI PERTAMA YANG DINGIN (4 HARI KEJADIAN, 14 JEBAKAN)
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
    text: "(Baru kenalan lima detik langsung ditodong mental. Jangan kelihatan lembek atau ngeremehin.)",
    choices: [
      { text: "\"Bagi dua aja porsinya sekarang. Kalau aku telat, coret namaku.\"", affection: 10, target: "ep1_t1_ok_1" },
      { text: "\"Galak-galak gini tetep manis kok, Al. Ayo mulai diskusi.\"", affection: 3, target: "ep1_t1_gombal_1" },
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
    text: "(Alya udah mulai kesel digodain anak kelas soal partner kelompoknya...)",
    choices: [
      { text: "\"Tenang, Rin, nilai kelompok kami nggak bakal di bawah kalian kok.\"", affection: 10, target: "ep1_t2_ok_1" },
      { text: "\"Justru karena partnernya Alya, aku bakal kerja dua kali lebih serius.\"", affection: 3, target: "ep1_t2_gombal_1" },
      { text: "\"Doain aja deh, Rin, semoga aku selamat sampai Senin depan.\"", affection: -15, target: "ep1_t2_bad_1" }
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
    text: "Di sudut kantin, Alya langsung membuka modul tanpa melirik daftar menu.",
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
    text: "(Muka pucet gitu bilang nggak laper sambil megang perut... jelas gengsi doang.)",
    choices: [
      { text: "Ambilin roti bakar & teh hangat tanpa nanya, lalu taruh di mejanya.", affection: 10, target: "ep1_t3_ok_1" },
      { text: "\"Oke deh, aku pesen buatku dulu. Kalau berubah pikiran bilang ya.\"", affection: -15, target: "ep1_t3_bad_1" },
      { text: "\"Beneran nggak mau? Nanti kalau kamu lemes aku nggak fokus lho.\"", affection: 3, target: "ep1_t3_gombal_1" }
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
    text: "Buat ganjel perut aja, Al. Mubazir kalau nggak dimakan, aku yang traktir.",
    next: "ep1_t3_ok_3"
  },
  ep1_t3_ok_3: {
    chapter: "Ep 1 — Hari 1: Kantin Kampus",
    bg: "assets/bg/Kantin.jpg",
    char: "assets/char/alya_senyum.png",
    speaker: "Alya",
    text: "Pemaksaan banget sih... Ya udah aku makan, tapi besok gantian aku yang traktir kopi. Makasih, {mc}.",
    next: "ep1_32"
  },
  ep1_t3_gombal_1: {
    chapter: "Ep 1 — Hari 1: Kantin Kampus",
    bg: "assets/bg/Kantin.jpg",
    char: "assets/char/alya_salting.png",
    speaker: "Alya",
    text: "Apaan sih nggak fokus segala! Emang aku apaan!",
    next: "ep1_t3_gombal_2"
  },
  ep1_t3_gombal_2: {
    chapter: "Ep 1 — Hari 1: Kantin Kampus",
    bg: "assets/bg/Kantin.jpg",
    char: "assets/char/alya_canggung.png",
    speaker: "{mc}",
    text: "Partner kelompoklah. Titip teh manis anget satu ya biar nggak masuk angin?",
    next: "ep1_t3_gombal_3"
  },
  ep1_t3_gombal_3: {
    chapter: "Ep 1 — Hari 1: Kantin Kampus",
    bg: "assets/bg/Kantin.jpg",
    char: "assets/char/alya_senyum.png",
    speaker: "Alya",
    text: "Ya udah, teh anget aja satu. Nanti aku ganti.",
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
    text: "(Dia lagi ngetes apakah aku mau ambil bagian yang sama beratnya atau milih yang gampang...)",
    choices: [
      { text: "\"Sanggup. Besok sore kita gabungin di kafe biar alurnya nyambung.\"", affection: 10, target: "ep1_t4_ok_1" },
      { text: "\"Buat kamu apa sih yang nggak sanggup, Al. Beres pokoknya.\"", affection: 3, target: "ep1_t4_gombal_1" },
      { text: "\"Gimana kalau aku bagian bikin slide presentasi aja biar pas?\"", affection: -15, target: "ep1_t4_bad_1" }
    ]
  },
  ep1_t4_ok_1: {
    chapter: "Ep 1 — Hari 1: Kantin Kampus",
    bg: "assets/bg/Kantin.jpg",
    char: "assets/char/alya_senyum.png",
    speaker: "Alya",
    text: "Deal. Besok Jumat habis kelas jam tiga langsung ketemu di kafe seberang kampus ya.",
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
    text: "Bentar aku cek dulu... Wah, rapi banget visualnya, Al. Cuma di bagian validasi pembayaran ini...",
    next: "ep1_45"
  },
  ep1_45: {
    chapter: "Ep 1 — Hari 2: Kerja Bareng di Kafe",
    bg: "assets/bg/Cafe.jpg",
    char: "assets/char/alya_ngambek.png",
    speaker: "Alya",
    text: "Kenapa berhenti? Kamu mau bilang bagianku salah atau berantakan?",
    next: "ep1_46"
  },
  ep1_46: {
    chapter: "Ep 1 — Hari 2: Kerja Bareng di Kafe",
    bg: "assets/bg/Cafe.jpg",
    char: "assets/char/alya_datar.png",
    speaker: "Alya",
    text: "Aku udah cek dua kali lho alurnya. Kalau kamu punya versi sendiri, ya udah terserah kamu mau ganti.",
    next: "ep1_trap5"
  },

  ep1_trap5: {
    chapter: "Ep 1 — Hari 2: Kerja Bareng di Kafe",
    bg: "assets/bg/Cafe.jpg",
    char: "assets/char/alya_datar.png",
    speaker: "{mc} (Batin)",
    thought: true,
    text: "(Jalur panahnya muter balik tanpa pintu keluar, tapi dia langsung pasang mode defensif.)",
    choices: [
      { text: "\"Udah rapi, tinggal tambah satu gerbang keluar biar pas sama tabelku.\"", affection: 10, target: "ep1_t5_ok_1" },
      { text: "\"Saking fokusnya lihat kamu, aku malah nemu satu panah kelewat nih.\"", affection: 3, target: "ep1_t5_gombal_1" },
      { text: "\"Alurnya masih muter, Al. Pakai format punyaku aja biar aman.\"", affection: -15, target: "ep1_t5_bad_1" }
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
    char: "assets/char/alya_salting.png",
    speaker: "Alya",
    text: "Fokus ke layar laptop, bukan ke mukaku! Mana panah yang kelewat?!",
    next: "ep1_t5_gombal_2"
  },
  ep1_t5_gombal_2: {
    chapter: "Ep 1 — Hari 2: Kerja Bareng di Kafe",
    bg: "assets/bg/Cafe.jpg",
    char: "assets/char/alya_senyum.png",
    speaker: "Alya",
    text: "Oh, di titik validasi ini ya. Oke aku tambahin sekarang.",
    next: "ep1_t5_gombal_3"
  },
  ep1_t5_gombal_3: {
    chapter: "Ep 1 — Hari 2: Kerja Bareng di Kafe",
    bg: "assets/bg/Cafe.jpg",
    char: "assets/char/alya_senyum.png",
    speaker: "{mc}",
    text: "Sip, langsung nyambung tuh sama kode di tabelku.",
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

  // --- HARI 2 — BABAK 6: CLARISSA & DINDA MAMPIR KE MEJA ---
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
    text: "{mc}, boleh minta tolong sebentar nggak? Query database punyaku error terus, kamu kan jago bagian itu~",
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
    text: "(Alya bilang 'bantuin aja', tapi tatapannya lurus ke layar laptop tanpa senyum sama sekali.)",
    choices: [
      { text: "\"Kirim screenshot error-nya ke WA aja ya, Ris, aku lagi ngejar target bareng Alya.\"", affection: 10, target: "ep1_t6_ok_1" },
      { text: "\"Maaf ya, Ris, hari ini aku udah dikontrak eksklusif sama Alya.\"", affection: 3, target: "ep1_t6_gombal_1" },
      { text: "\"Oke bentar ya, Al, aku ngecek laptop Clarissa lima menit.\"", affection: -15, target: "ep1_t6_bad_1" }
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
  ep1_t6_gombal_1: {
    chapter: "Ep 1 — Hari 2: Kerja Bareng di Kafe",
    bg: "assets/bg/Cafe.jpg",
    char: "assets/char/clarissa_canggung.png",
    speaker: "Clarissa",
    text: "Hihi, iya deh yang lagi fokus berdua! Aku balik ke mejaku ya!",
    next: "ep1_t6_gombal_2"
  },
  ep1_t6_gombal_2: {
    chapter: "Ep 1 — Hari 2: Kerja Bareng di Kafe",
    bg: "assets/bg/Cafe.jpg",
    char: "assets/char/alya_salting.png",
    speaker: "Alya",
    text: "K-kontrak eksklusif apaan sih! Jangan ngomong aneh-aneh di depan orang!",
    next: "ep1_t6_gombal_3"
  },
  ep1_t6_gombal_3: {
    chapter: "Ep 1 — Hari 2: Kerja Bareng di Kafe",
    bg: "assets/bg/Cafe.jpg",
    char: "assets/char/alya_senyum.png",
    speaker: "{mc}",
    text: "Biar cepet paham maksudnya, Al. Yuk lanjut lagi.",
    next: "ep1_64"
  },
  ep1_t6_bad_1: {
    chapter: "Ep 1 — Hari 2: Kerja Bareng di Kafe",
    bg: "assets/bg/Cafe.jpg",
    char: "assets/char/alya_ngambek.png",
    speaker: "Alya",
    text: "Nggak usah buru-buru. Kalau mau ngobrol lama di sana juga silakan.",
    next: "ep1_t6_bad_2"
  },
  ep1_t6_bad_2: {
    chapter: "Ep 1 — Hari 2: Kerja Bareng di Kafe",
    bg: "assets/bg/Cafe.jpg",
    char: "assets/char/alya_datar.png",
    speaker: "{mc}",
    text: "Udah beres kok, cuma salah titik koma doang tadi. Lanjut yuk, Al.",
    next: "ep1_t6_bad_3"
  },
  ep1_t6_bad_3: {
    chapter: "Ep 1 — Hari 2: Kerja Bareng di Kafe",
    bg: "assets/bg/Cafe.jpg",
    char: "assets/char/alya_ngambek.png",
    speaker: "Alya",
    text: "Hmm. Lanjutin aja bagianmu.",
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
    speaker: "{mc}",
    text: "Tenang dulu, Al, tarik napas. Jangan panik.",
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
    text: "(Tangannya sampai gemetar karena takut disalahin...)",
    choices: [
      { text: "\"Santai, Al, bukan salahmu. Tadi pas kamu kirim draf awal udah aku simpan salinannya.\"", affection: 10, target: "ep1_t7_ok_1" },
      { text: "\"Nggak apa-apa, yang penting jangan senyummu yang ilang dari layar.\"", affection: 3, target: "ep1_t7_gombal_1" },
      { text: "\"Makanya lain kali nyalain autosave, Al, biar nggak kejadian kayak gini.\"", affection: -15, target: "ep1_t7_bad_1" }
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
    char: "assets/char/alya_salting.png",
    speaker: "Alya",
    text: "Sempet-sempetnya gombal pas file lagi error! Tapi makasih udah nggak nyalahin aku...",
    next: "ep1_t7_gombal_2"
  },
  ep1_t7_gombal_2: {
    chapter: "Ep 1 — Hari 2: Kerja Bareng di Kafe",
    bg: "assets/bg/Cafe.jpg",
    char: "assets/char/alya_senyum.png",
    speaker: "{mc}",
    text: "Sini aku bantu diktein poinnya biar ketik ulangnya cepet.",
    next: "ep1_t7_gombal_3"
  },
  ep1_t7_gombal_3: {
    chapter: "Ep 1 — Hari 2: Kerja Bareng di Kafe",
    bg: "assets/bg/Cafe.jpg",
    char: "assets/char/alya_senyum.png",
    speaker: "Alya",
    text: "Oke, makasih ya, {mc}!",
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
    text: "(Ternyata sikap dinginnya cuma cara dia melindungi diri...)",
    choices: [
      { text: "\"Wajar kamu waspada kalau pernah dikecewain, yang penting sekarang beres.\"", affection: 10, target: "ep1_t8_ok_1" },
      { text: "\"Untung aku sekelompok sama kamu, jadi tahu sisi lembutnya.\"", affection: 3, target: "ep1_t8_gombal_1" },
      { text: "\"Tenang, Al, aku beda kok. Kamu nggak perlu jaga jarak lagi.\"", affection: -15, target: "ep1_t8_bad_1" }
    ]
  },
  ep1_t8_ok_1: {
    chapter: "Ep 1 — Hari 2: Kerja Bareng di Kafe",
    bg: "assets/bg/Cafe.jpg",
    char: "assets/char/alya_salting.png",
    speaker: "Alya",
    text: "Makasih udah ngerti, {mc}... jujur aku kaget ternyata kamu sesabar ini ngadepin aku.",
    next: "ep1_t8_ok_2"
  },
  ep1_t8_ok_2: {
    chapter: "Ep 1 — Hari 2: Kerja Bareng di Kafe",
    bg: "assets/bg/Cafe.jpg",
    char: "assets/char/alya_senyum.png",
    speaker: "{mc}",
    text: "Aslinya kamu nggak segalak rumor yang Kevin ceritain kok.",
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
    char: "assets/char/alya_salting.png",
    speaker: "Alya",
    text: "S-sisi lembut apaan! Nggak usah muji-muji terus, bikin salah tingkah tahu!",
    next: "ep1_t8_gombal_2"
  },
  ep1_t8_gombal_2: {
    chapter: "Ep 1 — Hari 2: Kerja Bareng di Kafe",
    bg: "assets/bg/Cafe.jpg",
    char: "assets/char/alya_senyum.png",
    speaker: "{mc}",
    text: "Haha, ya udah yuk beresin barang, udah sore banget.",
    next: "ep1_t8_gombal_3"
  },
  ep1_t8_gombal_3: {
    chapter: "Ep 1 — Hari 2: Kerja Bareng di Kafe",
    bg: "assets/bg/Cafe.jpg",
    char: "assets/char/alya_senyum.png",
    speaker: "Alya",
    text: "Besok Sabtu sore jadi ngecek finalisasi kan? Kabarin ya.",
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

  // --- HARI 3 — BABAK 9: SABTU SIANG & TEROR CHAT SINGKAT ---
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
    text: "(Chat Clarissa masuk di grup dan aku telat bales 5 menit... muncul lagi 'gpp' pakai titik.)",
    choices: [
      { text: "Balas: \"Sorry baru megang HP, Al. Aku siap jalan ke kafe sekarang.\"", affection: 10, target: "ep1_t9_ok_1" },
      { text: "Balas: \"Jangan ngambek dong, Al, nanti manisnya ilang pas ketemu.\"", affection: 3, target: "ep1_t9_gombal_1" },
      { text: "Balas: \"Iya, Al, barusan Clarissa makasih doang di grup. Jam empat ya?\"", affection: -15, target: "ep1_t9_bad_1" }
    ]
  },
  ep1_t9_ok_1: {
    chapter: "Ep 1 — Hari 3: Teror Chat Singkat",
    bg: "assets/bg/Kamar_Siang.jpg",
    speaker: "Chat Alya",
    text: "\"Siapa juga yang nungguin... tapi aku juga udah siap-siap kok. Ketemu di kafe biasa jam setengah empat.\"",
    next: "ep1_t9_ok_2"
  },
  ep1_t9_ok_2: {
    chapter: "Ep 1 — Hari 3: Teror Chat Singkat",
    bg: "assets/bg/Kamar_Siang.jpg",
    speaker: "{mc}",
    text: "Sip, tanda titik dinginnya langsung ilang! OTW mandi dulu.",
    next: "ep1_94"
  },
  ep1_t9_gombal_1: {
    chapter: "Ep 1 — Hari 3: Teror Chat Singkat",
    bg: "assets/bg/Kamar_Siang.jpg",
    speaker: "Chat Alya",
    text: "\"Nggak ada yang ngambek! Cepetan siap-siap, setengah empat di kafe.\"",
    next: "ep1_t9_gombal_2"
  },
  ep1_t9_gombal_2: {
    chapter: "Ep 1 — Hari 3: Teror Chat Singkat",
    bg: "assets/bg/Kamar_Siang.jpg",
    speaker: "{mc}",
    text: "Haha, siap meluncur!",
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
    text: "(Cewek nanya 'kelihatan aneh nggak' itu artinya minta pendapat tulus, jangan jawab datar.)",
    choices: [
      { text: "\"Nggak aneh sama sekali, justru kelihatan lebih santai dan cocok banget.\"", affection: 10, target: "ep1_t10_ok_1" },
      { text: "\"Bahaya sih, Al, soalnya makin susah bikin aku fokus ke laptop.\"", affection: 3, target: "ep1_t10_gombal_1" },
      { text: "\"Biasa aja sih, mirip kayak anak kuliahan pas akhir pekan pada umumnya.\"", affection: -15, target: "ep1_t10_bad_1" }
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
    text: "(Muka Alya merah banget tapi dia penasaran kenapa aku nggak membantah keras...)",
    choices: [
      { text: "\"Makin dibantah makin diledekin Kevin. Lagian aku juga seneng jalan bareng kamu.\"", affection: 10, target: "ep1_t11_ok_1" },
      { text: "\"Soalnya dalam hati aku emang nganggep ini ngedate bonus nugas, Al.\"", affection: 3, target: "ep1_t11_gombal_1" },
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
    char: "assets/char/alya_salting.png",
    speaker: "Alya",
    text: "Enak aja ngedate tanpa izin! ...Tapi makasih buat hari ini, {mc}.",
    next: "ep1_t11_gombal_2"
  },
  ep1_t11_gombal_2: {
    chapter: "Ep 1 — Hari 3: Finalisasi Akhir Pekan",
    bg: "assets/bg/Cafe.jpg",
    char: "assets/char/alya_senyum.png",
    speaker: "{mc}",
    text: "Sama-sama, Al. Hati-hati pulangnya.",
    next: "ep1_t11_gombal_3"
  },
  ep1_t11_gombal_3: {
    chapter: "Ep 1 — Hari 3: Finalisasi Akhir Pekan",
    bg: "assets/bg/Cafe.jpg",
    char: "assets/char/alya_senyum.png",
    speaker: "Alya",
    text: "Sampai ketemu Senin ya!",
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
    text: "(Dia ngajak mampir sambil bilang 'terserah kamu aja'. Harus ambil keputusan jelas!)",
    choices: [
      { text: "\"Ke kedai es krim deket gerbang aja ya, merayakan nilai A kita!\"", affection: 10, target: "ep1_t12_ok_1" },
      { text: "\"Ke tempat yang adem biar bisa ngobrol lama sama kamu, Al.\"", affection: 3, target: "ep1_t12_gombal_1" },
      { text: "\"Aku ngikut kamu aja, Al. Kamu yang lebih hafal tempat enak sekitar sini.\"", affection: -15, target: "ep1_t12_bad_1" }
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
    text: "Pas banget berarti tebakanku. Yuk ke arah parkiran depan!",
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
    text: "(Langit udah gelap dan ojolnya nggak dapet-dapet, tapi dia masih sungkan ngerepotin...)",
    choices: [
      { text: "\"Batalin ojolnya, Al. Di jok motorku ada jas hujan cadangan, aku anter sampai depan kos.\"", affection: 10, target: "ep1_t13_ok_1" },
      { text: "\"Mana tega ninggalin cewek secantik kamu sendirian pas hujan deras gini.\"", affection: 3, target: "ep1_t13_gombal_1" },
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
    char: "assets/char/alya_salting.png",
    speaker: "Alya",
    text: "N-nggak usah gombal di tengah hujan juga kali! Nanti kamu masuk angin!",
    next: "ep1_t13_gombal_2"
  },
  ep1_t13_gombal_2: {
    chapter: "Ep 1 — Hari 4: Hujan di Parkiran",
    bg: "assets/bg/Lorong_Kampus.jpg",
    char: "assets/char/alya_senyum.png",
    speaker: "{mc}",
    text: "Tenang, di jok ada jas hujan cadangan kok. Ayo aku anter pulang.",
    next: "ep1_t13_gombal_3"
  },
  ep1_t13_gombal_3: {
    chapter: "Ep 1 — Hari 4: Hujan di Parkiran",
    bg: "assets/bg/Lorong_Kampus.jpg",
    char: "assets/char/alya_senyum.png",
    speaker: "Alya",
    text: "Ya udah aku batalin ojolnya sekarang, makasih ya.",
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
    text: "(Jemarinya menarik pelan ujung lengan jaketmu sambil menunggu jawaban jujur...)",
    choices: [
      { text: "\"Karena aku lihat kamu tulus, Al, dan aku pengin kenal kamu lebih dekat.\"", affection: 10, target: "ending_true_ep1" },
      { text: "\"Soalnya sejak hari pertama aku udah betah banget deket sama kamu.\"", affection: 3, target: "ending_gombal_ep1" },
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
  ending_gombal_ep1: {
    chapter: "TRUE CLEAR — EPISODE 1",
    cg: "assets/cg/cg_true_ep1.jpg",
    endingId: "true_ep1",
    speaker: "Alya",
    text: "D-dasar gombal... baru kenal seminggu aja udah bikin aku salah tingkah tahu nggak sih?",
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
    text: "[GAME OVER - Hati 0%] Rentetan jawaban kaku dan kurang peka bikin Alya kehilangan respek sejak awal. Dia memilih menjauh begitu tugas selesai.",
    isEnding: true
  },

  // =========================================================================
  // EPISODE 2: KODE SINGKAT & CEMBURU HALUS (4 HARI KEJADIAN, 14 JEBAKAN)
  // =========================================================================

  // --- HARI 1 — BABAK 1: JAS HUJAN WANGI & GODAAN ANAK KELAS ---
  ep2_start: {
    chapter: "Ep 2 — Hari 1: Jas Hujan Wangi",
    bg: "assets/bg/Lorong_Kampus.jpg",
    char: "assets/char/alya_senyum.png",
    speaker: "Narator",
    text: "Selasa pukul 10.15 pagi di lorong fakultas, tepat sebelum kuliah pagi dimulai.",
    next: "ep2_02"
  },
  ep2_02: {
    chapter: "Ep 2 — Hari 1: Jas Hujan Wangi",
    bg: "assets/bg/Lorong_Kampus.jpg",
    char: "assets/char/alya_salting.png",
    speaker: "Alya",
    text: "Pagi, {mc}. Nih, jas hujanmu yang kemarin sore—udah aku cuci bersih sama kasih pewangi biar nggak apek.",
    next: "ep2_03"
  },
  ep2_03: {
    chapter: "Ep 2 — Hari 1: Jas Hujan Wangi",
    bg: "assets/bg/Lorong_Kampus.jpg",
    char: "assets/char/alya_senyum.png",
    speaker: "{mc}",
    text: "Wah, wangi banget beneran! Padahal tinggal dilipet aja juga nggak apa-apa, Al, makasih banyak.",
    next: "ep2_04"
  },
  ep2_04: {
    chapter: "Ep 2 — Hari 1: Jas Hujan Wangi",
    bg: "assets/bg/Lorong_Kampus.jpg",
    char: "assets/char/kevin_tengil.png",
    speaker: "Kevin",
    text: "Woy! Tugas kelompok udah kelar kemarin, pagi-pagi udah tuker-tukeran barang pribadi aja nih?!",
    next: "ep2_05"
  },
  ep2_05: {
    chapter: "Ep 2 — Hari 1: Jas Hujan Wangi",
    bg: "assets/bg/Lorong_Kampus.jpg",
    char: "assets/char/kevin_senyum.png",
    speaker: "Rina (Teman Kelas)",
    text: "Bau pewanginya kecium sampai sini lagi! Fix udah naik level nih statusnya!",
    next: "ep2_06"
  },
  ep2_06: {
    chapter: "Ep 2 — Hari 1: Jas Hujan Wangi",
    bg: "assets/bg/Lorong_Kampus.jpg",
    char: "assets/char/alya_salting.png",
    speaker: "Alya",
    text: "K-kalian berdua berisik banget sih! Kemarin hujan deras, masa aku nggak balikin jas hujannya?!",
    next: "ep2_07"
  },
  ep2_07: {
    chapter: "Ep 2 — Hari 1: Jas Hujan Wangi",
    bg: "assets/bg/Lorong_Kampus.jpg",
    char: "assets/char/alya_canggung.png",
    speaker: "Alya",
    text: "Eh, {mc}, kok kamu malah senyum-senyum doang di situ bukannya bantu jelasin?!",
    next: "ep2_trap1"
  },

  ep2_trap1: {
    chapter: "Ep 2 — Hari 1: Jas Hujan Wangi",
    bg: "assets/bg/Lorong_Kampus.jpg",
    char: "assets/char/alya_salting.png",
    speaker: "{mc} (Batin)",
    thought: true,
    text: "(Muka Alya udah semerah tomat gara-gara Kevin dan Rina, sementara dia nunggu reaksiku...)",
    choices: [
      { text: "\"Biarin aja, Al, makin dibantah makin semangat mereka godainnya.\"", affection: 10, target: "ep2_t1_ok_1" },
      { text: "\"Soalnya aku seneng aja lihat kamu salah tingkah pagi-pagi, Al.\"", affection: 3, target: "ep2_t1_gombal_1" },
      { text: "\"Iya, Vin, Rin, cuma balikin jas hujan doang kok, nggak ada apa-apa.\"", affection: -15, target: "ep2_t1_bad_1" }
    ]
  },
  ep2_t1_ok_1: {
    chapter: "Ep 2 — Hari 1: Jas Hujan Wangi",
    bg: "assets/bg/Lorong_Kampus.jpg",
    char: "assets/char/alya_salting.png",
    speaker: "Alya",
    text: "Tetep aja malu tahu nggak sih! ...Tapi bener juga sih, Kevin makin diladenin makin jadi.",
    next: "ep2_t1_ok_2"
  },
  ep2_t1_ok_2: {
    chapter: "Ep 2 — Hari 1: Jas Hujan Wangi",
    bg: "assets/bg/Lorong_Kampus.jpg",
    char: "assets/char/alya_senyum.png",
    speaker: "{mc}",
    text: "Nah kan. Nanti jam istirahat siang makan bareng di kantin yuk?",
    next: "ep2_t1_ok_3"
  },
  ep2_t1_ok_3: {
    chapter: "Ep 2 — Hari 1: Jas Hujan Wangi",
    bg: "assets/bg/Lorong_Kampus.jpg",
    char: "assets/char/alya_senyum.png",
    speaker: "Alya",
    text: "Boleh, nanti habis kelas langsung ketemu di depan pintu ya.",
    next: "ep2_11"
  },
  ep2_t1_gombal_1: {
    chapter: "Ep 2 — Hari 1: Jas Hujan Wangi",
    bg: "assets/bg/Lorong_Kampus.jpg",
    char: "assets/char/alya_salting.png",
    speaker: "Alya",
    text: "S-siapa yang salah tingkah?! Nggak usah ikut-ikutan kayak Kevin deh!",
    next: "ep2_t1_gombal_2"
  },
  ep2_t1_gombal_2: {
    chapter: "Ep 2 — Hari 1: Jas Hujan Wangi",
    bg: "assets/bg/Lorong_Kampus.jpg",
    char: "assets/char/alya_senyum.png",
    speaker: "{mc}",
    text: "Haha, ampun. Nanti siang makan bareng di kantin yuk?",
    next: "ep2_t1_gombal_3"
  },
  ep2_t1_gombal_3: {
    chapter: "Ep 2 — Hari 1: Jas Hujan Wangi",
    bg: "assets/bg/Lorong_Kampus.jpg",
    char: "assets/char/alya_senyum.png",
    speaker: "Alya",
    text: "Iya, awas telat keluar kelasnya.",
    next: "ep2_11"
  },
  ep2_t1_bad_1: {
    chapter: "Ep 2 — Hari 1: Jas Hujan Wangi",
    bg: "assets/bg/Lorong_Kampus.jpg",
    char: "assets/char/kevin_tengil.png",
    speaker: "Kevin",
    text: "Wahaha! Denger tuh, Al, langsung diklarifikasi 'nggak ada apa-apa' sama {mc}!",
    next: "ep2_t1_bad_2"
  },
  ep2_t1_bad_2: {
    chapter: "Ep 2 — Hari 1: Jas Hujan Wangi",
    bg: "assets/bg/Lorong_Kampus.jpg",
    char: "assets/char/alya_ngambek.png",
    speaker: "Alya",
    text: "Iya, emang nggak ada apa-apa! Aku masuk kelas duluan.",
    next: "ep2_t1_bad_3"
  },
  ep2_t1_bad_3: {
    chapter: "Ep 2 — Hari 1: Jas Hujan Wangi",
    bg: "assets/bg/Lorong_Kampus.jpg",
    char: "assets/char/alya_datar.png",
    speaker: "{mc}",
    text: "Waduh, salah ngomong di depan Kevin malah bikin dia kesel...",
    next: "ep2_11"
  },

  // --- HARI 1 — BABAK 2: BEKAL MANIS CLARISSA DI DEPAN PINTU KELAS ---
  ep2_11: {
    chapter: "Ep 2 — Hari 1: Bekal dari Clarissa",
    bg: "assets/bg/Lorong_Kampus.jpg",
    char: "assets/char/clarissa_manja.png",
    speaker: "Narator",
    text: "Pukul 12.10 siang. Baru keluar pintu kelas, Clarissa sudah menunggu sambil membawa kotak kue.",
    next: "ep2_12"
  },
  ep2_12: {
    chapter: "Ep 2 — Hari 1: Bekal dari Clarissa",
    bg: "assets/bg/Lorong_Kampus.jpg",
    char: "assets/char/clarissa_manja.png",
    speaker: "Clarissa",
    text: "Kak {mc}! Ini brownies panggang buatanku sendiri, khusus buat tanda terima kasih karena udah bantuin query SQL kemarin!",
    next: "ep2_13"
  },
  ep2_13: {
    chapter: "Ep 2 — Hari 1: Bekal dari Clarissa",
    bg: "assets/bg/Lorong_Kampus.jpg",
    char: "assets/char/clarissa_senyum.png",
    speaker: "Clarissa",
    text: "Sekalian makan siang bareng di kantin yuk? Aku pengin nanya satu bagian lagi sambil makan~",
    next: "ep2_14"
  },
  ep2_14: {
    chapter: "Ep 2 — Hari 1: Bekal dari Clarissa",
    bg: "assets/bg/Lorong_Kampus.jpg",
    char: "assets/char/alya_ngambek.png",
    speaker: "Alya",
    text: "Oh, udah ada yang bawain bekal spesial ternyata. Ya udah sana makan bareng Clarissa, {mc}, aku bisa ke kantin sendiri.",
    next: "ep2_trap2"
  },

  ep2_trap2: {
    chapter: "Ep 2 — Hari 1: Bekal dari Clarissa",
    bg: "assets/bg/Lorong_Kampus.jpg",
    char: "assets/char/clarissa_manja.png",
    speaker: "{mc} (Batin)",
    thought: true,
    text: "(Clarissa nyodorin kotak brownies sambil megang ujung mapku, sementara Alya udah siap balik badan...)",
    choices: [
      { text: "\"Makasih, Ris, ditaruh meja tengah kantin aja biar dimakan bareng Alya juga.\"", affection: 10, target: "ep2_t2_ok_1" },
      { text: "\"Makasih, Ris, tapi perutku udah keburu dijadwalin makan bareng Alya.\"", affection: 3, target: "ep2_t2_gombal_1" },
      { text: "\"Wah kebetulan banget aku belum makan siang! Ayo bareng, Ris!\"", affection: -15, target: "ep2_t2_bad_1" }
    ]
  },
  ep2_t2_ok_1: {
    chapter: "Ep 2 — Hari 1: Bekal dari Clarissa",
    bg: "assets/bg/Lorong_Kampus.jpg",
    char: "assets/char/clarissa_canggung.png",
    speaker: "Clarissa",
    text: "Eh, b-boleh aja sih kalau mau dibagi bareng... tapi aku ada janji sama Dinda habis ini. Buat kalian aja ya!",
    next: "ep2_t2_ok_2"
  },
  ep2_t2_ok_2: {
    chapter: "Ep 2 — Hari 1: Bekal dari Clarissa",
    bg: "assets/bg/Lorong_Kampus.jpg",
    char: "assets/char/alya_salting.png",
    speaker: "Alya",
    text: "Tuh kan, begitu diajak ramean langsung pamit dia. Udah ayo masuk kantin, {mc}.",
    next: "ep2_t2_ok_3"
  },
  ep2_t2_ok_3: {
    chapter: "Ep 2 — Hari 1: Bekal dari Clarissa",
    bg: "assets/bg/Lorong_Kampus.jpg",
    char: "assets/char/alya_senyum.png",
    speaker: "{mc}",
    text: "Lumayan nih brownies gratis buat pencuci mulut kita habis makan siang.",
    next: "ep2_22"
  },
  ep2_t2_gombal_1: {
    chapter: "Ep 2 — Hari 1: Bekal dari Clarissa",
    bg: "assets/bg/Lorong_Kampus.jpg",
    char: "assets/char/clarissa_senyum.png",
    speaker: "Clarissa",
    text: "Hihi, iya deh yang udah punya jadwal tetap! Titip browniesnya aja ya, duluan!",
    next: "ep2_t2_gombal_2"
  },
  ep2_t2_gombal_2: {
    chapter: "Ep 2 — Hari 1: Bekal dari Clarissa",
    bg: "assets/bg/Lorong_Kampus.jpg",
    char: "assets/char/alya_salting.png",
    speaker: "Alya",
    text: "Siapa juga yang bikin jadwal makan bareng! Cepetan jalan!",
    next: "ep2_t2_gombal_3"
  },
  ep2_t2_gombal_3: {
    chapter: "Ep 2 — Hari 1: Bekal dari Clarissa",
    bg: "assets/bg/Lorong_Kampus.jpg",
    char: "assets/char/alya_senyum.png",
    speaker: "{mc}",
    text: "Iya, bos, siap meluncur ke kantin.",
    next: "ep2_22"
  },
  ep2_t2_bad_1: {
    chapter: "Ep 2 — Hari 1: Bekal dari Clarissa",
    bg: "assets/bg/Lorong_Kampus.jpg",
    char: "assets/char/clarissa_manja.png",
    speaker: "Clarissa",
    text: "Yeay, makasih {mc}! Ayo kita cari meja di pojok sana!",
    next: "ep2_t2_bad_2"
  },
  ep2_t2_bad_2: {
    chapter: "Ep 2 — Hari 1: Bekal dari Clarissa",
    bg: "assets/bg/Lorong_Kampus.jpg",
    char: "assets/char/alya_ngambek.png",
    speaker: "Alya",
    text: "Selamat makan siang berdua.",
    next: "ep2_t2_bad_3"
  },
  ep2_t2_bad_3: {
    chapter: "Ep 2 — Hari 1: Bekal dari Clarissa",
    bg: "assets/bg/Lorong_Kampus.jpg",
    char: "assets/char/alya_datar.png",
    speaker: "{mc}",
    text: "Eh, Al, tunggu—waduh, dia langsung jalan cepet ke meja paling ujung!",
    next: "ep2_22"
  },

  // --- HARI 1 — BABAK 3: PERTANYAAN JEBAKAN SOAL CLARISSA DI KANTIN ---
  ep2_22: {
    chapter: "Ep 2 — Hari 1: Kantin Kampus",
    bg: "assets/bg/Kantin.jpg",
    char: "assets/char/kevin_tengil.png",
    speaker: "Kevin",
    text: "Gila lo, {mc}, baru minggu kedua udah dapet kiriman kue dari kembang kelas sebelah! Laris manis bener!",
    next: "ep2_23"
  },
  ep2_23: {
    chapter: "Ep 2 — Hari 1: Kantin Kampus",
    bg: "assets/bg/Kantin.jpg",
    char: "assets/char/kevin_senyum.png",
    speaker: "Dinda (Teman Kelas)",
    text: "Iya tuh, Clarissa emang terkenal jago bikin kue sama ramah banget ke semua orang. Ya kan, Al?",
    next: "ep2_24"
  },
  ep2_24: {
    chapter: "Ep 2 — Hari 1: Kantin Kampus",
    bg: "assets/bg/Kantin.jpg",
    char: "assets/char/alya_datar.png",
    speaker: "Alya",
    text: "Iya, kelihatan kok. Menurutmu gimana, {mc}? Clarissa anaknya manis dan ramah banget ya?",
    next: "ep2_trap3"
  },

  ep2_trap3: {
    chapter: "Ep 2 — Hari 1: Kantin Kampus",
    bg: "assets/bg/Kantin.jpg",
    char: "assets/char/alya_datar.png",
    speaker: "{mc} (Batin)",
    thought: true,
    text: "(Kevin dan Dinda langsung melotot ngasih kode bahaya—pertanyaan jebakan tingkat dewa!)",
    choices: [
      { text: "\"Ramah sih ke semua orang, tapi aku lebih nyaman sama yang judes tapi jujur.\"", affection: 10, target: "ep2_t3_ok_1" },
      { text: "\"Manis sih standar, tapi mataku lebih sering gagal fokus ke orang di depanku.\"", affection: 3, target: "ep2_t3_gombal_1" },
      { text: "\"Iya, ramah banget sama sopan, pantes banyak yang betah temenan sama dia.\"", affection: -15, target: "ep2_t3_bad_1" }
    ]
  },
  ep2_t3_ok_1: {
    chapter: "Ep 2 — Hari 1: Kantin Kampus",
    bg: "assets/bg/Kantin.jpg",
    char: "assets/char/alya_salting.png",
    speaker: "Alya",
    text: "S-siapa yang kamu sebut judes barusan?! Enak aja ngomong di depan Kevin sama Dinda!",
    next: "ep2_t3_ok_2"
  },
  ep2_t3_ok_2: {
    chapter: "Ep 2 — Hari 1: Kantin Kampus",
    bg: "assets/bg/Kantin.jpg",
    char: "assets/char/kevin_tengil.png",
    speaker: "Kevin",
    text: "Wahaha, ngaku sendiri padahal nggak disebut nama! Cabut ah Din, panas meja sebelah!",
    next: "ep2_t3_ok_3"
  },
  ep2_t3_ok_3: {
    chapter: "Ep 2 — Hari 1: Kantin Kampus",
    bg: "assets/bg/Kantin.jpg",
    char: "assets/char/alya_senyum.png",
    speaker: "Alya",
    text: "Hmph... dasar nyebelin kamu, {mc}.",
    next: "ep2_32"
  },
  ep2_t3_gombal_1: {
    chapter: "Ep 2 — Hari 1: Kantin Kampus",
    bg: "assets/bg/Kantin.jpg",
    char: "assets/char/alya_salting.png",
    speaker: "Alya",
    text: "U-uhuk! Jangan ngomong ngaco pas lagi minum es teh tahu nggak sih!",
    next: "ep2_t3_gombal_2"
  },
  ep2_t3_gombal_2: {
    chapter: "Ep 2 — Hari 1: Kantin Kampus",
    bg: "assets/bg/Kantin.jpg",
    char: "assets/char/kevin_tengil.png",
    speaker: "Kevin",
    text: "Gokil serangan langsungnya! Cabut yuk Din, jangan ganggu!",
    next: "ep2_t3_gombal_3"
  },
  ep2_t3_gombal_3: {
    chapter: "Ep 2 — Hari 1: Kantin Kampus",
    bg: "assets/bg/Kantin.jpg",
    char: "assets/char/alya_senyum.png",
    speaker: "Alya",
    text: "Muka aku jadi merah gara-gara kamu tahu!",
    next: "ep2_32"
  },
  ep2_t3_bad_1: {
    chapter: "Ep 2 — Hari 1: Kantin Kampus",
    bg: "assets/bg/Kantin.jpg",
    char: "assets/char/kevin_kaget.png",
    speaker: "Kevin",
    text: "Waduh... salah pencet tombol lo, bro.",
    next: "ep2_t3_bad_2"
  },
  ep2_t3_bad_2: {
    chapter: "Ep 2 — Hari 1: Kantin Kampus",
    bg: "assets/bg/Kantin.jpg",
    char: "assets/char/alya_ngambek.png",
    speaker: "Alya",
    text: "Oh, bagus dong kalau gitu. Pantes kamu betah juga ngobrol sama dia.",
    next: "ep2_t3_bad_3"
  },
  ep2_t3_bad_3: {
    chapter: "Ep 2 — Hari 1: Kantin Kampus",
    bg: "assets/bg/Kantin.jpg",
    char: "assets/char/alya_datar.png",
    speaker: "{mc}",
    text: "Eh, Al, bukan gitu maksudku...",
    next: "ep2_32"
  },

  // --- HARI 1 — BABAK 4: KODE MALAM MINGGU KOSONG ---
  ep2_32: {
    chapter: "Ep 2 — Hari 1: Kantin Kampus",
    bg: "assets/bg/Kantin.jpg",
    char: "assets/char/alya_canggung.png",
    speaker: "Alya",
    text: "Ngomong-ngomong, minggu ini akhirnya nggak ada tugas kelompok besar lagi ya... rasanya aneh juga Sabtu besok nggak ke kafe.",
    next: "ep2_33"
  },
  ep2_33: {
    chapter: "Ep 2 — Hari 1: Kantin Kampus",
    bg: "assets/bg/Kantin.jpg",
    char: "assets/char/alya_canggung.png",
    speaker: "{mc}",
    text: "Iya nih, mendadak kosong jadwal akhir pekannya. Kamu ada rencana ke mana Sabtu besok, Al?",
    next: "ep2_34"
  },
  ep2_34: {
    chapter: "Ep 2 — Hari 1: Kantin Kampus",
    bg: "assets/bg/Kantin.jpg",
    char: "assets/char/alya_salting.png",
    speaker: "Alya",
    text: "Nggak ada sih. Paling Sabtu malam aku gabut di kosan nonton film sendirian karena nggak ada yang ngajak keluar.",
    next: "ep2_trap4"
  },

  ep2_trap4: {
    chapter: "Ep 2 — Hari 1: Kantin Kampus",
    bg: "assets/bg/Kantin.jpg",
    char: "assets/char/alya_salting.png",
    speaker: "{mc} (Batin)",
    thought: true,
    text: "(Kode 'Sabtu malam gabut di kosan karena nggak ada yang ngajak keluar'—sejelas papan reklame!)",
    choices: [
      { text: "\"Kalau bosen di kos, Sabtu malam keluar nyari makan bareng yuk? Aku jemput jam tujuh.\"", affection: 10, target: "ep2_t4_ok_1" },
      { text: "\"Pas banget, Sabtu malamku juga kosong melompong khusus buat nemenin kamu.\"", affection: 3, target: "ep2_t4_gombal_1" },
      { text: "\"Enak tuh istirahat di kos, aku juga mau balas dendam tidur seharian.\"", affection: -15, target: "ep2_t4_bad_1" }
    ]
  },
  ep2_t4_ok_1: {
    chapter: "Ep 2 — Hari 1: Kantin Kampus",
    bg: "assets/bg/Kantin.jpg",
    char: "assets/char/alya_salting.png",
    speaker: "Alya",
    text: "Eh, b-boleh aja sih daripada bengong di kosan... tapi bukan berarti aku ngarep diajak lho ya!",
    next: "ep2_t4_ok_2"
  },
  ep2_t4_ok_2: {
    chapter: "Ep 2 — Hari 1: Kantin Kampus",
    bg: "assets/bg/Kantin.jpg",
    char: "assets/char/alya_senyum.png",
    speaker: "{mc}",
    text: "Iya, aku yang pengin ngajak kok. Deal ya Sabtu jam tujuh malam?",
    next: "ep2_t4_ok_3"
  },
  ep2_t4_ok_3: {
    chapter: "Ep 2 — Hari 1: Kantin Kampus",
    bg: "assets/bg/Kantin.jpg",
    char: "assets/char/alya_senyum.png",
    speaker: "Alya",
    text: "Deal. Jangan telat kayak biasa!",
    next: "ep2_42"
  },
  ep2_t4_gombal_1: {
    chapter: "Ep 2 — Hari 1: Kantin Kampus",
    bg: "assets/bg/Kantin.jpg",
    char: "assets/char/alya_salting.png",
    speaker: "Alya",
    text: "Nggak usah sok romantis deh! ...Tapi oke, jam tujuh malam jemput di depan gang kos.",
    next: "ep2_t4_gombal_2"
  },
  ep2_t4_gombal_2: {
    chapter: "Ep 2 — Hari 1: Kantin Kampus",
    bg: "assets/bg/Kantin.jpg",
    char: "assets/char/alya_senyum.png",
    speaker: "{mc}",
    text: "Siap, tuan putri!",
    next: "ep2_t4_gombal_3"
  },
  ep2_t4_gombal_3: {
    chapter: "Ep 2 — Hari 1: Kantin Kampus",
    bg: "assets/bg/Kantin.jpg",
    char: "assets/char/alya_senyum.png",
    speaker: "Alya",
    text: "Awas aja manggil tuan putri lagi!",
    next: "ep2_42"
  },
  ep2_t4_bad_1: {
    chapter: "Ep 2 — Hari 1: Kantin Kampus",
    bg: "assets/bg/Kantin.jpg",
    char: "assets/char/alya_ngambek.png",
    speaker: "Alya",
    text: "Oh. Ya udah, selamat tidur seharian kalau gitu.",
    next: "ep2_t4_bad_2"
  },
  ep2_t4_bad_2: {
    chapter: "Ep 2 — Hari 1: Kantin Kampus",
    bg: "assets/bg/Kantin.jpg",
    char: "assets/char/alya_datar.png",
    speaker: "{mc}",
    text: "Eh, tapi kalau malemnya kamu gabut, keluar cari makan bareng yuk?",
    next: "ep2_t4_bad_3"
  },
  ep2_t4_bad_3: {
    chapter: "Ep 2 — Hari 1: Kantin Kampus",
    bg: "assets/bg/Kantin.jpg",
    char: "assets/char/alya_datar.png",
    speaker: "Alya",
    text: "Liat nanti aja deh. Yuk masuk kelas, udah bel.",
    next: "ep2_42"
  },

  // --- HARI 2 — BABAK 5: KAMIS SORE KEPERGOK JALAN BARENG CLARISSA ---
  ep2_42: {
    chapter: "Ep 2 — Hari 2: Salah Paham di Lorong",
    bg: "assets/bg/Lorong_Kampus.jpg",
    char: "assets/char/clarissa_manja.png",
    speaker: "Narator",
    text: "Kamis pukul 15.30 sore. Kamu berjalan keluar lab bersama Clarissa sambil mengembalikan flashdisk-nya yang terjatuh.",
    next: "ep2_43"
  },
  ep2_43: {
    chapter: "Ep 2 — Hari 2: Salah Paham di Lorong",
    bg: "assets/bg/Lorong_Kampus.jpg",
    char: "assets/char/clarissa_manja.png",
    speaker: "Clarissa",
    text: "Hihi, untung kamu nemuin flashdisk-ku di kolong meja lab, {mc}! Kalau ilang bisa nangis aku!",
    next: "ep2_44"
  },
  ep2_44: {
    chapter: "Ep 2 — Hari 2: Salah Paham di Lorong",
    bg: "assets/bg/Lorong_Kampus.jpg",
    char: "assets/char/alya_ngambek.png",
    speaker: "Alya",
    text: "Oh, pantes dari tadi ditungguin nggak keluar-keluar, ternyata lagi ngobrol asyik.",
    next: "ep2_45"
  },
  ep2_45: {
    chapter: "Ep 2 — Hari 2: Salah Paham di Lorong",
    bg: "assets/bg/Lorong_Kampus.jpg",
    char: "assets/char/clarissa_senyum.png",
    speaker: "Clarissa",
    text: "Eh, halo Alya! Aku duluan ya {mc}, makasih sekali lagi!",
    next: "ep2_trap5"
  },

  ep2_trap5: {
    chapter: "Ep 2 — Hari 2: Salah Paham di Lorong",
    bg: "assets/bg/Lorong_Kampus.jpg",
    char: "assets/char/alya_ngambek.png",
    speaker: "{mc} (Batin)",
    thought: true,
    text: "(Alya pas banget lewat pas Clarissa lagi ketawa manja di sebelahku...)",
    choices: [
      { text: "\"Eh Al, pas banget! Barusan balikin flashdisk Clarissa yang jatuh di lab. Yuk ke kafe?\"", affection: 10, target: "ep2_t5_ok_1" },
      { text: "\"Asyik apanya, dari tadi aku justru nungguin kelasmu bubar tahu.\"", affection: 3, target: "ep2_t5_gombal_1" },
      { text: "\"Iya nih, Clarissa ceroboh banget flashdisk-nya jatuh nggak sadar.\"", affection: -15, target: "ep2_t5_bad_1" }
    ]
  },
  ep2_t5_ok_1: {
    chapter: "Ep 2 — Hari 2: Salah Paham di Lorong",
    bg: "assets/bg/Lorong_Kampus.jpg",
    char: "assets/char/alya_datar.png",
    speaker: "Alya",
    text: "Oh, cuma balikin flashdisk... kirain kalian janjian pulang bareng.",
    next: "ep2_t5_ok_2"
  },
  ep2_t5_ok_2: {
    chapter: "Ep 2 — Hari 2: Salah Paham di Lorong",
    bg: "assets/bg/Lorong_Kampus.jpg",
    char: "assets/char/alya_canggung.png",
    speaker: "{mc}",
    text: "Nggaklah, aku kan udah janjian review materi kuis sama kamu di kafe.",
    next: "ep2_t5_ok_3"
  },
  ep2_t5_ok_3: {
    chapter: "Ep 2 — Hari 2: Salah Paham di Lorong",
    bg: "assets/bg/Lorong_Kampus.jpg",
    char: "assets/char/alya_senyum.png",
    speaker: "Alya",
    text: "Ya udah ayo jalan sebelum kafenya penuh.",
    next: "ep2_53"
  },
  ep2_t5_gombal_1: {
    chapter: "Ep 2 — Hari 2: Salah Paham di Lorong",
    bg: "assets/bg/Lorong_Kampus.jpg",
    char: "assets/char/alya_salting.png",
    speaker: "Alya",
    text: "N-ngapain nungguin aku segala?! Ya udah ayo jalan ke kafe!",
    next: "ep2_t5_gombal_2"
  },
  ep2_t5_gombal_2: {
    chapter: "Ep 2 — Hari 2: Salah Paham di Lorong",
    bg: "assets/bg/Lorong_Kampus.jpg",
    char: "assets/char/alya_senyum.png",
    speaker: "{mc}",
    text: "Siap, jalan!",
    next: "ep2_53"
  },
  ep2_t5_bad_1: {
    chapter: "Ep 2 — Hari 2: Salah Paham di Lorong",
    bg: "assets/bg/Lorong_Kampus.jpg",
    char: "assets/char/alya_ngambek.png",
    speaker: "Alya",
    text: "Oh, perhatian banget ya sampai merhatiin barang orang jatuh.",
    next: "ep2_t5_bad_2"
  },
  ep2_t5_bad_2: {
    chapter: "Ep 2 — Hari 2: Salah Paham di Lorong",
    bg: "assets/bg/Lorong_Kampus.jpg",
    char: "assets/char/alya_datar.png",
    speaker: "{mc}",
    text: "Kan kebetulan lewat di kolong meja lab, Al...",
    next: "ep2_53"
  },

  // --- HARI 2 — BABAK 6: JEBAKAN "NGGAK ADA APA-APA" DI KAFE ---
  ep2_53: {
    chapter: "Ep 2 — Hari 2: Kafe Kampus",
    bg: "assets/bg/Cafe.jpg",
    char: "assets/char/alya_datar.png",
    speaker: "Narator",
    text: "Di kafe, Alya menggarisbawahi buku catatannya dengan ekspresi kaku dan irit bicara.",
    next: "ep2_54"
  },
  ep2_54: {
    chapter: "Ep 2 — Hari 2: Kafe Kampus",
    bg: "assets/bg/Cafe.jpg",
    char: "assets/char/alya_datar.png",
    speaker: "{mc}",
    text: "Al, dari tadi kamu diem terus nyoret-nyoret buku. Lagi kesel sama sesuatu ya?",
    next: "ep2_55"
  },
  ep2_55: {
    chapter: "Ep 2 — Hari 2: Kafe Kampus",
    bg: "assets/bg/Cafe.jpg",
    char: "assets/char/alya_ngambek.png",
    speaker: "Alya",
    text: "Nggak ada apa-apa. Emang kenapa? Aku lagi fokus baca catatan aja.",
    next: "ep2_trap6"
  },

  ep2_trap6: {
    chapter: "Ep 2 — Hari 2: Kafe Kampus",
    bg: "assets/bg/Cafe.jpg",
    char: "assets/char/alya_ngambek.png",
    speaker: "{mc} (Batin)",
    thought: true,
    text: "(Pulpennya ditekan sampai mau tembus kertas gitu bilang 'nggak ada apa-apa'...)",
    choices: [
      { text: "\"Kalau kamu diem terus gini aku jadi kepikiran, Al. Cerita aja kalau ada yang ganggu.\"", affection: 10, target: "ep2_t6_ok_1" },
      { text: "\"Soalnya kalau kamu cemberut gitu, suasana kafe langsung berasa mendung.\"", affection: 3, target: "ep2_t6_gombal_1" },
      { text: "\"Oh syukurlah kalau nggak ada apa-apa, kirain lagi pusing materi kuis.\"", affection: -15, target: "ep2_t6_bad_1" }
    ]
  },
  ep2_t6_ok_1: {
    chapter: "Ep 2 — Hari 2: Kafe Kampus",
    bg: "assets/bg/Cafe.jpg",
    char: "assets/char/alya_canggung.png",
    speaker: "Alya",
    text: "...Kamu beneran peka atau cuma nebak sih? Iya, aku emang agak kesel aja.",
    next: "ep2_64"
  },
  ep2_t6_gombal_1: {
    chapter: "Ep 2 — Hari 2: Kafe Kampus",
    bg: "assets/bg/Cafe.jpg",
    char: "assets/char/alya_salting.png",
    speaker: "Alya",
    text: "Nggak usah gombal pas aku lagi kesel deh! ...Iya, aku emang lagi bete.",
    next: "ep2_64"
  },
  ep2_t6_bad_1: {
    chapter: "Ep 2 — Hari 2: Kafe Kampus",
    bg: "assets/bg/Cafe.jpg",
    char: "assets/char/alya_ngambek.png",
    speaker: "Alya",
    text: "Iya. Nggak ada apa-apa sama sekali.",
    next: "ep2_64"
  },

  // --- HARI 2 — BABAK 7: PENGAKUAN CEMBURU HALUS ALYA ---
  ep2_64: {
    chapter: "Ep 2 — Hari 2: Kafe Kampus",
    bg: "assets/bg/Cafe.jpg",
    char: "assets/char/alya_canggung.png",
    speaker: "Alya",
    text: "Tugas kelompok kita kan udah kelar dari Senin... tapi Clarissa masih aja nyari-nyari alasan buat nyamperin kamu terus.",
    next: "ep2_65"
  },
  ep2_65: {
    chapter: "Ep 2 — Hari 2: Kafe Kampus",
    bg: "assets/bg/Cafe.jpg",
    char: "assets/char/alya_canggung.png",
    speaker: "Alya",
    text: "Aku cuma nggak suka aja lihat orang yang terlalu nempel padahal bukan siapa-siapa.",
    next: "ep2_trap7"
  },

  ep2_trap7: {
    chapter: "Ep 2 — Hari 2: Kafe Kampus",
    bg: "assets/bg/Cafe.jpg",
    char: "assets/char/alya_canggung.png",
    speaker: "{mc} (Batin)",
    thought: true,
    text: "(Dia akhirnya ngaku cemburu secara tidak langsung... jangan sampai salah jawab.)",
    choices: [
      { text: "\"Dia cuma nanya kuliah kok, Al. Kalau kamu nggak nyaman, aku bakal jaga jarak.\"", affection: 10, target: "ep2_t7_ok_1" },
      { text: "\"Wih, ada yang lagi cemburu nih? Tenang, perhatianku nggak gampang pindah.\"", affection: 3, target: "ep2_t7_gombal_1" },
      { text: "\"Jangan suuzan gitu dong, Al, dia emang butuh temen diskusi aja.\"", affection: -15, target: "ep2_t7_bad_1" }
    ]
  },
  ep2_t7_ok_1: {
    chapter: "Ep 2 — Hari 2: Kafe Kampus",
    bg: "assets/bg/Cafe.jpg",
    char: "assets/char/alya_salting.png",
    speaker: "Alya",
    text: "B-bukan aku ngelarang kamu temenan ya! Cuma... makasih udah mau ngertiin perasaanku, {mc}.",
    next: "ep2_74"
  },
  ep2_t7_gombal_1: {
    chapter: "Ep 2 — Hari 2: Kafe Kampus",
    bg: "assets/bg/Cafe.jpg",
    char: "assets/char/alya_salting.png",
    speaker: "Alya",
    text: "S-siapa yang cemburu?! Kepedean banget sih kamu!",
    next: "ep2_74"
  },
  ep2_t7_bad_1: {
    chapter: "Ep 2 — Hari 2: Kafe Kampus",
    bg: "assets/bg/Cafe.jpg",
    char: "assets/char/alya_ngambek.png",
    speaker: "Alya",
    text: "Oh, sekarang aku yang dituduh suuzan? Ya udah terserah kamu.",
    next: "ep2_74"
  },

  // --- HARI 2 — BABAK 8: MENENTUKAN TUJUAN MALAM MINGGU ---
  ep2_74: {
    chapter: "Ep 2 — Hari 2: Kafe Kampus",
    bg: "assets/bg/Cafe.jpg",
    char: "assets/char/alya_senyum.png",
    speaker: "Alya",
    text: "Oh iya, Sabtu malam besok jadi keluar kan? Emangnya kamu mau ngajak ke mana?",
    next: "ep2_trap8"
  },

  ep2_trap8: {
    chapter: "Ep 2 — Hari 2: Kafe Kampus",
    bg: "assets/bg/Cafe.jpg",
    char: "assets/char/alya_senyum.png",
    speaker: "{mc} (Batin)",
    thought: true,
    text: "(Jangan jawab 'terserah' atau 'liat nanti'—kasih rencana tempat yang jelas!)",
    choices: [
      { text: "\"Ke kafe rooftop deket taman kota aja, tempatnya tenang dan dessert-nya enak.\"", affection: 10, target: "ep2_t8_ok_1" },
      { text: "\"Ke mana aja asal duduknya sebelahan sama kamu udah paling pas buatku.\"", affection: 3, target: "ep2_t8_gombal_1" },
      { text: "\"Belum kepikiran sih, nanti pas hari H kita muter-muter aja liat situasi.\"", affection: -15, target: "ep2_t8_bad_1" }
    ]
  },
  ep2_t8_ok_1: {
    chapter: "Ep 2 — Hari 2: Kafe Kampus",
    bg: "assets/bg/Cafe.jpg",
    char: "assets/char/alya_senyum.png",
    speaker: "Alya",
    text: "Wah, kafe rooftop taman kota? Aku belum pernah ke sana! Oke, ditunggu Sabtu jam tujuh!",
    next: "ep2_84"
  },
  ep2_t8_gombal_1: {
    chapter: "Ep 2 — Hari 2: Kafe Kampus",
    bg: "assets/bg/Cafe.jpg",
    char: "assets/char/alya_salting.png",
    speaker: "Alya",
    text: "Gombal terus! Ke kafe deket taman kota aja biar nggak bingung!",
    next: "ep2_84"
  },
  ep2_t8_bad_1: {
    chapter: "Ep 2 — Hari 2: Kafe Kampus",
    bg: "assets/bg/Cafe.jpg",
    char: "assets/char/alya_datar.png",
    speaker: "Alya",
    text: "Kalau nggak ada rencana jelas, malam minggu jalanan macet cuma muter-muter doang.",
    next: "ep2_84"
  },

  // --- HARI 3 — BABAK 9: TEROR CHAT FUTSAL & CANCEL MALAM MINGGU ---
  ep2_84: {
    chapter: "Ep 2 — Hari 3: Teror Chat Malam Minggu",
    bg: "assets/bg/Kamar_Siang.jpg",
    speaker: "Narator",
    text: "Sabtu pukul 14.30 siang. Grup kelas ramai ajakan futsal sore sebelum pesan pribadi Alya muncul.",
    next: "ep2_85"
  },
  ep2_85: {
    chapter: "Ep 2 — Hari 3: Teror Chat Malam Minggu",
    bg: "assets/bg/Kamar_Siang.jpg",
    speaker: "Chat Kevin (Grup)",
    text: "\"Woy {mc}, anak futsal kurang satu jam setengah enam sore, gas lah bentar!\"",
    next: "ep2_86"
  },
  ep2_86: {
    chapter: "Ep 2 — Hari 3: Teror Chat Malam Minggu",
    bg: "assets/bg/Kamar_Siang.jpg",
    speaker: "Chat Clarissa (Grup)",
    text: "\"Semangat futsalnya {mc}! Aku juga kebetulan nonton di lapangan sebelah sama temen-temen~\"",
    next: "ep2_87"
  },
  ep2_87: {
    chapter: "Ep 2 — Hari 3: Teror Chat Malam Minggu",
    bg: "assets/bg/Kamar_Siang.jpg",
    speaker: "Chat Alya",
    text: "\"Oh, mau futsal sore ini ya. Yaudah gpp, cancel aja nanti malem.\"",
    next: "ep2_trap9"
  },

  ep2_trap9: {
    chapter: "Ep 2 — Hari 3: Teror Chat Malam Minggu",
    bg: "assets/bg/Kamar_Siang.jpg",
    speaker: "{mc} (Batin)",
    thought: true,
    text: "(Clarissa bilang mau nonton futsal, dan Alya langsung lempar bom 'cancel aja nanti malem'!)",
    choices: [
      { text: "Balas: \"Nggak ikut futsal kok, Al. Malam ini udah aku kunci khusus buat jemput kamu jam tujuh.\"", affection: 10, target: "ep2_t9_ok_1" },
      { text: "Balas: \"Mana mungkin aku milih futsal daripada ketemu kamu malam minggu ini.\"", affection: 3, target: "ep2_t9_gombal_1" },
      { text: "Balas: \"Bentar aja kok mainnya jam setengah enam, jam tujuh kurang pasti kelar!\"", affection: -15, target: "ep2_t9_bad_1" }
    ]
  },
  ep2_t9_ok_1: {
    chapter: "Ep 2 — Hari 3: Teror Chat Malam Minggu",
    bg: "assets/bg/Kamar_Siang.jpg",
    speaker: "Chat Alya",
    text: "\"Baguslah kalau nggak ikut. Aku udah mulai siap-siap nih, jangan telat jam tujuh!\"",
    next: "ep2_94"
  },
  ep2_t9_gombal_1: {
    chapter: "Ep 2 — Hari 3: Teror Chat Malam Minggu",
    bg: "assets/bg/Kamar_Siang.jpg",
    speaker: "Chat Alya",
    text: "\"Nggak usah gombal di chat! Cepetan siap-siap, jam tujuh teng!\"",
    next: "ep2_94"
  },
  ep2_t9_bad_1: {
    chapter: "Ep 2 — Hari 3: Teror Chat Malam Minggu",
    bg: "assets/bg/Kamar_Siang.jpg",
    speaker: "Chat Alya",
    text: "\"Nggak usah. Lanjutin aja futsalnya sama penontonnya. Nggak jadi keluar.\"",
    next: "ending_ep2_gpp"
  },

  // --- HARI 3 — BABAK 10: MACET MALAM MINGGU & KABAR TELAT ---
  ep2_94: {
    chapter: "Ep 2 — Hari 3: Macet Malam Minggu",
    bg: "assets/bg/Kamar_Siang.jpg",
    speaker: "Narator",
    text: "Pukul 18.45 malam. Di tengah perjalanan menjemput Alya, perempatan utama macet total karena malam minggu.",
    next: "ep2_95"
  },
  ep2_95: {
    chapter: "Ep 2 — Hari 3: Macet Malam Minggu",
    bg: "assets/bg/Kamar_Siang.jpg",
    speaker: "{mc}",
    text: "Gawat, estimasi nyampe kos Alya mundur lima belas menit! Harus kabarin dia sekarang.",
    next: "ep2_trap10"
  },

  ep2_trap10: {
    chapter: "Ep 2 — Hari 3: Macet Malam Minggu",
    bg: "assets/bg/Kamar_Siang.jpg",
    speaker: "{mc} (Batin)",
    thought: true,
    text: "(Cara ngabarin telat ke cewek yang udah dandan rapi itu krusial banget...)",
    choices: [
      { text: "Chat: \"Al, maaf banget perempatan depan macet total, aku telat 15 menit. Tunggu di dalem kos aja ya.\"", affection: 10, target: "ep2_t10_ok_1" },
      { text: "Chat: \"Sabar ya cantik, macetnya parah tapi aku ngebut demi ketemu kamu.\"", affection: 3, target: "ep2_t10_gombal_1" },
      { text: "Chat: \"Al, macet nih, paling telat dikit ya.\"", affection: -15, target: "ep2_t10_bad_1" }
    ]
  },
  ep2_t10_ok_1: {
    chapter: "Ep 2 — Hari 3: Macet Malam Minggu",
    bg: "assets/bg/Kamar_Siang.jpg",
    speaker: "Chat Alya",
    text: "\"Iya, pelan-pelan aja bawa motornya nggak usah ngebut. Aku tunggu di ruang tamu kos.\"",
    next: "ep2_104"
  },
  ep2_t10_gombal_1: {
    chapter: "Ep 2 — Hari 3: Macet Malam Minggu",
    bg: "assets/bg/Kamar_Siang.jpg",
    speaker: "Chat Alya",
    text: "\"Jangan ngebut bahaya! Pelan-pelan aja, aku tunggu di dalem.\"",
    next: "ep2_104"
  },
  ep2_t10_bad_1: {
    chapter: "Ep 2 — Hari 3: Macet Malam Minggu",
    bg: "assets/bg/Kamar_Siang.jpg",
    speaker: "Chat Alya",
    text: "\"Oh.\"",
    next: "ep2_104"
  },

  // --- HARI 3 — BABAK 11: JEBAKAN "IYA, GPP KOK" DI KAFE ---
  ep2_104: {
    chapter: "Ep 2 — Hari 3: Kafe Malam",
    bg: "assets/bg/Cafe.jpg",
    char: "assets/char/alya_ngambek.png",
    speaker: "Narator",
    text: "Pukul 19.35 malam di kafe rooftop. Kalian akhirnya duduk berhadapan, tapi Alya masih melipat tangan.",
    next: "ep2_105"
  },
  ep2_105: {
    chapter: "Ep 2 — Hari 3: Kafe Malam",
    bg: "assets/bg/Cafe.jpg",
    char: "assets/char/alya_ngambek.png",
    speaker: "Alya",
    text: "Iya, gpp kok telat. Santai aja, tadi cuma nunggu lumayan lama.",
    next: "ep2_trap11"
  },

  ep2_trap11: {
    chapter: "Ep 2 — Hari 3: Kafe Malam",
    bg: "assets/bg/Cafe.jpg",
    char: "assets/char/alya_ngambek.png",
    speaker: "{mc} (Batin)",
    thought: true,
    text: "(Dia udah dandan cakep banget malam ini tapi aku telat—tebus kesalahan dengan tepat!)",
    choices: [
      { text: "\"Maaf banget Al, salahku nggak berangkat lebih awal. Hukum aku traktir dessert favoritmu malam ini.\"", affection: 10, target: "ep2_t11_ok_1" },
      { text: "\"Maaf ya, Al, begitu lihat kamu malam ini langsung ilang capek macetnya.\"", affection: 3, target: "ep2_t11_gombal_1" },
      { text: "\"Syukurlah kalau gpp, tadi lampu merahnya lama banget soalnya.\"", affection: -15, target: "ep2_t11_bad_1" }
    ]
  },
  ep2_t11_ok_1: {
    chapter: "Ep 2 — Hari 3: Kafe Malam",
    bg: "assets/bg/Cafe.jpg",
    char: "assets/char/alya_salting.png",
    speaker: "Alya",
    text: "Hmph... ya udah pesen tiramisu satu. Lain kali berangkat lebih awal!",
    next: "ep2_115"
  },
  ep2_t11_gombal_1: {
    chapter: "Ep 2 — Hari 3: Kafe Malam",
    bg: "assets/bg/Cafe.jpg",
    char: "assets/char/alya_salting.png",
    speaker: "Alya",
    text: "Bisa aja ngelesnya! Ya udah pesen minum cepetan.",
    next: "ep2_115"
  },
  ep2_t11_bad_1: {
    chapter: "Ep 2 — Hari 3: Kafe Malam",
    bg: "assets/bg/Cafe.jpg",
    char: "assets/char/alya_ngambek.png",
    speaker: "Alya",
    text: "Oh. Terserah mau pesen apa.",
    next: "ep2_115"
  },

  // --- HARI 4 / MALAM — BABAK 12: PERTANYAAN SOAL GOSIP SATU KELAS ---
  ep2_115: {
    chapter: "Ep 2 — Malam: Obrolan Jujur",
    bg: "assets/bg/Cafe.jpg",
    char: "assets/char/alya_senyum.png",
    speaker: "Alya",
    text: "Enak banget tiramisunya... makasih ya, {mc}. Suasana malam di sini juga tenang banget.",
    next: "ep2_116"
  },
  ep2_116: {
    chapter: "Ep 2 — Malam: Obrolan Jujur",
    bg: "assets/bg/Cafe.jpg",
    char: "assets/char/alya_canggung.png",
    speaker: "Alya",
    text: "Eh, ngomong-ngomong... sekarang satu kelas ngiranya kita udah deket banget. Kamu risih nggak sih digosipin terus sama aku?",
    next: "ep2_trap12"
  },

  ep2_trap12: {
    chapter: "Ep 2 — Malam: Obrolan Jujur",
    bg: "assets/bg/Cafe.jpg",
    char: "assets/char/alya_canggung.png",
    speaker: "{mc} (Batin)",
    thought: true,
    text: "(Alya nanya pelan sambil ngaduk kopinya, takut kalau kamu nganggep gosip itu beban...)",
    choices: [
      { text: "\"Nggak risih sama sekali, Al. Malah aku seneng bisa sedekat ini sama kamu.\"", affection: 10, target: "ep2_t12_ok_1" },
      { text: "\"Justru aku seneng, biar cowok-cowok lain mikir dua kali buat deketin kamu.\"", affection: 3, target: "ep2_t12_gombal_1" },
      { text: "\"Biasa aja sih, namanya juga anak kampus, seminggu lagi juga lupa gosipnya.\"", affection: -15, target: "ep2_t12_bad_1" }
    ]
  },
  ep2_t12_ok_1: {
    chapter: "Ep 2 — Malam: Obrolan Jujur",
    bg: "assets/bg/Cafe.jpg",
    char: "assets/char/alya_salting.png",
    speaker: "Alya",
    text: "Syukurlah... jujur aku juga udah nggak terganggu lagi sama ledekan Kevin.",
    next: "ep2_126"
  },
  ep2_t12_gombal_1: {
    chapter: "Ep 2 — Malam: Obrolan Jujur",
    bg: "assets/bg/Cafe.jpg",
    char: "assets/char/alya_salting.png",
    speaker: "Alya",
    text: "P-posesif banget padahal belum siapa-siapa!",
    next: "ep2_126"
  },
  ep2_t12_bad_1: {
    chapter: "Ep 2 — Malam: Obrolan Jujur",
    bg: "assets/bg/Cafe.jpg",
    char: "assets/char/alya_datar.png",
    speaker: "Alya",
    text: "Iya sih... bener juga, nanti juga lupa sendiri.",
    next: "ep2_126"
  },

  // --- HARI 4 / MALAM — BABAK 13: PESAN DARI KAK DAMAR ---
  ep2_126: {
    chapter: "Ep 2 — Malam: Kabar Tim Lomba",
    bg: "assets/bg/Cafe.jpg",
    char: "assets/char/alya_canggung.png",
    speaker: "Alya",
    text: "Eh, barusan Kak Damar—kating juara lomba sistem informasi itu—nge-chat ngajak aku gabung tim lombanya minggu depan.",
    next: "ep2_127"
  },
  ep2_127: {
    chapter: "Ep 2 — Malam: Kabar Tim Lomba",
    bg: "assets/bg/Cafe.jpg",
    char: "assets/char/alya_canggung.png",
    speaker: "Alya",
    text: "Menurutmu aku ambil nggak kesempatan ini, {mc}?",
    next: "ep2_trap13"
  },

  ep2_trap13: {
    chapter: "Ep 2 — Malam: Kabar Tim Lomba",
    bg: "assets/bg/Cafe.jpg",
    char: "assets/char/alya_canggung.png",
    speaker: "{mc} (Batin)",
    thought: true,
    text: "(Damar kating berprestasi yang terkenal di kampus—dukung langkah Alya tanpa kelihatan minder!)",
    choices: [
      { text: "\"Ambil aja, Al, itu peluang bagus. Kalau butuh temen diskusi, aku selalu siap.\"", affection: 10, target: "ep2_t13_ok_1" },
      { text: "\"Ambil aja, tapi inget partner utamamu tetep aku ya.\"", affection: 3, target: "ep2_t13_gombal_1" },
      { text: "\"Jangan deh, nanti kamu makin sibuk terus nggak ada waktu buat jalan lagi.\"", affection: -15, target: "ep2_t13_bad_1" }
    ]
  },
  ep2_t13_ok_1: {
    chapter: "Ep 2 — Malam: Kabar Tim Lomba",
    bg: "assets/bg/Cafe.jpg",
    char: "assets/char/alya_senyum.png",
    speaker: "Alya",
    text: "Makasih dukungannya, {mc}! Rasanya lega banget kalau keputusan besarku didukung kamu.",
    next: "ep2_136"
  },
  ep2_t13_gombal_1: {
    chapter: "Ep 2 — Malam: Kabar Tim Lomba",
    bg: "assets/bg/Cafe.jpg",
    char: "assets/char/alya_salting.png",
    speaker: "Alya",
    text: "Iya, nggak bakal lupa sama kamu kok! Yuk pulang, udah jam setengah sepuluh.",
    next: "ep2_136"
  },
  ep2_t13_bad_1: {
    chapter: "Ep 2 — Malam: Kabar Tim Lomba",
    bg: "assets/bg/Cafe.jpg",
    char: "assets/char/alya_ngambek.png",
    speaker: "Alya",
    text: "Aku kira kamu bakal dukung karier akademikku, {mc}...",
    next: "ep2_136"
  },

  // --- HARI 4 / MALAM — BABAK 14: KLIMAKS HELM MALAM MINGGU ---
  ep2_136: {
    chapter: "Ep 2 — Malam: Helm Malam Minggu",
    bg: "assets/bg/Cafe.jpg",
    char: "assets/char/alya_salting.png",
    speaker: "Narator",
    text: "Di parkiran depan kafe malam, kamu menyerahkan helm cadangan kepada Alya.",
    next: "ep2_137"
  },
  ep2_137: {
    chapter: "Ep 2 — Malam: Helm Malam Minggu",
    bg: "assets/bg/Cafe.jpg",
    char: "assets/char/alya_salting.png",
    speaker: "Alya",
    text: "Malam ini seru banget, {mc}... aku nggak nyangka orang yang awalnya aku jutekin malah jadi orang yang paling ngertiin aku.",
    next: "ep2_138"
  },
  ep2_138: {
    chapter: "Ep 2 — Malam: Helm Malam Minggu",
    bg: "assets/bg/Cafe.jpg",
    char: "assets/char/alya_salting.png",
    speaker: "Alya",
    text: "Jadi... malam minggu depan, jadwalmu masih kosong nggak?",
    next: "ep2_trap14"
  },

  ep2_trap14: {
    chapter: "Ep 2 — Malam: Helm Malam Minggu",
    bg: "assets/bg/Cafe.jpg",
    char: "assets/char/alya_salting.png",
    speaker: "{mc} (Batin)",
    thought: true,
    text: "(Dia memeluk helm sambil menatapmu malu-malu—ini kode ajakan malam minggu berikutnya!)",
    choices: [
      { text: "\"Buat kamu, malam minggu depan dan seterusnya selalu kosong, Al. Ayo naik, aku anter pulang.\"", affection: 10, target: "ending_true_ep2" },
      { text: "\"Jangankan malam minggu depan, tiap hari juga aku siap jadi supir pribadimu.\"", affection: 3, target: "ending_gombal_ep2" },
      { text: "\"Aman, Al, nanti kalau nggak ada acara kampus kita nongkrong rame-rame sama temen kelas ya!\"", affection: -15, target: "ending_ep2_friendzone" }
    ]
  },

  ending_true_ep2: {
    chapter: "TRUE CLEAR — EPISODE 2",
    cg: "assets/cg/cg_true_ep2.jpg",
    endingId: "true_ep2",
    speaker: "Alya",
    text: "Kunci omonganmu ya! Kalau minggu depan sampai telat lagi, hukumannya traktir dua kali lipat!",
    next: "ending_true_ep2_summary"
  },
  ending_gombal_ep2: {
    chapter: "TRUE CLEAR — EPISODE 2",
    cg: "assets/cg/cg_true_ep2.jpg",
    endingId: "true_ep2",
    speaker: "Alya",
    text: "D-dasar gombal! Udah ayo jalan keburu malem banget!",
    next: "ending_true_ep2_summary"
  },
  ending_true_ep2_summary: {
    chapter: "TRUE CLEAR — EPISODE 2",
    cg: "assets/cg/cg_true_ep2.jpg",
    endingId: "true_ep2",
    speaker: "SISTEM",
    text: "[TRUE CLEAR EPISODE 2] Kamu sukses melewati ujian cemburu Clarissa dan teror chat singkat! Alya tersenyum cerah mengenakan helm sebelum kalian membelah malam minggu.",
    isEnding: true
  },
  ending_ep2_gpp: {
    chapter: "BAD ENDING: TERJEBAK KATA 'GPP'",
    cg: "assets/cg/cg_bad.jpg",
    endingId: "bad_ending_global",
    speaker: "SISTEM",
    text: "[BAD ENDING] Menganggap enteng ucapan 'yaudah gpp, cancel aja' membuat malam minggu yang ditunggu Alya batal total.",
    isEnding: true
  },
  ending_ep2_friendzone: {
    chapter: "BAD ENDING: NONGKRONG RAME-RAME",
    cg: "assets/cg/cg_bad.jpg",
    endingId: "bad_ending_global",
    speaker: "SISTEM",
    text: "[BAD ENDING] Mengajak 'rame-rame' saat Alya menginginkan waktu berdua membuatnya sadar kamu belum menangkap sinyalnya.",
    isEnding: true
  },

  // =========================================================================
  // EPISODE 3: BELAJAR BARENG & SANG RIVAL (4 HARI KEJADIAN, 14 JEBAKAN)
  // =========================================================================

  // --- HARI 1 — BABAK 1: KEMUNCULAN DAMAR DI LORONG KAMPUS ---
  ep3_start: {
    chapter: "Ep 3 — Hari 1: Sang Rival Muncul",
    bg: "assets/bg/Lorong_Kampus.jpg",
    char: "assets/char/damar_senyum.png",
    speaker: "Narator",
    text: "Senin pukul 11.30 siang. Jadwal UTS sudah ditempel di papan pengumuman, dan Alya tampak sedang berdiskusi di depan ruang himpunan.",
    next: "ep3_02"
  },
  ep3_02: {
    chapter: "Ep 3 — Hari 1: Sang Rival Muncul",
    bg: "assets/bg/Lorong_Kampus.jpg",
    char: "assets/char/damar_senyum.png",
    speaker: "Damar",
    text: "Materi analisis sistem bagianmu rapi banget, Al. Pantes dosen-dosen sering nyebut namamu buat tim lomba tahun ini.",
    next: "ep3_03"
  },
  ep3_03: {
    chapter: "Ep 3 — Hari 1: Sang Rival Muncul",
    bg: "assets/bg/Lorong_Kampus.jpg",
    char: "assets/char/alya_senyum.png",
    speaker: "Alya",
    text: "Makasih, Kak Damar. Aku juga masih banyak belajar dari kerangka punya Kakak kok.",
    next: "ep3_04"
  },
  ep3_04: {
    chapter: "Ep 3 — Hari 1: Sang Rival Muncul",
    bg: "assets/bg/Lorong_Kampus.jpg",
    char: "assets/char/damar_ramah.png",
    speaker: "Damar",
    text: "Eh, {mc}, kan? Partner kelompoknya Alya kemarin. Salam kenal, gue Damar. Gue pinjem Alya sebentar ya buat briefing lomba.",
    next: "ep3_05"
  },
  ep3_05: {
    chapter: "Ep 3 — Hari 1: Sang Rival Muncul",
    bg: "assets/bg/Lorong_Kampus.jpg",
    char: "assets/char/alya_canggung.png",
    speaker: "Alya",
    text: "Aku ke ruang himpunan sebentar ya, {mc}, paling lima belas menit. Nanti langsung nyusul ke kantin.",
    next: "ep3_trap1"
  },

  ep3_trap1: {
    chapter: "Ep 3 — Hari 1: Sang Rival Muncul",
    bg: "assets/bg/Lorong_Kampus.jpg",
    char: "assets/char/damar_ramah.png",
    speaker: "{mc} (Batin)",
    thought: true,
    text: "(Damar ramah banget dan pembawaannya tenang. Jangan kelihatan panas atau minder di depannya.)",
    choices: [
      { text: "\"Salam kenal, Kak Damar. Santai aja, Al, aku tunggu di meja pojok kantin.\"", affection: 10, target: "ep3_t1_ok_1" },
      { text: "\"Jangan lama-lama ya, Al, nanti kangenku keburu numpuk di kantin.\"", affection: 3, target: "ep3_t1_gombal_1" },
      { text: "\"Oh, ya udah lama-lama juga nggak apa-apa, Kak, aku bisa makan duluan.\"", affection: -15, target: "ep3_t1_bad_1" }
    ]
  },
  ep3_t1_ok_1: {
    chapter: "Ep 3 — Hari 1: Sang Rival Muncul",
    bg: "assets/bg/Lorong_Kampus.jpg",
    char: "assets/char/damar_senyum.png",
    speaker: "Damar",
    text: "Asyik juga partnermu, Al. Yuk masuk bentar biar cepet kelar.",
    next: "ep3_t1_ok_2"
  },
  ep3_t1_ok_2: {
    chapter: "Ep 3 — Hari 1: Sang Rival Muncul",
    bg: "assets/bg/Lorong_Kampus.jpg",
    char: "assets/char/alya_senyum.png",
    speaker: "Alya",
    text: "Iya, Kak. Tunggu sebentar ya, {mc}, aku langsung nyusul!",
    next: "ep3_11"
  },
  ep3_t1_gombal_1: {
    chapter: "Ep 3 — Hari 1: Sang Rival Muncul",
    bg: "assets/bg/Lorong_Kampus.jpg",
    char: "assets/char/alya_salting.png",
    speaker: "Alya",
    text: "K-kangen apaan di depan kating?! Lima belas menit doang kok!",
    next: "ep3_t1_gombal_2"
  },
  ep3_t1_gombal_2: {
    chapter: "Ep 3 — Hari 1: Sang Rival Muncul",
    bg: "assets/bg/Lorong_Kampus.jpg",
    char: "assets/char/damar_senyum.png",
    speaker: "Damar",
    text: "Haha, santai, gue balikin on-time kok.",
    next: "ep3_11"
  },
  ep3_t1_bad_1: {
    chapter: "Ep 3 — Hari 1: Sang Rival Muncul",
    bg: "assets/bg/Lorong_Kampus.jpg",
    char: "assets/char/alya_datar.png",
    speaker: "Alya",
    text: "Oh... iya, makan aja duluan kalau gitu.",
    next: "ep3_t1_bad_2"
  },
  ep3_t1_bad_2: {
    chapter: "Ep 3 — Hari 1: Sang Rival Muncul",
    bg: "assets/bg/Lorong_Kampus.jpg",
    char: "assets/char/damar_ramah.png",
    speaker: "Damar",
    text: "Kalau lo sibuk, gue juga bisa nemenin Alya makan siang sekalian bahas proposal.",
    next: "ep3_11"
  },

  // --- HARI 1 — BABAK 2: KOMPOR KEVIN DI KANTIN ---
  ep3_11: {
    chapter: "Ep 3 — Hari 1: Kantin Kampus",
    bg: "assets/bg/Kantin.jpg",
    char: "assets/char/kevin_tengil.png",
    speaker: "Kevin",
    text: "Waduh, bro, barusan gue lihat Alya jalan bareng Damar! Saingan berat tuh—anak himpunan, juara lomba, bawa mobil lagi!",
    next: "ep3_12"
  },
  ep3_12: {
    chapter: "Ep 3 — Hari 1: Kantin Kampus",
    bg: "assets/bg/Kantin.jpg",
    char: "assets/char/kevin_senyum.png",
    speaker: "Rina (Teman Kelas)",
    text: "Iya tuh, kabarnya Damar emang lagi nyari partner tetap buat lomba nasional. Awas ketikung lho, {mc}!",
    next: "ep3_13"
  },
  ep3_13: {
    chapter: "Ep 3 — Hari 1: Kantin Kampus",
    bg: "assets/bg/Kantin.jpg",
    char: "assets/char/alya_senyum.png",
    speaker: "Alya",
    text: "Maaf lama nunggunya, {mc}! Tadi bahas pembagian bab proposal. Loh, kalian lagi ngomongin apa?",
    next: "ep3_trap2"
  },

  ep3_trap2: {
    chapter: "Ep 3 — Hari 1: Kantin Kampus",
    bg: "assets/bg/Kantin.jpg",
    char: "assets/char/alya_senyum.png",
    speaker: "{mc} (Batin)",
    thought: true,
    text: "(Kevin langsung cengengesan ngodein soal Damar pas Alya baru duduk...)",
    choices: [
      { text: "\"Lagi bahas kisi-kisi UTS aja, Al. Gimana tadi briefing tim lombanya, lancar?\"", affection: 10, target: "ep3_t2_ok_1" },
      { text: "\"Lagi taruhan sama Kevin kira-kira berapa menit kamu betah ninggalin aku.\"", affection: 3, target: "ep3_t2_gombal_1" },
      { text: "\"Kevin bilang kamu bakal sibuk banget bareng Kak Damar sampai lupa sama kita.\"", affection: -15, target: "ep3_t2_bad_1" }
    ]
  },
  ep3_t2_ok_1: {
    chapter: "Ep 3 — Hari 1: Kantin Kampus",
    bg: "assets/bg/Kantin.jpg",
    char: "assets/char/alya_senyum.png",
    speaker: "Alya",
    text: "Lancar banget! Aku pegang analisis sistemnya, jadi masih nyambung sama materi UTS kita.",
    next: "ep3_t2_ok_2"
  },
  ep3_t2_ok_2: {
    chapter: "Ep 3 — Hari 1: Kantin Kampus",
    bg: "assets/bg/Kantin.jpg",
    char: "assets/char/kevin_tengil.png",
    speaker: "Kevin",
    text: "Aman terkendali ternyata. Gue cabut duluan ya, mau fotokopi modul!",
    next: "ep3_22"
  },
  ep3_t2_gombal_1: {
    chapter: "Ep 3 — Hari 1: Kantin Kampus",
    bg: "assets/bg/Kantin.jpg",
    char: "assets/char/alya_salting.png",
    speaker: "Alya",
    text: "N-nggak usah taruhan yang aneh-aneh deh! Aku kan bilangnya cuma lima belas menit!",
    next: "ep3_t2_gombal_2"
  },
  ep3_t2_gombal_2: {
    chapter: "Ep 3 — Hari 1: Kantin Kampus",
    bg: "assets/bg/Kantin.jpg",
    char: "assets/char/kevin_tengil.png",
    speaker: "Kevin",
    text: "Haha, beres! Gue cabut duluan bro!",
    next: "ep3_22"
  },
  ep3_t2_bad_1: {
    chapter: "Ep 3 — Hari 1: Kantin Kampus",
    bg: "assets/bg/Kantin.jpg",
    char: "assets/char/alya_ngambek.png",
    speaker: "Alya",
    text: "Aku ikut lomba buat nambah pengalaman akademik, masa langsung dituduh lupa sama temen?",
    next: "ep3_t2_bad_2"
  },
  ep3_t2_bad_2: {
    chapter: "Ep 3 — Hari 1: Kantin Kampus",
    bg: "assets/bg/Kantin.jpg",
    char: "assets/char/alya_datar.png",
    speaker: "{mc}",
    text: "Bukan gitu maksudku, Al, Kevin cuma bercanda...",
    next: "ep3_22"
  },

  // --- HARI 1 — BABAK 3: AJAKAN BELAJAR BARENG UTS ---
  ep3_22: {
    chapter: "Ep 3 — Hari 1: Kantin Kampus",
    bg: "assets/bg/Kantin.jpg",
    char: "assets/char/alya_lelah.png",
    speaker: "Alya",
    text: "Huuuh... minggu depan udah mulai UTS, ditambah deadline bab awal lomba juga hari Jumat.",
    next: "ep3_23"
  },
  ep3_23: {
    chapter: "Ep 3 — Hari 1: Kantin Kampus",
    bg: "assets/bg/Kantin.jpg",
    char: "assets/char/alya_canggung.png",
    speaker: "Alya",
    text: "Sebenarnya mata kuliah Basis Data sama Statistik agak bikin aku pusing sih... Kak Damar tadi nawarin mau ngajarin, tapi jadwalnya sore terus.",
    next: "ep3_trap3"
  },

  ep3_trap3: {
    chapter: "Ep 3 — Hari 1: Kantin Kampus",
    bg: "assets/bg/Kantin.jpg",
    char: "assets/char/alya_canggung.png",
    speaker: "{mc} (Batin)",
    thought: true,
    text: "(Dia ngeluh susah Basis Data dan nyebut jadwal Damar bentrok—tawarkan bantuan langsung!)",
    choices: [
      { text: "\"Besok habis kelas kita belajar bareng di kafe yuk, aku bantu bedah soal Basis Datanya.\"", affection: 10, target: "ep3_t3_ok_1" },
      { text: "\"Ngapain diajarin kating kalau ada partner spesial yang siap privat kapan aja?\"", affection: 3, target: "ep3_t3_gombal_1" },
      { text: "\"Coba atur ulang aja jadwal sama Kak Damar, Al, dia kan IPK-nya tinggi banget.\"", affection: -15, target: "ep3_t3_bad_1" }
    ]
  },
  ep3_t3_ok_1: {
    chapter: "Ep 3 — Hari 1: Kantin Kampus",
    bg: "assets/bg/Kantin.jpg",
    char: "assets/char/alya_senyum.png",
    speaker: "Alya",
    text: "Beneran mau ngajarin? Asyik! Kamu kan emang paling jago bagian query sama normalisasi!",
    next: "ep3_32"
  },
  ep3_t3_gombal_1: {
    chapter: "Ep 3 — Hari 1: Kantin Kampus",
    bg: "assets/bg/Kantin.jpg",
    char: "assets/char/alya_salting.png",
    speaker: "Alya",
    text: "P-partner spesial apaan! Besok habis kelas di kafe biasa ya, jangan telat!",
    next: "ep3_32"
  },
  ep3_t3_bad_1: {
    chapter: "Ep 3 — Hari 1: Kantin Kampus",
    bg: "assets/bg/Kantin.jpg",
    char: "assets/char/alya_datar.png",
    speaker: "Alya",
    text: "Oh... iya juga sih. Ya udah nanti aku kabarin Kak Damar aja kalau gitu.",
    next: "ep3_32"
  },

  // --- HARI 1 — BABAK 4: CLARISSA MINTA IKUT BELAJAR ---
  ep3_32: {
    chapter: "Ep 3 — Hari 1: Depan Kantin",
    bg: "assets/bg/Lorong_Kampus.jpg",
    char: "assets/char/clarissa_senyum.png",
    speaker: "Clarissa",
    text: "Eh, {mc}, Alya! Kalian mau belajar bareng Basis Data besok? Boleh aku ikutan gabung nggak? Soalnya aku juga masih bingung bagian relasi tabel!",
    next: "ep3_33"
  },
  ep3_33: {
    chapter: "Ep 3 — Hari 1: Depan Kantin",
    bg: "assets/bg/Lorong_Kampus.jpg",
    char: "assets/char/alya_datar.png",
    speaker: "Alya",
    text: "Terserah {mc} aja sih, dia yang ngajarin kok.",
    next: "ep3_trap4"
  },

  ep3_trap4: {
    chapter: "Ep 3 — Hari 1: Depan Kantin",
    bg: "assets/bg/Lorong_Kampus.jpg",
    char: "assets/char/alya_datar.png",
    speaker: "{mc} (Batin)",
    thought: true,
    text: "(Alya bilang 'terserah' lagi dengan nada datar begitu Clarissa minta ikutan...)",
    choices: [
      { text: "\"Besok fokus bahas kisi-kisi kelompokku sama Alya dulu ya, Ris. Nanti rangkumannya aku share di grup.\"", affection: 10, target: "ep3_t4_ok_1" },
      { text: "\"Maaf ya, Ris, kursi di mejaku besok udah di-booking penuh cuma buat satu orang.\"", affection: 3, target: "ep3_t4_gombal_1" },
      { text: "\"Boleh banget, Ris, makin rame makin seru belajar barengnya!\"", affection: -15, target: "ep3_t4_bad_1" }
    ]
  },
  ep3_t4_ok_1: {
    chapter: "Ep 3 — Hari 1: Depan Kantin",
    bg: "assets/bg/Lorong_Kampus.jpg",
    char: "assets/char/clarissa_senyum.png",
    speaker: "Clarissa",
    text: "Oke siap, {mc}, ditunggu rangkumannya di grup ya! Duluan!",
    next: "ep3_t4_ok_2"
  },
  ep3_t4_ok_2: {
    chapter: "Ep 3 — Hari 1: Depan Kantin",
    bg: "assets/bg/Lorong_Kampus.jpg",
    char: "assets/char/alya_senyum.png",
    speaker: "Alya",
    text: "Bener juga, kalau ramean malah jadi ngobrol doang nggak fokus. Sampai besok di kafe, {mc}!",
    next: "ep3_42"
  },
  ep3_t4_gombal_1: {
    chapter: "Ep 3 — Hari 1: Depan Kantin",
    bg: "assets/bg/Lorong_Kampus.jpg",
    char: "assets/char/alya_salting.png",
    speaker: "Alya",
    text: "N-nggak usah pakai istilah booking segala! Makasih ya, Ris, kami duluan!",
    next: "ep3_42"
  },
  ep3_t4_bad_1: {
    chapter: "Ep 3 — Hari 1: Depan Kantin",
    bg: "assets/bg/Lorong_Kampus.jpg",
    char: "assets/char/alya_ngambek.png",
    speaker: "Alya",
    text: "Kalau ramean gitu aku belajar di perpus aja besok biar lebih tenang.",
    next: "ep3_42"
  },

  // --- HARI 2 — BABAK 5: BELAJAR BARENG & DAMAR DATANG KE KAFE ---
  ep3_42: {
    chapter: "Ep 3 — Hari 2: Rival di Meja Sebelah",
    bg: "assets/bg/Cafe.jpg",
    char: "assets/char/alya_senyum.png",
    speaker: "Narator",
    text: "Rabu pukul 15.30 sore di kafe. Kalian sedang asyik membahas soal latihan UTS ketika Damar melangkah masuk.",
    next: "ep3_43"
  },
  ep3_43: {
    chapter: "Ep 3 — Hari 2: Rival di Meja Sebelah",
    bg: "assets/bg/Cafe.jpg",
    char: "assets/char/damar_senyum.png",
    speaker: "Damar",
    text: "Kebetulan banget ketemu kalian di sini. Al, gue sekalian bawa draf referensi lomba nih, sama mau bawain buku catatan UTS tahun lalu buat lo.",
    next: "ep3_44"
  },
  ep3_44: {
    chapter: "Ep 3 — Hari 2: Rival di Meja Sebelah",
    bg: "assets/bg/Cafe.jpg",
    char: "assets/char/damar_ramah.png",
    speaker: "Damar",
    text: "Boleh gue gabung sepuluh menit? Sekalian kalau {mc} ada soal yang mentok, bisa diskusi bareng.",
    next: "ep3_trap5"
  },

  ep3_trap5: {
    chapter: "Ep 3 — Hari 2: Rival di Meja Sebelah",
    bg: "assets/bg/Cafe.jpg",
    char: "assets/char/damar_ramah.png",
    speaker: "{mc} (Batin)",
    thought: true,
    text: "(Damar nunjukin kelasnya dengan sopan. Tetap elegan dan percaya diri!)",
    choices: [
      { text: "\"Silakan, Kak Damar, duduk aja. Lumayan nambah sudut pandang soal ujian tahun lalu.\"", affection: 10, target: "ep3_t5_ok_1" },
      { text: "\"Boleh, Kak, tapi jangan lama-lama ya, sesi privatku sama Alya baru mulai soalnya.\"", affection: 3, target: "ep3_t5_gombal_1" },
      { text: "\"Nggak usah, Kak, dari tadi aku udah jelasin semuanya ke Alya kok.\"", affection: -15, target: "ep3_t5_bad_1" }
    ]
  },
  ep3_t5_ok_1: {
    chapter: "Ep 3 — Hari 2: Rival di Meja Sebelah",
    bg: "assets/bg/Cafe.jpg",
    char: "assets/char/damar_senyum.png",
    speaker: "Damar",
    text: "Mantap, pembagian alur yang lo jelasin ke Alya barusan udah pas banget kok, {mc}. Gue titip draf ini aja ya, Al, soalnya ada rapat himpunan.",
    next: "ep3_t5_ok_2"
  },
  ep3_t5_ok_2: {
    chapter: "Ep 3 — Hari 2: Rival di Meja Sebelah",
    bg: "assets/bg/Cafe.jpg",
    char: "assets/char/alya_senyum.png",
    speaker: "Alya",
    text: "Makasih banyak, Kak Damar! Hati-hati di jalan!",
    next: "ep3_53"
  },
  ep3_t5_gombal_1: {
    chapter: "Ep 3 — Hari 2: Rival di Meja Sebelah",
    bg: "assets/bg/Cafe.jpg",
    char: "assets/char/alya_salting.png",
    speaker: "Alya",
    text: "M-maaf ya Kak Damar, dia emang suka bercanda! Makasih banyak drafnya, Kak!",
    next: "ep3_53"
  },
  ep3_t5_bad_1: {
    chapter: "Ep 3 — Hari 2: Rival di Meja Sebelah",
    bg: "assets/bg/Cafe.jpg",
    char: "assets/char/alya_ngambek.png",
    speaker: "Alya",
    text: "Maaf ya Kak Damar, {mc} lagi capek kayaknya. Aku terima bukunya ya, makasih banyak!",
    next: "ep3_53"
  },

  // --- HARI 2 — BABAK 6: PERBANDINGAN DIRI ALYA ---
  ep3_53: {
    chapter: "Ep 3 — Hari 2: Kafe Kampus",
    bg: "assets/bg/Cafe.jpg",
    char: "assets/char/alya_lelah.png",
    speaker: "Alya",
    text: "Lihat Kak Damar tadi bikin aku sadar deh... dia udah semester atas, ketua divisi, jago ngomong lagi. Kadang aku takut nggak bisa ngimbangin ekspektasi timnya.",
    next: "ep3_trap6"
  },

  ep3_trap6: {
    chapter: "Ep 3 — Hari 2: Kafe Kampus",
    bg: "assets/bg/Cafe.jpg",
    char: "assets/char/alya_lelah.png",
    speaker: "{mc} (Batin)",
    thought: true,
    text: "(Alya lagi minder membandingkan dirinya sama senior. Kasih penguatan yang membumi!)",
    choices: [
      { text: "\"Justru karena teliti dan perfeksionis, Kak Damar milih kamu. Jangan remehin kemampuanmu sendiri, Al.\"", affection: 10, target: "ep3_t6_ok_1" },
      { text: "\"Di mataku kamu jauh lebih keren dari semua kating di kampus ini kok.\"", affection: 3, target: "ep3_t6_gombal_1" },
      { text: "\"Namanya juga masih semester tiga, Al, wajar kalau belum sejago Kak Damar.\"", affection: -15, target: "ep3_t6_bad_1" }
    ]
  },
  ep3_t6_ok_1: {
    chapter: "Ep 3 — Hari 2: Kafe Kampus",
    bg: "assets/bg/Cafe.jpg",
    char: "assets/char/alya_senyum.png",
    speaker: "Alya",
    text: "...Kamu selalu tahu cara bikin kepalaku adem lagi ya, {mc}. Makasih banget.",
    next: "ep3_64"
  },
  ep3_t6_gombal_1: {
    chapter: "Ep 3 — Hari 2: Kafe Kampus",
    bg: "assets/bg/Cafe.jpg",
    char: "assets/char/alya_salting.png",
    speaker: "Alya",
    text: "B-berlebihan banget sih! Tapi makasih udah nyemangatin aku...",
    next: "ep3_64"
  },
  ep3_t6_bad_1: {
    chapter: "Ep 3 — Hari 2: Kafe Kampus",
    bg: "assets/bg/Cafe.jpg",
    char: "assets/char/alya_datar.png",
    speaker: "Alya",
    text: "Iya sih... bener juga.",
    next: "ep3_64"
  },

  // --- HARI 2 — BABAK 7: RANGKUMAN TULISAN TANGAN ---
  ep3_64: {
    chapter: "Ep 3 — Hari 2: Kafe Kampus",
    bg: "assets/bg/Cafe.jpg",
    char: "assets/char/alya_canggung.png",
    speaker: "Alya",
    text: "Eh, catatan rumus statistik yang barusan kamu coret-coret di kertas ini gampang banget dipahami... boleh aku pinjem buat difotokopi?",
    next: "ep3_trap7"
  },

  ep3_trap7: {
    chapter: "Ep 3 — Hari 2: Kafe Kampus",
    bg: "assets/bg/Cafe.jpg",
    char: "assets/char/alya_canggung.png",
    speaker: "{mc} (Batin)",
    thought: true,
    text: "(Kesempatan ngasih perhatian nyata yang langsung kepakai buat ujiannya!)",
    choices: [
      { text: "\"Ambil aja buat kamu, Al. Malam ini aku rapiin sekalian sama contoh soalnya.\"", affection: 10, target: "ep3_t7_ok_1" },
      { text: "\"Boleh, tapi bayarnya senyum manis dulu tiap kali ketemu di kelas.\"", affection: 3, target: "ep3_t7_gombal_1" },
      { text: "\"Fotoin aja pakai HP sekarang biar nggak ribet balikinnya.\"", affection: -15, target: "ep3_t7_bad_1" }
    ]
  },
  ep3_t7_ok_1: {
    chapter: "Ep 3 — Hari 2: Kafe Kampus",
    bg: "assets/bg/Cafe.jpg",
    char: "assets/char/alya_salting.png",
    speaker: "Alya",
    text: "Serius mau dirapiin buat aku?! Ya ampun, makasih banyak, {mc}!",
    next: "ep3_74"
  },
  ep3_t7_gombal_1: {
    chapter: "Ep 3 — Hari 2: Kafe Kampus",
    bg: "assets/bg/Cafe.jpg",
    char: "assets/char/alya_salting.png",
    speaker: "Alya",
    text: "N-nggak gratis banget sih! Ya udah nih aku senyum, mana kertasnya!",
    next: "ep3_74"
  },
  ep3_t7_bad_1: {
    chapter: "Ep 3 — Hari 2: Kafe Kampus",
    bg: "assets/bg/Cafe.jpg",
    char: "assets/char/alya_datar.png",
    speaker: "Alya",
    text: "Oh, iya, aku foto aja.",
    next: "ep3_74"
  },

  // --- HARI 2 — BABAK 8: TAWARAN TEBENGAN DAMAR DI PARKIRAN ---
  ep3_74: {
    chapter: "Ep 3 — Hari 2: Parkiran Sore",
    bg: "assets/bg/Lorong_Kampus.jpg",
    char: "assets/char/damar_senyum.png",
    speaker: "Damar",
    text: "Eh, Al, baru mau pulang juga? Kebetulan gue searah lewat jalan depan kosmu nih, bareng mobil gue aja sekalian.",
    next: "ep3_75"
  },
  ep3_75: {
    chapter: "Ep 3 — Hari 2: Parkiran Sore",
    bg: "assets/bg/Lorong_Kampus.jpg",
    char: "assets/char/alya_canggung.png",
    speaker: "Alya",
    text: "Eh, Kak Damar... tapi aku tadi datang bareng {mc}...",
    next: "ep3_trap8"
  },

  ep3_trap8: {
    chapter: "Ep 3 — Hari 2: Parkiran Sore",
    bg: "assets/bg/Lorong_Kampus.jpg",
    char: "assets/char/alya_canggung.png",
    speaker: "{mc} (Batin)",
    thought: true,
    text: "(Alya melirik ke arahmu, nunggu sikapmu di depan Damar...)",
    choices: [
      { text: "\"Makasih tawarannya, Kak Damar, tapi Alya udah dijadwalin pulang bareng aku.\"", affection: 10, target: "ep3_t8_ok_1" },
      { text: "\"Waduh, kalau Alya naik mobil Kakak, jok belakang motorku nganggur dong.\"", affection: 3, target: "ep3_t8_gombal_1" },
      { text: "\"Naik mobil aja, Al, lebih adem daripada naik motor sore-sore gini.\"", affection: -15, target: "ep3_t8_bad_1" }
    ]
  },
  ep3_t8_ok_1: {
    chapter: "Ep 3 — Hari 2: Parkiran Sore",
    bg: "assets/bg/Lorong_Kampus.jpg",
    char: "assets/char/damar_ramah.png",
    speaker: "Damar",
    text: "Haha, oke, gue nggak berani ganggu jadwal yang udah dikunci. Duluan ya, Al, {mc}!",
    next: "ep3_84"
  },
  ep3_t8_gombal_1: {
    chapter: "Ep 3 — Hari 2: Parkiran Sore",
    bg: "assets/bg/Lorong_Kampus.jpg",
    char: "assets/char/alya_salting.png",
    speaker: "Alya",
    text: "I-iya Kak Damar, aku naik motor sama {mc} aja. Makasih banyak ya, Kak!",
    next: "ep3_84"
  },
  ep3_t8_bad_1: {
    chapter: "Ep 3 — Hari 2: Parkiran Sore",
    bg: "assets/bg/Lorong_Kampus.jpg",
    char: "assets/char/alya_ngambek.png",
    speaker: "Alya",
    text: "Nggak perlu, Kak Damar, aku naik ojol aja. Aku duluan, {mc}.",
    next: "ep3_84"
  },

  // --- HARI 3 — BABAK 9: TEROR CHAT FOTO BARENG TIM LOMBA ---
  ep3_84: {
    chapter: "Ep 3 — Hari 3: Foto di Grup Kampus",
    bg: "assets/bg/Kamar_Siang.jpg",
    speaker: "Narator",
    text: "Kamis malam pukul 20.15. Di grup himpunan beredar foto rapat tim lomba—Alya duduk tepat di sebelah Damar.",
    next: "ep3_85"
  },
  ep3_85: {
    chapter: "Ep 3 — Hari 3: Foto di Grup Kampus",
    bg: "assets/bg/Kamar_Siang.jpg",
    speaker: "Chat Kevin (Grup)",
    text: "\"Waduh {mc}, cocok bener tuh wakil ketua sama sekretaris tim lomba wkwk!\"",
    next: "ep3_86"
  },
  ep3_86: {
    chapter: "Ep 3 — Hari 3: Foto di Grup Kampus",
    bg: "assets/bg/Kamar_Siang.jpg",
    speaker: "Chat Alya",
    text: "\"Itu cuma foto dokumentasi rapat himpunan doang kok. Kamu nggak mikir aneh-aneh kan?\"",
    next: "ep3_trap9"
  },

  ep3_trap9: {
    chapter: "Ep 3 — Hari 3: Foto di Grup Kampus",
    bg: "assets/bg/Kamar_Siang.jpg",
    speaker: "{mc} (Batin)",
    thought: true,
    text: "(Alya langsung klarifikasi duluan lewat chat pribadi karena takut kamu salah paham...)",
    choices: [
      { text: "Balas: \"Santai, Al, aku percaya penuh sama kamu. Gimana rapatnya, udah selesai?\"", affection: 10, target: "ep3_t9_ok_1" },
      { text: "Balas: \"Sedikit panas sih lihatnya, makanya besok harus ditebus makan siang bareng.\"", affection: 3, target: "ep3_t9_gombal_1" },
      { text: "Balas: \"Iya gpp, kalian emang kelihatan serasi kok di foto itu.\"", affection: -15, target: "ep3_t9_bad_1" }
    ]
  },
  ep3_t9_ok_1: {
    chapter: "Ep 3 — Hari 3: Foto di Grup Kampus",
    bg: "assets/bg/Kamar_Siang.jpg",
    speaker: "Chat Alya",
    text: "\"Baru aja kelar dan aku udah di kos kok. Lega rasanya kamu nggak kepancing omongan Kevin.\"",
    next: "ep3_94"
  },
  ep3_t9_gombal_1: {
    chapter: "Ep 3 — Hari 3: Foto di Grup Kampus",
    bg: "assets/bg/Kamar_Siang.jpg",
    speaker: "Chat Alya",
    text: "\"Bisa aja modusnya! Oke, besok siang aku traktir di kantin.\"",
    next: "ep3_94"
  },
  ep3_t9_bad_1: {
    chapter: "Ep 3 — Hari 3: Foto di Grup Kampus",
    bg: "assets/bg/Kamar_Siang.jpg",
    speaker: "Chat Alya",
    text: "\"Oh, menurutmu gitu ya. Yaudah, aku istirahat dulu.\"",
    next: "ep3_94"
  },

  // --- HARI 3 — BABAK 10: ALYA KELELAHAN MENJELANG UTS ---
  ep3_94: {
    chapter: "Ep 3 — Hari 3: Begadang Belajar",
    bg: "assets/bg/Kamar_Siang.jpg",
    speaker: "Narator",
    text: "Pukul 23.10 malam. Saat kamu baru saja selesai merapikan catatan tulisan tangan, status Alya masih online.",
    next: "ep3_95"
  },
  ep3_95: {
    chapter: "Ep 3 — Hari 3: Begadang Belajar",
    bg: "assets/bg/Kamar_Siang.jpg",
    speaker: "Chat Alya",
    text: "\"Masih melek, {mc}? Kepalaku rasanya mau pecah ngerjain latihan soal statistik nomor terakhir...\"",
    next: "ep3_trap10"
  },

  ep3_trap10: {
    chapter: "Ep 3 — Hari 3: Begadang Belajar",
    bg: "assets/bg/Kamar_Siang.jpg",
    speaker: "{mc} (Batin)",
    thought: true,
    text: "(Dia begadang sampai tengah malam dan mulai stres...)",
    choices: [
      { text: "Balas: \"Fotoin soalnya sini aku bantu jelasin langkahnya, habis itu kamu langsung tidur.\"", affection: 10, target: "ep3_t10_ok_1" },
      { text: "Balas: \"Istirahat dulu, cantik, otakmu juga butuh istirahat dari mikirin rumus.\"", affection: 3, target: "ep3_t10_gombal_1" },
      { text: "Balas: \"Tidur aja dulu, Al, besok pagi nyontek punya Kevin juga bisa.\"", affection: -15, target: "ep3_t10_bad_1" }
    ]
  },
  ep3_t10_ok_1: {
    chapter: "Ep 3 — Hari 3: Begadang Belajar",
    bg: "assets/bg/Kamar_Siang.jpg",
    speaker: "Chat Alya",
    text: "\"Ya ampun paham banget! Aku langsung ngerti! Makasih banyak ya, {mc}, selamat malam!\"",
    next: "ep3_104"
  },
  ep3_t10_gombal_1: {
    chapter: "Ep 3 — Hari 3: Begadang Belajar",
    bg: "assets/bg/Kamar_Siang.jpg",
    speaker: "Chat Alya",
    text: "\"Jangan manggil gitu malem-malem bikin nggak bisa tidur! Ya udah aku tutup bukunya sekarang.\"",
    next: "ep3_104"
  },
  ep3_t10_bad_1: {
    chapter: "Ep 3 — Hari 3: Begadang Belajar",
    bg: "assets/bg/Kamar_Siang.jpg",
    speaker: "Chat Alya",
    text: "\"Aku bukan tipe yang nyontek pas ujian. Selamat malam.\"",
    next: "ep3_104"
  },

  // --- HARI 4 — BABAK 11: H-1 UTS DI KAFE & SARAPAN ALYA ---
  ep3_104: {
    chapter: "Ep 3 — Hari 4: H-1 Pekan UTS",
    bg: "assets/bg/Cafe.jpg",
    char: "assets/char/alya_lelah.png",
    speaker: "Narator",
    text: "Sabtu pagi pukul 09.30 di kafe dekat kampus. Alya datang membawa map tebal dengan mata sedikit mengantuk.",
    next: "ep3_105"
  },
  ep3_105: {
    chapter: "Ep 3 — Hari 4: H-1 Pekan UTS",
    bg: "assets/bg/Cafe.jpg",
    char: "assets/char/alya_lelah.png",
    speaker: "Alya",
    text: "Pagi, {mc}... untung semalem kamu bantuin soal terakhir, jadi pagi ini tinggal review ringan.",
    next: "ep3_trap11"
  },

  ep3_trap11: {
    chapter: "Ep 3 — Hari 4: H-1 Pekan UTS",
    bg: "assets/bg/Cafe.jpg",
    char: "assets/char/alya_lelah.png",
    speaker: "{mc} (Batin)",
    thought: true,
    text: "(Dia kelihatan kurang tidur dan pasti belum sempat sarapan...)",
    choices: [
      { text: "\"Aku udah pesenin roti panggang sama cokelat hangat buatmu. Makan dulu baru buka buku.\"", affection: 10, target: "ep3_t11_ok_1" },
      { text: "\"Lucu juga lihat kamu ngantuk gini, tapi tetep harus sarapan dulu biar fokus.\"", affection: 3, target: "ep3_t11_gombal_1" },
      { text: "\"Langsung mulai latihan soal aja ya biar siang udah bisa pulang istirahat.\"", affection: -15, target: "ep3_t11_bad_1" }
    ]
  },
  ep3_t11_ok_1: {
    chapter: "Ep 3 — Hari 4: H-1 Pekan UTS",
    bg: "assets/bg/Cafe.jpg",
    char: "assets/char/alya_senyum.png",
    speaker: "Alya",
    text: "Tahu aja aku belum sarapan... makasih banget, {mc}, kamu perhatian banget sih.",
    next: "ep3_115"
  },
  ep3_t11_gombal_1: {
    chapter: "Ep 3 — Hari 4: H-1 Pekan UTS",
    bg: "assets/bg/Cafe.jpg",
    char: "assets/char/alya_salting.png",
    speaker: "Alya",
    text: "E-enak aja bilang lucu pas ngantuk! Iya aku makan rotinya dulu!",
    next: "ep3_115"
  },
  ep3_t11_bad_1: {
    chapter: "Ep 3 — Hari 4: H-1 Pekan UTS",
    bg: "assets/bg/Cafe.jpg",
    char: "assets/char/alya_lelah.png",
    speaker: "Alya",
    text: "Iya, langsung mulai aja.",
    next: "ep3_115"
  },

  // --- HARI 4 — BABAK 12: MENYERAHKAN BUKU CATATAN TANGAN ---
  ep3_115: {
    chapter: "Ep 3 — Hari 4: Catatan Tangan",
    bg: "assets/bg/Cafe.jpg",
    char: "assets/char/alya_senyum.png",
    speaker: "Narator",
    text: "Kamu mengeluarkan buku catatan kecil berisi rangkuman rumus rapi lengkap dengan pembatas warna.",
    next: "ep3_116"
  },
  ep3_116: {
    chapter: "Ep 3 — Hari 4: Catatan Tangan",
    bg: "assets/bg/Cafe.jpg",
    char: "assets/char/alya_kaget.png",
    speaker: "Alya",
    text: "Loh, ini tulisan tanganmu sendiri?! Rapi banget sampai dikasih stabilo sama pembatas halaman gini!",
    next: "ep3_trap12"
  },

  ep3_trap12: {
    chapter: "Ep 3 — Hari 4: Catatan Tangan",
    bg: "assets/bg/Cafe.jpg",
    char: "assets/char/alya_kaget.png",
    speaker: "{mc} (Batin)",
    thought: true,
    text: "(Alya terharu melihat usaha yang kamu bikin khusus buat dia...)",
    choices: [
      { text: "\"Biar kamu gampang baca ulang pas pagi sebelum masuk ruang ujian, Al.\"", affection: 10, target: "ep3_t12_ok_1" },
      { text: "\"Khusus edisi terbatas cuma buat Alya, nggak dijual di toko buku mana pun.\"", affection: 3, target: "ep3_t12_gombal_1" },
      { text: "\"Iya, iseng aja nulis ulang semalem daripada gabut.\"", affection: -15, target: "ep3_t12_bad_1" }
    ]
  },
  ep3_t12_ok_1: {
    chapter: "Ep 3 — Hari 4: Catatan Tangan",
    bg: "assets/bg/Cafe.jpg",
    char: "assets/char/alya_salting.png",
    speaker: "Alya",
    text: "Beneran bakal aku simpen baik-baik... makasih banyak, {mc}.",
    next: "ep3_126"
  },
  ep3_t12_gombal_1: {
    chapter: "Ep 3 — Hari 4: Catatan Tangan",
    bg: "assets/bg/Cafe.jpg",
    char: "assets/char/alya_salting.png",
    speaker: "Alya",
    text: "D-dasar gombal! Tapi makasih banyak ya, aku seneng banget!",
    next: "ep3_126"
  },
  ep3_t12_bad_1: {
    chapter: "Ep 3 — Hari 4: Catatan Tangan",
    bg: "assets/bg/Cafe.jpg",
    char: "assets/char/alya_datar.png",
    speaker: "Alya",
    text: "Oh, iseng doang... tapi makasih ya.",
    next: "ep3_126"
  },

  // --- HARI 4 — BABAK 13: KEDEWASAAN DAMAR ---
  ep3_126: {
    chapter: "Ep 3 — Hari 4: Pengakuan Sang Rival",
    bg: "assets/bg/Lorong_Kampus.jpg",
    char: "assets/char/damar_senyum.png",
    speaker: "Narator",
    text: "Saat keluar kafe, kalian berpapasan dengan Damar yang baru saja membeli kopi.",
    next: "ep3_127"
  },
  ep3_127: {
    chapter: "Ep 3 — Hari 4: Pengakuan Sang Rival",
    bg: "assets/bg/Lorong_Kampus.jpg",
    char: "assets/char/damar_senyum.png",
    speaker: "Damar",
    text: "Habis belajar bareng ya? Kelihatan banget sih Alya jauh lebih rileks kalau belajar bareng lo, {mc}. Sukses buat UTS kalian minggu depan!",
    next: "ep3_trap13"
  },

  ep3_trap13: {
    chapter: "Ep 3 — Hari 4: Pengakuan Sang Rival",
    bg: "assets/bg/Lorong_Kampus.jpg",
    char: "assets/char/damar_senyum.png",
    speaker: "{mc} (Batin)",
    thought: true,
    text: "(Damar mengakui kedekatan kalian dengan sportif. Balas dengan respek!)",
    choices: [
      { text: "\"Makasih banyak, Kak Damar. Sukses juga buat persiapan lomba tim kalian.\"", affection: 10, target: "ep3_t13_ok_1" },
      { text: "\"Makasih, Kak, aku emang ahlinya bikin Alya nggak tegang.\"", affection: 3, target: "ep3_t13_gombal_1" },
      { text: "\"Iyalah, Kak, aku kan yang paling hafal kebiasaan belajarnya Alya.\"", affection: -15, target: "ep3_t13_bad_1" }
    ]
  },
  ep3_t13_ok_1: {
    chapter: "Ep 3 — Hari 4: Pengakuan Sang Rival",
    bg: "assets/bg/Lorong_Kampus.jpg",
    char: "assets/char/alya_senyum.png",
    speaker: "Alya",
    text: "Makasih banyak, Kak Damar! Sampai ketemu hari Senin!",
    next: "ep3_136"
  },
  ep3_t13_gombal_1: {
    chapter: "Ep 3 — Hari 4: Pengakuan Sang Rival",
    bg: "assets/bg/Lorong_Kampus.jpg",
    char: "assets/char/alya_salting.png",
    speaker: "Alya",
    text: "N-nggak usah sombong gitu di depan kating! Duluan ya, Kak Damar!",
    next: "ep3_136"
  },
  ep3_t13_bad_1: {
    chapter: "Ep 3 — Hari 4: Pengakuan Sang Rival",
    bg: "assets/bg/Lorong_Kampus.jpg",
    char: "assets/char/alya_ngambek.png",
    speaker: "Alya",
    text: "Maaf ya Kak Damar, kami duluan!",
    next: "ep3_136"
  },

  // --- HARI 4 — BABAK 14: KLIMAKS CATATAN TANGAN & JANJI SETELAH UTS ---
  ep3_136: {
    chapter: "Ep 3 — Hari 4: Janji Setelah UTS",
    bg: "assets/bg/Lorong_Kampus.jpg",
    char: "assets/char/alya_salting.png",
    speaker: "Narator",
    text: "Di depan gerbang kos Alya, dia memeluk erat buku catatan tangan pemberianmu.",
    next: "ep3_137"
  },
  ep3_137: {
    chapter: "Ep 3 — Hari 4: Janji Setelah UTS",
    bg: "assets/bg/Lorong_Kampus.jpg",
    char: "assets/char/alya_salting.png",
    speaker: "Alya",
    text: "{mc}... jujur minggu ini aku sempet ragu bisa ngelewatin jadwal lomba sama UTS barengan. Tapi karena kamu selalu ada, semuanya berasa jauh lebih ringan.",
    next: "ep3_138"
  },
  ep3_138: {
    chapter: "Ep 3 — Hari 4: Janji Setelah UTS",
    bg: "assets/bg/Lorong_Kampus.jpg",
    char: "assets/char/alya_salting.png",
    speaker: "Alya",
    text: "Nanti kalau seluruh pekan UTS selesai... ada sesuatu yang pengin aku omongin ke kamu. Kamu mau kan dengerin?",
    next: "ep3_trap14"
  },

  ep3_trap14: {
    chapter: "Ep 3 — Hari 4: Janji Setelah UTS",
    bg: "assets/bg/Lorong_Kampus.jpg",
    char: "assets/char/alya_salting.png",
    speaker: "{mc} (Batin)",
    thought: true,
    text: "(Tatapan Alya lembut dan serius—dia sudah siap melangkah ke tahap berikutnya setelah ujian!)",
    choices: [
      { text: "\"Pasti, Al. Fokus ujian dulu minggu depan, habis UTS selesai aku siap dengerin semuanya.\"", affection: 10, target: "ending_true_ep3" },
      { text: "\"Jangankan habis UTS, sekarang juga aku udah nggak sabar dengerin isi hatimu.\"", affection: 3, target: "ending_gombal_ep3" },
      { text: "\"Boleh banget, Al, nanti kita bahas bareng-bareng sama Kevin dan anak kelas lain ya!\"", affection: -15, target: "ending_ep3_friendzone" }
    ]
  },

  ending_true_ep3: {
    chapter: "TRUE CLEAR — EPISODE 3",
    cg: "assets/cg/cg_true_ep3.jpg",
    endingId: "true_ep3",
    speaker: "Alya",
    text: "Janji ya! Semangat juga UTS-nya, {mc}—jangan sampai kalah nilai sama aku!",
    next: "ending_true_ep3_summary"
  },
  ending_gombal_ep3: {
    chapter: "TRUE CLEAR — EPISODE 3",
    cg: "assets/cg/cg_true_ep3.jpg",
    endingId: "true_ep3",
    speaker: "Alya",
    text: "T-tunggu habis UTS pokoknya! Semangat ujiannya, {mc}!",
    next: "ending_true_ep3_summary"
  },
  ending_true_ep3_summary: {
    chapter: "TRUE CLEAR — EPISODE 3",
    cg: "assets/cg/cg_true_ep3.jpg",
    endingId: "true_ep3",
    speaker: "SISTEM",
    text: "[TRUE CLEAR EPISODE 3] Ketulusan dan perhatianmu mengungguli pesona sang rival! Alya memeluk buku catatan tanganmu dengan senyum penuh harap menanti berakhirnya pekan UTS.",
    isEnding: true
  },
  ending_ep3_friendzone: {
    chapter: "BAD ENDING: AJAK RAME-RAME LAGI",
    cg: "assets/cg/cg_bad.jpg",
    endingId: "bad_ending_global",
    speaker: "SISTEM",
    text: "[BAD ENDING] Mengajak orang lain saat Alya ingin berbicara empat mata membuatnya kembali memendam perasaannya.",
    isEnding: true
  }
};