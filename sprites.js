const SPRITE_CACHE = {};

// Helper pembuat kanvas piksel 80x100 (skala 5x = 400x500 px)
function createPixelCanvas() {
  const GRID_W = 80;
  const GRID_H = 100;
  const SCALE = 5;

  const canvas = document.createElement("canvas");
  canvas.width = GRID_W * SCALE;   // 400 px
  canvas.height = GRID_H * SCALE;  // 500 px

  const ctx = canvas.getContext("2d");
  ctx.imageSmoothingEnabled = false;

  const px = (x, y, w, h, color) => {
    ctx.fillStyle = color;
    ctx.fillRect(x * SCALE, y * SCALE, w * SCALE, h * SCALE);
  };

  return { canvas, px };
}

// =========================================================================
// 1. SPRITE ALYA (KARAKTER UTAMA)
// =========================================================================
function generateAlyaSprite(expression = "senyum") {
  const cacheKey = `alya_${expression}`;
  if (SPRITE_CACHE[cacheKey]) return SPRITE_CACHE[cacheKey];

  const { canvas, px } = createPixelCanvas();

  const C = {
    out: "#1b1426",
    hairBase: "#2e223d",
    hairDark: "#1f162b",
    hairLight: "#574370",
    pin: "#ffd166",
    skin: "#ffe0c8",
    skinShad: "#e8b496",
    blush: "#ff8fa3",
    eyeIris: "#6c468c",
    eyeDark: "#361f4a",
    white: "#ffffff",
    cardigan: "#efe5dc",
    cardiShad: "#cbbab0",
    lanyard: "#3a86ff",
    skirt: "#2b2538",
    skirtShad: "#1d1826",
    sweat: "#90e0ef",
    anger: "#ff4d6d"
  };

  // Rambut belakang
  px(20, 14, 40, 62, C.out);
  px(21, 15, 38, 60, C.hairDark);
  px(23, 16, 34, 57, C.hairBase);
  px(19, 45, 3, 26, C.out);
  px(20, 45, 3, 25, C.hairDark);
  px(58, 45, 3, 26, C.out);
  px(57, 45, 3, 25, C.hairDark);

  // Leher
  px(35, 44, 10, 8, C.out);
  px(36, 44, 8, 7, C.skin);
  px(36, 44, 8, 2, C.skinShad);

  // Badan & Cardigan
  px(20, 51, 40, 34, C.out);
  px(18, 55, 5, 32, C.out);
  px(57, 55, 5, 32, C.out);
  px(21, 52, 38, 32, C.cardigan);
  px(19, 56, 4, 27, C.cardigan);
  px(57, 56, 4, 27, C.cardigan);
  px(23, 56, 2, 26, C.cardiShad);
  px(55, 56, 2, 26, C.cardiShad);
  px(19, 83, 4, 4, C.skin);
  px(57, 83, 4, 4, C.skin);

  // Kemeja & pita
  px(33, 51, 14, 24, C.out);
  px(34, 51, 12, 23, C.white);
  px(38, 55, 4, 3, C.blush);

  // Lanyard KTM
  px(31, 51, 2, 10, C.lanyard);
  px(33, 60, 3, 5, C.lanyard);
  px(47, 51, 2, 10, C.lanyard);
  px(44, 60, 3, 5, C.lanyard);
  px(36, 65, 8, 10, C.out);
  px(37, 66, 6, 8, C.white);
  px(37, 66, 6, 2, C.lanyard);

  // Rok
  px(23, 83, 34, 17, C.out);
  px(24, 84, 32, 16, C.skirt);
  px(31, 85, 2, 15, C.skirtShad);
  px(39, 85, 2, 15, C.skirtShad);
  px(47, 85, 2, 15, C.skirtShad);

  // Kepala
  px(23, 10, 34, 33, C.out);
  px(24, 11, 32, 31, C.skin);
  px(27, 42, 26, 2, C.out);
  px(27, 41, 26, 2, C.skin);
  px(31, 44, 18, 1, C.out);
  px(31, 43, 18, 1, C.skin);

  // Poni & rambut samping
  px(23, 9, 34, 13, C.out);
  px(24, 10, 32, 12, C.hairBase);
  px(28, 15, 7, 2, C.hairLight);
  px(38, 15, 5, 2, C.hairLight);
  px(46, 15, 6, 2, C.hairLight);

  px(25, 22, 5, 4, C.hairBase);
  px(31, 22, 6, 5, C.hairBase);
  px(38, 22, 5, 4, C.hairBase);
  px(44, 22, 6, 5, C.hairBase);
  px(51, 22, 4, 4, C.hairBase);

  px(21, 18, 4, 38, C.out);
  px(22, 19, 3, 36, C.hairBase);
  px(55, 18, 4, 38, C.out);
  px(55, 19, 3, 36, C.hairBase);
  px(50, 19, 4, 2, C.pin);

  // Ekspresi Alya
  if (expression === "senyum") {
    px(29, 27, 5, 1, C.hairDark);
    px(46, 27, 5, 1, C.hairDark);
    px(29, 29, 5, 5, C.out);
    px(30, 30, 3, 4, C.eyeIris);
    px(31, 31, 2, 2, C.eyeDark);
    px(30, 30, 1, 1, C.white);
    px(46, 29, 5, 5, C.out);
    px(47, 30, 3, 4, C.eyeIris);
    px(48, 31, 2, 2, C.eyeDark);
    px(47, 30, 1, 1, C.white);
    px(27, 35, 3, 1, C.blush);
    px(50, 35, 3, 1, C.blush);
    px(37, 38, 1, 1, C.out);
    px(38, 39, 4, 1, C.out);
    px(42, 38, 1, 1, C.out);
  } else if (expression === "datar") {
    px(29, 27, 5, 1, C.hairDark);
    px(46, 27, 5, 1, C.hairDark);
    px(29, 29, 5, 4, C.out);
    px(30, 30, 3, 3, C.eyeIris);
    px(30, 30, 1, 1, C.white);
    px(46, 29, 5, 4, C.out);
    px(47, 30, 3, 3, C.eyeIris);
    px(47, 30, 1, 1, C.white);
    px(39, 39, 3, 1, C.out);
  } else if (expression === "lelah") {
    px(28, 28, 3, 1, C.hairDark);
    px(31, 27, 3, 1, C.hairDark);
    px(46, 27, 3, 1, C.hairDark);
    px(49, 28, 3, 1, C.hairDark);
    px(29, 31, 5, 3, C.out);
    px(30, 32, 3, 2, C.eyeIris);
    px(30, 35, 3, 1, C.skinShad);
    px(46, 31, 5, 3, C.out);
    px(47, 32, 3, 2, C.eyeIris);
    px(47, 35, 3, 1, C.skinShad);
    px(52, 28, 2, 4, C.sweat);
    px(37, 39, 2, 1, C.out);
    px(39, 38, 2, 1, C.out);
    px(41, 39, 2, 1, C.out);
  } else if (expression === "salting") {
    px(29, 26, 5, 1, C.hairDark);
    px(46, 26, 5, 1, C.hairDark);
    px(29, 29, 5, 5, C.out);
    px(29, 30, 2, 4, C.white);
    px(31, 30, 3, 4, C.eyeIris);
    px(31, 30, 1, 1, C.white);
    px(46, 29, 5, 5, C.out);
    px(46, 30, 2, 4, C.white);
    px(48, 30, 3, 4, C.eyeIris);
    px(48, 30, 1, 1, C.white);
    px(26, 35, 5, 2, C.blush);
    px(49, 35, 5, 2, C.blush);
    px(39, 38, 2, 2, C.out);
    px(39, 39, 1, 1, C.blush);
  } else if (expression === "ngambek") {
    px(28, 26, 3, 1, C.hairDark);
    px(31, 27, 3, 1, C.hairDark);
    px(46, 27, 3, 1, C.hairDark);
    px(49, 26, 3, 1, C.hairDark);
    px(29, 29, 5, 4, C.out);
    px(30, 30, 3, 3, C.eyeIris);
    px(31, 30, 1, 1, C.white);
    px(46, 29, 5, 4, C.out);
    px(47, 30, 3, 3, C.eyeIris);
    px(48, 30, 1, 1, C.white);
    px(38, 38, 4, 1, C.out);
    px(37, 39, 1, 1, C.out);
    px(42, 39, 1, 1, C.out);
    px(52, 14, 1, 3, C.anger);
    px(53, 15, 2, 1, C.anger);
    px(55, 14, 1, 3, C.anger);
  } else if (expression === "kaget") {
    // Alis terangkat kaget
    px(29, 26, 5, 1, C.hairDark);
    px(46, 26, 5, 1, C.hairDark);
    // Mata melotot kaget
    px(29, 29, 5, 5, C.out);
    px(30, 30, 3, 3, C.white);
    px(31, 31, 2, 2, C.eyeIris);
    px(46, 29, 5, 5, C.out);
    px(47, 30, 3, 3, C.white);
    px(48, 31, 2, 2, C.eyeIris);
    // Keringat & mulut kaget
    px(52, 28, 2, 4, C.sweat);
    px(38, 37, 4, 3, C.out);
    px(39, 38, 2, 1, C.blush);
  } else {
    // Fallback default (datar) kalau ada nama ekspresi baru di story.js
    px(29, 27, 5, 1, C.hairDark);
    px(46, 27, 5, 1, C.hairDark);
    px(29, 29, 5, 4, C.out);
    px(30, 30, 3, 3, C.eyeIris);
    px(30, 30, 1, 1, C.white);
    px(46, 29, 5, 4, C.out);
    px(47, 30, 3, 3, C.eyeIris);
    px(47, 30, 1, 1, C.white);
    px(39, 39, 3, 1, C.out);
  }

  const dataUrl = canvas.toDataURL("image/png");
  SPRITE_CACHE[cacheKey] = dataUrl;
  return dataUrl;
}

// =========================================================================
// 2. SPRITE DAMAR (RIVAL COWOK — PINTAR, RAPI, BERKACAMATA)
// =========================================================================
function generateDamarSprite(expression = "senyum") {
  const cacheKey = `damar_${expression}`;
  if (SPRITE_CACHE[cacheKey]) return SPRITE_CACHE[cacheKey];

  const { canvas, px } = createPixelCanvas();

  const C = {
    out: "#121826",
    hairBase: "#2b1d16",
    hairDark: "#1a110c",
    hairLight: "#543b2e",
    skin: "#f7d3ba",
    skinShad: "#dba98a",
    blush: "#f4978e",
    eyeIris: "#1d4ed8",
    eyeDark: "#0f172a",
    glasses: "#cbd5e1",
    glassGlint: "#e0f2fe",
    white: "#f8fafc",
    shirt: "#1e3a5f",
    shirtShad: "#152945",
    shirtLight: "#2c5282",
    watchStrap: "#3b2314",
    watchDial: "#f1f5f9",
    pants: "#161b26",
    pantsShad: "#0d1017"
  };

  // Rambut belakang pendek & rapi
  px(21, 11, 38, 25, C.out);
  px(22, 12, 36, 23, C.hairDark);

  // Leher tegap
  px(34, 43, 12, 9, C.out);
  px(35, 43, 10, 8, C.skin);
  px(35, 43, 10, 2, C.skinShad);

  // Bahu bidang & Kemeja Kampus Navy (Lengan digulung)
  px(17, 50, 46, 35, C.out);
  px(14, 54, 6, 34, C.out); // Lengan kiri
  px(60, 54, 6, 34, C.out); // Lengan kanan

  px(18, 51, 44, 33, C.shirt);
  // Lengan kemeja bagian atas + lipatan gulungan
  px(15, 55, 5, 16, C.shirt);
  px(60, 55, 5, 16, C.shirt);
  px(15, 70, 5, 2, C.shirtLight);
  px(60, 70, 5, 2, C.shirtLight);

  // Lengan bawah kulit + jam tangan kulit di tangan kiri
  px(15, 72, 5, 15, C.skin);
  px(60, 72, 5, 15, C.skin);
  px(15, 81, 5, 2, C.watchStrap);
  px(16, 81, 2, 2, C.watchDial);

  // Bayangan lipatan kemeja & kancing tengah
  px(21, 55, 2, 28, C.shirtShad);
  px(57, 55, 2, 28, C.shirtShad);
  px(39, 54, 2, 30, C.shirtShad);
  px(39, 58, 2, 1, C.white);
  px(39, 64, 2, 1, C.white);
  px(39, 70, 2, 1, C.white);

  // Kerah kemeja terbuka & kaos dalam putih
  px(33, 50, 14, 10, C.out);
  px(34, 50, 12, 9, C.white);
  px(32, 50, 4, 7, C.shirtLight);
  px(44, 50, 4, 7, C.shirtLight);

  // Celana panjang bahan gelap
  px(21, 83, 38, 17, C.out);
  px(22, 84, 36, 16, C.pants);
  px(39, 86, 2, 14, C.pantsShad);

  // Kepala & Rahang Tegas
  px(23, 9, 34, 33, C.out);
  px(24, 10, 32, 31, C.skin);
  px(26, 41, 28, 2, C.out);
  px(26, 40, 28, 2, C.skin);
  px(30, 43, 20, 2, C.out);
  px(30, 42, 20, 2, C.skin);

  // Telinga
  px(21, 28, 2, 6, C.out);
  px(22, 29, 2, 4, C.skinShad);
  px(57, 28, 2, 6, C.out);
  px(56, 29, 2, 4, C.skinShad);

  // Rambut Depan Belah Samping Rapi
  px(22, 6, 36, 13, C.out);
  px(23, 7, 34, 12, C.hairBase);
  px(27, 11, 8, 2, C.hairLight);
  px(44, 11, 7, 2, C.hairLight);

  // Poni belah samping (70:30)
  px(23, 18, 4, 9, C.hairBase);
  px(27, 18, 6, 4, C.hairBase);
  px(34, 18, 5, 3, C.hairBase);
  px(41, 18, 7, 5, C.hairBase);
  px(49, 18, 6, 6, C.hairBase);
  px(53, 18, 4, 10, C.hairBase);

  // Ekspresi Mata & Mulut Damar
  if (expression === "senyum") {
    px(28, 26, 6, 1, C.hairDark);
    px(46, 26, 6, 1, C.hairDark);
    px(29, 29, 5, 4, C.out);
    px(30, 30, 3, 3, C.eyeIris);
    px(31, 31, 2, 2, C.eyeDark);
    px(30, 30, 1, 1, C.white);
    px(46, 29, 5, 4, C.out);
    px(47, 30, 3, 3, C.eyeIris);
    px(48, 31, 2, 2, C.eyeDark);
    px(47, 30, 1, 1, C.white);
    // Senyum tenang & percaya diri
    px(37, 38, 1, 1, C.out);
    px(38, 39, 4, 1, C.out);
    px(42, 38, 1, 1, C.out);
  } else if (expression === "serius") {
    px(28, 26, 4, 1, C.hairDark);
    px(32, 27, 3, 1, C.hairDark);
    px(45, 27, 3, 1, C.hairDark);
    px(48, 26, 4, 1, C.hairDark);
    px(29, 29, 5, 4, C.out);
    px(30, 30, 3, 3, C.eyeIris);
    px(30, 30, 1, 1, C.white);
    px(46, 29, 5, 4, C.out);
    px(47, 30, 3, 3, C.eyeIris);
    px(47, 30, 1, 1, C.white);
    px(38, 38, 4, 1, C.out);
  } else if (expression === "salting") {
    px(28, 25, 6, 1, C.hairDark);
    px(46, 25, 6, 1, C.hairDark);
    px(29, 29, 5, 4, C.out);
    px(29, 30, 2, 3, C.white);
    px(31, 30, 3, 3, C.eyeIris);
    px(46, 29, 5, 4, C.out);
    px(46, 30, 2, 3, C.white);
    px(48, 30, 3, 3, C.eyeIris);
    px(27, 35, 4, 1, C.blush);
    px(49, 35, 4, 1, C.blush);
    px(38, 38, 3, 1, C.out);
  } else {
    // datar / default
    px(28, 26, 6, 1, C.hairDark);
    px(46, 26, 6, 1, C.hairDark);
    px(29, 29, 5, 4, C.out);
    px(30, 30, 3, 3, C.eyeIris);
    px(30, 30, 1, 1, C.white);
    px(46, 29, 5, 4, C.out);
    px(47, 30, 3, 3, C.eyeIris);
    px(47, 30, 1, 1, C.white);
    px(38, 38, 4, 1, C.out);
  }

  // Bingkai Kacamata Tipis Elegan (Ciri khas Damar)
  px(27, 28, 9, 1, C.glasses);
  px(27, 34, 9, 1, C.glasses);
  px(27, 28, 1, 7, C.glasses);
  px(35, 28, 1, 7, C.glasses);

  px(36, 30, 8, 1, C.glasses); // Bridge tengah

  px(44, 28, 9, 1, C.glasses);
  px(44, 34, 9, 1, C.glasses);
  px(44, 28, 1, 7, C.glasses);
  px(52, 28, 1, 7, C.glasses);

  // Kilau tipis di lensa
  px(28, 29, 1, 2, C.glassGlint);
  px(45, 29, 1, 2, C.glassGlint);

  const dataUrl = canvas.toDataURL("image/png");
  SPRITE_CACHE[cacheKey] = dataUrl;
  return dataUrl;
}

// =========================================================================
// 3. SPRITE CLARISSA (RIVAL CEWEK — CANTIK POPULER, RAMBUT BERGELOMBANG)
// =========================================================================
function generateClarissaSprite(expression = "senyum") {
  const cacheKey = `clarissa_${expression}`;
  if (SPRITE_CACHE[cacheKey]) return SPRITE_CACHE[cacheKey];

  const { canvas, px } = createPixelCanvas();

  const C = {
    out: "#24141d",
    hairBase: "#8c5332",
    hairDark: "#5e341d",
    hairLight: "#bf7b50",
    ribbon: "#f43f5e",
    gold: "#fbbf24",
    skin: "#ffe4d1",
    skinShad: "#eab89b",
    blush: "#fb7185",
    eyeIris: "#b45309",
    eyeDark: "#451a03",
    white: "#ffffff",
    cardigan: "#fbcfe8",
    cardiShad: "#f472b6",
    skirt: "#f5ebe0",
    skirtShad: "#d5bdaf",
    sweat: "#7dd3fc"
  };

  // 1. RAMBUT BELAKANG PANJANG BERGELOMBANG
  
  px(16, 13, 48, 72, C.out);
  px(17, 14, 46, 70, C.hairDark);
  px(19, 15, 42, 67, C.hairBase);
  // Gelombang rambut luar kiri & kanan
  px(14, 32, 4, 24, C.out);
  px(15, 33, 4, 22, C.hairBase);
  px(15, 60, 4, 22, C.out);
  px(16, 61, 4, 20, C.hairDark);

  px(62, 32, 4, 24, C.out);
  px(61, 33, 4, 22, C.hairBase);
  px(61, 60, 4, 22, C.out);
  px(60, 61, 4, 20, C.hairDark);

  // 2. LEHER & KALUNG EMAS TIPIS
  px(35, 44, 10, 8, C.out);
  px(36, 44, 8, 7, C.skin);
  px(36, 44, 8, 2, C.skinShad);

  // 3. BADAN & CARDIGAN PASTEL PINK
  px(20, 51, 40, 34, C.out);
  px(18, 55, 5, 32, C.out);
  px(57, 55, 5, 32, C.out);
  px(21, 52, 38, 32, C.cardigan);
  px(19, 56, 4, 27, C.cardigan);
  px(57, 56, 4, 27, C.cardigan);
  px(23, 56, 2, 26, C.cardiShad);
  px(55, 56, 2, 26, C.cardiShad);
  px(19, 83, 4, 4, C.skin);
  px(57, 83, 4, 4, C.skin);

  // Blus putih & liontin emas
  px(32, 51, 16, 25, C.out);
  px(33, 51, 14, 24, C.white);
  px(37, 54, 6, 1, C.gold);
  px(39, 55, 2, 2, C.gold);

  // Rok lipit krem
  px(23, 83, 34, 17, C.out);
  px(24, 84, 32, 16, C.skirt);
  px(30, 85, 2, 15, C.skirtShad);
  px(39, 85, 2, 15, C.skirtShad);
  px(48, 85, 2, 15, C.skirtShad);

  // 4. KEPALA & WAJAH
  px(23, 10, 34, 33, C.out);
  px(24, 11, 32, 31, C.skin);
  px(27, 42, 26, 2, C.out);
  px(27, 41, 26, 2, C.skin);
  px(31, 44, 18, 1, C.out);
  px(31, 43, 18, 1, C.skin);

  // 5. PONI & HELAI RAMBUT DEPAN BERGELOMBANG
  px(22, 8, 36, 14, C.out);
  px(23, 9, 34, 13, C.hairBase);
  px(27, 14, 7, 2, C.hairLight);
  px(37, 13, 6, 2, C.hairLight);
  px(46, 14, 7, 2, C.hairLight);

  // Poni lembut
  px(25, 22, 4, 4, C.hairBase);
  px(30, 22, 5, 5, C.hairBase);
  px(37, 22, 6, 4, C.hairBase);
  px(44, 22, 5, 5, C.hairBase);
  px(50, 22, 5, 4, C.hairBase);

  // Rambut samping menjuntai sampai dada
  px(20, 18, 5, 48, C.out);
  px(21, 19, 4, 46, C.hairBase);
  px(22, 28, 2, 12, C.hairLight);

  px(55, 18, 5, 48, C.out);
  px(55, 19, 4, 46, C.hairBase);
  px(56, 28, 2, 12, C.hairLight);

  // Pita kecil di rambut kiri
  px(25, 18, 5, 3, C.ribbon);
  px(27, 19, 1, 1, C.gold);

  // 6. EKSPRESI WAJAH CLARISSA
  if (expression === "manja") {
    // Alis sedikit naik manja
    px(29, 26, 5, 1, C.hairDark);
    px(46, 26, 5, 1, C.hairDark);
    // Mata berbinar besar + bulu mata lentik
    px(28, 29, 1, 2, C.out);
    px(29, 29, 5, 5, C.out);
    px(30, 30, 3, 4, C.eyeIris);
    px(31, 31, 2, 2, C.eyeDark);
    px(30, 30, 2, 1, C.white);

    px(51, 29, 1, 2, C.out);
    px(46, 29, 5, 5, C.out);
    px(47, 30, 3, 4, C.eyeIris);
    px(48, 31, 2, 2, C.eyeDark);
    px(47, 30, 2, 1, C.white);

    // Blush cerah & senyum kucing imut
    px(26, 35, 4, 2, C.blush);
    px(50, 35, 4, 2, C.blush);
    px(37, 38, 1, 1, C.out);
    px(38, 39, 2, 1, C.out);
    px(40, 38, 1, 1, C.out);
    px(41, 39, 2, 1, C.out);
    px(43, 38, 1, 1, C.out);
  } else if (expression === "canggung") {
    px(29, 27, 5, 1, C.hairDark);
    px(46, 27, 5, 1, C.hairDark);
    // Mata melirik canggung
    px(29, 29, 5, 4, C.out);
    px(31, 30, 3, 3, C.eyeIris);
    px(29, 30, 2, 3, C.white);
    px(46, 29, 5, 4, C.out);
    px(48, 30, 3, 3, C.eyeIris);
    px(46, 30, 2, 3, C.white);
    // Keringat kecil & senyum tipis
    px(52, 27, 2, 4, C.sweat);
    px(27, 35, 3, 1, C.blush);
    px(50, 35, 3, 1, C.blush);
    px(38, 39, 4, 1, C.out);
  } else if (expression === "salting") {
    px(29, 26, 5, 1, C.hairDark);
    px(46, 26, 5, 1, C.hairDark);
    px(29, 29, 5, 5, C.out);
    px(30, 30, 3, 4, C.eyeIris);
    px(30, 30, 1, 1, C.white);
    px(46, 29, 5, 5, C.out);
    px(47, 30, 3, 4, C.eyeIris);
    px(47, 30, 1, 1, C.white);
    px(26, 35, 5, 2, C.blush);
    px(49, 35, 5, 2, C.blush);
    px(39, 38, 2, 2, C.out);
  } else if (expression === "ngambek") {
    // Alis sedikit menukik tapi tetap kalem (ciri khas Clarissa)
    px(28, 27, 3, 1, C.hairDark);
    px(31, 28, 3, 1, C.hairDark);
    px(46, 28, 3, 1, C.hairDark);
    px(49, 27, 3, 1, C.hairDark);
    px(29, 29, 5, 4, C.out);
    px(30, 30, 3, 3, C.eyeIris);
    px(31, 30, 1, 1, C.white);
    px(46, 29, 5, 4, C.out);
    px(47, 30, 3, 3, C.eyeIris);
    px(48, 30, 1, 1, C.white);
    // Bibir cemberut tipis
    px(38, 39, 4, 1, C.out);
    px(37, 40, 1, 1, C.out);
    px(42, 40, 1, 1, C.out);
  } else if (expression === "lelah") {
    px(29, 28, 5, 1, C.hairDark);
    px(46, 28, 5, 1, C.hairDark);
    px(29, 31, 5, 3, C.out);
    px(30, 32, 3, 2, C.eyeIris);
    px(46, 31, 5, 3, C.out);
    px(47, 32, 3, 2, C.eyeIris);
    px(52, 28, 2, 4, C.sweat);
    px(38, 39, 4, 1, C.out);
  } else {
    // senyum / datar default
    px(29, 27, 5, 1, C.hairDark);
    px(46, 27, 5, 1, C.hairDark);
    px(28, 29, 1, 2, C.out);
    px(29, 29, 5, 5, C.out);
    px(30, 30, 3, 4, C.eyeIris);
    px(31, 31, 2, 2, C.eyeDark);
    px(30, 30, 1, 1, C.white);
    px(51, 29, 1, 2, C.out);
    px(46, 29, 5, 5, C.out);
    px(47, 30, 3, 4, C.eyeIris);
    px(48, 31, 2, 2, C.eyeDark);
    px(47, 30, 1, 1, C.white);
    px(27, 35, 3, 1, C.blush);
    px(50, 35, 3, 1, C.blush);
    px(37, 38, 1, 1, C.out);
    px(38, 39, 4, 1, C.out);
    px(42, 38, 1, 1, C.out);
  }

  const dataUrl = canvas.toDataURL("image/png");
  SPRITE_CACHE[cacheKey] = dataUrl;
  return dataUrl;
}

// =========================================================================
// 4. SPRITE KEVIN (RIVAL TENGIL — JAKET VARSITY, RAMBUT STYLISH)
// =========================================================================
function generateKevinSprite(expression = "tengil") {
  const cacheKey = `kevin_${expression}`;
  if (SPRITE_CACHE[cacheKey]) return SPRITE_CACHE[cacheKey];

  const { canvas, px } = createPixelCanvas();

  const C = {
    out: "#14141f",
    hairBase: "#4a3525",
    hairDark: "#2b1e14",
    hairLight: "#8a6646",
    skin: "#f6cfb2",
    skinShad: "#d9a582",
    blush: "#f4978e",
    eyeIris: "#0d9488",
    eyeDark: "#115e59",
    white: "#f8fafc",
    jacket: "#1e293b",
    jacketShad: "#0f172a",
    sleeve: "#e2e8f0",
    sleeveShad: "#cbd5e1",
    trim: "#f59e0b",
    chain: "#cbd5e1",
    pants: "#18181b",
    sweat: "#7dd3fc"
  };

  // Rambut belakang agak berantakan / spiky
  px(20, 10, 40, 27, C.out);
  px(21, 11, 38, 25, C.hairDark);
  px(19, 18, 2, 12, C.out);
  px(59, 18, 2, 12, C.out);

  // Leher
  px(34, 43, 12, 9, C.out);
  px(35, 43, 10, 8, C.skin);
  px(35, 43, 10, 2, C.skinShad);

  // Badan & Jaket Varsity Kampus
  px(17, 50, 46, 35, C.out);
  px(14, 54, 6, 34, C.out); // Lengan kiri
  px(60, 54, 6, 34, C.out); // Lengan kanan

  // Badan jaket gelap + lengan putih krem
  px(18, 51, 44, 33, C.jacket);
  px(15, 55, 5, 27, C.sleeve);
  px(60, 55, 5, 27, C.sleeve);
  px(18, 55, 2, 27, C.sleeveShad);
  px(60, 55, 2, 27, C.sleeveShad);

  // Strip kuning emas di manset lengan & kerah varsity
  px(15, 80, 5, 2, C.trim);
  px(60, 80, 5, 2, C.trim);
  px(15, 82, 5, 5, C.skin); // Tangan
  px(60, 82, 5, 5, C.skin);

  // Kaos putih di dalam jaket terbuka + kalung rantai tipis
  px(32, 50, 16, 34, C.out);
  px(33, 50, 14, 33, C.white);
  px(31, 50, 2, 33, C.trim);
  px(47, 50, 2, 33, C.trim);
  px(36, 54, 8, 1, C.chain);
  px(38, 55, 4, 1, C.chain);

  // Saku jaket miring
  px(22, 71, 6, 2, C.trim);
  px(52, 71, 6, 2, C.trim);

  // Celana hitam
  px(21, 83, 38, 17, C.out);
  px(22, 84, 36, 16, C.pants);

  // Kepala & Rahang
  px(23, 9, 34, 33, C.out);
  px(24, 10, 32, 31, C.skin);
  px(26, 41, 28, 2, C.out);
  px(26, 40, 28, 2, C.skin);
  px(30, 43, 20, 2, C.out);
  px(30, 42, 20, 2, C.skin);

  // Telinga
  px(21, 28, 2, 6, C.out);
  px(22, 29, 2, 4, C.skinShad);
  px(57, 28, 2, 6, C.out);
  px(56, 29, 2, 4, C.skinShad);

  // Rambut Depan Ber-highlight & Poni Berlayer
  px(21, 6, 38, 13, C.out);
  px(22, 7, 36, 12, C.hairBase);
  px(26, 11, 7, 2, C.hairLight);
  px(36, 10, 8, 2, C.hairLight);
  px(47, 11, 6, 2, C.hairLight);

  // Poni acak stylish menutupi dahi
  px(23, 18, 4, 8, C.hairBase);
  px(27, 18, 5, 6, C.hairBase);
  px(33, 18, 5, 4, C.hairBase);
  px(39, 18, 6, 7, C.hairBase);
  px(46, 18, 6, 5, C.hairBase);
  px(53, 18, 4, 9, C.hairBase);

  // Ekspresi Wajah Kevin
  if (expression === "kaget") {
    // Alis terangkat panik
    px(28, 24, 5, 1, C.hairDark);
    px(47, 24, 5, 1, C.hairDark);
    // Mata melotot kaget
    px(29, 28, 5, 5, C.out);
    px(30, 29, 3, 3, C.white);
    px(31, 30, 2, 2, C.eyeIris);
    px(46, 28, 5, 5, C.out);
    px(47, 29, 3, 3, C.white);
    px(48, 30, 2, 2, C.eyeIris);
    // Keringat & mulut kaget
    px(52, 26, 2, 4, C.sweat);
    px(38, 37, 4, 3, C.out);
    px(39, 38, 2, 1, C.blush);
  } else if (expression === "senyum") {
    px(28, 26, 5, 1, C.hairDark);
    px(47, 26, 5, 1, C.hairDark);
    px(29, 29, 5, 4, C.out);
    px(30, 30, 3, 3, C.eyeIris);
    px(31, 31, 2, 2, C.eyeDark);
    px(30, 30, 1, 1, C.white);
    px(46, 29, 5, 4, C.out);
    px(47, 30, 3, 3, C.eyeIris);
    px(48, 31, 2, 2, C.eyeDark);
    px(47, 30, 1, 1, C.white);
    px(37, 38, 1, 1, C.out);
    px(38, 39, 4, 1, C.out);
    px(42, 38, 1, 1, C.out);
  } else if (expression === "datar" || expression === "serius") {
    px(28, 27, 5, 1, C.hairDark);
    px(47, 27, 5, 1, C.hairDark);
    px(29, 29, 5, 4, C.out);
    px(30, 30, 3, 3, C.eyeIris);
    px(30, 30, 1, 1, C.white);
    px(46, 29, 5, 4, C.out);
    px(47, 30, 3, 3, C.eyeIris);
    px(47, 30, 1, 1, C.white);
    px(38, 39, 4, 1, C.out);
  } else {
    // tengil (default smirk khas Kevin)
    px(28, 25, 5, 1, C.hairDark);
    px(47, 27, 5, 1, C.hairDark);
    px(29, 29, 5, 4, C.out);
    px(30, 30, 3, 3, C.eyeIris);
    px(31, 31, 2, 2, C.eyeDark);
    px(30, 30, 1, 1, C.white);
    px(46, 29, 5, 4, C.out);
    px(47, 30, 3, 3, C.eyeIris);
    px(48, 31, 2, 2, C.eyeDark);
    px(47, 30, 1, 1, C.white);
    // Senyum miring (smirk)
    px(37, 39, 3, 1, C.out);
    px(40, 38, 2, 1, C.out);
    px(42, 37, 1, 1, C.out);
  }

  const dataUrl = canvas.toDataURL("image/png");
  SPRITE_CACHE[cacheKey] = dataUrl;
  return dataUrl;
}

// =========================================================================
// 5. ROUTER OTOMATIS SEMUA KARAKTER
// =========================================================================
function generateCharacterSprite(fileName = "alya_senyum.png") {
  const clean = fileName.toLowerCase().replace(".png", "");
  if (clean.startsWith("damar_")) {
    return generateDamarSprite(clean.replace("damar_", ""));
  }
  if (clean.startsWith("clarissa_")) {
    return generateClarissaSprite(clean.replace("clarissa_", ""));
  }
  if (clean.startsWith("kevin_")) {
    return generateKevinSprite(clean.replace("kevin_", ""));
  }
  return generateAlyaSprite(clean.replace("alya_", ""));
}