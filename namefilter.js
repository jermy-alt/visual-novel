// ============================================================
// namefilter.js — Filter nama MC (Indonesia + Inggris)
//
// Cara nambah kata: tulis huruf kecil biasa di salah satu daftar.
//   STRICT = diblokir walau nempel di dalam kata lain.
//            Untuk kata kasar yang nyaris nggak pernah ada di nama asli.
//   WORD   = diblokir hanya kalau berdiri sendiri.
//            Untuk kata pendek yang bisa jadi bagian nama asli
//            (mis. "asu" ada di "Basuki", "dick" ada di "Dickson").
// Pengecohan seperti k0nt0l, k.o.n.t.o.l, k o n t o l, kontoool, kontol69
// otomatis ikut tertangkap. Kata di daftar WORD tidak tertangkap kalau
// ditempel ke kata lain (mis. "MasBabi"); pindahkan ke STRICT kalau perlu.
// ============================================================
(function () {
  const STRICT = [
    // Indonesia: kasar / umpatan
    "anjing", "anjink", "anjrit", "bajingan", "bangsat", "bangsad", "brengsek",
    "keparat", "bedebah", "sialan", "kampret", "monyet", "kunyuk", "goblok", "tolol",
    "pantek", "jancok", "jancuk", "dancok", "pukimak", "pukimai", "kimak", "cibai",
    // Indonesia: seksual / jorok
    "kontol", "memek", "pepek", "tempik", "ngentot", "ngewe", "ngaceng", "jembut",
    "bokep", "colmek", "ngocok", "lonte", "pelacur", "jablay", "sundal", "bispak",
    "titit", "peler", "toket", "tetek", "burit", "kelentit", "klitoris",
    "mesum", "cabul", "porno", "bugil", "telanjang",
    // Inggris
    "fuck", "phuck", "fvck", "shithead", "bullshit", "shitty", "bitch", "biatch",
    "bastard", "asshole", "dickhead", "cunt", "pussy", "nigger", "nigga", "faggot",
    "retard", "whore", "wanker", "blowjob", "handjob", "rimjob", "cocksucker",
    "jerkoff", "vagina", "dildo", "titty", "titties", "bollocks", "orgasm",
    "masturbat", "sexual", "hentai", "pornhub", "pornography", "pornstar",
    "rapist", "molest", "pedophile", "paedophile", "pedofil", "cumshot", "jizz",
    // Tokoh kebencian
    "hitler"
  ];

  const WORD = [
    // Indonesia
    "asu", "babi", "tai", "taik", "cuk", "coli", "sange", "entot", "kentu", "kenthu",
    "perek", "lacur", "banci", "bencong", "bangke", "bangkai", "mampus", "bodoh",
    "bego", "bacot", "seks", "pentil", "homo", "lesbi", "anjir",
    "kntl", "mmk", "pntk", "ajg", "anjg", "anjng", "bgst",
    // Inggris
    "ass", "arse", "anal", "anus", "cum", "cock", "cocks", "dick", "dicks", "tit", "tits",
    "boob", "boobs", "shit", "shits", "shite", "fuk", "fck", "fuq", "slut", "sluts",
    "twat", "prick", "piss", "bugger", "horny", "sex", "sexy", "nude", "nudes", "naked",
    "xxx", "porn", "rape", "pedo", "gay", "lesbian", "loli", "lolicon", "shota",
    "wtf", "stfu", "kys",
    // Slur / kebencian
    "nazi", "fag", "fags", "dyke", "tranny", "spic", "chink", "kike", "coon", "negro", "paki", "gook"
  ];

  const LEET = { "0": "o", "1": "i", "!": "i", "|": "i", "3": "e", "4": "a", "@": "a", "5": "s", "$": "s", "7": "t", "8": "b", "9": "g" };

  // "ass" -> a{1,}s{2,}  (huruf boleh dipanjangkan: assss, tapi "as" tidak kena)
  const runs = w => w.replace(/(.)\1*/g, (m, c) => `${c}{${m.length},}`);
  const STRICT_RE = new RegExp(STRICT.map(runs).join("|"));
  const WORD_RE = new RegExp("^(?:" + WORD.map(runs).join("|") + ")$");

  const fold = s => String(s).normalize("NFKD")
    .replace(/[\u0300-\u036f\u200b-\u200f\u2060\ufeff]/g, "").toLowerCase();

  const toLetters = s => {
    let out = "";
    for (const ch of s) {
      const c = LEET[ch] || ch;
      if (c >= "a" && c <= "z") out += c;
    }
    return out;
  };

  function isMcNameBlocked(raw) {
    const folded = fold(raw);
    const squashed = toLetters(folded); // tanpa spasi/titik/simbol: "k o n t o l" -> "kontol"
    if (STRICT_RE.test(squashed) || WORD_RE.test(squashed)) return true;

    return folded.split(/[^a-z0-9@$!|]+/).filter(Boolean).some(tok => {
      // "asu123" / "123asu" -> "asu"
      return [tok, tok.replace(/\d+$/, ""), tok.replace(/^\d+/, "")].some(v => {
        const letters = toLetters(v);
        return letters && WORD_RE.test(letters);
      });
    });
  }

  const fail = message => ({ ok: false, message });

  function validateMcName(raw) {
    const name = String(raw).trim().replace(/\s+/g, " ");
    if (name.length < 2) return fail("Nama minimal 2 karakter.");
    if (name.length > 15) return fail("Nama maksimal 15 karakter.");
    if (!/^[\p{Script=Latin}0-9 ._'-]+$/u.test(name)) {
      return fail("Pakai huruf A–Z, angka, spasi, titik, strip, atau garis bawah saja ya.");
    }
    if ((name.match(/\p{Script=Latin}/gu) || []).length < 2) {
      return fail("Nama harus punya minimal 2 huruf.");
    }
    if (isMcNameBlocked(name)) {
      return fail("Nama itu mengandung kata yang tidak pantas. Coba nama lain, ya!");
    }
    return { ok: true, name };
  }

  // Untuk nama dari save lama / localStorage: kalau tidak lolos, pakai "Raka".
  function cleanLoadedName(name) {
    const n = String(name == null ? "" : name).trim();
    return n && !isMcNameBlocked(n) ? n.slice(0, 15) : "Raka";
  }

  const g = typeof window !== "undefined" ? window : globalThis;
  g.validateMcName = validateMcName;
  g.isMcNameBlocked = isMcNameBlocked;
  g.cleanLoadedName = cleanLoadedName;
})();
