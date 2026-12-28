(() => {
  const SAVE = "p52-v1";
  const STATUS = ["Tamat", "Tamat + cerita sampingan", "Cerita sampingan"];
  const PAGE = 16;
  const LEVELS = [
    [1, "Pembaca Pemula", 0],
    [2, "Pembaca Rajin", 80],
    [3, "Pemburu Trope", 200],
    [4, "Kolektor Kartu", 380],
    [5, "Juara Bingo", 620],
    [6, "Penjaga Rak", 920],
    [7, "Master Pustaka", 1300],
    [8, "Legenda 52shuku", 1800],
  ];
  const BADGES = [
    ["buka", "Pembuka Katalog", "Buka 1 novel"],
    ["baca5", "Lima Judul", "Tandai 5 sudah dibaca"],
    ["bingo", "Bingo Pertama", "Selesaikan 1 garis bingo"],
    ["ssr", "Kartu Emas", "Dapat SSR"],
    ["gacha10", "Sepuluh Tarikan", "Tarik 10 kartu"],
    ["juara", "Juara Pilih Mana", "Menangkan turnamen"],
    ["roda", "Pemutar Tema", "Putar roda tema"],
    ["racik", "Alkemis Trope", "Racik novel"],
    ["peta", "Pendaki Peta", "Selesaikan 1 stage"],
    ["tebak", "Penebak Genre", "Jawab benar 3 kali"],
    ["peti", "Pemburu Hidden Gem", "Buka peti harta"],
    ["kapsul", "Kapsul Hoki", "Buka kapsul harian"],
    ["misi", "Misi Beres", "Klaim 3 misi harian"],
    ["lv5", "Naik Level", "Capai Lv. 5"],
  ];
  const QUEST_POOL = [
    ["open3", "Buka 3 novel dari daftar", 20],
    ["want1", "Tandai 1 novel Ingin Dibaca", 15],
    ["read1", "Tandai 1 novel Sudah Dibaca", 20],
    ["gacha1", "Tarik 1 kartu gacha", 15],
    ["bingo1", "Centang 1 sel bingo", 20],
    ["guess1", "Main Tebak Genre 1 kali", 15],
    ["wheel1", "Putar Roda Tema", 15],
    ["gem1", "Buka Peti Hidden Gem", 15],
  ];
  const FORTUNES = [
    "Hari ini cocok buat novel yang pelan-pelan, bukan yang langsung meledak.",
    "Kalau ragu, ambil yang halamannya pendek dulu. Nanti lanjut yang panjang.",
    "Ada cerita yang baru kerasa setelah bab tengah. Kasih kesempatan.",
    "Mood kamu lagi minta yang manis. Jangan dipaksa angst.",
    "Coba rak yang jarang kamu buka. Hidden gem sering sembunyi di situ.",
    "Satu novel tamat hari ini sudah cukup. Jangan marathon kalau capek.",
    "Kalau sinopsisnya bikin penasaran di kalimat pertama, itu tandanya.",
    "Simpan dulu yang belum sempat. Nanti dia nunggu di rak Ingin Dibaca.",
  ];
  const WHEEL = [
    ["Kultivasi", ["kultivasi", "xianxia"]],
    ["Kampus", ["kampus", "sekolah"]],
    ["CEO", ["ceo", "dunia kerja"]],
    ["Showbiz", ["hiburan", "aktris", "idol"]],
    ["Istana", ["istana", "kerajaan", "kuno"]],
    ["Transmigrasi", ["transmigrasi", "masuk ke novel", "masuk novel"]],
    ["Reborn", ["terlahir kembali", "reborn", "kelahiran kembali"]],
    ["Kiamat", ["kiamat", "zombie", "survival"]],
    ["Misteri", ["misteri", "detektif", "horor"]],
    ["ABO", ["abo"]],
    ["Cozy", ["bertani", "kuliner", "kedai", "memasak"]],
    ["Sistem", ["sistem"]],
  ];
  const BINGO_BOARDS = {
    xianxia: {
      name: "Kultivasi & Xianxia",
      cells: [
        ["Sekte", ["sekte", "guru-murid", "shizun"]],
        ["Kultivasi", ["kultivasi", "xianxia"]],
        ["Iblis", ["iblis", "sesat"]],
        ["Pedang", ["pedang", "pendekar"]],
        ["Takdir", ["takdir", "melawan"]],
        ["Guru murid", ["guru", "murid", "shizun"]],
        ["Jianghu", ["jianghu", "persilatan", "wuxia"]],
        ["Naga", ["naga", "phoenix"]],
        ["Dewa", ["dewa", "kayangan"]],
        ["Siluman", ["siluman", "rubah"]],
        ["Fantasi timur", ["fantasi timur", "xuanhuan"]],
        ["Aliran lurus", ["lurus", "pendekar"]],
        ["Naik level", ["kultivasi", "sistem"]],
        ["Imortal", ["kultivasi", "xianxia", "imortal"]],
        ["Larangan", ["terlarang", "guru"]],
        ["Kuil", ["sekte", "kuil"]],
        ["Racun", ["racun", "alkimia"]],
        ["Elemen", ["elemen", "api", "es"]],
        ["Roh", ["roh", "arwah"]],
        ["Kuno", ["kuno", "kerajaan"]],
        ["Sihir", ["sihir", "fantasi"]],
        ["Mitos", ["mitos", "mitologi"]],
        ["Pendekar", ["pendekar", "wuxia"]],
        ["Ikatan sekte", ["sekte", "ikatan"]],
        ["Dunia lain", ["dunia lain", "fantasi"]],
      ],
    },
    showbiz: {
      name: "Showbiz & CEO",
      cells: [
        ["Dunia hiburan", ["hiburan", "entertainment"]],
        ["Aktris", ["aktris", "film"]],
        ["Idol", ["idol", "musik"]],
        ["CEO", ["ceo"]],
        ["Kantor", ["kantor", "dunia kerja"]],
        ["Keluarga kaya", ["keluarga kaya", "konglomerat"]],
        ["Kontrak", ["kontrak", "pernikahan kontrak"]],
        ["Usia beda", ["beda usia", "senior"]],
        ["Live", ["siaran", "live", "streaming"]],
        ["Survival show", ["survival show", "audisi"]],
        ["Esports", ["esport", "game"]],
        ["Model", ["mode", "busana"]],
        ["Penulis", ["penulis", "sastra"]],
        ["Dokter", ["dokter", "tabib"]],
        ["Pengacara", ["pengacara", "hakim"]],
        ["Bisnis", ["bisnis", "usaha"]],
        ["Modern", ["modern"]],
        ["Manis", ["manis", "romantis"]],
        ["Rival", ["rival", "musuh"]],
        ["Rahasia", ["identitas", "rahasia"]],
        ["Kota", ["modern", "kota"]],
        ["Atasan", ["mentor", "atasan", "ceo"]],
        ["Comeback", ["balikan", "mantan"]],
        ["Kampanye", ["hiburan", "panggung"]],
        ["Pasangan kuat", ["sama-sama", "tangguh"]],
      ],
    },
    reborn: {
      name: "Reborn & Transmigrasi",
      cells: [
        ["Terlahir kembali", ["terlahir kembali", "reborn"]],
        ["Transmigrasi", ["transmigrasi"]],
        ["Masuk novel", ["masuk ke novel", "masuk novel"]],
        ["Quick wear", ["cepat", "quick", "lintas dunia"]],
        ["Sistem", ["sistem"]],
        ["Balas dendam", ["balas dendam", "dendam"]],
        ["Ubah nasib", ["nasib", "takdir"]],
        ["Tokoh tumbal", ["tumbal", "penjahat"]],
        ["Penebusan", ["penebusan"]],
        ["Ingatan lama", ["ingatan", "amnesia"]],
        ["Dunia buku", ["masuk ke novel", "buku"]],
        ["Misi", ["misi", "sistem"]],
        ["Kiamat", ["kiamat"]],
        ["Game", ["game", "npc"]],
        ["Lintas waktu", ["lintas waktu", "waktu"]],
        ["Identitas baru", ["identitas", "jati diri"]],
        ["Selamatkan", ["selamatkan", "antagonis"]],
        ["Kembali ke masa", ["kembali", "masa"]],
        ["Villainess", ["penjahat", "tokoh pendukung"]],
        ["Face slap", ["balik keadaan", "remeh"]],
        ["Kedua kali", ["terlahir", "kedua"]],
        ["Plot armor", ["sistem", "misi"]],
        ["Dunia lain", ["dunia lain", "isekai", "transmigrasi"]],
        ["Cepat tamat", ["cepat"]],
        ["Rahasia plot", ["masuk ke novel", "rahasia"]],
      ],
    },
    kampus: {
      name: "Kampus & Harian",
      cells: [
        ["Kampus", ["kampus", "sekolah"]],
        ["Teman kecil", ["teman masa kecil", "sahabat"]],
        ["Cinta diam", ["cinta diam", "diam-diam"]],
        ["Kakak tingkat", ["kakak", "adik tingkat", "senior"]],
        ["Harian", ["kehidupan sehari", "harian"]],
        ["Manis", ["manis", "fluff"]],
        ["Slow burn", ["slow burn", "perlahan"]],
        ["Kosan", ["tinggal bersama"]],
        ["Olahraga", ["olahraga", "atlet"]],
        ["Musik", ["musik", "band"]],
        ["Kafe", ["kafe", "kedai"]],
        ["Kucing", ["kucing", "hewan"]],
        ["Masak", ["masak", "kuliner"]],
        ["Komedi", ["komedi", "kocak"]],
        ["Sahabat", ["sahabat", "teman"]],
        ["Reuni", ["reuni", "bertemu"]],
        ["Sekolah", ["sekolah"]],
        ["Juara kelas", ["juara", "sekolah"]],
        ["Tetangga", ["tetangga", "teman"]],
        ["Liburan", ["perjalanan", "libur"]],
        ["Hewan", ["hewan", "peliharaan"]],
        ["Toko buku", ["toko buku", "kedai"]],
        ["Hangat", ["hangat", "manis"]],
        ["Muda", ["muda", "kampus"]],
        ["Janji", ["janji", "cinta"]],
      ],
    },
    istana: {
      name: "Istana & Kerajaan",
      cells: [
        ["Istana", ["istana"]],
        ["Kerajaan", ["kerajaan", "kuno"]],
        ["Putri", ["putri", "bangsawan"]],
        ["Permaisuri", ["permaisuri", "kaisar"]],
        ["Intrik", ["intrik", "kekuasaan"]],
        ["Jenderal", ["jenderal", "panglima"]],
        ["Menyamar pria", ["menyamar"]],
        ["Nikah kontrak", ["nikah", "kontrak"]],
        ["Perjodohan", ["perjodohan", "dijodoh"]],
        ["Harem", ["istana", "selir"]],
        ["Perang", ["perang", "panglima"]],
        ["Minguo", ["minguo", "republik"]],
        ["Opera", ["opera", "panggung"]],
        ["Mata-mata", ["mata-mata", "spion"]],
        ["Keluarga tua", ["keluarga", "rumah tua"]],
        ["Tahta", ["tahta", "kaisar"]],
        ["Pengawal", ["pengawal", "jenderal"]],
        ["Dua kerajaan", ["kerajaan", "musuh"]],
        ["Bangsawan", ["bangsawan", "putri"]],
        ["Sejarah", ["sejarah", "kuno"]],
        ["Pedang istana", ["pedang", "istana"]],
        ["Surat", ["surat"]],
        ["Kaisar wanita", ["kaisar", "perempuan"]],
        ["Aliansi", ["aliansi", "misi"]],
        ["Balas istana", ["istana", "dendam"]],
      ],
    },
  };

  const $ = (id) => document.getElementById(id);
  const esc = (s) =>
    String(s ?? "")
      .replace(/&/g, "&amp;")
      .replace(/</g, "&lt;")
      .replace(/>/g, "&gt;")
      .replace(/"/g, "&quot;");

  const ui = {
    view: "beranda",
    arcade: "",
    q: "",
    pages: "",
    exclude: "",
    section: "",
    shelf: "",
    sort: "populer",
    shown: PAGE,
    filterOpen: false,
    bingoBoard: "xianxia",
    bingoRand: null,
    gachaShelf: "",
    gachaPages: "",
    gachaExclude: "",
    gachaKeys: null,
    swipeSection: "",
    swipeShelf: "",
    swipePages: "",
    swipeExclude: "",
    swipeDeck: [],
    swipePos: 0,
    swipeSeen: [],
    swipeHist: [],
    swipeReady: false,
    playFs: false,
    rewardDismissed: "",
    blind: false,
    albumRar: "",
    albumTab: false,
    vsTheme: "",
    alchemy: [],
    guess: null,
    wheelAngle: 0,
    wheelSpinning: false,
    arcadeCat: "semua",
    orbitQ: "",
    orbitShelf: "",
  };

  let DATA = null;
  let TEASERS = [];
  let HOME = [];
  let BOOKS = [];
  let SYN = {};
  let loadingIndex = null;

  const defaultState = () => ({
    xp: 0,
    want: [],
    read: [],
    badges: [],
    bingo: {},
    bingoLines: {},
    album: [],
    questDay: "",
    quests: [],
    questProg: {},
    claimed: [],
    map: 1,
    mapDone: {},
    guessOk: 0,
    fortuneDay: "",
    fortuneId: null,
    fortuneMsg: "",
    hlBest: 0,
    thickBest: 0,
    dicePos: 1,
    threadBest: 0,
    stackBest: 0,
    kolase: [],
    quizTitle: "",
    stats: { open: 0, gacha: 0, wheel: 0, gem: 0 },
  });

  let S = load();

  function load() {
    try {
      return { ...defaultState(), ...JSON.parse(localStorage.getItem(SAVE) || "{}") };
    } catch {
      return defaultState();
    }
  }
  function save() {
    localStorage.setItem(SAVE, JSON.stringify(S));
    paintHud();
  }
  function today() {
    const d = new Date();
    return `${d.getFullYear()}-${String(d.getMonth() + 1).padStart(2, "0")}-${String(d.getDate()).padStart(2, "0")}`;
  }
  function seed(str) {
    let h = 2166136261;
    for (let i = 0; i < str.length; i++) {
      h ^= str.charCodeAt(i);
      h = Math.imul(h, 16777619);
    }
    return h >>> 0;
  }
  function rng(seedNum) {
    let x = seedNum || 1;
    return () => {
      x ^= x << 13;
      x ^= x >>> 17;
      x ^= x << 5;
      return ((x >>> 0) % 10000) / 10000;
    };
  }
  function pick(arr, rand = Math.random) {
    return arr[Math.floor(rand() * arr.length)];
  }
  function shuffle(arr, rand = Math.random) {
    const a = arr.slice();
    for (let i = a.length - 1; i > 0; i--) {
      const j = Math.floor(rand() * (i + 1));
      [a[i], a[j]] = [a[j], a[i]];
    }
    return a;
  }
  function toast(msg) {
    const el = $("toast");
    el.textContent = msg;
    el.classList.add("on");
    clearTimeout(toast._t);
    toast._t = setTimeout(() => el.classList.remove("on"), 1800);
  }
  function levelInfo(xp) {
    let cur = LEVELS[0];
    for (const row of LEVELS) if (xp >= row[2]) cur = row;
    const idx = LEVELS.findIndex((r) => r[0] === cur[0]);
    const next = LEVELS[idx + 1];
    const span = next ? next[2] - cur[2] : 400;
    const got = xp - cur[2];
    return { lv: cur[0], name: cur[1], pct: Math.max(0, Math.min(100, (got / span) * 100)), xp };
  }
  function addXp(n, why) {
    S.xp += n;
    if (levelInfo(S.xp).lv >= 5) unlock("lv5");
    save();
    if (why) toast(`+${n} XP · ${why}`);
  }
  function unlock(id) {
    if (!S.badges.includes(id)) {
      S.badges.push(id);
      save();
    }
  }
  function bumpQuest(id, n = 1) {
    ensureQuests();
    S.questProg[id] = (S.questProg[id] || 0) + n;
    save();
  }
  function ensureQuests() {
    const day = today();
    if (S.questDay === day && S.quests.length === 3) return;
    const rand = rng(seed("quest-" + day));
    S.questDay = day;
    S.quests = shuffle(QUEST_POOL, rand).slice(0, 3).map((q) => q[0]);
    S.questProg = {};
    S.claimed = [];
    S.stats.open = 0;
    save();
  }

  function paintHud() {
    const info = levelInfo(S.xp);
    $("lvLabel").textContent = `Lv.${info.lv} ${info.name.replace("Pembaca ", "")}`;
    $("xpLabel").textContent = `${S.xp} XP`;
    $("xpBar").style.width = info.pct + "%";
    $("badgeNum").textContent = String(S.badges.length);
    if ($("gameHudScore") && playModeOn()) $("gameHudScore").textContent = gameHudScore();
  }

  function book(id) {
    return BOOKS[id];
  }
  function teaser(id) {
    return TEASERS[id] || (HOME[id] && HOME[id].e) || "";
  }
  function urlOf(b) {
    return (DATA ? DATA.urlPrefix : "https://www.52shuku.net") + b.path;
  }
  function hay(b) {
    return b._hay;
  }
  function inPages(b, range) {
    if (!range) return true;
    if (range === "1-100") return b.pages >= 1 && b.pages <= 100;
    if (range === "101-200") return b.pages >= 101 && b.pages <= 200;
    if (range === "201-300") return b.pages >= 201 && b.pages <= 300;
    if (range === "301+") return b.pages >= 301;
    return true;
  }
  function excluded(b, text) {
    if (!text) return false;
    const parts = text
      .toLowerCase()
      .split(",")
      .map((s) => s.trim())
      .filter(Boolean);
    return parts.some((p) => hay(b).includes(p));
  }
  function matchKeys(b, keys) {
    const h = hay(b);
    return keys.some((k) => h.includes(k));
  }
  function rarity(b) {
    if (b.likes >= 17500 || b.pages >= 400) return "ssr";
    if (b.likes >= 7000 || b.pages >= 250) return "sr";
    return "r";
  }
  function filtered(opts = {}) {
    const q = (opts.q ?? ui.q).trim().toLowerCase();
    const pages = opts.pages ?? ui.pages;
    const exclude = opts.exclude ?? ui.exclude;
    const section = opts.section ?? ui.section;
    const shelf = opts.shelf ?? ui.shelf;
    const sort = opts.sort ?? ui.sort;
    let list = BOOKS.filter((b) => {
      if (q && !hay(b).includes(q)) return false;
      if (!inPages(b, pages)) return false;
      if (excluded(b, exclude)) return false;
      if (shelf !== "" && shelf != null && !b.shelves.includes(Number(shelf))) return false;
      if (section !== "" && section != null) {
        const sec = Number(section);
        const ok = b.shelves.some((si) => DATA.shelves[si][1] === sec);
        if (!ok) return false;
      }
      if (opts.keys && !matchKeys(b, opts.keys)) return false;
      return true;
    });
    if (sort === "terbaru") list.sort((a, b) => b.days - a.days || b.likes - a.likes);
    else if (sort === "halaman") list.sort((a, b) => b.pages - a.pages || b.likes - a.likes);
    else list.sort((a, b) => b.likes - a.likes);
    return list;
  }

  async function fetchJson(path) {
    const res = await fetch(path);
    if (!res.ok) throw new Error("Gagal muat " + path);
    return res.json();
  }
  async function loadHome() {
    const home = await fetchJson("assets/data/home.json");
    HOME = home.books;
    $("brandSub").textContent = home.n.toLocaleString("id-ID") + " novel GL";
  }
  async function loadIndex() {
    if (DATA) return;
    if (loadingIndex) return loadingIndex;
    loadingIndex = (async () => {
      const [index, teasers] = await Promise.all([
        fetchJson("assets/data/index.json"),
        fetchJson("assets/data/teasers.json"),
      ]);
      DATA = index;
      TEASERS = teasers;
      BOOKS = index.books.map((row, id) => {
        const tags = row[7].map((i) => index.tags[i]);
        const shelves = row[8];
        const shelfNames = shelves.map((i) => index.shelves[i][0]);
        const genre = index.genres[row[6]] || "";
        const b = {
          id,
          title: row[0],
          zh: row[1],
          author: row[2],
          pages: row[3],
          likes: row[4],
          status: row[5],
          genre,
          tags,
          shelves,
          path: row[9],
          days: row[10],
          year: 2015,
        };
        b._tagSet = new Set(tags.map((t) => String(t).toLowerCase()));
        b._shelfSet = new Set(shelves);
        const dt = new Date(Date.UTC(2015, 0, 1));
        dt.setUTCDate(dt.getUTCDate() + (row[10] || 0));
        b.year = dt.getUTCFullYear();
        b._hay = [b.title, b.zh, b.author, b.genre, tags.join(" "), shelfNames.join(" ")]
          .join(" ")
          .toLowerCase();
        return b;
      });
    })();
    return loadingIndex;
  }
  async function synopsis(id) {
    if (SYN[id]) return SYN[id];
    await loadIndex();
    const chunk = Math.floor(id / DATA.chunkSize);
    const name = "assets/data/syn/chunk-" + String(chunk).padStart(2, "0") + ".json";
    if (!synopsis._chunks) synopsis._chunks = {};
    if (!synopsis._chunks[chunk]) synopsis._chunks[chunk] = fetchJson(name);
    const data = await synopsis._chunks[chunk];
    Object.assign(SYN, data);
    return SYN[id] || "";
  }

  const ACCENTS = ["teal", "coral", "amber"];
  function accentOf(b) {
    const key = String(b.genre || b.title || "");
    let h = 0;
    for (let i = 0; i < key.length; i++) h = (h * 31 + key.charCodeAt(i)) >>> 0;
    return ACCENTS[h % ACCENTS.length];
  }
  function fmtLikes(n) {
    n = Number(n) || 0;
    if (n >= 1000000) return (Math.floor(n / 100000) / 10).toFixed(1).replace(".", ",").replace(",0", "") + "jt";
    if (n >= 1000) return (Math.floor(n / 100) / 10).toFixed(1).replace(".", ",").replace(",0", "") + "rb";
    return String(n);
  }
  function displayTags(b) {
    const out = [];
    const seen = new Set();
    const add = (t) => {
      const s = String(t || "").trim();
      if (!s) return;
      const k = s.toLowerCase();
      if (seen.has(k)) return;
      seen.add(k);
      out.push(s);
    };
    add(b.genre);
    (b.tags || []).forEach(add);
    if (DATA && b.shelves) b.shelves.forEach((i) => add(DATA.shelves[i] && DATA.shelves[i][0]));
    return out.slice(0, 8);
  }
  function tagPills(b) {
    return displayTags(b)
      .map((t, i) => `<span class="tag ${i === 0 ? "lead" : ""}">${esc(t)}</span>`)
      .join("");
  }
  function cardHtml(b, extra = "", opts = {}) {
    const want = S.want.includes(b.id);
    const read = S.read.includes(b.id);
    const status = STATUS[b.status] || b.statusLabel || "";
    return `<article class="card accent-${accentOf(b)}" data-open="${b.id}">
      <div class="card-top">
        <span class="genre-badge">${esc(b.genre || "Novel")}</span>
      </div>
      <h3 class="ttl">${esc(b.title)}</h3>
      <p class="meta">${esc(b.author)}</p>
      <div class="stat-row">
        <span class="mini-stat pages">${b.pages} hal</span>
        <span class="mini-stat likes">${opts.hideLikes ? "♥ ???" : "♥ " + fmtLikes(b.likes)}</span>
        ${status ? `<span class="mini-stat status">${esc(status)}</span>` : ""}
      </div>
      <p class="teaser">${esc(teaser(b.id) || b.teaser || "")}</p>
      <div class="tags">${tagPills(b)}</div>
      <div class="acts">
        <button class="mini want ${want ? "on-want" : ""}" data-want="${b.id}" type="button">♥ Ingin Dibaca</button>
        <button class="mini read ${read ? "on-read" : ""}" data-read="${b.id}" type="button">✓ Sudah Dibaca</button>
        ${extra}
      </div>
    </article>`;
  }
  function homeCard(h) {
    return cardHtml({
      id: h.id,
      title: h.t,
      author: h.a,
      pages: h.p,
      likes: h.l,
      status: h.s,
      genre: h.g,
      tags: h.tg,
      teaser: h.e,
    });
  }

  function toggleWant(id) {
    if (S.want.includes(id)) S.want = S.want.filter((x) => x !== id);
    else {
      S.want.push(id);
      bumpQuest("want1");
    }
    save();
  }
  function toggleRead(id) {
    if (S.read.includes(id)) S.read = S.read.filter((x) => x !== id);
    else {
      S.read.push(id);
      bumpQuest("read1");
      if (S.read.length >= 5) unlock("baca5");
      addXp(8, "Sudah dibaca");
    }
    save();
  }

  function splitNumbered(text) {
    if (!/\d{1,2}\.\s/.test(text)) return [text];
    const bits = text.split(/(?=\s\d{1,2}\.\s)/).map((s) => s.trim()).filter(Boolean);
    return bits.length > 1 ? bits : [text];
  }
  function splitSentences(text, size = 4) {
    const sentences = text.match(/[^.!?。]+[.!?。]+(?:["”']+)?\s*|[^.!?。]+$/g) || [text];
    const clean = sentences.map((s) => s.trim()).filter(Boolean);
    if (clean.length <= size) return [text];
    const out = [];
    for (let i = 0; i < clean.length; i += size) out.push(clean.slice(i, i + size).join(" "));
    return out;
  }
  function formatSynopsis(text) {
    const src = String(text || "").replace(/\r\n/g, "\n").trim();
    if (!src) return [];
    const blocks = src.split(/\n+/).map((s) => s.trim()).filter(Boolean);
    const paras = [];
    for (const block of blocks) {
      for (const piece of splitNumbered(block)) {
        if (piece.length > 400) paras.push(...splitSentences(piece, 4));
        else paras.push(piece);
      }
    }
    return paras;
  }
  function synopsisHtml(text) {
    return formatSynopsis(text).map((p) => `<p>${esc(p)}</p>`).join("");
  }
  function sheetHead(title, orig) {
    return `<header class="sheet-head">
      <div class="sheet-handle" aria-hidden="true"></div>
      <div class="sheet-head-row">
        <div>
          <h2>${esc(title)}</h2>
          ${orig ? `<p class="sheet-orig">${esc(orig)}</p>` : ""}
        </div>
        <button class="sheet-x" id="closeSheet" type="button" aria-label="Tutup">✕</button>
      </div>
    </header>`;
  }
  function refreshSheetActions(id) {
    const wantBtn = document.querySelector(`#sheetCard [data-want="${id}"]`);
    const readBtn = document.querySelector(`#sheetCard [data-read="${id}"]`);
    if (wantBtn) wantBtn.classList.toggle("on-want", S.want.includes(id));
    if (readBtn) readBtn.classList.toggle("on-read", S.read.includes(id));
  }

  async function openNovel(id, opts = {}) {
    await loadIndex();
    const b = book(id);
    if (!b) return;
    S.stats.open += 1;
    bumpQuest("open3");
    unlock("buka");
    save();
    const sheet = $("sheet");
    const card = $("sheetCard");
    card.classList.add("novel-sheet");
    card.innerHTML = `${sheetHead(b.title, b.zh)}<div class="sheet-body"><p class="muted">Memuat sinopsis…</p></div>`;
    sheet.classList.add("on");
    $("closeSheet").onclick = closeSheet;
    const syn = await synopsis(id);
    const want = S.want.includes(id);
    const read = S.read.includes(id);
    card.innerHTML = `
      ${sheetHead(b.title, b.zh)}
      <div class="sheet-body">
        <div class="stat-pills">
          <span class="stat-pill author">${esc(b.author)}</span>
          <span class="stat-pill pages">${b.pages} hal</span>
          <span class="stat-pill likes">${b.likes.toLocaleString("id-ID")} suka</span>
          <span class="stat-pill status">${esc(STATUS[b.status])}</span>
          <span class="stat-pill genre">${esc(b.genre)}</span>
        </div>
        <div class="tags">${tagPills(b)}</div>
        <section class="syn-card">
          <h3>Sinopsis Lengkap</h3>
          <div class="syn" id="synText">${synopsisHtml(syn)}</div>
        </section>
      </div>
      <footer class="sheet-foot">
        <button class="mini ${want ? "on-want" : ""}" data-want="${id}" type="button">♥ Ingin Dibaca</button>
        <button class="mini ${read ? "on-read" : ""}" data-read="${id}" type="button">✓ Sudah Dibaca</button>
        <a class="btn mint wide readlink" href="${esc(urlOf(b))}" target="_blank" rel="noopener">Baca di 52shuku →</a>
        <button class="btn sky wide copy-link" id="copyLink" type="button">Salin Tautan</button>
        ${opts.bingo ? `<button class="btn gold wide bingo-done" id="bingoDone" type="button">Centang Selesai (+25 XP)</button>` : ""}
      </footer>
    `;
    $("closeSheet").onclick = closeSheet;
    $("copyLink").onclick = () => copyNovelLink(urlOf(b), $("copyLink"));
    if (opts.bingo) {
      $("bingoDone").onclick = () => {
        markBingo(opts.bingo.board, opts.bingo.cell);
        closeSheet();
      };
    }
  }
  async function copyNovelLink(url, btn) {
    let ok = false;
    try {
      if (navigator.clipboard && navigator.clipboard.writeText) {
        await navigator.clipboard.writeText(url);
        ok = true;
      }
    } catch {
      ok = false;
    }
    if (!ok) {
      const ta = document.createElement("textarea");
      ta.value = url;
      ta.setAttribute("readonly", "");
      ta.style.position = "fixed";
      ta.style.left = "-9999px";
      document.body.appendChild(ta);
      ta.select();
      try {
        ok = document.execCommand("copy");
      } catch {
        ok = false;
      }
      ta.remove();
    }
    if (!ok) return toast("Gagal menyalin tautan");
    toast("Tautan disalin!");
    if (btn) {
      btn.textContent = "✓ Tersalin";
      clearTimeout(copyNovelLink._t);
      copyNovelLink._t = setTimeout(() => {
        if (btn.isConnected) btn.textContent = "Salin Tautan";
      }, 1400);
    }
  }
  function closeSheet() {
    $("sheet").classList.remove("on");
    $("sheetCard").classList.remove("novel-sheet");
  }

  function questHtml() {
    ensureQuests();
    return `<div class="quest"><h2>Misi Harian</h2>${S.quests
      .map((id) => {
        const q = QUEST_POOL.find((x) => x[0] === id);
        const need = id === "open3" ? 3 : 1;
        const got = Math.min(need, S.questProg[id] || 0);
        const done = got >= need;
        const claimed = S.claimed.includes(id);
        return `<div class="quest-item ${done ? "done" : ""}"><span>${esc(q[1])} · ${got}/${need}</span>
          <button class="mini claim ${done && !claimed ? "ready" : ""}" data-claim="${id}" type="button" ${!done || claimed ? "disabled" : ""}>${claimed ? "Sudah" : "Klaim +" + q[2]}</button></div>`;
      })
      .join("")}</div>`;
  }

  function renderBeranda() {
    const root = $("view-beranda");
    const ready = !!DATA;
    const list = ready ? filtered() : [];
    const slice = ready ? list.slice(0, ui.shown) : [];
    const shelves = DATA
      ? DATA.shelves
          .map((s, i) => ({ s, i }))
          .filter((x) => ui.section === "" || x.s[1] === Number(ui.section))
      : [];
    const filterOn = !!(ui.exclude || ui.section || ui.shelf || ui.sort !== "populer");
    const ico = {
      swipe: `<svg viewBox="0 0 24 24"><path fill="currentColor" d="M7 4h8a3 3 0 0 1 3 3v10a3 3 0 0 1-3 3H7a3 3 0 0 1-3-3V7a3 3 0 0 1 3-3zm1 4v2h6V8H8zm0 4v2h4v-2H8z"/></svg>`,
      bingo: `<svg viewBox="0 0 24 24"><path fill="currentColor" d="M4 4h6v6H4V4zm10 0h6v6h-6V4zM4 14h6v6H4v-6zm10 0h6v6h-6v-6z"/></svg>`,
      gacha: `<svg viewBox="0 0 24 24"><path fill="currentColor" d="M12 3 4 8v8l8 5 8-5V8l-8-5zm0 2.2 5.2 3.2L12 11.6 6.8 8.4 12 5.2z"/></svg>`,
      vs: `<svg viewBox="0 0 24 24"><path fill="currentColor" d="M4 6h7v12H4V6zm9 0h7v12h-7V6zM11 11h2v2h-2v-2z"/></svg>`,
      wheel: `<svg viewBox="0 0 24 24"><path fill="currentColor" d="M12 3a9 9 0 1 1 0 18 9 9 0 0 1 0-18zm0 2v6l4.5 2.6-.9 1.6L10 12.2V5h2z"/></svg>`,
      alchemy: `<svg viewBox="0 0 24 24"><path fill="currentColor" d="M9 3h6v2h-1v4.2l4.4 7.3A3 3 0 0 1 15.8 21H8.2a3 3 0 0 1-2.6-4.5L10 9.2V5H9V3zm1.2 8L7.4 16.2c-.3.5 0 1.3.8 1.3h7.6c.8 0 1.1-.8.8-1.3L13.8 11h-3.6z"/></svg>`,
      map: `<svg viewBox="0 0 24 24"><path fill="currentColor" d="M4 6.5 9 4l6 2.5L20 4v13.5L15 20l-6-2.5L4 20V6.5zM9 6.2v10.1l6 2.5V8.7L9 6.2z"/></svg>`,
    };
    root.innerHTML = `
      <button class="zona-launch" data-zona type="button"><span>★</span><b>Zona Penulis<small>7 mode pengarang 52shuku</small></b></button>
      <div class="search-row">
        <input class="search" id="q" placeholder="Cari judul, penulis, atau tag" value="${esc(ui.q)}">
        <button class="filter-toggle ${ui.filterOpen || filterOn ? "on" : ""}" id="filterToggle" type="button">Filter</button>
      </div>
      <div class="chips" id="pageChips">
        ${["", "1-100", "101-200", "201-300", "301+"]
          .map((p) => `<button class="chip p-${p || "all"} ${ui.pages === p ? "on" : ""}" data-pages="${p}" type="button">${p || "Semua"}</button>`)
          .join("")}
      </div>
      <div class="filter-panel ${ui.filterOpen ? "on" : ""}" id="filterPanel">
        <input class="exclude" id="exclude" placeholder="Tanpa tag/kata, pisah koma" value="${esc(ui.exclude)}">
        <div class="row2">
          <select id="sectionSel">
            <option value="">28 kategori</option>
            ${(DATA ? DATA.sections : []).map((s, i) => `<option value="${i}" ${String(ui.section) === String(i) ? "selected" : ""}>${esc(s)}</option>`).join("")}
          </select>
          <select id="sortSel">
            <option value="populer" ${ui.sort === "populer" ? "selected" : ""}>Populer</option>
            <option value="terbaru" ${ui.sort === "terbaru" ? "selected" : ""}>Terbaru</option>
            <option value="halaman" ${ui.sort === "halaman" ? "selected" : ""}>Halaman</option>
          </select>
        </div>
        <div class="row2">
          <select id="shelfSel">
            <option value="">Semua rak</option>
            ${shelves.map((x) => `<option value="${x.i}" ${String(ui.shelf) === String(x.i) ? "selected" : ""}>${esc(x.s[0])}</option>`).join("")}
          </select>
          <button class="btn ghost" id="resetFilter" type="button">Reset</button>
        </div>
      </div>
      ${questHtml()}
      <div class="menu">
        <button class="c7" data-arcade="swipe" type="button"><span class="menu-ico">${ico.swipe}</span><span>Swipe Buku<small>Geser kanan simpan, kiri lewati</small></span></button>
        <button class="c1" data-go="bingo" type="button"><span class="menu-ico">${ico.bingo}</span><span>Bingo 5×5<small>Papan trope 52shuku</small></span></button>
        <button class="c2" data-go="gacha" type="button"><span class="menu-ico">${ico.gacha}</span><span>Gacha Kartu<small>SSR, SR, R</small></span></button>
        <button class="c3" data-arcade="vs" type="button"><span class="menu-ico">${ico.vs}</span><span>Pilih Mana?<small>Turnamen 16 novel</small></span></button>
        <button class="c4" data-arcade="wheel" type="button"><span class="menu-ico">${ico.wheel}</span><span>Roda Tema<small>12 tema populer</small></span></button>
        <button class="c5" data-arcade="alchemy" type="button"><span class="menu-ico">${ico.alchemy}</span><span>Racik Novel<small>Campur 2–3 trope</small></span></button>
        <button class="c6" data-arcade="map" type="button"><span class="menu-ico">${ico.map}</span><span>Peta Baca<small>10 stage halaman</small></span></button>
      </div>
      <div class="quick-modes">
        <button class="chip orbit-chip" data-arcade="orbit" type="button">Orbit Kemiripan</button>
        <button class="chip" data-arcade="tarot" type="button">Tarot 3 Kartu</button>
        <button class="chip" data-arcade="tier" type="button">Tier List</button>
        <button class="chip" data-arcade="higher" type="button">Tebak Suka</button>
      </div>
      <div class="list-head"><h2>Daftar Pustaka Utama</h2><span>${ready ? list.length.toLocaleString("id-ID") + " judul" : "Memuat katalog…"}</span></div>
      <div id="catalog">
        ${ready ? slice.map((b) => cardHtml(b)).join("") : HOME.map(homeCard).join("")}
      </div>
      ${ready && ui.shown < list.length ? `<button class="btn sky more" id="moreBtn" type="button">Muat lagi</button>` : ""}
    `;
    $("q").oninput = (e) => {
      ui.q = e.target.value;
      ui.shown = PAGE;
      renderBeranda();
      $("q").focus();
      $("q").setSelectionRange(ui.q.length, ui.q.length);
    };
    $("filterToggle").onclick = () => {
      ui.filterOpen = !ui.filterOpen;
      renderBeranda();
    };
    if ($("exclude")) $("exclude").onchange = (e) => {
      ui.exclude = e.target.value;
      ui.shown = PAGE;
      renderBeranda();
    };
    if ($("sectionSel")) $("sectionSel").onchange = (e) => {
      ui.section = e.target.value;
      ui.shelf = "";
      ui.shown = PAGE;
      renderBeranda();
    };
    if ($("shelfSel")) $("shelfSel").onchange = (e) => {
      ui.shelf = e.target.value;
      ui.shown = PAGE;
      renderBeranda();
    };
    if ($("sortSel")) $("sortSel").onchange = (e) => {
      ui.sort = e.target.value;
      renderBeranda();
    };
    if ($("resetFilter")) $("resetFilter").onclick = () => {
      ui.q = ui.pages = ui.exclude = ui.section = ui.shelf = "";
      ui.sort = "populer";
      ui.shown = PAGE;
      renderBeranda();
    };
    root.querySelectorAll("[data-pages]").forEach((btn) => {
      btn.onclick = () => {
        ui.pages = btn.dataset.pages;
        ui.shown = PAGE;
        renderBeranda();
      };
    });
    if ($("moreBtn")) $("moreBtn").onclick = () => {
      ui.shown += PAGE;
      renderBeranda();
    };
  }

  function currentBoard() {
    if (ui.bingoBoard === "acak") {
      if (!ui.bingoRand) {
        const pool = Object.values(BINGO_BOARDS).flatMap((b) => b.cells);
        ui.bingoRand = { name: "Papan Acak 5×5", cells: shuffle(pool).slice(0, 25) };
      }
      return ui.bingoRand;
    }
    return BINGO_BOARDS[ui.bingoBoard];
  }
  function cellMatches(cell) {
    return BOOKS.filter((b) => matchKeys(b, cell[1]));
  }
  function bingoKey(board, cell) {
    return board + ":" + cell;
  }
  function markBingo(board, cell) {
    const key = bingoKey(board, cell);
    if (S.bingo[key]) return;
    S.bingo[key] = 1;
    bumpQuest("bingo1");
    addXp(25, "Sel bingo");
    checkBingoLines(board);
    save();
    renderBingo();
  }
  function checkBingoLines(board) {
    const done = [];
    for (let i = 0; i < 25; i++) done[i] = !!S.bingo[bingoKey(board, i)];
    const lines = [];
    for (let r = 0; r < 5; r++) lines.push([0, 1, 2, 3, 4].map((c) => r * 5 + c));
    for (let c = 0; c < 5; c++) lines.push([0, 1, 2, 3, 4].map((r) => r * 5 + c));
    lines.push([0, 6, 12, 18, 24], [4, 8, 12, 16, 20]);
    let won = 0;
    lines.forEach((line, idx) => {
      if (line.every((i) => done[i])) {
        const k = board + ":L" + idx;
        if (!S.bingoLines[k]) {
          S.bingoLines[k] = 1;
          won++;
        }
      }
    });
    if (won) {
      unlock("bingo");
      addXp(40 * won, "BINGO");
      celebrate();
    }
  }
  function celebrate() {
    const canvas = $("confetti");
    canvas.classList.remove("hidden");
    canvas.width = innerWidth;
    canvas.height = innerHeight;
    const ctx = canvas.getContext("2d");
    const bits = Array.from({ length: 80 }, () => ({
      x: Math.random() * canvas.width,
      y: -20,
      c: ["#32505C", "#B8A378", "#236B55", "#236B55", "#32505C"][Math.floor(Math.random() * 5)],
      v: 2 + Math.random() * 4,
      s: 4 + Math.random() * 5,
    }));
    let t = 0;
    (function frame() {
      ctx.clearRect(0, 0, canvas.width, canvas.height);
      bits.forEach((b) => {
        b.y += b.v;
        ctx.fillStyle = b.c;
        ctx.fillRect(b.x, b.y, b.s, b.s);
      });
      t++;
      if (t < 70) requestAnimationFrame(frame);
      else canvas.classList.add("hidden");
    })();
    toast("BINGO! Garis selesai");
  }
  function renderBingo() {
    const root = $("view-bingo");
    if (!DATA) {
      root.innerHTML = `<p class="muted">Memuat katalog…</p>`;
      return;
    }
    const board = currentBoard();
    let doneCount = 0;
    for (let i = 0; i < 25; i++) if (S.bingo[bingoKey(ui.bingoBoard, i)]) doneCount++;
    let lineCount = 0;
    for (let i = 0; i < 12; i++) if (S.bingoLines[ui.bingoBoard + ":L" + i]) lineCount++;
    const themeClass = {
      xianxia: "th-teal",
      showbiz: "th-coral",
      reborn: "th-coral",
      kampus: "th-gold",
      istana: "th-gold",
      acak: "th-mint",
    };
    root.innerHTML = `
      <div class="panel game-panel bingo-panel">
        <div class="game-banner bingo-banner">
          <span class="banner-ico" aria-hidden="true">
            <svg viewBox="0 0 24 24"><path fill="currentColor" d="M4 4h6v6H4V4zm10 0h6v6h-6V4zM4 14h6v6H4v-6zm10 0h6v6h-6v-6z"/></svg>
          </span>
          <div>
            <h2>Papan Bingo Novel</h2>
            <p>Ketuk sel, pilih novel, lalu centang selesai.</p>
          </div>
          <span class="banner-chip">${doneCount}/25 selesai · ${lineCount} garis</span>
        </div>
        <button class="btn mint wide play-fs-btn" id="bingoFs" type="button">${ui.playFs ? "Keluar Layar Penuh" : "Main Layar Penuh"}</button>
        <div class="board-pick mt8">
          ${Object.entries(BINGO_BOARDS)
            .map(([k, v]) => `<button class="${themeClass[k]} ${ui.bingoBoard === k ? "on" : ""}" data-board="${k}" type="button">${esc(v.name)}</button>`)
            .join("")}
          <button class="th-mint ${ui.bingoBoard === "acak" ? "on" : ""}" data-board="acak" type="button">Papan Acak 5×5</button>
        </div>
        ${ui.bingoBoard === "acak" ? `<button class="btn ghost wide mt8" id="reshuffle" type="button">Acak ulang papan</button>` : ""}
      </div>
      <div class="bingo" id="bingoGrid">
        ${board.cells
          .map((cell, i) => {
            const n = cellMatches(cell).length;
            const done = !!S.bingo[bingoKey(ui.bingoBoard, i)];
            return `<button class="${done ? "done" : ""}" data-cell="${i}" type="button">${esc(cell[0])}<small>${n}</small></button>`;
          })
          .join("")}
      </div>
      <button class="btn gold wide" id="dlBingo" type="button">Unduh Papan Bingo (PNG)</button>
    `;
    root.querySelectorAll("[data-board]").forEach((btn) => {
      btn.onclick = () => {
        ui.bingoBoard = btn.dataset.board;
        if (ui.bingoBoard !== "acak") ui.bingoRand = null;
        renderBingo();
      };
    });
    if ($("reshuffle")) $("reshuffle").onclick = () => {
      ui.bingoRand = null;
      renderBingo();
    };
    root.querySelectorAll("[data-cell]").forEach((btn) => {
      btn.onclick = () => openBingoCell(Number(btn.dataset.cell));
    });
    $("dlBingo").onclick = downloadBingo;
    if ($("bingoFs")) {
      $("bingoFs").onclick = () => {
        ui.playFs = !ui.playFs;
        renderBingo();
      };
    }
    syncPlayChrome();
  }
  async function openBingoCell(i) {
    const board = currentBoard();
    const cell = board.cells[i];
    const list = cellMatches(cell).slice(0, 30);
    const card = $("sheetCard");
    card.classList.remove("novel-sheet");
    $("sheet").classList.add("on");
    card.innerHTML = `<button class="mini" id="closeSheet" type="button">Tutup</button>
      <h2>${esc(cell[0])}</h2>
      <p class="muted">${list.length} novel cocok ditampilkan</p>
      ${list.map((b) => cardHtml(b, `<button class="mini" data-pickbingo="${b.id}" type="button">Pilih</button>`)).join("")}`;
    $("closeSheet").onclick = closeSheet;
    card.querySelectorAll("[data-pickbingo]").forEach((btn) => {
      btn.onclick = (e) => {
        e.stopPropagation();
        openNovel(Number(btn.dataset.pickbingo), { bingo: { board: ui.bingoBoard, cell: i } });
      };
    });
  }
  function downloadBingo() {
    const board = currentBoard();
    const c = document.createElement("canvas");
    c.width = 1080;
    c.height = 1280;
    const ctx = c.getContext("2d");
    ctx.fillStyle = "#E6EEF1";
    ctx.fillRect(0, 0, 1080, 1280);
    ctx.fillStyle = "#242B2D";
    ctx.font = "bold 48px sans-serif";
    ctx.fillText("Bingo 52shuku", 60, 80);
    ctx.font = "32px sans-serif";
    ctx.fillText(board.name, 60, 130);
    const size = 180;
    const ox = 60;
    const oy = 170;
    board.cells.forEach((cell, i) => {
      const r = Math.floor(i / 5);
      const col = i % 5;
      const x = ox + col * (size + 12);
      const y = oy + r * (size + 12);
      const done = !!S.bingo[bingoKey(ui.bingoBoard, i)];
      ctx.fillStyle = done ? "#E1F2EC" : "#FFFFFF";
      ctx.strokeStyle = done ? "#236B55" : "#CFDCE2";
      ctx.lineWidth = 6;
      roundRect(ctx, x, y, size, size, 18);
      ctx.fill();
      ctx.stroke();
      ctx.fillStyle = "#242B2D";
      ctx.font = "bold 22px sans-serif";
      wrapText(ctx, cell[0], x + 14, y + 50, size - 28, 26);
    });
    const a = document.createElement("a");
    a.href = c.toDataURL("image/png");
    a.download = "papan-bingo-52shuku.png";
    a.click();
  }
  function roundRect(ctx, x, y, w, h, r) {
    ctx.beginPath();
    ctx.moveTo(x + r, y);
    ctx.arcTo(x + w, y, x + w, y + h, r);
    ctx.arcTo(x + w, y + h, x, y + h, r);
    ctx.arcTo(x, y + h, x, y, r);
    ctx.arcTo(x, y, x + w, y, r);
    ctx.closePath();
  }
  function wrapText(ctx, text, x, y, max, lh) {
    const words = text.split(" ");
    let line = "";
    let yy = y;
    words.forEach((w) => {
      const test = line + w + " ";
      if (ctx.measureText(test).width > max) {
        ctx.fillText(line, x, yy);
        line = w + " ";
        yy += lh;
      } else line = test;
    });
    ctx.fillText(line, x, yy);
  }

  function gachaPool() {
    return filtered({
      q: "",
      pages: ui.gachaPages,
      exclude: ui.gachaExclude,
      section: "",
      shelf: ui.gachaShelf,
      sort: "populer",
      keys: ui.gachaKeys,
    });
  }
  function renderGacha() {
    const root = $("view-gacha");
    if (!DATA) {
      root.innerHTML = `<p class="muted">Memuat katalog…</p>`;
      return;
    }
    if (ui.albumTab) {
      const cards = S.album
        .map((id) => book(id))
        .filter(Boolean)
        .filter((b) => !ui.albumRar || rarity(b) === ui.albumRar);
      root.innerHTML = `
        <div class="panel">
          <h2>Album Koleksi Kartu</h2>
          <div class="chips">
            <button class="chip ${!ui.albumRar ? "on" : ""}" data-rar="" type="button">Semua</button>
            <button class="chip ${ui.albumRar === "ssr" ? "on" : ""}" data-rar="ssr" type="button">SSR</button>
            <button class="chip ${ui.albumRar === "sr" ? "on" : ""}" data-rar="sr" type="button">SR</button>
            <button class="chip ${ui.albumRar === "r" ? "on" : ""}" data-rar="r" type="button">R</button>
          </div>
          <button class="btn ghost wide mt8" id="backGacha" type="button">Kembali ke Gacha</button>
        </div>
        <div class="album">${cards.map((b) => `<button data-open="${b.id}" type="button"><span class="tag">${rarity(b).toUpperCase()}</span><br>${esc(b.title)}</button>`).join("") || `<p class="muted">Belum ada kartu.</p>`}</div>
      `;
      $("backGacha").onclick = () => {
        ui.albumTab = false;
        renderGacha();
      };
      syncPlayChrome();
      root.querySelectorAll("[data-rar]").forEach((btn) => {
        btn.onclick = () => {
          ui.albumRar = btn.dataset.rar;
          renderGacha();
        };
      });
      return;
    }
    const pool = gachaPool();
    root.innerHTML = `
      <div class="panel game-panel gacha-panel">
        <div class="game-banner gacha-banner">
          <span class="banner-ico" aria-hidden="true">
            <svg viewBox="0 0 24 24"><path fill="currentColor" d="M12 2.8 14.4 8l5.6.5-4.2 3.7 1.3 5.5L12 14.8 6.9 17.7l1.3-5.5L4 8.5 9.6 8 12 2.8z"/></svg>
          </span>
          <div>
            <h2>Gacha Kartu Novel</h2>
            <p>Tarik kartu dari katalog 52shuku.</p>
          </div>
          <span class="banner-chip">${pool.length.toLocaleString("id-ID")} novel</span>
        </div>
        <div class="row2">
          <select id="gShelf"><option value="">Semua rak</option>${DATA.shelves.map((s, i) => `<option value="${i}" ${String(ui.gachaShelf) === String(i) ? "selected" : ""}>${esc(s[0])}</option>`).join("")}</select>
          <select id="gPages">
            <option value="">Semua halaman</option>
            ${["1-100", "101-200", "201-300", "301+"].map((p) => `<option ${ui.gachaPages === p ? "selected" : ""}>${p}</option>`).join("")}
          </select>
        </div>
        <input class="exclude mt8" id="gEx" placeholder="Tanpa tag/kata" value="${esc(ui.gachaExclude)}">
        <label class="blind-card mt8 ${ui.blind ? "on" : ""}">
          <span><b>Mode Blind Date</b><small>Sembunyikan judul sampai kartu dibalik</small></span>
          <input id="blind" type="checkbox" ${ui.blind ? "checked" : ""}>
        </label>
        ${ui.gachaKeys ? `<button class="btn ghost wide mt8" id="clearGachaTheme" type="button">Hapus tema</button>` : ""}
        <button class="btn violet wide pull-glow" id="pullBtn" type="button">Tarik Kartu</button>
        <button class="btn mint wide play-fs-btn" id="gachaFs" type="button">${ui.playFs ? "Keluar Layar Penuh" : "Main Layar Penuh"}</button>
        <button class="btn album-btn wide mt8" id="albumBtn" type="button">Album Koleksi (${S.album.length})</button>
      </div>
      <div class="gacha-stage" id="gachaStage">
        <div class="mystery-card" aria-hidden="true">
          <div class="mystery-gem">◆</div>
          <b>Kartu Misteri</b>
          <small>Tekan Tarik Kartu</small>
        </div>
      </div>
    `;
    $("gShelf").onchange = (e) => {
      ui.gachaShelf = e.target.value;
      renderGacha();
    };
    $("gPages").onchange = (e) => {
      ui.gachaPages = e.target.value;
      renderGacha();
    };
    $("gEx").onchange = (e) => {
      ui.gachaExclude = e.target.value;
      renderGacha();
    };
    $("blind").onchange = (e) => {
      ui.blind = e.target.checked;
      e.target.closest(".blind-card").classList.toggle("on", ui.blind);
    };
    $("albumBtn").onclick = () => {
      ui.albumTab = true;
      renderGacha();
    };
    if ($("clearGachaTheme")) $("clearGachaTheme").onclick = () => {
      ui.gachaKeys = null;
      renderGacha();
    };
    $("pullBtn").onclick = pullGacha;
    if ($("gachaFs")) {
      $("gachaFs").onclick = () => {
        ui.playFs = !ui.playFs;
        renderGacha();
      };
    }
    syncPlayChrome();
  }
  async function pullGacha() {
    const pool = gachaPool();
    if (!pool.length) return toast("Kolam kosong, longgarkan saringan");
    const stage = $("gachaStage");
    if (!stage) return;
    stage.innerHTML = `<div class="gcard flip"><p class="muted">Mengocok kartu…</p></div>`;
    await new Promise((r) => setTimeout(r, 420));
    if (!$("gachaStage")) return;
    const b = pick(pool);
    const rar = rarity(b);
    if (!S.album.includes(b.id)) S.album.push(b.id);
    S.stats.gacha += 1;
    bumpQuest("gacha1");
    if (rar === "ssr") unlock("ssr");
    if (S.album.length >= 10) unlock("gacha10");
    addXp(rar === "ssr" ? 20 : rar === "sr" ? 12 : 8, "Gacha " + rar.toUpperCase());
    save();
    const hidden = ui.blind;
    stage.innerHTML = `<div class="gcard ${rar} flip" id="gcardNow">
      <span class="rar">${rar.toUpperCase()}</span>
      <h3 class="ttl mt8">${hidden ? "Kartu Misteri" : esc(b.title)}</h3>
      <p class="meta">${hidden ? "Judul disembunyikan" : esc(b.author) + " · " + b.pages + " hal"}</p>
      <div class="tags">${b.tags.slice(0, 3).map((t) => `<span class="tag">${esc(t)}</span>`).join("")}</div>
      <p class="teaser">${esc(teaser(b.id))}</p>
      ${hidden ? `<button class="btn gold wide mt8" id="flipBtn" type="button">Balik Kartu</button>` : `<button class="btn mint wide mt8" data-open="${b.id}" type="button">Buka sinopsis</button>`}
    </div>`;
    const albumBtn = $("albumBtn");
    if (albumBtn) albumBtn.textContent = `Album Koleksi (${S.album.length})`;
    if (hidden) {
      $("flipBtn").onclick = async () => {
        const syn = await synopsis(b.id);
        $("gcardNow").innerHTML = `<span class="rar">${rar.toUpperCase()}</span>
          <h3 class="ttl mt8">${esc(b.title)}</h3>
          <p class="meta">${esc(b.author)} · ${b.pages} hal</p>
          <div class="syn">${esc(syn)}</div>
          <a class="btn mint wide" style="display:grid;place-items:center;text-decoration:none" href="${esc(urlOf(b))}" target="_blank" rel="noopener">Baca di 52shuku</a>`;
      };
    }
  }

  function swipePool() {
    const seen = new Set(ui.swipeSeen);
    const saved = new Set(S.want);
    return shuffle(
      filtered({
        q: "",
        pages: ui.swipePages,
        exclude: ui.swipeExclude,
        section: ui.swipeSection,
        shelf: ui.swipeShelf,
        sort: "populer",
      }).filter((b) => !saved.has(b.id) && !seen.has(b.id))
    );
  }
  function rebuildSwipeDeck(keepSeen) {
    if (!keepSeen) ui.swipeSeen = [];
    ui.swipeDeck = swipePool().map((b) => b.id);
    ui.swipePos = 0;
    ui.swipeReady = true;
  }
  function currentSwipeBook() {
    const id = ui.swipeDeck[ui.swipePos];
    return id == null ? null : book(id);
  }
  function swipeCardHtml(b, extraClass) {
    if (!b) return "";
    const tags = (b.tags || []).slice(0, 4).map((t) => `<span class="tag">${esc(t)}</span>`).join("");
    return `<article class="swipe-card ${extraClass}" data-swipe-id="${b.id}">
      <span class="stamp save">SIMPAN</span>
      <span class="stamp skip">LEWATI</span>
      <h3 class="ttl">${esc(b.title)}</h3>
      <p class="meta">${esc(b.author)} · ${b.pages} hal · ${Number(b.likes).toLocaleString("id-ID")} suka</p>
      <div class="tags">${tags}</div>
      <p class="teaser">${esc(teaser(b.id))}</p>
    </article>`;
  }
  function renderSwipe(root, back) {
    if (!ui.swipeReady) rebuildSwipeDeck(false);
    const shelves = DATA.shelves
      .map((s, i) => ({ s, i }))
      .filter((x) => ui.swipeSection === "" || x.s[1] === Number(ui.swipeSection));
    const current = currentSwipeBook();
    const nextId = ui.swipeDeck[ui.swipePos + 1];
    const next = nextId == null ? null : book(nextId);
    const left = Math.max(0, ui.swipeDeck.length - ui.swipePos);
    root.innerHTML = `${back}
      <div class="swipe-filters">
        <div class="row2">
          <select id="swipeSection">
            <option value="">28 kategori</option>
            ${DATA.sections.map((s, i) => `<option value="${i}" ${String(ui.swipeSection) === String(i) ? "selected" : ""}>${esc(s)}</option>`).join("")}
          </select>
          <select id="swipeShelf">
            <option value="">Semua rak</option>
            ${shelves.map((x) => `<option value="${x.i}" ${String(ui.swipeShelf) === String(x.i) ? "selected" : ""}>${esc(x.s[0])}</option>`).join("")}
          </select>
        </div>
        <div class="chips" id="swipePages">
          ${["", "1-100", "101-200", "201-300", "301+"]
            .map((p) => `<button class="chip ${ui.swipePages === p ? "on" : ""}" data-swipe-pages="${p}" type="button">${p ? p : "Semua"}</button>`)
            .join("")}
        </div>
        <input class="exclude" id="swipeExclude" placeholder="Tanpa tag/kata" value="${esc(ui.swipeExclude)}">
      </div>
      <div class="swipe-meta">
        <span class="muted" id="swipeLeft">${left.toLocaleString("id-ID")} kartu tersisa</span>
        <button class="mini" id="reshuffleSwipe" type="button">Kocok Ulang</button>
      </div>
      <div class="deck" id="swipeDeck">
        ${
          current
            ? `${swipeCardHtml(next, "back")}${swipeCardHtml(current, "top")}`
            : `<div class="swipe-empty"><div><b>Dek habis</b><p class="muted">Semua kartu di saringan ini sudah dilihat atau disimpan.</p><button class="btn mint" id="reshuffleEmpty" type="button">Kocok Ulang</button></div></div>`
        }
      </div>
      <div class="swipe-actions">
        <button class="skip" id="swipeSkip" type="button" ${current ? "" : "disabled"}>✕ Lewati</button>
        <button class="undo" id="swipeUndo" type="button" ${ui.swipeHist.length ? "" : "disabled"}>↩ Urungkan</button>
        <button class="syn" id="swipeSyn" type="button" ${current ? "" : "disabled"}>📖 Sinopsis</button>
        <button class="save" id="swipeSave" type="button" ${current ? "" : "disabled"}>♥ Simpan</button>
      </div>`;
    $("arcadeBack").onclick = () => {
      stopVisual();
      ui.arcade = "";
      renderArcade();
    };
    $("swipeSection").onchange = (e) => {
      ui.swipeSection = e.target.value;
      ui.swipeShelf = "";
      ui.swipeHist = [];
      rebuildSwipeDeck(false);
      renderArcade();
    };
    $("swipeShelf").onchange = (e) => {
      ui.swipeShelf = e.target.value;
      ui.swipeHist = [];
      rebuildSwipeDeck(false);
      renderArcade();
    };
    root.querySelectorAll("[data-swipe-pages]").forEach((btn) => {
      btn.onclick = () => {
        ui.swipePages = btn.dataset.swipePages;
        ui.swipeHist = [];
        rebuildSwipeDeck(false);
        renderArcade();
      };
    });
    $("swipeExclude").onchange = (e) => {
      ui.swipeExclude = e.target.value;
      ui.swipeHist = [];
      rebuildSwipeDeck(false);
      renderArcade();
    };
    const reshuffle = () => {
      rebuildSwipeDeck(false);
      ui.swipeHist = [];
      renderArcade();
    };
    $("reshuffleSwipe").onclick = reshuffle;
    if ($("reshuffleEmpty")) $("reshuffleEmpty").onclick = reshuffle;
    if ($("swipeSkip")) $("swipeSkip").onclick = () => commitSwipe("skip");
    if ($("swipeSave")) $("swipeSave").onclick = () => commitSwipe("save");
    if ($("swipeUndo")) $("swipeUndo").onclick = undoSwipe;
    if ($("swipeSyn")) $("swipeSyn").onclick = () => {
      const b = currentSwipeBook();
      if (b) openNovel(b.id);
    };
    bindSwipeDrag();
  }
  function bindSwipeDrag() {
    const card = document.querySelector("#swipeDeck .swipe-card.top");
    if (!card) return;
    let startX = 0;
    let dx = 0;
    let dragging = false;
    const saveStamp = card.querySelector(".stamp.save");
    const skipStamp = card.querySelector(".stamp.skip");
    const paint = () => {
      const rot = dx / 18;
      card.style.transform = `translateX(${dx}px) rotate(${rot}deg)`;
      saveStamp.style.opacity = String(Math.max(0, Math.min(1, dx / 80)));
      skipStamp.style.opacity = String(Math.max(0, Math.min(1, -dx / 80)));
    };
    const end = () => {
      if (!dragging) return;
      dragging = false;
      if (dx > 80) commitSwipe("save");
      else if (dx < -80) commitSwipe("skip");
      else {
        card.style.transition = "transform 0.18s ease";
        card.style.transform = "";
        saveStamp.style.opacity = "0";
        skipStamp.style.opacity = "0";
      }
    };
    card.addEventListener("pointerdown", (e) => {
      dragging = true;
      startX = e.clientX;
      dx = 0;
      card.setPointerCapture(e.pointerId);
      card.style.transition = "none";
    });
    card.addEventListener("pointermove", (e) => {
      if (!dragging) return;
      dx = e.clientX - startX;
      paint();
    });
    card.addEventListener("pointerup", end);
    card.addEventListener("pointercancel", end);
  }
  function commitSwipe(action) {
    const b = currentSwipeBook();
    if (!b || commitSwipe._busy) return;
    commitSwipe._busy = true;
    const card = document.querySelector("#swipeDeck .swipe-card.top");
    if (card) card.classList.add(action === "save" ? "fly-right" : "fly-left");
    const alreadyWant = S.want.includes(b.id);
    let xp = 0;
    let quest = false;
    if (action === "save" && !alreadyWant) {
      S.want.push(b.id);
      bumpQuest("want1");
      quest = true;
      xp = 5;
      addXp(5, "Swipe simpan");
    } else {
      save();
    }
    ui.swipeSeen.push(b.id);
    ui.swipeHist.push({ id: b.id, action, addedWant: action === "save" && !alreadyWant, xp, quest });
    ui.swipePos += 1;
    const swipeTimer = setTimeout(() => {
      commitSwipe._busy = false;
      if (ui.arcade === "swipe") renderArcade();
    }, 180);
    onVisualStop(() => {
      clearTimeout(swipeTimer);
      commitSwipe._busy = false;
    });
  }
  function undoSwipe() {
    const last = ui.swipeHist.pop();
    if (!last) return;
    ui.swipeSeen = ui.swipeSeen.filter((id) => id !== last.id);
    if (ui.swipePos > 0) ui.swipePos -= 1;
    if (ui.swipeDeck[ui.swipePos] !== last.id) {
      ui.swipeDeck.splice(ui.swipePos, 0, last.id);
    }
    if (last.addedWant) S.want = S.want.filter((id) => id !== last.id);
    if (last.quest) S.questProg.want1 = Math.max(0, (S.questProg.want1 || 0) - 1);
    if (last.xp) S.xp = Math.max(0, S.xp - last.xp);
    save();
    toast("Swipe diurungkan");
    renderArcade();
  }

  let PLAY3D = null;
  let VISUAL_STOP = [];
  function stopVisual() {
    VISUAL_STOP.forEach((fn) => {
      try {
        fn();
      } catch {
        /* ignore */
      }
    });
    VISUAL_STOP = [];
    if (CLAW) {
      CLAW.busy = false;
      if (CLAW.prize) CLAW.phase = "open";
      else if (CLAW.phase !== "open") CLAW.phase = "idle";
    }
    if (SLOT) SLOT.spinning = false;
    if (MEM) {
      MEM.lock = false;
      MEM.open = [];
    }
    if (GASHA) {
      GASHA.spinning = false;
      if (GASHA.prize) GASHA.open = true;
    }
    if (PLINKO) PLINKO.busy = false;
    if (CATCH) CATCH.running = false;
    if (STACK) STACK.running = false;
    if (WHACK) WHACK.running = false;
    if (RACE) RACE.running = false;
    if (PINBALL) PINBALL.busy = false;
    ui.wheelSpinning = false;
    AUTHOR_WHEEL.spinning = false;
    const confetti = $("confetti");
    if (confetti) confetti.classList.add("hidden");
    if (PLAY3D) PLAY3D.closed = true;
    if (window.ThreeStage) window.ThreeStage.stop();
  }
  function onVisualStop(fn) {
    VISUAL_STOP.push(fn);
  }
  function bindArcadeBack() {
    if ($("arcadeBack")) {
      $("arcadeBack").onclick = () => {
        stopVisual();
        ui.arcade = "";
        renderArcade();
      };
    }
    bindZonaNav();
    syncPlayChrome();
  }
  const GAME_TITLES = {
    zona: "Zona Penulis",
    swipe: "Swipe Buku",
    vs: "Pilih Mana?",
    wheel: "Roda Putar Tema",
    alchemy: "Racik Novel",
    map: "Peta Petualangan",
    guess: "Tebak Genre",
    gem: "Peti Hidden Gem",
    fortune: "Kapsul Keberuntungan",
    tarot: "Tarot Buku",
    tier: "Tier List",
    quiz: "Tes Pembaca",
    mood: "Apotek Mood",
    higher: "Tebak Lebih Populer",
    time: "Mesin Waktu",
    dice: "Dadu Petualangan",
    thick: "Tebak Tebal Buku",
    duel: "Duel Sinopsis",
    chain: "Rantai Trope",
    authors: "Koleksi Penulis",
    kolase: "Kolase 3×3",
    thread: "Benang Merah",
    wrapped: "Wrapped Selera",
    orbit: "Orbit Kemiripan",
    claw: "Mesin Capit",
    scratch: "Kartu Gosok",
    slot: "Mesin Slot",
    path: "Pilih Jalan",
    memory: "Kartu Memori",
    plinko: "Plinko Novel",
    pinata: "Piñata Buku",
    balloon: "Balon Trope",
    catch: "Tangkap Buku",
    gasha: "Gashapon",
    cookie: "Kue Keberuntungan",
    stack: "Menara Buku",
    whack: "Pukul Buku",
    race: "Balap Genre",
    pinball: "Pinball Mini",
    safe: "Brankas Pasir",
    soup: "Dapur Ramuan",
    lorong: "Lari Lorong",
    tebas: "Tebas Buku",
    basket: "Basket Cerita",
    bowling: "Bowling Buku",
    golf: "Golf Mini",
    ketapel: "Ketapel Buku",
    biliar: "Biliar Baca",
    lompat: "Lompat Batu",
    plinko3d: "Plinko Koin 3D",
    hof: "Hall of Fame",
    radarp: "Radar Penulis",
    duelp: "Duel Penulis",
    timeline: "Garis Waktu",
    gachap: "Gacha Pengarang",
    wheelp: "Roda Penulis",
  };
  const ZONA_PLAY = ["zona", "hof", "radarp", "duelp", "authors", "timeline", "gachap", "wheelp"];
  function playModeOn() {
    if (ui.view === "arcade" && ui.arcade) return true;
    if ((ui.view === "bingo" || ui.view === "gacha") && ui.playFs) return true;
    return false;
  }
  const PLAY3D_IDS = ["lorong", "tebas", "basket", "bowling", "golf", "ketapel", "biliar", "lompat", "plinko3d"];
  const WEBGL_GAMES = ["pinball", "pinata", "claw", "stack", "cookie", "plinko", "slot", "gasha", "race", "whack", "safe", "soup", "balloon", "catch", "scratch"].concat(PLAY3D_IDS);
  function mountThree() {
    const canvas = $("threeCanvas");
    const drawer = $("rewardDrawer");
    if (!playModeOn()) {
      document.body.classList.remove("webgl-game", "webgl-ambient");
      if (window.ThreeStage) window.ThreeStage.stop();
      if (canvas) canvas.classList.remove("on");
      ui.rewardSession = "";
      ui.rewardBaseline = "";
      if (drawer) {
        drawer.hidden = true;
        drawer.innerHTML = "";
      }
      return;
    }
    const mode = ui.view === "arcade" ? ui.arcade : "ambient";
    const visual = WEBGL_GAMES.includes(mode);
    document.body.classList.toggle("webgl-game", visual);
    document.body.classList.toggle("webgl-ambient", !visual);
    if (window.ThreeStage) window.ThreeStage.mount(visual ? mode : "ambient");
    if (window.ThreeStage && $("gameHudMute")) {
      try {
        const muted = localStorage.getItem("p52-mute") === "1";
        $("gameHudMute").textContent = muted ? "🔇" : "🔊";
        $("gameHudMute").classList.toggle("muted", muted);
      } catch { /* ignore */ }
    }
    const dock = $("gameDock");
    if (dock) {
      dock.classList.toggle("on", visual);
      dock.hidden = !visual;
      if (!visual) dock.innerHTML = "";
      else {
        const movers = [
          ".claw-controls",
          "#pinballShoot",
          "#pinataBtn",
          "#pinataAgain",
          "#stackDrop",
          "#cookieTapBtn",
          "#cookieAgain",
          "#plinkoDrop",
          "#slotSpin",
          "#gashaKnob",
          ".race-picks",
          "#raceStart",
          "#whackStart",
          ".safe-pad",
          "#safeInput",
          "#safeGuess",
          "#safeAgain",
          ".soup-ings",
          "#soupCook",
          "#catchStart",
          "#balloonNew",
          ".row2",
          ".play-pad",
          "#playAgain",
        ];
        const fresh = movers.some((sel) => document.querySelector("#view-arcade " + sel));
        if (fresh) dock.innerHTML = "";
        movers.forEach((sel) => {
          const el = document.querySelector("#view-arcade " + sel);
          if (el) dock.appendChild(el);
        });
      }
    }
    if (drawer) {
      drawer.hidden = true;
      const view = ui.view === "arcade" ? $("view-arcade") : ui.view === "bingo" ? $("view-bingo") : $("view-gacha");
      const prizes = visual && view ? [...view.querySelectorAll(".prize-card")] : [];
      const sig = prizes.map((el) => el.dataset.open || "").join(",");
      const session = visual ? ui.view + ":" + mode : "";
      if (ui.rewardSession !== session) {
        ui.rewardSession = session;
        ui.rewardBaseline = sig;
        ui.rewardDismissed = "";
        drawer.innerHTML = "";
      }
      if (visual && prizes.length && sig !== ui.rewardBaseline && ui.rewardDismissed !== sig) {
        drawer.hidden = false;
        drawer.innerHTML =
          `<button class="mini reward-close" id="rewardClose" type="button">Tutup</button>` +
          prizes.map((el) => el.outerHTML).join("") +
          `<button class="btn mint wide" id="rewardAgain" type="button">Main Lagi</button>`;
        $("rewardClose").onclick = () => {
          ui.rewardDismissed = sig;
          drawer.hidden = true;
        };
        const again = drawer.querySelector("#rewardAgain");
        const srcAgain = $("playAgain") || $("pinataAgain") || $("cookieAgain") || $("safeAgain") || $("stackDrop") || $("clawDrop") || $("pinballShoot") || $("plinkoDrop") || $("gashaKnob") || $("slotSpin") || $("catchStart") || $("raceStart");
        if (again) {
          again.onclick = () => {
            ui.rewardDismissed = "";
            drawer.hidden = true;
            if (srcAgain) srcAgain.click();
          };
        }
      } else if (!prizes.length) {
        drawer.innerHTML = "";
        ui.rewardDismissed = "";
        ui.rewardBaseline = "";
      }
    }
  }
  function gameHudScore() {
    if (ui.arcade === "pinball" && PINBALL) return "Skor " + PINBALL.score;
    if (ui.arcade === "pinata" && PINATA) return PINATA.taps + "/5";
    if (ui.arcade === "stack" && STACK) return "Tinggi " + Math.max(0, STACK.floors.length - 1);
    if (ui.arcade === "whack" && WHACK) return WHACK.haul.length + " buku";
    if (ui.arcade === "memory" && MEM) return MEM.matched.length + "/6";
    if (ui.arcade === "catch" && CATCH) return (CATCH.score || 0) + " tangkap";
    if (PLAY3D_IDS.includes(ui.arcade) && PLAY3D) return play3dScore();
    if (ui.view === "bingo") return S.xp + " XP";
    return S.xp + " XP";
  }
  function exitPlay() {
    stopVisual();
    if (ui.view === "bingo" || ui.view === "gacha") {
      ui.playFs = false;
      go("beranda");
      return;
    }
    if (ZONA_PLAY.includes(ui.arcade) && ui.arcade !== "zona") {
      ui.arcade = "zona";
      renderArcade();
      return;
    }
    ui.arcade = "";
    if (ui.view !== "arcade") go("arcade");
    else renderArcade();
  }
  function syncPlayChrome() {
    const on = playModeOn();
    document.body.classList.toggle("play-mode", on);
    $("app").classList.toggle("play-mode", on);
    const hud = $("gameHud");
    if (!hud) return;
    hud.hidden = !on;
    hud.classList.toggle("on", on);
    const fallback = $("gameHudBack");
    if (fallback) fallback.hidden = false;
    if (!on) {
      mountThree();
      return;
    }
    const title =
      ui.view === "bingo" ? "Bingo 5×5" : ui.view === "gacha" ? "Gacha Kartu" : GAME_TITLES[ui.arcade] || "Arcade";
    if ($("gameHudTitle")) $("gameHudTitle").textContent = title;
    if ($("gameHudScore")) $("gameHudScore").textContent = gameHudScore();
    queueMicrotask(() => mountThree());
  }
  function shadeHex(hex, amt) {
    const h = hex.replace("#", "");
    const n = parseInt(h.length === 3 ? h.split("").map((c) => c + c).join("") : h, 16);
    const r = Math.max(0, Math.min(255, (n >> 16) + amt));
    const g = Math.max(0, Math.min(255, ((n >> 8) & 255) + amt));
    const b = Math.max(0, Math.min(255, (n & 255) + amt));
    return "#" + ((1 << 24) + (r << 16) + (g << 8) + b).toString(16).slice(1);
  }
  function drawSphere(ctx, x, y, r, color) {
    ctx.save();
    ctx.fillStyle = "rgba(36,43,45,.16)";
    ctx.beginPath();
    ctx.ellipse(x, y + r * 0.72, r * 0.9, r * 0.28, 0, 0, Math.PI * 2);
    ctx.fill();
    const g = ctx.createRadialGradient(x - r * 0.35, y - r * 0.4, r * 0.12, x, y, r);
    g.addColorStop(0, "#FFFFFF");
    g.addColorStop(0.22, color);
    g.addColorStop(1, shadeHex(color, -28));
    ctx.fillStyle = g;
    ctx.beginPath();
    ctx.arc(x, y, r, 0, Math.PI * 2);
    ctx.fill();
    ctx.restore();
  }
  function drawPeg3d(ctx, x, y, r, color) {
    ctx.fillStyle = "rgba(36,43,45,.16)";
    ctx.beginPath();
    ctx.ellipse(x, y + r * 0.7, r * 1.1, r * 0.4, 0, 0, Math.PI * 2);
    ctx.fill();
    const g = ctx.createLinearGradient(x - r, y, x + r, y);
    g.addColorStop(0, shadeHex(color, -24));
    g.addColorStop(0.45, color);
    g.addColorStop(1, shadeHex(color, 18));
    ctx.fillStyle = g;
    ctx.beginPath();
    ctx.arc(x, y, r, 0, Math.PI * 2);
    ctx.fill();
    ctx.fillStyle = "rgba(255,255,255,.55)";
    ctx.beginPath();
    ctx.arc(x - r * 0.3, y - r * 0.3, r * 0.28, 0, Math.PI * 2);
    ctx.fill();
  }
  function paintPinball(ctx, bumpers, ball) {
    if (!ctx) return;
    ctx.clearRect(0, 0, 366, 280);
    const bg = ctx.createLinearGradient(0, 0, 0, 280);
    bg.addColorStop(0, "#E6EFF3");
    bg.addColorStop(1, "#E1F2EC");
    ctx.fillStyle = bg;
    ctx.fillRect(0, 0, 366, 280);
    ctx.fillStyle = "rgba(36,43,45,.08)";
    ctx.beginPath();
    ctx.moveTo(18, 28);
    ctx.lineTo(348, 28);
    ctx.lineTo(360, 268);
    ctx.lineTo(6, 268);
    ctx.closePath();
    ctx.fill();
    ctx.strokeStyle = "#B7D9CC";
    ctx.lineWidth = 3;
    ctx.stroke();
    bumpers.forEach((b) => drawSphere(ctx, b.x, b.y, 16, b.c));
    ctx.fillStyle = "#9A8660";
    ctx.fillRect(148, 252, 70, 22);
    ctx.fillStyle = "#B8A378";
    ctx.fillRect(148, 246, 70, 18);
    ctx.fillStyle = "#3F3522";
    ctx.font = "bold 11px sans-serif";
    ctx.textAlign = "center";
    ctx.fillText("Hadiah", 183, 259);
    if (ball) drawSphere(ctx, ball.x, ball.y, 7, "#6B8E9B");
  }
  function paintPlinko(ctx, pegs, coin) {
    ctx.clearRect(0, 0, 366, 280);
    const bg = ctx.createLinearGradient(0, 0, 0, 280);
    bg.addColorStop(0, "#E6EFF3");
    bg.addColorStop(1, "#E1F2EC");
    ctx.fillStyle = bg;
    ctx.fillRect(0, 0, 366, 280);
    pegs.forEach((p) => drawPeg3d(ctx, p.x, p.y, 5, "#49A37F"));
    PLINKO_SLOTS.forEach((s, i) => {
      const fill = i % 3 === 0 ? "#236B55" : i % 3 === 1 ? "#32505C" : "#B8A378";
      ctx.fillStyle = shadeHex(fill, -20);
      ctx.fillRect(8 + i * 72, 252, 66, 22);
      ctx.fillStyle = fill;
      ctx.fillRect(8 + i * 72, 246, 66, 20);
      ctx.fillStyle = i % 3 === 2 ? "#3F3522" : "#fff";
      ctx.font = "bold 10px sans-serif";
      ctx.textAlign = "center";
      ctx.fillText(s[0], 41 + i * 72, 260);
    });
    if (coin) drawSphere(ctx, coin.x, coin.y, 8, "#B8A378");
  }
  function downloadCanvas(canvas, name) {
    const a = document.createElement("a");
    a.href = canvas.toDataURL("image/png");
    a.download = name;
    a.click();
  }
  function uniquePick(pool, n) {
    return shuffle(pool).slice(0, Math.min(n, pool.length));
  }
  function readingLine(b, slot) {
    const tag = (b.tags && b.tags[0]) || b.genre || "cerita";
    const lines = {
      lalu: `Masa lalu terasa seperti ${tag.toLowerCase()}: ${b.title} mengingatkan pada pilihan yang pernah kamu simpan.`,
      kini: `Hari ini cocok untuk ${b.genre || "bacaan"} ${b.pages} halaman. ${tag} jadi petunjuk mood-mu.`,
      takdir: `Takdir menunjuk ${b.title}. Kalau ${tag.toLowerCase()} masih menarik, ini saatnya dibuka.`,
    };
    return lines[slot];
  }

  let TAROT = null;
  function renderTarot(root, back) {
    if (!TAROT) {
      root.innerHTML = `${back}<div class="panel game-panel"><div class="game-banner tarot-banner"><span class="banner-ico">✦</span><div><h2>Ramalan Tarot Buku</h2><p>Cabut 3 kartu dari katalog 52shuku.</p></div></div>
        <button class="btn wide" id="drawTarot" type="button">Cabut 3 Kartu</button></div>`;
      bindArcadeBack();
      $("drawTarot").onclick = () => {
        const picks = uniquePick(BOOKS, 3);
        TAROT = {
          cards: [
            { slot: "lalu", label: "Masa Lalu", book: picks[0], open: false },
            { slot: "kini", label: "Hari Ini", book: picks[1], open: false },
            { slot: "takdir", label: "Takdir", book: picks[2], open: false },
          ],
          paid: false,
        };
        renderArcade();
      };
      return;
    }
    root.innerHTML = `${back}<div class="tarot-row">${TAROT.cards
      .map(
        (c, i) => `<button class="tarot-card ${c.open ? "open" : ""}" data-tarot="${i}" type="button">
          <small>${esc(c.label)}</small>
          ${c.open ? `<b>${esc(c.book.title)}</b><span>${esc(readingLine(c.book, c.slot))}</span>` : `<b>Balik kartu</b>`}
        </button>`
      )
      .join("")}</div>
      <div class="stack mt8">
        ${TAROT.cards.filter((c) => c.open).map((c) => cardHtml(c.book)).join("")}
        <button class="btn gold wide" id="dlTarot" type="button">Unduh Kartu Tarot (PNG)</button>
        <button class="btn ghost wide" id="redrawTarot" type="button">Cabut ulang</button>
      </div>`;
    bindArcadeBack();
    root.querySelectorAll("[data-tarot]").forEach((btn) => {
      btn.onclick = () => {
        const card = TAROT.cards[Number(btn.dataset.tarot)];
        card.open = true;
        if (!TAROT.paid && TAROT.cards.every((c) => c.open)) {
          TAROT.paid = true;
          addXp(15, "Tarot 3 kartu");
        }
        renderArcade();
      };
    });
    $("redrawTarot").onclick = () => {
      TAROT = null;
      renderArcade();
    };
    $("dlTarot").onclick = () => {
      const c = document.createElement("canvas");
      c.width = 900;
      c.height = 1200;
      const ctx = c.getContext("2d");
      ctx.fillStyle = "#E6EEF1";
      ctx.fillRect(0, 0, 900, 1200);
      ctx.fillStyle = "#236B55";
      ctx.fillRect(0, 0, 900, 140);
      ctx.fillStyle = "#fff";
      ctx.font = "bold 42px sans-serif";
      ctx.fillText("Tarot Buku 52shuku", 40, 85);
      TAROT.cards.forEach((card, i) => {
        const y = 180 + i * 320;
        ctx.fillStyle = i === 1 ? "#E6EFF3" : i === 2 ? "#F3EFE4" : "#E1F2EC";
        ctx.fillRect(40, y, 820, 290);
        ctx.fillStyle = "#236B55";
        ctx.font = "bold 28px sans-serif";
        ctx.fillText(card.label, 64, y + 48);
        ctx.fillStyle = "#242B2D";
        ctx.font = "bold 26px sans-serif";
        wrapText(ctx, card.book.title, 64, y + 100, 760, 32);
        ctx.font = "22px sans-serif";
        wrapText(ctx, readingLine(card.book, card.slot), 64, y + 180, 760, 28);
      });
      downloadCanvas(c, "tarot-buku-52shuku.png");
    };
  }

  let TIER = null;
  function tierPool(kind) {
    if (kind === "rak") {
      const ids = [...new Set([...S.read, ...S.want])];
      const list = ids.map((id) => book(id)).filter(Boolean);
      if (list.length) return list.slice(0, 12);
    }
    return uniquePick(BOOKS, 10);
  }
  function renderTier(root, back) {
    if (!TIER) TIER = { kind: "acak", pool: tierPool("acak"), tiers: { S: [], A: [], B: [], C: [], D: [] }, pick: null };
    const placed = new Set(Object.values(TIER.tiers).flat());
    root.innerHTML = `${back}<div class="panel">
        <h2>Papan Tier List</h2>
        <div class="chips">
          <button class="chip ${TIER.kind === "rak" ? "on" : ""}" data-tier-src="rak" type="button">Dari rak saya</button>
          <button class="chip ${TIER.kind === "acak" ? "on" : ""}" data-tier-src="acak" type="button">Kocok 10 novel</button>
        </div>
        <p class="muted">Ketuk novel, lalu ketuk tier S–D.</p>
        <div class="tier-pool">${TIER.pool
          .filter((b) => !placed.has(b.id))
          .map((b) => `<button class="chip ${TIER.pick === b.id ? "on" : ""}" data-tier-pick="${b.id}" type="button">${esc(b.title)}</button>`)
          .join("") || `<span class="muted">Semua novel sudah masuk tier.</span>`}</div>
      </div>
      ${["S", "A", "B", "C", "D"]
        .map(
          (tier) => `<button class="tier-row tier-${tier}" data-tier-drop="${tier}" type="button"><b>${tier}</b><span>${
            TIER.tiers[tier].map((id) => esc(book(id).title)).join(" · ") || "Kosong"
          }</span></button>`
        )
        .join("")}
      <button class="btn gold wide" id="dlTier" type="button">Unduh Tier List (PNG)</button>`;
    bindArcadeBack();
    root.querySelectorAll("[data-tier-src]").forEach((btn) => {
      btn.onclick = () => {
        TIER = { kind: btn.dataset.tierSrc, pool: tierPool(btn.dataset.tierSrc), tiers: { S: [], A: [], B: [], C: [], D: [] }, pick: null };
        renderArcade();
      };
    });
    root.querySelectorAll("[data-tier-pick]").forEach((btn) => {
      btn.onclick = () => {
        TIER.pick = Number(btn.dataset.tierPick);
        renderArcade();
      };
    });
    root.querySelectorAll("[data-tier-drop]").forEach((btn) => {
      btn.onclick = () => {
        if (TIER.pick == null) return toast("Pilih novel dulu");
        const id = TIER.pick;
        for (const tier of Object.keys(TIER.tiers)) TIER.tiers[tier] = TIER.tiers[tier].filter((x) => x !== id);
        TIER.tiers[btn.dataset.tierDrop].push(id);
        TIER.pick = null;
        renderArcade();
      };
    });
    $("dlTier").onclick = () => {
      const c = document.createElement("canvas");
      c.width = 1000;
      c.height = 1200;
      const ctx = c.getContext("2d");
      ctx.fillStyle = "#E6EEF1";
      ctx.fillRect(0, 0, 1000, 1200);
      ctx.fillStyle = "#236B55";
      ctx.font = "bold 40px sans-serif";
      ctx.fillText("Tier List 52shuku", 40, 60);
      const colors = { S: "#32505C", A: "#B8A378", B: "#236B55", C: "#B7D9CC", D: "#CFDCE2" };
      ["S", "A", "B", "C", "D"].forEach((tier, i) => {
        const y = 100 + i * 210;
        ctx.fillStyle = colors[tier];
        ctx.fillRect(40, y, 90, 180);
        ctx.fillStyle = tier === "D" || tier === "C" || tier === "A" ? "#242B2D" : "#fff";
        ctx.font = "bold 42px sans-serif";
        ctx.fillText(tier, 68, y + 105);
        ctx.fillStyle = "#242B2D";
        ctx.font = "22px sans-serif";
        const titles = TIER.tiers[tier].map((id) => book(id).title).join(" · ") || "—";
        wrapText(ctx, titles, 150, y + 50, 800, 28);
      });
      downloadCanvas(c, "tier-list-52shuku.png");
    };
  }

  const QUIZ = [
    ["Kalau cuma sempat 1 jam, kamu pilih…", [["Manis dan pendek", "manis"], ["Panjang dan epik", "epik"], ["Misteri", "misteri"]]],
    ["Trope yang bikin lanjut…", [["Kampus", "kampus"], ["Kultivasi", "xianxia"], ["Showbiz", "hiburan"]]],
    ["Mood malam ini…", [["Santai", "santai"], ["Angst", "angst"], ["Komedi", "komedi"]]],
    ["Tokoh favorit…", [["Dingin tapi lembut", "dingin"], ["Ceria", "ceria"], ["Kuat dan tegas", "kuat"]]],
    ["Latar yang kamu cari…", [["Kota modern", "modern"], ["Istana", "istana"], ["Dunia lain", "transmigrasi"]]],
    ["Panjang ideal…", [["Di bawah 100 hal", "pendek"], ["Sekitar 200 hal", "sedang"], ["Maraton", "panjang"]]],
    ["Akhir yang kamu suka…", [["Manis tuntas", "manis"], ["Bikin mikir", "misteri"], ["Balas dendam puas", "kuat"]]],
  ];
  const ARCH = {
    manis: ["Penjaga Cerita Manis", ["manis", "romantis", "kampus"]],
    epik: ["Penjelajah Epik", ["kultivasi", "xianxia", "panjang"]],
    misteri: ["Pemburu Misteri", ["misteri", "detektif", "horor"]],
    kampus: ["Anak Kampus Setia", ["kampus", "sekolah"]],
    xianxia: ["Pendekar Rak Buku", ["kultivasi", "xianxia", "sekte"]],
    hiburan: ["Penggemar Lampu Panggung", ["hiburan", "aktris", "idol"]],
    santai: ["Pembaca Sebelum Tidur", ["santai", "harian", "manis"]],
    angst: ["Penyelam Angst", ["angst", "derita", "pengorbanan"]],
    komedi: ["Kolektor Cerita Ringan", ["komedi", "kocak", "ringan"]],
    dingin: ["Pembaca Tokoh Dingin", ["dingin", "tsundere"]],
    ceria: ["Pembaca Sinar Matahari", ["ceria", "manis"]],
    kuat: ["Penggemar Tokoh Tangguh", ["kuat", "tangguh"]],
    modern: ["Penjelajah Kota", ["modern", "kota"]],
    istana: ["Penjaga Gerbang Istana", ["istana", "kerajaan", "kuno"]],
    transmigrasi: ["Pelintas Dunia", ["transmigrasi", "masuk ke novel"]],
    pendek: ["Pemburu Kilat", ["manis"]],
    sedang: ["Pembaca Ritme Sedang", ["modern"]],
    panjang: ["Maratoner Novel", ["kultivasi", "istana"]],
  };
  let QUIZSTATE = null;
  function renderQuiz(root, back) {
    if (!QUIZSTATE) QUIZSTATE = { i: 0, picks: [] };
    if (QUIZSTATE.i < QUIZ.length) {
      const [q, opts] = QUIZ[QUIZSTATE.i];
      root.innerHTML = `${back}<div class="panel"><h2>Tes Kepribadian Pembaca</h2>
        <p class="muted">Soal ${QUIZSTATE.i + 1} / 7</p>
        <p><b>${esc(q)}</b></p>
        <div class="stack">${opts.map((o) => `<button class="btn ghost wide" data-quiz="${esc(o[1])}" type="button">${esc(o[0])}</button>`).join("")}</div></div>`;
      bindArcadeBack();
      root.querySelectorAll("[data-quiz]").forEach((btn) => {
        btn.onclick = () => {
          QUIZSTATE.picks.push(btn.dataset.quiz);
          QUIZSTATE.i += 1;
          renderArcade();
        };
      });
      return;
    }
    const tally = {};
    QUIZSTATE.picks.forEach((p) => {
      tally[p] = (tally[p] || 0) + 1;
    });
    const win = Object.entries(tally).sort((a, b) => b[1] - a[1])[0][0];
    const [title, keys] = ARCH[win] || ARCH.manis;
    const matches = BOOKS.filter((b) => matchKeys(b, keys)).slice(0, 5);
    S.quizTitle = title;
    save();
    root.innerHTML = `${back}<div class="panel game-panel"><div class="game-banner tarot-banner"><span class="banner-ico">★</span><div><h2>${esc(title)}</h2><p>Hasil tes kepribadian pembaca</p></div></div>
      <p>Lencana baru: <b>${esc(title)}</b></p>
      <button class="btn gold wide" id="dlQuiz" type="button">Unduh Kartu Hasil (PNG)</button>
      <button class="btn ghost wide mt8" id="quizAgain" type="button">Ulangi tes</button></div>
      ${matches.map((b) => cardHtml(b)).join("")}`;
    bindArcadeBack();
    $("quizAgain").onclick = () => {
      QUIZSTATE = null;
      renderArcade();
    };
    $("dlQuiz").onclick = () => {
      const c = document.createElement("canvas");
      c.width = 900;
      c.height = 1100;
      const ctx = c.getContext("2d");
      ctx.fillStyle = "#E6EEF1";
      ctx.fillRect(0, 0, 900, 1100);
      ctx.fillStyle = "#236B55";
      ctx.fillRect(0, 0, 900, 180);
      ctx.fillStyle = "#fff";
      ctx.font = "bold 36px sans-serif";
      ctx.fillText("Hasil Tes Pembaca", 40, 80);
      ctx.font = "bold 32px sans-serif";
      ctx.fillText(title, 40, 140);
      ctx.fillStyle = "#242B2D";
      ctx.font = "24px sans-serif";
      matches.forEach((b, i) => wrapText(ctx, `${i + 1}. ${b.title}`, 40, 250 + i * 70, 820, 28));
      downloadCanvas(c, "hasil-tes-pembaca.png");
    };
  }

  const MOODS = [
    ["manis", "Butuh Manis", ["manis", "romantis"]],
    ["angst", "Pengen Angst", ["angst", "derita", "pengorbanan"]],
    ["santai", "Santai Sebelum Tidur", ["harian", "santai", "manis"]],
    ["misteri", "Penuh Misteri", ["misteri", "detektif", "horor"]],
    ["xianxia", "Kultivasi Epik", ["kultivasi", "xianxia"]],
    ["komedi", "Komedi Ringan", ["komedi", "kocak", "ringan"]],
  ];
  let MOOD = { mood: "manis", len: "sedang", picks: [] };
  function moodLenOk(b, len) {
    if (len === "kilat") return b.pages < 100;
    if (len === "sedang") return b.pages >= 100 && b.pages <= 250;
    return b.pages > 250;
  }
  function brewMood() {
    const mood = MOODS.find((m) => m[0] === MOOD.mood) || MOODS[0];
    let pool = BOOKS.filter((b) => moodLenOk(b, MOOD.len) && matchKeys(b, mood[2]));
    if (pool.length < 3) pool = BOOKS.filter((b) => moodLenOk(b, MOOD.len));
    MOOD.picks = uniquePick(pool, 3);
  }
  function renderMood(root, back) {
    if (!MOOD.picks.length) brewMood();
    root.innerHTML = `${back}<div class="panel"><h2>Apotek Mood Novel</h2>
      <div class="chips">${MOODS.map((m) => `<button class="chip ${MOOD.mood === m[0] ? "on" : ""}" data-mood="${m[0]}" type="button">${esc(m[1])}</button>`).join("")}</div>
      <div class="chips">
        <button class="chip ${MOOD.len === "kilat" ? "on" : ""}" data-len="kilat" type="button">Kilat &lt;100 hal</button>
        <button class="chip ${MOOD.len === "sedang" ? "on" : ""}" data-len="sedang" type="button">Sedang 100–250 hal</button>
        <button class="chip ${MOOD.len === "maraton" ? "on" : ""}" data-len="maraton" type="button">Maraton 250+ hal</button>
      </div>
      <div class="rx-card"><b>Resep Bacaan</b><p>3 novel sesuai mood dan waktu bacamu.</p></div>
      <button class="btn wide" id="moodRefresh" type="button">Racik ulang resep</button></div>
      ${MOOD.picks.map((b) => cardHtml(b)).join("")}`;
    bindArcadeBack();
    root.querySelectorAll("[data-mood]").forEach((btn) => {
      btn.onclick = () => {
        MOOD.mood = btn.dataset.mood;
        brewMood();
        renderArcade();
      };
    });
    root.querySelectorAll("[data-len]").forEach((btn) => {
      btn.onclick = () => {
        MOOD.len = btn.dataset.len;
        brewMood();
        renderArcade();
      };
    });
    $("moodRefresh").onclick = () => {
      brewMood();
      renderArcade();
    };
  }

  let HL = null;
  function nextHigher() {
    const a = HL ? HL.b : pick(BOOKS);
    let b = pick(BOOKS);
    let guard = 0;
    while ((b.id === a.id || b.likes === a.likes) && guard++ < 20) b = pick(BOOKS);
    HL = { a, b, streak: HL ? HL.streak : 0, revealed: false };
  }
  function renderHigher(root, back) {
    if (!HL) nextHigher();
    root.innerHTML = `${back}<div class="panel">
        <h2>Tebak Lebih Populer</h2>
        <p class="muted">Streak ${HL.streak} · Terbaik ${S.hlBest || 0}</p>
        <div class="hl-grid">
          <div class="hl-card">${cardHtml(HL.a)}<p class="hl-likes">${HL.a.likes.toLocaleString("id-ID")} suka</p></div>
          <div class="hl-card">${cardHtml(HL.b, "", { hideLikes: !HL.revealed })}<p class="hl-likes">${HL.revealed ? HL.b.likes.toLocaleString("id-ID") + " suka" : "??? suka"}</p></div>
        </div>
        <div class="row2">
          <button class="btn" id="hlMore" type="button">Lebih Banyak</button>
          <button class="btn gold" id="hlLess" type="button">Lebih Sedikit</button>
        </div>
      </div>`;
    bindArcadeBack();
    const guess = (more) => {
      const win = more ? HL.b.likes > HL.a.likes : HL.b.likes < HL.a.likes;
      HL.revealed = true;
      if (win) {
        HL.streak += 1;
        if (HL.streak > (S.hlBest || 0)) S.hlBest = HL.streak;
        addXp(8, "Tebakan tepat");
        const keep = HL.b;
        const streak = HL.streak;
        HL = { a: keep, b: keep, streak, revealed: false };
        nextHigher();
        HL.streak = streak;
      } else {
        toast("Belum tepat. Streak ulang.");
        HL.streak = 0;
        save();
        nextHigher();
      }
      renderArcade();
    };
    $("hlMore").onclick = () => guess(true);
    $("hlLess").onclick = () => guess(false);
  }

  let TIME = { year: 2024 };
  function renderTime(root, back) {
    const years = [...new Set(BOOKS.map((b) => b.year))].sort((a, b) => b - a);
    if (!years.includes(TIME.year)) TIME.year = years[0];
    const yearBooks = BOOKS.filter((b) => b.year === TIME.year).sort((a, b) => b.likes - a.likes);
    const top = yearBooks.slice(0, 10);
    const nostalgia = yearBooks.length ? yearBooks[Math.floor((TIME.year * 17) % yearBooks.length)] : null;
    root.innerHTML = `${back}<div class="panel"><h2>Mesin Waktu Tahun Rilis</h2>
      <div class="row2">
        <select id="yearSel">${years.map((y) => `<option ${y === TIME.year ? "selected" : ""}>${y}</option>`).join("")}</select>
        <button class="btn gold" id="spinYear" type="button">Acak tahun</button>
      </div>
      <p class="muted">${yearBooks.length.toLocaleString("id-ID")} novel tahun ${TIME.year}</p></div>
      <div class="list-head"><h2>Top 10 Terpopuler</h2></div>
      ${top.map((b) => cardHtml(b)).join("")}
      ${nostalgia ? `<div class="panel"><h2>Pilihan nostalgia</h2>${cardHtml(nostalgia)}</div>` : ""}`;
    bindArcadeBack();
    $("yearSel").onchange = (e) => {
      TIME.year = Number(e.target.value);
      renderArcade();
    };
    $("spinYear").onclick = () => {
      TIME.year = pick(years);
      renderArcade();
    };
  }

  function pageBand(pages) {
    if (pages <= 100) return "1-100";
    if (pages <= 200) return "101-200";
    if (pages <= 300) return "201-300";
    return "301+";
  }
  function sharedTags(a, b) {
    const set = new Set((a.tags || []).map((t) => t.toLowerCase()));
    return (b.tags || []).filter((t) => set.has(t.toLowerCase())).length;
  }
  function authorMap() {
    if (authorMap._m) return authorMap._m;
    const map = new Map();
    BOOKS.forEach((b) => {
      if (!map.has(b.author)) map.set(b.author, []);
      map.get(b.author).push(b);
    });
    authorMap._m = map;
    return map;
  }

  const DICE_TILES = [
    "Mulai", "Novel <100", "Aman", "Genre acak", "Peti XP",
    "Trope acak", "Aman", "Novel <100", "Genre acak", "Peti XP",
    "Aman", "Trope acak", "Novel <100", "Genre acak", "Peti XP",
    "Aman", "Trope acak", "Novel <100", "Genre acak", "Finish",
  ];
  let DICE = { roll: 0, picks: [], need: false };
  function diceChallenge(tile) {
    const label = DICE_TILES[tile - 1];
    if (label === "Novel <100") return BOOKS.filter((b) => b.pages < 100);
    if (label === "Genre acak") {
      const g = pick(DATA.genres);
      DICE.note = "Genre: " + g;
      return BOOKS.filter((b) => b.genre === g);
    }
    if (label === "Trope acak") {
      const t = pick(DATA.tags);
      DICE.note = "Trope: " + t;
      return BOOKS.filter((b) => b.tags.includes(t));
    }
    return [];
  }
  function renderDice(root, back) {
    const pos = Math.min(20, Math.max(1, S.dicePos || 1));
    root.innerHTML = `${back}<div class="panel">
        <h2>Dadu Petualangan</h2>
        <p class="muted">Petak ${pos} / 20${DICE.roll ? " · dadu " + DICE.roll : ""}</p>
        <div class="dice-board">${DICE_TILES.map((label, i) => `<div class="dice-tile ${pos === i + 1 ? "on" : ""}"><b>${i + 1}</b><span>${esc(label)}</span></div>`).join("")}</div>
        <button class="btn wide" id="rollDice" type="button" ${pos >= 20 || DICE.need ? "disabled" : ""}>Lempar dadu</button>
        ${pos >= 20 ? `<p><b>Sampai finish!</b> Petualangan selesai.</p><button class="btn gold wide" id="diceReset" type="button">Main lagi</button>` : ""}
      </div>
      ${DICE.need ? `<div class="panel"><h2>Tantangan: ${esc(DICE_TILES[pos - 1])}</h2><p class="muted">${esc(DICE.note || "Pilih 1 novel yang cocok.")}</p>${DICE.picks.map((b) => cardHtml(b, `<button class="mini" data-dice-pick="${b.id}" type="button">Pilih</button>`)).join("")}</div>` : ""}`;
    bindArcadeBack();
    if ($("rollDice")) $("rollDice").onclick = () => {
      const roll = 1 + Math.floor(Math.random() * 6);
      DICE.roll = roll;
      S.dicePos = Math.min(20, pos + roll);
      const label = DICE_TILES[S.dicePos - 1];
      if (label === "Peti XP") addXp(10, "Peti dadu");
      if (["Novel <100", "Genre acak", "Trope acak"].includes(label)) {
        const pool = diceChallenge(S.dicePos);
        DICE.picks = uniquePick(pool.length ? pool : BOOKS, 3);
        DICE.need = true;
      } else {
        DICE.need = false;
        DICE.picks = [];
      }
      if (S.dicePos >= 20) addXp(25, "Finish dadu");
      save();
      renderArcade();
    };
    root.querySelectorAll("[data-dice-pick]").forEach((btn) => {
      btn.onclick = (e) => {
        e.stopPropagation();
        DICE.need = false;
        DICE.picks = [];
        addXp(6, "Tantangan dadu");
        renderArcade();
      };
    });
    if ($("diceReset")) $("diceReset").onclick = () => {
      S.dicePos = 1;
      DICE = { roll: 0, picks: [], need: false };
      save();
      renderArcade();
    };
  }

  let THICK = null;
  function renderThick(root, back) {
    if (!THICK) THICK = { book: pick(BOOKS), streak: 0, answered: false };
    const b = THICK.book;
    root.innerHTML = `${back}<div class="panel">
        <h2>Tebak Tebal Buku</h2>
        <p class="muted">Streak ${THICK.streak} · Terbaik ${S.thickBest || 0}</p>
        <h3>${esc(b.title)}</h3>
        <div class="tags">${tagPills(b)}</div>
        <p class="teaser">${esc(teaser(b.id))}</p>
        <p class="muted">Halaman disembunyikan.</p>
        <div class="chips">${["1-100", "101-200", "201-300", "301+"].map((p) => `<button class="chip" data-thick="${p}" type="button">${p} hal</button>`).join("")}</div>
      </div>`;
    bindArcadeBack();
    root.querySelectorAll("[data-thick]").forEach((btn) => {
      btn.onclick = () => {
        const ok = btn.dataset.thick === pageBand(b.pages);
        if (ok) {
          THICK.streak += 1;
          if (THICK.streak > (S.thickBest || 0)) S.thickBest = THICK.streak;
          addXp(10, "Tebal tepat");
        } else {
          toast("Belum tepat. Buku ini " + b.pages + " hal.");
          THICK.streak = 0;
          save();
        }
        THICK.book = pick(BOOKS);
        renderArcade();
      };
    });
  }

  let DUEL = null;
  async function startDuel() {
    const pair = uniquePick(BOOKS, 2);
    const syns = await Promise.all(pair.map((b) => synopsis(b.id)));
    DUEL = {
      a: pair[0],
      b: pair[1],
      sa: syns[0].replace(/\s+/g, " ").slice(0, 280) + "…",
      sb: syns[1].replace(/\s+/g, " ").slice(0, 280) + "…",
      pick: null,
    };
  }
  function renderDuel(root, back) {
    if (!DUEL) {
      root.innerHTML = `${back}<div class="panel"><h2>Duel Sinopsis</h2><p class="muted">Menyiapkan dua sinopsis…</p></div>`;
      bindArcadeBack();
      startDuel().then(() => {
        if (ui.arcade === "duel") renderArcade();
      });
      return;
    }
    const reveal = DUEL.pick != null;
    root.innerHTML = `${back}<div class="panel"><h2>Duel Sinopsis</h2><p class="muted">Judul dan suka disembunyikan sampai kamu memilih.</p></div>
      <div class="duel-grid">
        <button class="duel-card ${DUEL.pick === "a" ? "on" : ""}" data-duel="a" type="button"><b>${reveal ? esc(DUEL.a.title) : "Sinopsis A"}</b><p>${esc(DUEL.sa)}</p>${reveal ? `<small>${DUEL.a.pages} hal · ${DUEL.a.likes.toLocaleString("id-ID")} suka</small>` : ""}</button>
        <button class="duel-card ${DUEL.pick === "b" ? "on" : ""}" data-duel="b" type="button"><b>${reveal ? esc(DUEL.b.title) : "Sinopsis B"}</b><p>${esc(DUEL.sb)}</p>${reveal ? `<small>${DUEL.b.pages} hal · ${DUEL.b.likes.toLocaleString("id-ID")} suka</small>` : ""}</button>
      </div>
      ${reveal ? `<div class="row2 mt8"><button class="btn" data-open="${DUEL.a.id}" type="button">Buka A</button><button class="btn gold" data-open="${DUEL.b.id}" type="button">Buka B</button></div>
        <button class="btn ghost wide mt8" id="duelAgain" type="button">Duel baru</button>` : ""}`;
    bindArcadeBack();
    root.querySelectorAll("[data-duel]").forEach((btn) => {
      btn.onclick = () => {
        if (DUEL.pick) return;
        DUEL.pick = btn.dataset.duel;
        addXp(8, "Duel sinopsis");
        renderArcade();
      };
    });
    if ($("duelAgain")) $("duelAgain").onclick = () => {
      DUEL = null;
      renderArcade();
    };
  }

  let CHAIN = [];
  function chainNext(seed) {
    return BOOKS.filter((b) => b.id !== seed.id && !CHAIN.some((x) => x.id === b.id) && sharedTags(seed, b) >= 2)
      .sort((a, b) => sharedTags(seed, b) - sharedTags(seed, a) || b.likes - a.likes)
      .slice(0, 12);
  }
  function renderChain(root, back) {
    if (!CHAIN.length) {
      root.innerHTML = `${back}<div class="panel"><h2>Rantai Trope</h2>
        <p class="muted">Mulai dari 1 novel, lalu sambung yang berbagi minimal 2 tag.</p>
        <button class="btn wide" id="chainRand" type="button">Mulai acak</button></div>`;
      bindArcadeBack();
      $("chainRand").onclick = () => {
        CHAIN = [pick(BOOKS)];
        renderArcade();
      };
      return;
    }
    const last = CHAIN[CHAIN.length - 1];
    const next = CHAIN.length >= 10 ? [] : uniquePick(chainNext(last), 3);
    root.innerHTML = `${back}<div class="panel"><h2>Rantai Trope</h2><p class="muted">${CHAIN.length} / 10 buku</p>
        <button class="btn mint wide" id="chainSave" type="button">Simpan rantai ke Ingin Dibaca</button>
        <button class="btn ghost wide mt8" id="chainReset" type="button">Mulai ulang</button></div>
      ${CHAIN.map((b) => cardHtml(b)).join("")}
      ${next.length ? `<div class="list-head"><h2>Berikutnya</h2></div>${next.map((b) => cardHtml(b, `<button class="mini" data-chain="${b.id}" type="button">Sambung</button>`)).join("")}` : `<p class="muted">Rantai penuh atau tidak ada sambungan.</p>`}`;
    bindArcadeBack();
    root.querySelectorAll("[data-chain]").forEach((btn) => {
      btn.onclick = (e) => {
        e.stopPropagation();
        CHAIN.push(book(Number(btn.dataset.chain)));
        renderArcade();
      };
    });
    $("chainSave").onclick = () => {
      CHAIN.forEach((b) => {
        if (!S.want.includes(b.id)) S.want.push(b.id);
      });
      save();
      toast("Rantai disimpan ke Ingin Dibaca");
    };
    $("chainReset").onclick = () => {
      CHAIN = [];
      renderArcade();
    };
  }

  let AUTHOR = { q: "", name: "" };
  function renderAuthors(root, back) {
    const map = authorMap();
    if (AUTHOR.name && map.has(AUTHOR.name)) {
      const list = map.get(AUTHOR.name).slice().sort((a, b) => b.likes - a.likes);
      const likes = list.reduce((n, b) => n + b.likes, 0);
      const readN = list.filter((b) => S.read.includes(b.id)).length;
      const pct = Math.round((readN / list.length) * 100);
      root.innerHTML = `${back}<button class="mini" id="authorBack" type="button">Daftar penulis</button>
        <div class="panel"><h2>${esc(AUTHOR.name)}</h2>
        <p class="muted">${list.length} karya · ${likes.toLocaleString("id-ID")} suka</p>
        <p><b>Penggemar Setia</b> · ${readN}/${list.length} sudah dibaca</p>
        <div class="xp"><i style="width:${pct}%"></i></div></div>
        ${list.map((b) => cardHtml(b)).join("")}`;
      bindArcadeBack();
      $("authorBack").onclick = () => {
        AUTHOR.name = "";
        renderArcade();
      };
      return;
    }
    const q = AUTHOR.q.trim().toLowerCase();
    const rows = [...map.entries()]
      .map(([name, list]) => ({ name, n: list.length, likes: list.reduce((s, b) => s + b.likes, 0) }))
      .filter((r) => !q || r.name.toLowerCase().includes(q))
      .sort((a, b) => b.n - a.n || b.likes - a.likes)
      .slice(0, 30);
    root.innerHTML = `${back}<div class="panel"><h2>Koleksi Penulis</h2>
      <input class="search" id="authorQ" placeholder="Cari penulis" value="${esc(AUTHOR.q)}">
      <p class="muted">Penulis paling produktif</p></div>
      ${rows.map((r) => `<button class="author-row" data-author="${esc(r.name)}" type="button"><b>${esc(r.name)}</b><span>${r.n} novel · ${r.likes.toLocaleString("id-ID")} suka</span></button>`).join("")}`;
    bindArcadeBack();
    $("authorQ").oninput = (e) => {
      AUTHOR.q = e.target.value;
      renderArcade();
      $("authorQ").focus();
      $("authorQ").setSelectionRange(AUTHOR.q.length, AUTHOR.q.length);
    };
    root.querySelectorAll("[data-author]").forEach((btn) => {
      btn.onclick = () => {
        AUTHOR.name = btn.dataset.author;
        renderArcade();
      };
    });
  }

  function renderKolase(root, back) {
    if (!Array.isArray(S.kolase)) S.kolase = [];
    const slots = Array.from({ length: 9 }, (_, i) => (S.kolase[i] != null ? book(S.kolase[i]) : null));
    const q = (ui.kolaseQ || "").trim().toLowerCase();
    const hits = q ? BOOKS.filter((b) => hay(b).includes(q)).slice(0, 8) : [];
    root.innerHTML = `${back}<div class="panel"><h2>Kolase 3×3 Favorit</h2>
      <input class="search" id="kolaseQ" placeholder="Cari novel untuk kolase" value="${esc(ui.kolaseQ || "")}">
      <div class="chips">
        <button class="chip" id="kolaseRead" type="button">Dari Sudah Dibaca</button>
        <button class="chip" id="kolaseWant" type="button">Dari Ingin Dibaca</button>
        <button class="chip" id="kolasePop" type="button">Isi cepat populer</button>
      </div>
      <div class="kolase-hits">${hits.map((b) => `<button class="chip" data-kolase-add="${b.id}" type="button">${esc(b.title)}</button>`).join("")}</div>
    </div>
    <div class="kolase-grid">${slots
      .map(
        (b, i) => `<button class="kolase-cell" data-kolase-slot="${i}" type="button">${
          b
            ? `<b>${esc(b.title)}</b><span>${esc(b.author)}</span><i>${esc(b.genre || "Novel")}</i>`
            : `<b>${i + 1}</b><span>Kosong</span>`
        }</button>`
      )
      .join("")}</div>
    <button class="btn gold wide" id="dlKolase" type="button">Unduh Kolase 3×3 (PNG)</button>`;
    bindArcadeBack();
    $("kolaseQ").oninput = (e) => {
      ui.kolaseQ = e.target.value;
      renderArcade();
      $("kolaseQ").focus();
      $("kolaseQ").setSelectionRange(ui.kolaseQ.length, ui.kolaseQ.length);
    };
    const fill = (ids) => {
      S.kolase = ids.filter((id) => book(id)).slice(0, 9);
      save();
      renderArcade();
    };
    $("kolaseRead").onclick = () => fill(S.read);
    $("kolaseWant").onclick = () => fill(S.want);
    $("kolasePop").onclick = () => fill(BOOKS.slice(0, 9).map((b) => b.id));
    root.querySelectorAll("[data-kolase-add]").forEach((btn) => {
      btn.onclick = () => {
        const id = Number(btn.dataset.kolaseAdd);
        if (S.kolase.includes(id)) return toast("Novel itu sudah ada di kolase");
        if (S.kolase.length >= 9) return toast("Kolase sudah penuh");
        S.kolase.push(id);
        save();
        renderArcade();
      };
    });
    root.querySelectorAll("[data-kolase-slot]").forEach((btn) => {
      btn.onclick = () => {
        const i = Number(btn.dataset.kolaseSlot);
        if (S.kolase[i] == null) return;
        S.kolase.splice(i, 1);
        save();
        renderArcade();
      };
    });
    $("dlKolase").onclick = () => {
      const c = document.createElement("canvas");
      c.width = 1080;
      c.height = 1200;
      const ctx = c.getContext("2d");
      ctx.fillStyle = "#E6EEF1";
      ctx.fillRect(0, 0, 1080, 1200);
      ctx.fillStyle = "#236B55";
      ctx.fillRect(0, 0, 1080, 120);
      ctx.fillStyle = "#fff";
      ctx.font = "bold 40px sans-serif";
      ctx.fillText("Kolase 3×3 Favorit", 40, 75);
      slots.forEach((b, i) => {
        const col = i % 3;
        const row = Math.floor(i / 3);
        const x = 40 + col * 340;
        const y = 160 + row * 330;
        ctx.fillStyle = i % 3 === 0 ? "#E1F2EC" : i % 3 === 1 ? "#E6EFF3" : "#F3EFE4";
        ctx.fillRect(x, y, 320, 310);
        ctx.fillStyle = "#242B2D";
        ctx.font = "bold 22px sans-serif";
        wrapText(ctx, b ? b.title : "Kosong", x + 16, y + 50, 288, 28);
        if (b) {
          ctx.font = "18px sans-serif";
          ctx.fillText(b.author, x + 16, y + 180);
          ctx.fillStyle = "#236B55";
          ctx.fillText(b.genre || "Novel", x + 16, y + 220);
        }
      });
      downloadCanvas(c, "kolase-3x3-52shuku.png");
    };
  }

  let THREAD = null;
  function startThread() {
    const tags = DATA.tags.filter((t) => BOOKS.filter((b) => b.tags.includes(t)).length >= 8);
    const answer = pick(tags.length ? tags : DATA.tags);
    const pool = BOOKS.filter((b) => b.tags.includes(answer));
    const novels = uniquePick(pool, 4);
    const wrong = shuffle(DATA.tags.filter((t) => t !== answer)).slice(0, 3);
    THREAD = {
      answer,
      novels,
      opts: shuffle([answer, ...wrong]),
      streak: THREAD ? THREAD.streak : 0,
      done: false,
    };
  }
  function renderThread(root, back) {
    if (!THREAD) startThread();
    root.innerHTML = `${back}<div class="panel"><h2>Tebak Benang Merah</h2>
      <p class="muted">Streak ${THREAD.streak} · Terbaik ${S.threadBest || 0}</p>
      <p>4 novel ini punya 1 tema yang sama. Tebak temanya.</p></div>
      ${THREAD.novels.map((b) => cardHtml(b)).join("")}
      <div class="stack">${THREAD.opts.map((t) => `<button class="btn ghost wide" data-thread="${esc(t)}" type="button">${esc(t)}</button>`).join("")}</div>`;
    bindArcadeBack();
    root.querySelectorAll("[data-thread]").forEach((btn) => {
      btn.onclick = () => {
        if (THREAD.done) return;
        THREAD.done = true;
        if (btn.dataset.thread === THREAD.answer) {
          THREAD.streak += 1;
          if (THREAD.streak > (S.threadBest || 0)) S.threadBest = THREAD.streak;
          addXp(12, "Benang merah tepat");
        } else {
          toast("Belum tepat. Temanya " + THREAD.answer);
          THREAD.streak = 0;
          save();
        }
        startThread();
        renderArcade();
      };
    });
  }

  function wrappedStats() {
    const ids = [...new Set([...S.want, ...S.read, ...S.album])];
    const sample = ids.length === 0;
    const list = (sample ? BOOKS.slice(0, 40) : ids.map((id) => book(id)).filter(Boolean));
    const count = (arr) => {
      const m = {};
      arr.forEach((x) => {
        if (!x) return;
        m[x] = (m[x] || 0) + 1;
      });
      return Object.entries(m).sort((a, b) => b[1] - a[1]);
    };
    const genres = count(list.map((b) => b.genre)).slice(0, 3);
    const tags = count(list.flatMap((b) => b.tags || [])).slice(0, 5);
    const pages = count(list.map((b) => pageBand(b.pages))).slice(0, 1);
    const authors = count(list.map((b) => b.author)).slice(0, 1);
    return { sample, n: list.length, genres, tags, pages, authors };
  }
  function renderWrapped(root, back) {
    const w = wrappedStats();
    root.innerHTML = `${back}<div class="panel game-panel"><div class="game-banner tarot-banner"><span class="banner-ico">★</span><div><h2>Wrapped Selera Bacaanmu</h2><p>${
      w.sample ? "Mode contoh karena rakmu masih kosong." : w.n + " novel dari rak dan gacha."
    }</p></div></div>
      <div class="wrap-block"><b>Top 3 genre</b>${w.genres.map((g) => `<span class="tag lead">${esc(g[0])} · ${g[1]}</span>`).join("")}</div>
      <div class="wrap-block"><b>Top 5 tag</b><div class="tags">${w.tags.map((g) => `<span class="tag">${esc(g[0])} · ${g[1]}</span>`).join("")}</div></div>
      <div class="wrap-block"><b>Panjang favorit</b><span class="tag lead">${esc((w.pages[0] && w.pages[0][0]) || "-")} hal</span></div>
      <div class="wrap-block"><b>Penulis teratas</b><span class="tag">${esc((w.authors[0] && w.authors[0][0]) || "-")}</span></div>
      <button class="btn gold wide" id="dlWrapped" type="button">Unduh Kartu Wrapped (PNG)</button>
    </div>`;
    bindArcadeBack();
    $("dlWrapped").onclick = () => {
      const c = document.createElement("canvas");
      c.width = 900;
      c.height = 1200;
      const ctx = c.getContext("2d");
      ctx.fillStyle = "#E6EEF1";
      ctx.fillRect(0, 0, 900, 1200);
      ctx.fillStyle = "#32505C";
      ctx.fillRect(0, 0, 900, 160);
      ctx.fillStyle = "#fff";
      ctx.font = "bold 40px sans-serif";
      ctx.fillText("Wrapped Selera Bacaanmu", 40, 95);
      ctx.fillStyle = "#242B2D";
      ctx.font = "26px sans-serif";
      const lines = [
        w.sample ? "Mode contoh" : w.n + " novel",
        "Genre: " + w.genres.map((g) => g[0]).join(", "),
        "Tag: " + w.tags.map((g) => g[0]).join(", "),
        "Panjang: " + ((w.pages[0] && w.pages[0][0]) || "-") + " hal",
        "Penulis: " + ((w.authors[0] && w.authors[0][0]) || "-"),
      ];
      lines.forEach((line, i) => wrapText(ctx, line, 40, 230 + i * 80, 820, 32));
      downloadCanvas(c, "wrapped-selera-52shuku.png");
    };
  }

  function popularBook() {
    let best = BOOKS[0];
    for (const b of BOOKS) if (!best || b.likes > best.likes) best = b;
    return best;
  }
  function similarityScore(a, b) {
    if (!a || !b || a.id === b.id) return 0;
    let score = 0;
    if (a.genre && b.genre && a.genre === b.genre) score += 32;
    const aTags = a._tagSet || new Set((a.tags || []).map((t) => String(t).toLowerCase()));
    let sharedTags = 0;
    for (const t of b.tags || []) if (aTags.has(String(t).toLowerCase())) sharedTags += 1;
    score += Math.round(40 * Math.min(1, sharedTags / Math.max((a.tags || []).length, 1)));
    const aShelves = a._shelfSet || new Set(a.shelves || []);
    let sharedShelves = 0;
    for (const s of b.shelves || []) if (aShelves.has(s)) sharedShelves += 1;
    score += Math.round(18 * Math.min(1, sharedShelves / Math.max((a.shelves || []).length, 1)));
    const diff = Math.abs((a.pages || 0) - (b.pages || 0));
    if (diff <= 40) score += 10;
    else if (diff <= 90) score += 7;
    else if (diff <= 160) score += 4;
    else if (diff <= 250) score += 2;
    return Math.max(1, Math.min(99, score));
  }
  function matchPct(raw) {
    return Math.min(99, Math.max(72, Math.round(50 + raw * 0.6)));
  }
  function sharedOrbitTag(a, b) {
    const aTags = a._tagSet || new Set((a.tags || []).map((t) => String(t).toLowerCase()));
    const hit = (b.tags || []).find((t) => aTags.has(String(t).toLowerCase()));
    if (hit) return hit;
    if (a.genre && a.genre === b.genre) return a.genre;
    const aShelves = a._shelfSet || new Set(a.shelves || []);
    const si = (b.shelves || []).find((s) => aShelves.has(s));
    if (si != null && DATA.shelves[si]) return DATA.shelves[si][0];
    return "Mirip";
  }
  function orbitNeighbors(center, visited) {
    const skip = new Set(visited);
    skip.add(center.id);
    const ranked = [];
    for (const b of BOOKS) {
      if (skip.has(b.id)) continue;
      ranked.push({
        id: b.id,
        score: matchPct(similarityScore(center, b)),
        raw: similarityScore(center, b),
        likes: b.likes,
        tag: sharedOrbitTag(center, b),
      });
    }
    ranked.sort((x, y) => y.raw - x.raw || y.likes - x.likes);
    return ranked.slice(0, 6);
  }

  let ORBIT = null;
  function bootOrbit(id, opts = {}) {
    const b = book(id) || popularBook();
    if (!b) return;
    if (!ORBIT || opts.resetTrail) {
      ORBIT = { centerId: b.id, trail: [b.id], sats: [], pick: 0 };
    } else if (ORBIT.centerId !== b.id) {
      ORBIT.trail.push(b.id);
      if (ORBIT.trail.length > 12) ORBIT.trail = ORBIT.trail.slice(-12);
      ORBIT.centerId = b.id;
      ORBIT.pick = 0;
    }
    ORBIT.sats = orbitNeighbors(b, ORBIT.trail);
    if (opts.award) addXp(10, opts.why || "Lompat orbit");
  }
  function renderOrbit(root, back) {
    if (!ORBIT) bootOrbit(popularBook().id, { resetTrail: true });
    const center = book(ORBIT.centerId) || popularBook();
    if (!center) {
      root.innerHTML = `${back}<p class="muted">Katalog belum siap.</p>`;
      bindArcadeBack();
      return;
    }
    if (!ORBIT.sats.length) ORBIT.sats = orbitNeighbors(center, ORBIT.trail);
    const q = (ui.orbitQ || "").trim().toLowerCase();
    const hits = q ? BOOKS.filter((b) => hay(b).includes(q)).slice(0, 6) : [];
    const shelfIds = ui.orbitShelf === "read" ? S.read : ui.orbitShelf === "want" ? S.want : [];
    const shelfBooks = shelfIds.map((id) => book(id)).filter(Boolean).slice(0, 8);
    const chosen = ORBIT.sats[ORBIT.pick] || ORBIT.sats[0];
    const pickBook = chosen ? book(chosen.id) : null;
    const wantCenter = S.want.includes(center.id);
    root.innerHTML = `${back}<div class="panel game-panel">
      <div class="game-banner orbit-banner"><span class="banner-ico">◎</span><div><h2>Orbit Kemiripan Novel</h2><p>Radar Semesta 52shuku · 6 novel paling mirip</p></div></div>
      <input class="search" id="orbitQ" placeholder="Cari novel untuk jadi pusat" value="${esc(ui.orbitQ || "")}">
      <div class="chips">
        <button class="chip" id="orbitRand" type="button">Acak Pusat</button>
        <button class="chip ${ui.orbitShelf === "read" ? "on" : ""}" id="orbitRead" type="button">Sudah Dibaca</button>
        <button class="chip ${ui.orbitShelf === "want" ? "on" : ""}" id="orbitWant" type="button">Ingin Dibaca</button>
      </div>
      <div class="orbit-hits">${hits.map((b) => `<button class="chip" data-orbit-start="${b.id}" type="button">${esc(b.title)}</button>`).join("")}</div>
      ${
        ui.orbitShelf
          ? `<div class="orbit-hits">${
              shelfBooks.length
                ? shelfBooks.map((b) => `<button class="chip" data-orbit-start="${b.id}" type="button">${esc(b.title)}</button>`).join("")
                : `<p class="muted">Rak ini masih kosong.</p>`
            }</div>`
          : ""
      }
    </div>
    <div class="orbit-stage" id="orbitStage">
      <svg class="orbit-rings" viewBox="0 0 360 368" aria-hidden="true">
        <circle cx="180" cy="184" r="64"></circle>
        <circle cx="180" cy="184" r="108"></circle>
        <circle cx="180" cy="184" r="148"></circle>
        <circle class="orbit-sweep" cx="180" cy="184" r="108"></circle>
      </svg>
      <div class="orbit-center">
        <span class="orbit-kicker">Planet Pusat</span>
        <b>${esc(center.title)}</b>
        <small>${esc(center.author)} · ${center.pages} hal</small>
        <i class="tag lead">${esc(center.genre || "Novel")}</i>
        <div class="orbit-center-acts">
          <button class="mini" data-open="${center.id}" type="button">Sinopsis Lengkap</button>
          <button class="mini want ${wantCenter ? "on-want" : ""}" data-want="${center.id}" type="button">♥ Ingin Dibaca</button>
        </div>
      </div>
      ${ORBIT.sats
        .map((sat, i) => {
          const b = book(sat.id);
          if (!b) return "";
          const want = S.want.includes(b.id);
          return `<article class="orbit-sat sat-${i} ${ORBIT.pick === i ? "on" : ""}">
            <button class="orbit-sat-main" data-orbit-jump="${b.id}" type="button">
              <span class="orbit-score">${sat.score}% cocok</span>
              <b>${esc(b.title)}</b>
              <i class="tag">${esc(sat.tag)}</i>
            </button>
            <button class="orbit-syn" data-open="${b.id}" type="button" aria-label="Sinopsis ${esc(b.title)}">Sinopsis</button>
          </article>`;
        })
        .join("")}
    </div>
    ${
      pickBook
        ? `<div class="panel orbit-dock">
      <p class="muted">Ketuk satelit untuk Lompat Orbit · ${chosen.score}% cocok</p>
      <b>${esc(pickBook.title)}</b>
      <div class="orbit-dock-acts">
        <button class="btn mint wide" id="orbitJump" type="button">Jadikan Pusat (Lompat Orbit)</button>
        <div class="orbit-dock-row">
          <button class="btn sky" data-open="${pickBook.id}" type="button">Sinopsis Lengkap</button>
          <button class="mini want ${S.want.includes(pickBook.id) ? "on-want" : ""}" data-want="${pickBook.id}" type="button">♥ Ingin Dibaca</button>
        </div>
      </div>
    </div>`
        : ""
    }
    <div class="panel orbit-trail-panel">
      <b>Jejak Orbit</b>
      <div class="orbit-trail">${ORBIT.trail
        .map((id, i) => {
          const b = book(id);
          return `<button class="chip ${i === ORBIT.trail.length - 1 ? "on" : ""}" data-orbit-trail="${i}" type="button">${esc(b ? b.title : "Novel")}</button>`;
        })
        .join('<span class="orbit-arrow">→</span>')}</div>
    </div>`;
    bindArcadeBack();
    $("orbitQ").oninput = (e) => {
      ui.orbitQ = e.target.value;
      renderArcade();
      $("orbitQ").focus();
      $("orbitQ").setSelectionRange(ui.orbitQ.length, ui.orbitQ.length);
    };
    $("orbitRand").onclick = () => {
      ui.orbitShelf = "";
      ui.orbitQ = "";
      let next = pick(BOOKS);
      let guard = 0;
      while (next && next.id === center.id && guard++ < 12) next = pick(BOOKS);
      bootOrbit(next.id, { resetTrail: true });
      renderArcade();
    };
    $("orbitRead").onclick = () => {
      ui.orbitShelf = ui.orbitShelf === "read" ? "" : "read";
      renderArcade();
    };
    $("orbitWant").onclick = () => {
      ui.orbitShelf = ui.orbitShelf === "want" ? "" : "want";
      renderArcade();
    };
    root.querySelectorAll("[data-orbit-start]").forEach((btn) => {
      btn.onclick = () => {
        ui.orbitQ = "";
        ui.orbitShelf = "";
        bootOrbit(Number(btn.dataset.orbitStart), { resetTrail: true });
        renderArcade();
      };
    });
    const jumpTo = (id) => {
      bootOrbit(id, { award: true, why: "Lompat orbit" });
      renderArcade();
      window.scrollTo(0, 0);
    };
    root.querySelectorAll("[data-orbit-jump]").forEach((btn) => {
      btn.onclick = (e) => {
        e.stopPropagation();
        jumpTo(Number(btn.dataset.orbitJump));
      };
    });
    root.querySelectorAll(".orbit-syn").forEach((btn) => {
      btn.onclick = (e) => {
        e.stopPropagation();
        openNovel(Number(btn.dataset.open));
      };
    });
    if ($("orbitJump") && pickBook) $("orbitJump").onclick = () => jumpTo(pickBook.id);
    root.querySelectorAll("[data-orbit-trail]").forEach((btn) => {
      btn.onclick = () => {
        const idx = Number(btn.dataset.orbitTrail);
        const id = ORBIT.trail[idx];
        ORBIT.trail = ORBIT.trail.slice(0, idx + 1);
        ORBIT.centerId = id;
        ORBIT.pick = 0;
        ORBIT.sats = orbitNeighbors(book(id), ORBIT.trail);
        renderArcade();
      };
    });
  }

  function capsuleTier(b) {
    if (!b) return "teal";
    if (b.likes >= 17500) return "gold";
    if (b.likes >= 7000) return "coral";
    return "teal";
  }
  function tierLabel(tier) {
    if (tier === "gold") return "Pasir · Super populer";
    if (tier === "coral") return "Biru kabut · Populer";
    return "Mint · Hidden gem";
  }
  function pickByTier(tier) {
    let pool = BOOKS.filter((b) => capsuleTier(b) === tier);
    if (!pool.length) pool = BOOKS;
    return pick(pool);
  }
  function booksMatching(keys, n) {
    const need = (keys || []).map((k) => String(k || "").toLowerCase()).filter(Boolean);
    const scored = BOOKS.map((b) => {
      const h = hay(b);
      let s = 0;
      need.forEach((k) => {
        if (h.includes(k)) s += 1;
      });
      return { b, s };
    }).sort((a, c) => c.s - a.s || c.b.likes - a.b.likes);
    const hits = scored.filter((x) => x.s > 0);
    return (hits.length ? hits : scored).slice(0, n).map((x) => x.b);
  }
  function prizeCard(b, note) {
    if (!b) return "";
    const tier = capsuleTier(b);
    const want = S.want.includes(b.id);
    return `<article class="prize-card tier-${tier}" data-open="${b.id}">
      <span class="prize-tier">${tierLabel(tier)}</span>
      <h3>${esc(b.title)}</h3>
      <p class="muted">${esc(b.author)} · ${b.pages} hal · ♥ ${fmtLikes(b.likes)}</p>
      ${note ? `<p class="prize-note">${esc(note)}</p>` : ""}
      <div class="tags">${tagPills(b)}</div>
      <div class="acts">
        <button class="mini" data-open="${b.id}" type="button">Sinopsis</button>
        <button class="mini want ${want ? "on-want" : ""}" data-want="${b.id}" type="button">♥ Simpan</button>
      </div>
    </article>`;
  }
  function visualBanner(title, sub) {
    return `<div class="game-banner visual-banner"><span class="banner-ico">★</span><div><h2>${title}</h2><p>${sub}</p></div></div>`;
  }

  let CLAW = null;
  function bootClaw() {
    const tiers = ["gold", "coral", "teal", "coral", "gold", "teal", "coral", "teal", "gold", "coral", "teal", "coral"];
    CLAW = {
      pos: 1,
      busy: false,
      phase: "idle",
      caps: shuffle(tiers).map((tier, i) => ({ id: i, tier, gone: false })),
      prize: null,
    };
  }
  function renderClaw(root, back) {
    if (!CLAW) bootClaw();
    const left = 14 + CLAW.pos * 24;
    root.innerHTML = `${back}<div class="panel game-panel">${visualBanner("Mesin Capit Novel", "Geser capit, lalu tekan Capit!")}
      <div class="claw-cab" id="clawCab">
        <div class="claw-glass">
          <div class="claw-rail">
            <div class="claw-rig ${CLAW.phase}" id="clawRig" style="left:${left}%">
              <i class="claw-cable"></i>
              <b class="claw-hand"></b>
              ${CLAW.phase === "lift" || CLAW.phase === "open" ? `<span class="claw-held tier-${(CLAW.prize && capsuleTier(CLAW.prize)) || "teal"}"></span>` : ""}
            </div>
          </div>
          <div class="claw-pit">${CLAW.caps
            .map((c, i) => `<button class="capsule tier-${c.tier} ${c.gone ? "gone" : ""}" data-claw-pos="${i % 4}" type="button" aria-label="Kapsul ${c.tier}"></button>`)
            .join("")}</div>
        </div>
        <div class="claw-controls">
          <button class="btn ghost" id="clawLeft" type="button">◀ Kiri</button>
          <button class="btn gold" id="clawDrop" type="button">Capit!</button>
          <button class="btn ghost" id="clawRight" type="button">Kanan ▶</button>
        </div>
      </div>
      <div id="clawPrize">${CLAW.prize && CLAW.phase === "open" ? prizeCard(CLAW.prize, "Kapsul terbuka!") : `<p class="muted">Warna kapsul: pasir super populer, biru kabut populer, mint hidden gem.</p>`}</div>
    </div>`;
    bindArcadeBack();
    $("clawLeft").onclick = () => {
      if (CLAW.busy) return;
      CLAW.pos = Math.max(0, CLAW.pos - 1);
      renderArcade();
    };
    $("clawRight").onclick = () => {
      if (CLAW.busy) return;
      CLAW.pos = Math.min(3, CLAW.pos + 1);
      renderArcade();
    };
    root.querySelectorAll("[data-claw-pos]").forEach((btn) => {
      btn.onclick = () => {
        if (CLAW.busy) return;
        CLAW.pos = Number(btn.dataset.clawPos);
        renderArcade();
      };
    });
    $("clawDrop").onclick = () => {
      if (CLAW.busy) return;
      const lane = CLAW.caps.filter((c, i) => !c.gone && i % 4 === CLAW.pos);
      const cap = lane[0] || CLAW.caps.find((c) => !c.gone) || { tier: "teal", id: -1 };
      if (cap.id >= 0) cap.gone = true;
      CLAW.busy = true;
      CLAW.phase = "drop";
      CLAW.prize = pickByTier(cap.tier);
      renderArcade();
      const t1 = setTimeout(() => {
        CLAW.phase = "lift";
        renderArcade();
      }, 520);
      const t2 = setTimeout(() => {
        CLAW.phase = "open";
        CLAW.busy = false;
        addXp(8, "Capit novel");
        if (CLAW.caps.every((c) => c.gone)) bootClawKeepPrize();
        renderArcade();
      }, 1100);
      onVisualStop(() => {
        clearTimeout(t1);
        clearTimeout(t2);
      });
    };
  }
  function bootClawKeepPrize() {
    const prize = CLAW.prize;
    bootClaw();
    CLAW.prize = prize;
    CLAW.phase = "open";
  }

  let SCRATCH = null;
  function bootScratch() {
    SCRATCH = { book: pick(BOOKS), revealed: false, awarded: false };
  }
  function renderScratch(root, back) {
    if (!SCRATCH) bootScratch();
    const b = SCRATCH.book;
    root.innerHTML = `${back}<div class="panel game-panel">${visualBanner("Kartu Gosok Kejutan", "Gosok lapisan pasir sampai novel muncul")}
      <div class="scratch-wrap">
        <div class="scratch-under">${SCRATCH.revealed ? prizeCard(b) : `<div class="scratch-placeholder">Hadiah novel 52shuku</div>`}</div>
        <canvas id="scratchCanvas" width="366" height="210" ${SCRATCH.revealed ? "hidden" : ""}></canvas>
      </div>
      <div class="row2">
        <button class="btn gold" id="scratchAll" type="button">Buka Semua</button>
        <button class="btn mint" id="scratchNew" type="button">Kartu Baru</button>
      </div>
    </div>`;
    bindArcadeBack();
    $("scratchNew").onclick = () => {
      bootScratch();
      renderArcade();
    };
    const reveal = () => {
      if (SCRATCH.revealed) return;
      SCRATCH.revealed = true;
      if (!SCRATCH.awarded) {
        SCRATCH.awarded = true;
        addXp(8, "Kartu gosok");
      }
      renderArcade();
    };
    $("scratchAll").onclick = reveal;
    if (SCRATCH.revealed) return;
    const canvas = $("scratchCanvas");
    const ctx = canvas.getContext("2d");
    const paint = () => {
      const g = ctx.createLinearGradient(0, 0, 366, 210);
      g.addColorStop(0, "#E4D7B8");
      g.addColorStop(0.35, "#B8A378");
      g.addColorStop(0.7, "#CDB892");
      g.addColorStop(1, "#9A8660");
      ctx.globalCompositeOperation = "source-over";
      ctx.fillStyle = g;
      ctx.fillRect(0, 0, 366, 210);
      ctx.fillStyle = "rgba(255,255,255,.28)";
      ctx.fillRect(0, 0, 366, 36);
      ctx.fillStyle = "#3F3522";
      ctx.font = "bold 22px sans-serif";
      ctx.textAlign = "center";
      ctx.fillText("Gosok di sini", 183, 110);
    };
    paint();
    let drawing = false;
    const scratched = () => {
      const data = ctx.getImageData(0, 0, 366, 210).data;
      let clear = 0;
      let total = 0;
      for (let i = 3; i < data.length; i += 16) {
        total += 1;
        if (data[i] < 40) clear += 1;
      }
      return clear / total;
    };
    const pos = (e) => {
      const r = canvas.getBoundingClientRect();
      return {
        x: ((e.clientX - r.left) / r.width) * 366,
        y: ((e.clientY - r.top) / r.height) * 210,
      };
    };
    const dab = (e) => {
      const p = pos(e);
      ctx.globalCompositeOperation = "destination-out";
      ctx.beginPath();
      ctx.arc(p.x, p.y, 18, 0, Math.PI * 2);
      ctx.fill();
    };
    canvas.onpointerdown = (e) => {
      e.preventDefault();
      drawing = true;
      canvas.setPointerCapture(e.pointerId);
      dab(e);
    };
    canvas.onpointermove = (e) => {
      if (!drawing) return;
      e.preventDefault();
      dab(e);
      if (scratched() >= 0.55) reveal();
    };
    canvas.addEventListener("touchmove", (e) => e.preventDefault(), { passive: false });
    canvas.onpointerup = () => {
      drawing = false;
      if (scratched() >= 0.55) reveal();
    };
  }

  const SLOT_GENRES = ["Modern", "Dunia Hiburan", "Transmigrasi", "Kampus", "Kultivasi & Xianxia", "Istana & Kerajaan", "ABO", "CEO & Dunia Kerja"];
  const SLOT_TROPES = ["Romantis Manis", "Masuk ke Novel", "Kuno / Kerajaan", "Dunia Hiburan", "Balas Dendam", "Transmigrasi", "CEO / Dunia Kerja", "Sekolah / Kampus"];
  const SLOT_PAGES = ["1-100", "101-200", "201-300", "301+"];
  let SLOT = null;
  function bootSlot() {
    SLOT = { spinning: false, genre: SLOT_GENRES[0], trope: SLOT_TROPES[0], pages: SLOT_PAGES[1], hits: [] };
  }
  function slotPool(genre, trope, band) {
    let pool = BOOKS.filter((b) => (b.genre === genre || hay(b).includes(genre.toLowerCase())) && hay(b).includes(trope.toLowerCase()) && pageBand(b.pages) === band);
    if (!pool.length) pool = BOOKS.filter((b) => hay(b).includes(trope.toLowerCase()) && pageBand(b.pages) === band);
    if (!pool.length) pool = BOOKS.filter((b) => hay(b).includes(genre.toLowerCase()) || hay(b).includes(trope.toLowerCase()));
    if (!pool.length) pool = BOOKS.slice();
    return pool;
  }
  function renderSlot(root, back) {
    if (!SLOT) bootSlot();
    root.innerHTML = `${back}<div class="panel game-panel">${visualBanner("Mesin Slot Trope", "Genre × Trope × Tebal Halaman")}
      <div class="slot-machine">
        <div class="slot-reels">
          <div class="slot-reel" id="reelGenre"><span>${esc(SLOT.genre)}</span></div>
          <div class="slot-reel" id="reelTrope"><span>${esc(SLOT.trope)}</span></div>
          <div class="slot-reel" id="reelPages"><span>${esc(SLOT.pages)} hal</span></div>
        </div>
        <button class="btn coral wide" id="slotSpin" type="button" ${SLOT.spinning ? "disabled" : ""}>Tarik Tuas / Putar!</button>
      </div>
      <div id="slotHits">${SLOT.hits.map((b) => prizeCard(b, "Jackpot cocok")).join("") || `<p class="muted">Putar untuk mencari novel yang cocok. Hasil tidak pernah kosong.</p>`}</div>
    </div>`;
    bindArcadeBack();
    $("slotSpin").onclick = () => {
      if (SLOT.spinning) return;
      SLOT.spinning = true;
      SLOT.hits = [];
      renderArcade();
      const reels = [
        [$("reelGenre"), SLOT_GENRES],
        [$("reelTrope"), SLOT_TROPES],
        [$("reelPages"), SLOT_PAGES],
      ];
      const timers = [];
      reels.forEach((pair, idx) => {
        const [el, list] = pair;
        let n = 0;
        const iv = setInterval(() => {
          n += 1;
          el.querySelector("span").textContent = list[n % list.length] + (idx === 2 ? " hal" : "");
          el.classList.add("spin");
        }, 70);
        timers.push(iv);
        const stop = setTimeout(() => {
          clearInterval(iv);
          const val = pick(list);
          if (idx === 0) SLOT.genre = val;
          if (idx === 1) SLOT.trope = val;
          if (idx === 2) SLOT.pages = val;
          el.querySelector("span").textContent = val + (idx === 2 ? " hal" : "");
          el.classList.remove("spin");
          if (idx === 2) {
            SLOT.hits = uniquePick(slotPool(SLOT.genre, SLOT.trope, SLOT.pages), 3);
            SLOT.spinning = false;
            addXp(8, "Slot trope");
            renderArcade();
          }
        }, 700 + idx * 380);
        timers.push(stop);
      });
      onVisualStop(() => timers.forEach((id) => {
        clearInterval(id);
        clearTimeout(id);
      }));
    };
  }

  const PATH_STEPS = [
    ["Latar Dunia", [["Modern", ["modern"]], ["Istana", ["istana", "kerajaan", "kuno"]], ["Kultivasi", ["kultivasi", "xianxia"]], ["Hiburan", ["hiburan", "idol"]], ["Misteri", ["misteri", "detektif"]]]],
    ["Tipe Pasangan", [["Manis", ["manis", "romantis"]], ["Tangguh", ["tangguh", "sama-sama kuat"]], ["Kampus", ["kampus", "sekolah"]], ["CEO", ["ceo"]], ["Anggun", ["anggun", "dewasa"]]]],
    ["Nuansa Konflik", [["Balas dendam", ["balas dendam", "dendam"]], ["Kontrak", ["kontrak"]], ["Transmigrasi", ["transmigrasi", "masuk ke novel"]], ["Reborn", ["reborn", "terlahir kembali"]], ["Salah paham", ["salah paham", "cemburu"]]]],
    ["Panjang Cerita", [["Pendek", ["1-100"]], ["Sedang", ["101-200"]], ["Panjang", ["201-300"]], ["Epik", ["301+"]]]],
  ];
  let PATH = null;
  function bootPath() {
    PATH = { step: 0, trail: [], hits: [] };
  }
  function renderPath(root, back) {
    if (!PATH) bootPath();
    const step = PATH_STEPS[PATH.step];
    root.innerHTML = `${back}<div class="panel game-panel">${visualBanner("Peta Pilih Jalan", "4 langkah menuju 3 novel cocok")}
      <div class="path-map">${PATH_STEPS.map((st, i) => `<div class="path-node ${i < PATH.step ? "done" : ""} ${i === PATH.step ? "on" : ""}"><b>${i + 1}</b><span>${st[0]}</span>${PATH.trail[i] ? `<em>${esc(PATH.trail[i][0])}</em>` : ""}</div>`).join('<i class="path-link"></i>')}</div>
      ${
        PATH.step < 4
          ? `<p class="muted">Langkah ${PATH.step + 1}: ${step[0]}</p><div class="path-opts">${step[1].map((opt) => `<button class="btn ghost" data-path="${esc(opt[0])}" type="button">${esc(opt[0])}</button>`).join("")}</div>`
          : `<p class="muted">Perjalanan selesai. 3 novel paling cocok:</p>${PATH.hits.map((b) => prizeCard(b)).join("")}<button class="btn gold wide" id="pathAgain" type="button">Ulangi Perjalanan</button>`
      }
    </div>`;
    bindArcadeBack();
    root.querySelectorAll("[data-path]").forEach((btn) => {
      btn.onclick = () => {
        const opt = PATH_STEPS[PATH.step][1].find((x) => x[0] === btn.dataset.path);
        PATH.trail.push(opt);
        PATH.step += 1;
        if (PATH.step >= 4) {
          const keys = PATH.trail.slice(0, 3).flatMap((x) => x[1]);
          const band = PATH.trail[3][1][0];
          let pool = booksMatching(keys, 24).filter((b) => pageBand(b.pages) === band);
          if (pool.length < 3) pool = booksMatching(keys, 12);
          if (pool.length < 3) pool = BOOKS.slice(0, 12);
          PATH.hits = uniquePick(pool, 3);
          addXp(12, "Pilih jalan");
        }
        renderArcade();
      };
    });
    if ($("pathAgain")) $("pathAgain").onclick = () => {
      bootPath();
      renderArcade();
    };
  }

  let MEM = null;
  function bootMem() {
    const novels = uniquePick(BOOKS, 6);
    const cards = shuffle(novels.flatMap((b) => [
      { key: b.id, face: "novel", id: b.id },
      { key: b.id, face: "trope", id: b.id },
    ]));
    MEM = { cards, open: [], matched: [], moves: 0, lock: false, done: false };
  }
  function renderMemory(root, back) {
    if (!MEM) bootMem();
    root.innerHTML = `${back}<div class="panel game-panel">${visualBanner("Cocokkan Kartu Memori", "Cari 6 pasang novel dan tropenya")}
      <p class="muted">Langkah ${MEM.moves} · Cocok ${MEM.matched.length}/6</p>
      <div class="mem-grid">${MEM.cards
        .map((c, i) => {
          const b = book(c.id);
          const up = MEM.open.includes(i) || MEM.matched.includes(c.key);
          const label = c.face === "novel" ? b.title : (b.tags[0] || b.genre || "Trope");
          return `<button class="mem-card ${up ? "up" : ""} ${MEM.matched.includes(c.key) ? "got" : ""}" data-mem="${i}" type="button">
            ${up ? `<i>${c.face === "novel" ? "▣" : "✦"}</i><b>${esc(label)}</b>` : `<span>?</span>`}
          </button>`;
        })
        .join("")}</div>
      ${MEM.done ? `<p class="prize-note">Papan selesai! Ketuk novel yang cocok untuk sinopsis.</p>` : ""}
      <button class="btn mint wide" id="memNew" type="button">Papan Baru</button>
    </div>`;
    bindArcadeBack();
    $("memNew").onclick = () => {
      bootMem();
      renderArcade();
    };
    root.querySelectorAll("[data-mem]").forEach((btn) => {
      btn.onclick = () => {
        const i = Number(btn.dataset.mem);
        const card = MEM.cards[i];
        if (MEM.lock || MEM.matched.includes(card.key) || MEM.open.includes(i)) {
          if (MEM.matched.includes(card.key)) openNovel(card.id);
          return;
        }
        MEM.open.push(i);
        if (MEM.open.length < 2) {
          renderArcade();
          return;
        }
        MEM.moves += 1;
        const [a, b] = MEM.open;
        if (MEM.cards[a].key === MEM.cards[b].key) {
          MEM.matched.push(MEM.cards[a].key);
          MEM.open = [];
          if (MEM.matched.length === 6) {
            MEM.done = true;
            addXp(15, "Memori cocok");
          }
          renderArcade();
          return;
        }
        MEM.lock = true;
        renderArcade();
        const t = setTimeout(() => {
          MEM.open = [];
          MEM.lock = false;
          if (ui.arcade === "memory") renderArcade();
        }, 700);
        onVisualStop(() => clearTimeout(t));
      };
    });
  }

  const PLINKO_SLOTS = [
    ["Modern", ["modern"]],
    ["Kultivasi", ["kultivasi", "xianxia"]],
    ["Misteri", ["misteri", "detektif"]],
    ["Istana", ["istana", "kerajaan", "kuno"]],
    ["Hidden Gem", []],
  ];
  let PLINKO = null;
  function renderPlinko(root, back) {
    if (!PLINKO) PLINKO = { prize: null, slot: "", busy: false };
    root.innerHTML = `${back}<div class="panel game-panel">${visualBanner("Papan Plinko Novel", "Jatuhkan koin ke 5 slot hadiah")}
      <div class="plinko-lanes">${PLINKO_SLOTS.map((s, i) => `<button class="chip" data-plinko-lane="${i}" type="button">Lajur ${i + 1}</button>`).join("")}</div>
      <canvas id="plinkoCanvas" width="366" height="280"></canvas>
      <button class="btn gold wide" id="plinkoDrop" type="button">Jatuhkan Koin</button>
      <div id="plinkoPrize">${PLINKO.prize ? prizeCard(PLINKO.prize, "Slot " + PLINKO.slot) : `<p class="muted">Koin pasir memantul di pasak lalu masuk slot.</p>`}</div>
    </div>`;
    bindArcadeBack();
    const canvas = $("plinkoCanvas");
    const ctx = canvas.getContext("2d");
    const pegs = [];
    for (let row = 0; row < 7; row++) {
      const cols = row + 3;
      for (let col = 0; col < cols; col++) {
        pegs.push({ x: 183 + (col - (cols - 1) / 2) * 36, y: 36 + row * 28 });
      }
    }
    const draw = (coin) => paintPlinko(ctx, pegs, coin);
    draw(null);
    const drop = (lane) => {
      if (PLINKO.busy) return;
      PLINKO.busy = true;
      const coin = { x: 70 + lane * 56, y: 12, vx: 0, vy: 1.4 };
      let raf = 0;
      const started = performance.now();
      const tick = () => {
        coin.vy += 0.18;
        coin.x += coin.vx;
        coin.y += coin.vy;
        pegs.forEach((p) => {
          const dx = coin.x - p.x;
          const dy = coin.y - p.y;
          const d = Math.hypot(dx, dy);
          if (d < 12 && d > 0) {
            const nx = dx / d;
            const ny = dy / d;
            coin.x = p.x + nx * 12;
            coin.y = p.y + ny * 12;
            coin.vx = nx * 1.8 + (Math.random() - 0.5);
            coin.vy = Math.abs(ny) * 1.6 + 0.6;
          }
        });
        if (coin.x < 12) coin.x = 12;
        if (coin.x > 354) coin.x = 354;
        draw(coin);
        if (coin.y < 246 && performance.now() - started < 2200) {
          raf = requestAnimationFrame(tick);
          return;
        }
        const slot = Math.max(0, Math.min(4, Math.floor(coin.x / 73)));
        const spec = PLINKO_SLOTS[slot];
        PLINKO.slot = spec[0];
        const pool = spec[1].length ? booksMatching(spec[1], 8) : [];
        PLINKO.prize = pool.length ? pick(pool) : pickByTier("teal");
        if (!PLINKO.prize) PLINKO.prize = pick(BOOKS);
        PLINKO.busy = false;
        addXp(8, "Plinko novel");
        renderArcade();
      };
      raf = requestAnimationFrame(tick);
      onVisualStop(() => cancelAnimationFrame(raf));
    };
    $("plinkoDrop").onclick = () => drop(Math.floor(Math.random() * 5));
    root.querySelectorAll("[data-plinko-lane]").forEach((btn) => {
      btn.onclick = () => drop(Number(btn.dataset.plinkoLane));
    });
  }

  let PINATA = null;
  function bootPinata() {
    PINATA = { taps: 0, open: false, shake: false, prizes: [] };
  }
  function renderPinata(root, back) {
    if (!PINATA) bootPinata();
    const pct = Math.min(100, (PINATA.taps / 5) * 100);
    root.innerHTML = `${back}<div class="panel game-panel">${visualBanner("Pecahkan Piñata Buku", "Ketuk 5 kali, piñata pecah, 5 novel jatuh")}
      <div class="pinata-field stage-3d">
        <i class="pinata-shadow"></i>
        <i class="pinata-string"></i>
        <button class="pinata ${PINATA.shake ? "shake" : ""} ${PINATA.open ? "burst" : ""} crack-${Math.min(5, PINATA.taps)}" id="pinataTap" type="button" aria-label="Ketuk piñata">
          <span class="pinata-body"></span>
          <span class="pinata-fringe"></span>
        </button>
      </div>
      <div class="pinata-progress" aria-label="Kemajuan piñata"><i style="width:${pct}%"></i></div>
      <p class="muted pinata-count">${PINATA.taps}/5</p>
      ${
        PINATA.open
          ? `${PINATA.prizes.map((b) => prizeCard(b, "Hadiah piñata")).join("")}<button class="btn gold wide" id="pinataAgain" type="button">Piñata Baru</button>`
          : `<button class="btn coral wide" id="pinataBtn" type="button">Pukul Piñata</button>`
      }
    </div>`;
    bindArcadeBack();
    const hit = () => {
      if (PINATA.open) return;
      PINATA.taps += 1;
      PINATA.shake = true;
      if (PINATA.taps >= 5) {
        PINATA.open = true;
        PINATA.prizes = uniquePick(BOOKS, 5);
        addXp(12, "Piñata buku");
        celebrate();
      }
      renderArcade();
      const t = setTimeout(() => {
        if (!PINATA) return;
        PINATA.shake = false;
        const el = $("pinataTap");
        if (el) el.classList.remove("shake");
      }, 280);
      onVisualStop(() => clearTimeout(t));
    };
    $("pinataTap").onclick = hit;
    if ($("pinataBtn")) $("pinataBtn").onclick = hit;
    if ($("pinataAgain")) {
      $("pinataAgain").onclick = () => {
        bootPinata();
        renderArcade();
      };
    }
  }

  const BALLOON_TROPES = ["Romantis Manis", "Masuk ke Novel", "Kuno / Kerajaan", "Dunia Hiburan", "Balas Dendam", "Transmigrasi", "ABO", "Kampus"];
  let BALLOON = null;
  function bootBalloon() {
    BALLOON = {
      items: shuffle(BALLOON_TROPES).slice(0, 6).map((trope, i) => ({
        trope,
        color: ["teal", "coral", "gold"][i % 3],
        left: 6 + (i % 3) * 31,
        delay: i * 0.35,
        popped: false,
      })),
      prize: null,
      note: "",
    };
  }
  function renderBalloon(root, back) {
    if (!BALLOON) bootBalloon();
    root.innerHTML = `${back}<div class="panel game-panel">${visualBanner("Pecahkan Balon Trope", "Ketuk balon untuk menjatuhkan novel")}
      <div class="balloon-field" id="balloonField">${BALLOON.items
        .map(
          (b, i) => `<button class="balloon ${b.color} ${b.popped ? "pop" : ""}" data-balloon="${i}" type="button" style="left:${b.left}%;animation-delay:${b.delay}s">${esc(b.trope)}</button>`
        )
        .join("")}</div>
      <button class="btn ghost wide" id="balloonNew" type="button">Balon Baru</button>
      <div id="balloonPrize">${BALLOON.prize ? prizeCard(BALLOON.prize, BALLOON.note) : `<p class="muted">Setiap balon membawa 1 trope dari katalog 52shuku.</p>`}</div>
    </div>`;
    bindArcadeBack();
    $("balloonNew").onclick = () => {
      bootBalloon();
      renderArcade();
    };
    root.querySelectorAll("[data-balloon]").forEach((btn) => {
      btn.onclick = () => {
        const i = Number(btn.dataset.balloon);
        const item = BALLOON.items[i];
        if (!item || item.popped) return;
        item.popped = true;
        BALLOON.prize = booksMatching([item.trope], 10)[0] || pick(BOOKS);
        BALLOON.note = "Trope " + item.trope;
        addXp(6, "Balon trope");
        renderArcade();
      };
    });
  }

  let CATCH = null;
  function bootCatch() {
    CATCH = { running: false, left: 20, basket: 50, items: [], haul: [], score: 0, done: false };
  }
  function renderCatch(root, back) {
    if (!CATCH) bootCatch();
    root.innerHTML = `${back}<div class="panel game-panel">${visualBanner("Tangkap Buku Jatuh", "Geser keranjang selama 20 detik")}
      <p class="muted" id="catchHud">Waktu ${CATCH.left}s · Tertangkap ${CATCH.haul.length}</p>
      <div class="catch-field" id="catchField">
        <div class="catch-basket" id="catchBasket" style="left:${CATCH.basket}%"></div>
      </div>
      <div class="row2">
        <button class="btn ghost" id="catchLeft" type="button">◀ Kiri</button>
        <button class="btn ghost" id="catchRight" type="button">Kanan ▶</button>
      </div>
      <button class="btn coral wide" id="catchStart" type="button">${CATCH.done ? "Main Lagi" : "Mulai 20 Detik"}</button>
      <div id="catchHaul">${
        CATCH.done
          ? CATCH.haul.map((b) => prizeCard(b, "Hasil tangkapan")).join("") || `<p class="muted">Belum ada buku tertangkap.</p>`
          : ""
      }</div>
    </div>`;
    bindArcadeBack();
    const move = (dir) => {
      CATCH.basket = Math.max(12, Math.min(88, CATCH.basket + dir * 12));
      if ($("catchBasket")) $("catchBasket").style.left = CATCH.basket + "%";
    };
    $("catchLeft").onclick = () => move(-1);
    $("catchRight").onclick = () => move(1);
    const field = $("catchField");
    field.onpointerdown = (e) => {
      const r = field.getBoundingClientRect();
      CATCH.basket = Math.max(12, Math.min(88, ((e.clientX - r.left) / r.width) * 100));
      $("catchBasket").style.left = CATCH.basket + "%";
    };
    $("catchStart").onclick = () => {
      bootCatch();
      CATCH.running = true;
      renderArcade();
    };
    if (CATCH.running) startCatchLoop();
  }
  let CATCH_RAF = 0;
  function startCatchLoop() {
    const field = $("catchField");
    if (!field || !CATCH || !CATCH.running || CATCH_RAF) return;
    let last = performance.now();
    let spawn = 0;
    let raf = 0;
    const tick = (now) => {
      if (!CATCH || !CATCH.running || ui.arcade !== "catch") return;
      const dt = Math.min(0.05, (now - last) / 1000);
      last = now;
      CATCH.left = Math.max(0, CATCH.left - dt);
      spawn += dt;
      if (spawn > 0.55) {
        spawn = 0;
        const zzz = Math.random() < 0.18;
        CATCH.items.push({
          x: 10 + Math.random() * 80,
          y: -8,
          zzz,
          book: zzz ? null : pick(BOOKS),
        });
      }
      CATCH.items.forEach((it) => {
        it.y += 38 * dt;
      });
      CATCH.items = CATCH.items.filter((it) => {
        if (it.y > 86 && Math.abs(it.x - CATCH.basket) < 14) {
          if (!it.zzz && it.book && !CATCH.haul.some((b) => b.id === it.book.id)) CATCH.haul.push(it.book);
          return false;
        }
        return it.y < 108;
      });
      field.querySelectorAll(".fall-item").forEach((el) => el.remove());
      CATCH.items.forEach((it) => {
        const el = document.createElement("span");
        el.className = "fall-item" + (it.zzz ? " zzz" : "");
        el.style.left = it.x + "%";
        el.style.top = it.y + "%";
        el.textContent = it.zzz ? "Zzz" : "▣";
        field.appendChild(el);
      });
      if ($("catchHud")) $("catchHud").textContent = `Waktu ${Math.ceil(CATCH.left)}s · Tertangkap ${CATCH.haul.length}`;
      if ($("catchBasket")) $("catchBasket").style.left = CATCH.basket + "%";
      if (CATCH.left <= 0) {
        CATCH.running = false;
        CATCH.done = true;
        addXp(Math.min(20, 6 + CATCH.haul.length * 2), "Tangkap buku");
        CATCH_RAF = 0;
        renderArcade();
        return;
      }
      raf = requestAnimationFrame(tick);
      CATCH_RAF = raf;
    };
    raf = requestAnimationFrame(tick);
    CATCH_RAF = raf;
    onVisualStop(() => {
      if (CATCH) CATCH.running = false;
      cancelAnimationFrame(raf);
      CATCH_RAF = 0;
    });
  }

  let GASHA = null;
  function bootGasha() {
    GASHA = { spinning: false, open: false, prize: null, trope: "" };
  }
  function renderGasha(root, back) {
    if (!GASHA) bootGasha();
    const balls = Array.from({ length: 12 }, (_, i) => ["teal", "coral", "gold"][i % 3]);
    root.innerHTML = `${back}<div class="panel game-panel">${visualBanner("Mesin Gashapon Putar Kenop", "Putar kenop, kapsul jatuh, lalu terbuka")}
      <div class="gasha">
        <div class="gasha-globe">${balls.map((c) => `<i class="gasha-ball ${c}"></i>`).join("")}</div>
        <button class="gasha-knob ${GASHA.spinning ? "spin" : ""}" id="gashaKnob" type="button">Putar<br>Kenop</button>
        <div class="gasha-chute">
          <span class="gasha-cap ${GASHA.spinning ? "roll" : ""} ${GASHA.open ? "crack" : ""} tier-${GASHA.prize ? capsuleTier(GASHA.prize) : "gold"}"></span>
        </div>
      </div>
      <div id="gashaPrize">${GASHA.open && GASHA.prize ? prizeCard(GASHA.prize, "Stiker trope: " + GASHA.trope) : `<p class="muted">Kapsul berisi novel acak plus stiker trope.</p>`}</div>
    </div>`;
    bindArcadeBack();
    $("gashaKnob").onclick = () => {
      if (GASHA.spinning) return;
      GASHA.spinning = true;
      GASHA.open = false;
      GASHA.prize = pick(BOOKS);
      GASHA.trope = (GASHA.prize.tags && GASHA.prize.tags[0]) || GASHA.prize.genre || "Novel";
      renderArcade();
      const t = setTimeout(() => {
        GASHA.spinning = false;
        GASHA.open = true;
        addXp(8, "Gashapon novel");
        renderArcade();
      }, 1100);
      onVisualStop(() => clearTimeout(t));
    };
  }


  const COOKIE_FORTUNES = [
    "Hari ini novel yang pelan-pelan justru paling nempel.",
    "Kalau kalimat pertamanya bikin penasaran, itu sudah cukup jadi tanda.",
    "Simpan dulu yang belum sempat. Nanti dia menunggu di rak.",
    "Coba rak yang jarang kamu buka. Hidden gem sering diam di situ.",
    "Satu bab manis hari ini sudah cukup kalau badan lagi capek.",
    "Jangan dipaksa angst kalau mood-mu lagi minta yang hangat.",
    "Novel pendek bisa jadi pintu ke cerita yang lebih panjang.",
    "Kalau ragu, buka sinopsisnya dulu. Judulnya menyusul.",
  ];
  let COOKIE = null;
  function bootCookie() {
    COOKIE = { taps: 0, open: false, shake: false, msg: pick(COOKIE_FORTUNES), book: pick(BOOKS) };
  }
  function renderCookie(root, back) {
    if (!COOKIE) bootCookie();
    const stage = COOKIE.open ? 3 : COOKIE.taps;
    root.innerHTML = `${back}<div class="panel game-panel">${visualBanner("Kue Keberuntungan", "Ketuk kue 3 kali sampai terbuka")}
      <button class="cookie-stage ${COOKIE.shake ? "shake" : ""} stage-${stage}" id="cookieTap" type="button" aria-label="Ketuk kue keberuntungan">
        <span class="cookie-half left"></span>
        <span class="cookie-half right"></span>
        <span class="cookie-crack"></span>
      </button>
      <p class="muted cookie-hint">${COOKIE.open ? "Kue terbuka!" : "Ketukan " + COOKIE.taps + " / 3"}</p>
      ${
        COOKIE.open
          ? `<div class="fortune-slip"><b>Kertas ramalan</b><p>${esc(COOKIE.msg)}</p></div>${prizeCard(COOKIE.book, "Novel dari kue keberuntungan")}<button class="btn gold wide" id="cookieAgain" type="button">Buka Kue Lain</button>`
          : `<button class="btn gold wide" id="cookieTapBtn" type="button">Ketuk Kue</button>`
      }
    </div>`;
    bindArcadeBack();
    const tap = () => {
      if (COOKIE.open) return;
      COOKIE.taps += 1;
      COOKIE.shake = true;
      if (COOKIE.taps >= 3) {
        COOKIE.open = true;
        addXp(8, "Kue keberuntungan");
      }
      renderArcade();
      const t = setTimeout(() => {
        if (!COOKIE) return;
        COOKIE.shake = false;
        const stageEl = $("cookieTap");
        if (stageEl) stageEl.classList.remove("shake");
      }, 280);
      onVisualStop(() => clearTimeout(t));
    };
    $("cookieTap").onclick = tap;
    if ($("cookieTapBtn")) $("cookieTapBtn").onclick = tap;
    if ($("cookieAgain")) {
      $("cookieAgain").onclick = () => {
        bootCookie();
        renderArcade();
      };
    }
  }

  let STACK = null;
  let STACK_RAF = 0;
  function bootStack() {
    STACK = {
      running: false,
      done: false,
      floors: [{ left: 10, width: 80, color: "teal", book: null }],
      cur: { left: 0, width: 80, dir: 1, color: "coral" },
      haul: [],
    };
  }
  function stackColor(n) {
    return ["teal", "coral", "gold"][n % 3];
  }
  function renderStack(root, back) {
    if (!STACK) bootStack();
    const best = S.stackBest || 0;
    root.innerHTML = `${back}<div class="panel game-panel">${visualBanner("Susun Menara Buku", "Ketuk Tumpuk saat buku sejajar")}
      <p class="muted" id="stackHud">Tinggi ${Math.max(0, STACK.floors.length - 1)} · Rekor ${best}</p>
      <div class="stack-field" id="stackField">
        ${STACK.floors
          .map(
            (f, i) => `<i class="stack-block ${f.color}" style="left:${f.left}%;width:${f.width}%;bottom:${8 + i * 18}px"></i>`
          )
          .join("")}
        ${STACK.running ? `<i class="stack-block moving ${STACK.cur.color}" id="stackMoving" style="left:${STACK.cur.left}%;width:${STACK.cur.width}%;bottom:${8 + STACK.floors.length * 18}px"></i>` : ""}
      </div>
      <button class="btn coral wide" id="stackDrop" type="button">${STACK.done ? "Main Lagi" : STACK.running ? "Tumpuk!" : "Mulai Menara"}</button>
      <div id="stackHaul">${
        STACK.haul.length
          ? STACK.haul.map((b) => prizeCard(b, "Lantai menara")).join("")
          : `<p class="muted">Setiap tumpukan yang pas langsung menambah 1 novel 52shuku.</p>`
      }</div>
    </div>`;
    bindArcadeBack();
    $("stackDrop").onclick = () => {
      if (STACK.done || !STACK.running) {
        bootStack();
        STACK.running = true;
        renderArcade();
        return;
      }
      dropStack();
    };
    if (STACK.running) startStackLoop();
  }
  function dropStack() {
    if (!STACK || !STACK.running) return;
    const top = STACK.floors[STACK.floors.length - 1];
    const left = Math.max(STACK.cur.left, top.left);
    const right = Math.min(STACK.cur.left + STACK.cur.width, top.left + top.width);
    const overlap = right - left;
    if (overlap < 4) {
      STACK.running = false;
      STACK.done = true;
      const height = Math.max(0, STACK.floors.length - 1);
      if (height > (S.stackBest || 0)) S.stackBest = height;
      addXp(Math.min(20, 6 + height * 2), "Menara buku");
      save();
      renderArcade();
      return;
    }
    const bookPick = pick(BOOKS);
    STACK.floors.push({ left, width: overlap, color: STACK.cur.color, book: bookPick });
    STACK.haul.push(bookPick);
    if (STACK.floors.length >= 12) {
      STACK.running = false;
      STACK.done = true;
      const height = STACK.floors.length - 1;
      if (height > (S.stackBest || 0)) S.stackBest = height;
      addXp(Math.min(20, 6 + height * 2), "Menara buku");
      save();
      renderArcade();
      return;
    }
    STACK.cur = { left: 0, width: overlap, dir: 1, color: stackColor(STACK.floors.length) };
    renderArcade();
  }
  function startStackLoop() {
    if (!STACK || !STACK.running || STACK_RAF) return;
    let last = performance.now();
    const tick = (now) => {
      if (!STACK || !STACK.running || ui.arcade !== "stack") {
        STACK_RAF = 0;
        return;
      }
      const dt = Math.min(0.05, (now - last) / 1000);
      last = now;
      const speed = 16 + STACK.floors.length * 1.1;
      STACK.cur.left += STACK.cur.dir * speed * dt;
      if (STACK.cur.left <= 0) {
        STACK.cur.left = 0;
        STACK.cur.dir = 1;
      }
      if (STACK.cur.left + STACK.cur.width >= 100) {
        STACK.cur.left = 100 - STACK.cur.width;
        STACK.cur.dir = -1;
      }
      const el = $("stackMoving");
      if (el) el.style.left = STACK.cur.left + "%";
      STACK_RAF = requestAnimationFrame(tick);
    };
    STACK_RAF = requestAnimationFrame(tick);
    onVisualStop(() => {
      if (STACK) STACK.running = false;
      cancelAnimationFrame(STACK_RAF);
      STACK_RAF = 0;
    });
  }

  let WHACK = null;
  let WHACK_TIMER = 0;
  function bootWhack() {
    WHACK = { running: false, done: false, left: 20, holes: Array(9).fill(null), haul: [] };
  }
  function renderWhack(root, back) {
    if (!WHACK) bootWhack();
    root.innerHTML = `${back}<div class="panel game-panel">${visualBanner("Pukul Buku Muncul", "Ketuk buku mint atau pasir selama 20 detik")}
      <p class="muted" id="whackHud">Waktu ${Math.ceil(WHACK.left)}s · Tertangkap ${WHACK.haul.length}</p>
      <div class="whack-grid">${WHACK.holes
        .map((h, i) => `<button class="whack-hole ${h ? h.color : ""}" data-whack="${i}" type="button">${h ? "▣" : ""}</button>`)
        .join("")}</div>
      <button class="btn coral wide" id="whackStart" type="button">${WHACK.done ? "Main Lagi" : WHACK.running ? "Sedang Main" : "Mulai 20 Detik"}</button>
      <div id="whackHaul">${
        WHACK.haul.length
          ? WHACK.haul.map((b) => prizeCard(b, "Buku tertangkap")).join("")
          : `<p class="muted">Buku yang dipukul langsung masuk daftar hasil.</p>`
      }</div>
    </div>`;
    bindArcadeBack();
    $("whackStart").onclick = () => {
      if (WHACK.running) return;
      bootWhack();
      WHACK.running = true;
      renderArcade();
      startWhackLoop();
    };
    root.querySelectorAll("[data-whack]").forEach((btn) => {
      btn.onclick = () => {
        const i = Number(btn.dataset.whack);
        const hole = WHACK.holes[i];
        if (!WHACK.running || !hole) return;
        if (hole.color !== "coral" && !WHACK.haul.some((b) => b.id === hole.book.id)) WHACK.haul.push(hole.book);
        WHACK.holes[i] = null;
        renderArcade();
      };
    });
    if (WHACK.running) startWhackLoop();
  }
  function startWhackLoop() {
    if (!WHACK || !WHACK.running || WHACK_TIMER) return;
    let spawn = 0;
    let last = performance.now();
    const tick = (now) => {
      if (!WHACK || !WHACK.running || ui.arcade !== "whack") {
        WHACK_TIMER = 0;
        return;
      }
      const dt = Math.min(0.05, (now - last) / 1000);
      last = now;
      WHACK.left = Math.max(0, WHACK.left - dt);
      spawn += dt;
      WHACK.holes = WHACK.holes.map((h) => {
        if (!h) return null;
        h.life -= dt;
        return h.life > 0 ? h : null;
      });
      if (spawn > 0.7) {
        spawn = 0;
        const empty = WHACK.holes.map((h, i) => (h ? -1 : i)).filter((i) => i >= 0);
        if (empty.length) {
          const i = pick(empty);
          WHACK.holes[i] = {
            book: pick(BOOKS),
            color: pick(["teal", "gold", "coral"]),
            life: 1.6,
          };
        }
      }
      if ($("whackHud")) $("whackHud").textContent = `Waktu ${Math.ceil(WHACK.left)}s · Tertangkap ${WHACK.haul.length}`;
      document.querySelectorAll("[data-whack]").forEach((btn) => {
        const h = WHACK.holes[Number(btn.dataset.whack)];
        btn.className = "whack-hole " + (h ? h.color : "");
        btn.textContent = h ? "▣" : "";
      });
      if (WHACK.left <= 0) {
        WHACK.running = false;
        WHACK.done = true;
        WHACK_TIMER = 0;
        addXp(Math.min(20, 6 + WHACK.haul.length * 2), "Pukul buku");
        renderArcade();
        return;
      }
      WHACK_TIMER = requestAnimationFrame(tick);
    };
    WHACK_TIMER = requestAnimationFrame(tick);
    onVisualStop(() => {
      if (WHACK) WHACK.running = false;
      cancelAnimationFrame(WHACK_TIMER);
      WHACK_TIMER = 0;
    });
  }

  const RACE_GENRES = [
    ["Modern", ["modern"]],
    ["Kultivasi", ["kultivasi", "xianxia"]],
    ["Istana", ["istana", "kerajaan", "kuno"]],
    ["Misteri", ["misteri", "detektif"]],
  ];
  let RACE = null;
  let RACE_RAF = 0;
  function bootRace() {
    RACE = { pick: "", running: false, done: false, pos: [0, 0, 0, 0], winner: -1, prizes: [] };
  }
  function topGenreBooks(keys, n) {
    const pool = BOOKS.filter((b) => keys.some((k) => hay(b).includes(k))).sort((a, b) => b.likes - a.likes);
    return (pool.length ? pool : BOOKS).slice(0, n);
  }
  function renderRace(root, back) {
    if (!RACE) bootRace();
    root.innerHTML = `${back}<div class="panel game-panel">${visualBanner("Balap 4 Genre", "Pilih jagoanmu, lalu tonton sampai garis akhir")}
      <div class="race-picks">${RACE_GENRES.map((g, i) => `<button class="chip ${RACE.pick === g[0] ? "on" : ""}" data-race="${i}" type="button">${g[0]}</button>`).join("")}</div>
      <div class="race-tracks">${RACE_GENRES.map((g, i) => `<div class="race-lane"><b>${g[0]}</b><i class="race-car ${["teal", "coral", "gold", "teal"][i]}" style="left:${RACE.pos[i]}%"></i></div>`).join("")}</div>
      <button class="btn gold wide" id="raceStart" type="button" ${!RACE.pick || RACE.running ? "disabled" : ""}>${RACE.done ? "Balap Lagi" : "Mulai Balapan"}</button>
      <div id="raceOut">${
        RACE.done
          ? `<p class="prize-note">Pemenang: ${esc(RACE_GENRES[RACE.winner][0])}${RACE.pick === RACE_GENRES[RACE.winner][0] ? " · Tebakanmu tepat!" : ""}</p>${RACE.prizes.map((b) => prizeCard(b, "Novel genre juara")).join("")}`
          : `<p class="muted">3 novel teratas dari genre pemenang akan muncul di garis akhir.</p>`
      }</div>
    </div>`;
    bindArcadeBack();
    root.querySelectorAll("[data-race]").forEach((btn) => {
      btn.onclick = () => {
        if (RACE.running) return;
        RACE.pick = RACE_GENRES[Number(btn.dataset.race)][0];
        renderArcade();
      };
    });
    $("raceStart").onclick = () => {
      if (!RACE.pick || RACE.running) return;
      if (RACE.done) bootRaceKeepPick();
      RACE.running = true;
      RACE.done = false;
      RACE.pos = [0, 0, 0, 0];
      renderArcade();
      startRaceLoop();
    };
    if (RACE.running) startRaceLoop();
  }
  function bootRaceKeepPick() {
    const pickName = RACE.pick;
    bootRace();
    RACE.pick = pickName;
  }
  function startRaceLoop() {
    if (!RACE || !RACE.running || RACE_RAF) return;
    const tick = () => {
      if (!RACE || !RACE.running || ui.arcade !== "race") {
        RACE_RAF = 0;
        return;
      }
      RACE.pos = RACE.pos.map((p) => Math.min(100, p + 0.7 + Math.random() * 1.4));
      document.querySelectorAll(".race-car").forEach((el, i) => {
        el.style.left = RACE.pos[i] + "%";
      });
      const win = RACE.pos.findIndex((p) => p >= 100);
      if (win >= 0) {
        RACE.running = false;
        RACE.done = true;
        RACE.winner = win;
        RACE.prizes = topGenreBooks(RACE_GENRES[win][1], 3);
        const bonus = RACE.pick === RACE_GENRES[win][0];
        addXp(bonus ? 16 : 8, bonus ? "Balap genre tepat" : "Balap genre");
        RACE_RAF = 0;
        renderArcade();
        return;
      }
      RACE_RAF = requestAnimationFrame(tick);
    };
    RACE_RAF = requestAnimationFrame(tick);
    onVisualStop(() => {
      if (RACE) RACE.running = false;
      cancelAnimationFrame(RACE_RAF);
      RACE_RAF = 0;
    });
  }

  let PINBALL = null;
  let PINBALL_RAF = 0;
  function bootPinball() {
    PINBALL = { busy: false, score: 0, prize: null };
  }
  function renderPinball(root, back) {
    if (!PINBALL) bootPinball();
    root.innerHTML = `${back}<div class="panel game-panel">${visualBanner("Pinball Mini Novel", "Tarik, tembak, pantulkan bola ke slot hadiah")}
      <canvas id="pinballCanvas" width="366" height="280"></canvas>
      <p class="muted" id="pinballHud">Skor ${PINBALL.score}</p>
      <button class="btn coral wide" id="pinballShoot" type="button" ${PINBALL.busy ? "disabled" : ""}>Tarik & Tembak</button>
      <div id="pinballPrize">${PINBALL.prize ? prizeCard(PINBALL.prize, "Hadiah pinball · skor " + PINBALL.score) : `<p class="muted">Bola memantul di bumper mint, biru kabut, dan pasir.</p>`}</div>
    </div>`;
    bindArcadeBack();
    const canvas = $("pinballCanvas");
    const ctx = canvas.getContext("2d");
    const bumpers = [
      { x: 90, y: 90, c: "#49A37F" },
      { x: 183, y: 70, c: "#B8A378" },
      { x: 276, y: 90, c: "#6B8E9B" },
      { x: 130, y: 150, c: "#6B8E9B" },
      { x: 236, y: 150, c: "#49A37F" },
    ];
    const draw = (ball) => paintPinball(ctx, bumpers, ball);
    draw(null);
    $("pinballShoot").onclick = () => {
      if (PINBALL.busy) return;
      PINBALL.busy = true;
      PINBALL.prize = null;
      PINBALL.score = 0;
      renderArcade();
      const ball = { x: 183, y: 250, vx: (Math.random() - 0.5) * 3.2, vy: -6.2 };
      let frames = 0;
      const started = performance.now();
      const tick = () => {
        if (!PINBALL || ui.arcade !== "pinball") {
          PINBALL_RAF = 0;
          return;
        }
        frames += 1;
        ball.vy += 0.22;
        ball.x += ball.vx;
        ball.y += ball.vy;
        if (ball.x < 10 || ball.x > 356) ball.vx *= -1;
        if (ball.y < 10) ball.vy *= -1;
        bumpers.forEach((bp) => {
          const dx = ball.x - bp.x;
          const dy = ball.y - bp.y;
          const d = Math.hypot(dx, dy);
          if (d < 23 && d > 0) {
            ball.vx = (dx / d) * 4.2;
            ball.vy = (dy / d) * 4.2;
            PINBALL.score += 10;
          }
        });
        const live = $("pinballCanvas");
        if (live) paintPinball(live.getContext("2d"), bumpers, ball);
        if ($("pinballHud")) $("pinballHud").textContent = "Skor " + PINBALL.score;
        if (ball.y > 268 || frames > 180 || performance.now() - started > 2400) {
          PINBALL.busy = false;
          PINBALL.prize = pick(BOOKS);
          addXp(8, "Pinball novel");
          PINBALL_RAF = 0;
          renderArcade();
          return;
        }
        PINBALL_RAF = requestAnimationFrame(tick);
      };
      PINBALL_RAF = requestAnimationFrame(tick);
      onVisualStop(() => {
        if (PINBALL) PINBALL.busy = false;
        cancelAnimationFrame(PINBALL_RAF);
        PINBALL_RAF = 0;
      });
    };
  }

  let SAFE = null;
  function bootSafe() {
    SAFE = { secret: 1 + Math.floor(Math.random() * 50), tries: 0, hint: "Tebak angka 1 sampai 50.", open: false, prize: null };
  }
  function renderSafe(root, back) {
    if (!SAFE) bootSafe();
    root.innerHTML = `${back}<div class="panel game-panel">${visualBanner("Buka Brankas Emas", "Tebak angka 1–50, brankas kasih petunjuk")}
      <div class="safe-box ${SAFE.open ? "open" : ""}">🔒</div>
      <p class="safe-hint" id="safeHint">${esc(SAFE.hint)}</p>
      <div class="safe-pad">${[1, 2, 3, 4, 5, 6, 7, 8, 9, 0].map((n) => `<button class="chip" data-safe-digit="${n}" type="button">${n}</button>`).join("")}</div>
      <input class="search" id="safeInput" inputmode="numeric" placeholder="Angka 1–50" ${SAFE.open ? "disabled" : ""}>
      <button class="btn gold wide" id="safeGuess" type="button" ${SAFE.open ? "disabled" : ""}>Coba Buka</button>
      <div id="safePrize">${SAFE.open && SAFE.prize ? prizeCard(SAFE.prize, "Brankas terbuka setelah " + SAFE.tries + " tebakan") : ""}</div>
      ${SAFE.open ? `<button class="btn mint wide" id="safeAgain" type="button">Brankas Baru</button>` : ""}
    </div>`;
    bindArcadeBack();
    let typed = "";
    root.querySelectorAll("[data-safe-digit]").forEach((btn) => {
      btn.onclick = () => {
        if (SAFE.open) return;
        typed = (typed + btn.dataset.safeDigit).slice(0, 2);
        $("safeInput").value = typed;
      };
    });
    $("safeGuess").onclick = () => {
      if (SAFE.open) return;
      const n = Number($("safeInput").value);
      if (!n || n < 1 || n > 50) {
        SAFE.hint = "Masukkan angka 1 sampai 50.";
        $("safeHint").textContent = SAFE.hint;
        return;
      }
      SAFE.tries += 1;
      if (n === SAFE.secret) {
        SAFE.open = true;
        SAFE.hint = "Brankas terbuka!";
        const top = BOOKS.slice().sort((a, b) => b.likes - a.likes).slice(0, 12);
        SAFE.prize = pick(top);
        addXp(12, "Brankas pasir");
        renderArcade();
        return;
      }
      const diff = Math.abs(n - SAFE.secret);
      if (diff <= 3) SAFE.hint = "Dekat!";
      else if (n > SAFE.secret) SAFE.hint = "Terlalu tinggi";
      else SAFE.hint = "Terlalu rendah";
      $("safeHint").textContent = SAFE.hint;
      $("safeInput").value = "";
      typed = "";
    };
    if ($("safeAgain")) {
      $("safeAgain").onclick = () => {
        bootSafe();
        renderArcade();
      };
    }
  }

  const SOUP_INGS = [
    ["Manis", ["manis", "romantis"]],
    ["Angst", ["angst", "tragedi", "sedih"]],
    ["Misteri", ["misteri", "detektif"]],
    ["Kultivasi", ["kultivasi", "xianxia"]],
    ["Komedi", ["komedi", "lucu"]],
    ["Slow Burn", ["slow burn", "pelan"]],
    ["Istana", ["istana", "kerajaan"]],
    ["Hiburan", ["hiburan", "idol"]],
  ];
  let SOUP = null;
  function bootSoup() {
    SOUP = { picks: [], stirring: false, menu: [] };
  }
  function renderSoup(root, back) {
    if (!SOUP) bootSoup();
    root.innerHTML = `${back}<div class="panel game-panel">${visualBanner("Dapur Ramuan Cerita", "Pilih 3 rasa, aduk, lalu sajikan 3 novel")}
      <div class="soup-pot ${SOUP.stirring ? "stir" : ""}" id="soupPot"><span>🍲</span></div>
      <div class="soup-ings">${SOUP_INGS.map((ing) => `<button class="chip ${SOUP.picks.includes(ing[0]) ? "on" : ""}" data-soup="${esc(ing[0])}" type="button">${esc(ing[0])}</button>`).join("")}</div>
      <p class="muted">Dipilih ${SOUP.picks.length}/3</p>
      <button class="btn coral wide" id="soupCook" type="button" ${SOUP.picks.length !== 3 || SOUP.stirring ? "disabled" : ""}>Aduk & Sajikan</button>
      <div id="soupMenu">${SOUP.menu.length ? `<p class="prize-note">Menu Bacaan</p>${SOUP.menu.map((b) => prizeCard(b, "Ramuan " + SOUP.picks.join(" + "))).join("")}` : ""}</div>
    </div>`;
    bindArcadeBack();
    root.querySelectorAll("[data-soup]").forEach((btn) => {
      btn.onclick = () => {
        if (SOUP.stirring) return;
        const name = btn.dataset.soup;
        if (SOUP.picks.includes(name)) SOUP.picks = SOUP.picks.filter((x) => x !== name);
        else if (SOUP.picks.length < 3) SOUP.picks.push(name);
        else toast("Cukup 3 bahan");
        SOUP.menu = [];
        renderArcade();
      };
    });
    $("soupCook").onclick = () => {
      if (SOUP.picks.length !== 3 || SOUP.stirring) return;
      SOUP.stirring = true;
      SOUP.menu = [];
      renderArcade();
      const t = setTimeout(() => {
        const keys = SOUP.picks.flatMap((name) => (SOUP_INGS.find((x) => x[0] === name) || [name, [name.toLowerCase()]])[1]);
        SOUP.menu = booksMatching(keys, 3);
        if (SOUP.menu.length < 3) {
          const extra = uniquePick(BOOKS.filter((b) => !SOUP.menu.some((x) => x.id === b.id)), 3 - SOUP.menu.length);
          SOUP.menu = SOUP.menu.concat(extra);
        }
        SOUP.stirring = false;
        addXp(10, "Ramuan cerita");
        renderArcade();
      }, 900);
      onVisualStop(() => {
        clearTimeout(t);
        if (SOUP) SOUP.stirring = false;
      });
    };
  }


  const AUTHOR_GENRES = [
    ["Semua", []],
    ["Modern", ["modern"]],
    ["Kultivasi", ["kultivasi", "xianxia"]],
    ["Istana", ["istana", "kerajaan", "kuno"]],
    ["Misteri", ["misteri", "detektif"]],
    ["Hiburan", ["hiburan", "idol"]],
  ];
  function authorRows(genreKeys) {
    const map = authorMap();
    return [...map.entries()]
      .map(([name, list]) => {
        const books = genreKeys && genreKeys.length ? list.filter((b) => genreKeys.some((k) => hay(b).includes(k))) : list;
        return {
          name,
          n: books.length,
          likes: books.reduce((s, b) => s + b.likes, 0),
          books,
        };
      })
      .filter((r) => r.n > 0);
  }
  function authorProfile(name) {
    const list = authorMap().get(name) || [];
    const bag = {};
    list.forEach((b) => {
      if (b.genre) bag[b.genre.toLowerCase()] = (bag[b.genre.toLowerCase()] || 0) + 2;
      (b.tags || []).forEach((t) => {
        const k = String(t).toLowerCase();
        bag[k] = (bag[k] || 0) + 1;
      });
    });
    return { name, list, bag, likes: list.reduce((s, b) => s + b.likes, 0) };
  }
  function authorSimilarity(a, b) {
    const keys = new Set([...Object.keys(a.bag), ...Object.keys(b.bag)]);
    let dot = 0;
    let na = 0;
    let nb = 0;
    keys.forEach((k) => {
      const x = a.bag[k] || 0;
      const y = b.bag[k] || 0;
      dot += x * y;
      na += x * x;
      nb += y * y;
    });
    if (!na || !nb) return 0;
    return dot / Math.sqrt(na * nb);
  }
  function sharedAuthorTags(a, b) {
    return Object.keys(a.bag)
      .filter((k) => b.bag[k])
      .sort((x, y) => b.bag[y] + a.bag[y] - (b.bag[x] + a.bag[x]))
      .slice(0, 3);
  }
  function topWorks(name, n) {
    return (authorMap().get(name) || []).slice().sort((a, b) => b.likes - a.likes).slice(0, n);
  }
  function signatureGenres(name) {
    const count = {};
    (authorMap().get(name) || []).forEach((b) => {
      if (!b.genre) return;
      count[b.genre] = (count[b.genre] || 0) + 1;
    });
    return Object.entries(count).sort((a, b) => b[1] - a[1]).slice(0, 2).map((x) => x[0]);
  }

  let RADAR_A = { q: "", name: "" };
  function renderAuthorRadar(root, back) {
    const map = authorMap();
    const top = authorRows().sort((a, b) => b.likes - a.likes).slice(0, 8);
    const q = RADAR_A.q.trim().toLowerCase();
    const hits = q ? [...map.keys()].filter((n) => n.toLowerCase().includes(q)).slice(0, 6) : [];
    let similar = [];
    if (RADAR_A.name && map.has(RADAR_A.name)) {
      const base = authorProfile(RADAR_A.name);
      similar = [...map.keys()]
        .filter((n) => n !== RADAR_A.name)
        .map((n) => {
          const other = authorProfile(n);
          const raw = authorSimilarity(base, other);
          return {
            name: n,
            pct: Math.min(99, Math.max(40, Math.round(raw * 100))),
            raw,
            tags: sharedAuthorTags(base, other),
            works: topWorks(n, 3),
          };
        })
        .sort((a, b) => b.raw - a.raw)
        .slice(0, 5);
    }
    root.innerHTML = `${back}<div class="panel game-panel">${visualBanner("Radar Penulis Kembar", "Cari penulis, lalu lihat 5 yang paling mirip")}
      <input class="search" id="radarAuthorQ" placeholder="Cari penulis" value="${esc(RADAR_A.q)}">
      <div class="chips">${top.map((r) => `<button class="chip ${RADAR_A.name === r.name ? "on" : ""}" data-radar-author="${esc(r.name)}" type="button">${esc(r.name)}</button>`).join("")}</div>
      <div class="orbit-hits">${hits.map((n) => `<button class="chip" data-radar-author="${esc(n)}" type="button">${esc(n)}</button>`).join("")}</div>
    </div>
    ${
      RADAR_A.name
        ? `<div class="panel"><h2>${esc(RADAR_A.name)}</h2><p class="muted">5 penulis paling mirip dari genre dan tag</p></div>
          ${similar
            .map(
              (s) => `<article class="panel author-sim">
                <div class="author-sim-head"><b>${esc(s.name)}</b><span class="orbit-score">${s.pct}% mirip</span></div>
                <div class="tags">${s.tags.map((t) => `<span class="tag">${esc(t)}</span>`).join("") || `<span class="tag">mirip</span>`}</div>
                ${s.works.map((b) => `<button class="author-work" data-open="${b.id}" type="button">${esc(b.title)}</button>`).join("")}
                <button class="mini" data-radar-author="${esc(s.name)}" type="button">Lihat penulis ini</button>
              </article>`
            )
            .join("")}`
        : `<p class="muted">Pilih penulis dari daftar teratas atau hasil pencarian.</p>`
    }`;
    bindArcadeBack();
    $("radarAuthorQ").oninput = (e) => {
      RADAR_A.q = e.target.value;
      renderArcade();
      $("radarAuthorQ").focus();
      $("radarAuthorQ").setSelectionRange(RADAR_A.q.length, RADAR_A.q.length);
    };
    root.querySelectorAll("[data-radar-author]").forEach((btn) => {
      btn.onclick = () => {
        RADAR_A.name = btn.dataset.radarAuthor;
        RADAR_A.q = "";
        renderArcade();
      };
    });
  }

  let ATOUR = null;
  function startAuthorTourney() {
    const pool = authorRows()
      .filter((r) => r.n >= 3)
      .sort((a, b) => b.likes - a.likes)
      .slice(0, 8)
      .map((r) => r.name);
    ATOUR = { round: pool, next: [], i: 0, champ: null };
  }
  function authorDuelCard(name) {
    const works = topWorks(name, 3);
    const genres = signatureGenres(name);
    return `<article class="panel author-duel">
      <h3>${esc(name)}</h3>
      <div class="tags">${genres.map((g) => `<span class="tag lead">${esc(g)}</span>`).join("")}</div>
      ${works.map((b) => `<button class="author-work" data-open="${b.id}" type="button">${esc(b.title)} · ♥ ${fmtLikes(b.likes)}</button>`).join("")}
      <button class="btn mint wide" data-author-pick="${esc(name)}" type="button">Pilih ${esc(name)}</button>
    </article>`;
  }
  function renderAuthorDuel(root, back) {
    if (!ATOUR) startAuthorTourney();
    if (ATOUR.champ) {
      root.innerHTML = `${back}<div class="panel game-panel">${visualBanner("Penulis Juara", "Turnamen 8 pengarang selesai")}
        <h2>${esc(ATOUR.champ)}</h2>
        ${topWorks(ATOUR.champ, 3).map((b) => cardHtml(b)).join("")}
        <button class="btn gold wide" id="authorTourneyAgain" type="button">Turnamen Baru</button>
      </div>`;
      bindArcadeBack();
      $("authorTourneyAgain").onclick = () => {
        startAuthorTourney();
        renderArcade();
      };
      return;
    }
    const a = ATOUR.round[ATOUR.i];
    const b = ATOUR.round[ATOUR.i + 1];
    const stage = ATOUR.round.length === 8 ? "Perempat final" : ATOUR.round.length === 4 ? "Semifinal" : "Final";
    root.innerHTML = `${back}<div class="panel"><h2>Turnamen Duel Penulis</h2><p class="muted">${stage}</p></div>
      ${authorDuelCard(a)}${authorDuelCard(b)}`;
    bindArcadeBack();
    root.querySelectorAll("[data-author-pick]").forEach((btn) => {
      btn.onclick = () => {
        ATOUR.next.push(btn.dataset.authorPick);
        ATOUR.i += 2;
        if (ATOUR.i >= ATOUR.round.length) {
          if (ATOUR.next.length === 1) {
            ATOUR.champ = ATOUR.next[0];
            addXp(16, "Penulis juara");
          } else {
            ATOUR.round = ATOUR.next;
            ATOUR.next = [];
            ATOUR.i = 0;
          }
        }
        renderArcade();
      };
    });
  }

  let HOF = { sort: "likes", genre: "Semua", name: "" };
  function renderHall(root, back) {
    const map = authorMap();
    if (HOF.name && map.has(HOF.name)) {
      const list = map.get(HOF.name).slice().sort((a, b) => b.likes - a.likes);
      root.innerHTML = `${back}<button class="mini" id="hofBack" type="button">Kembali ke Hall of Fame</button>
        <div class="panel"><h2>${esc(HOF.name)}</h2><p class="muted">${list.length} novel</p></div>
        ${list.map((b) => cardHtml(b)).join("")}`;
      bindArcadeBack();
      $("hofBack").onclick = () => {
        HOF.name = "";
        renderArcade();
      };
      return;
    }
    const keys = (AUTHOR_GENRES.find((g) => g[0] === HOF.genre) || AUTHOR_GENRES[0])[1];
    const rows = authorRows(keys).sort((a, b) => (HOF.sort === "works" ? b.n - a.n || b.likes - a.likes : b.likes - a.likes || b.n - a.n));
    const top = rows.slice(0, 20);
    const podium = [top[1], top[0], top[2]].filter(Boolean);
    root.innerHTML = `${back}<div class="panel game-panel">${visualBanner("Hall of Fame Penulis 52shuku", "Podium dan 20 penulis teratas")}
      <div class="chips">
        <button class="chip ${HOF.sort === "likes" ? "on" : ""}" data-hof-sort="likes" type="button">Total Suka</button>
        <button class="chip ${HOF.sort === "works" ? "on" : ""}" data-hof-sort="works" type="button">Jumlah Karya</button>
      </div>
      <div class="chips">${AUTHOR_GENRES.map((g) => `<button class="chip ${HOF.genre === g[0] ? "on" : ""}" data-hof-genre="${g[0]}" type="button">${g[0]}</button>`).join("")}</div>
    </div>
    <div class="hof-podium">${podium
      .map((r) => {
        const rank = top.indexOf(r) + 1;
        return `<button class="hof-step rank-${rank}" data-hof-author="${esc(r.name)}" type="button"><b>#${rank}</b><span>${esc(r.name)}</span><small>${r.likes.toLocaleString("id-ID")} suka · ${r.n} karya</small></button>`;
      })
      .join("")}</div>
    ${top
      .map(
        (r, i) => `<button class="author-row" data-hof-author="${esc(r.name)}" type="button"><b>${i + 1}. ${esc(r.name)}</b><span>${r.n} novel · ${r.likes.toLocaleString("id-ID")} suka</span></button>`
      )
      .join("")}`;
    bindArcadeBack();
    root.querySelectorAll("[data-hof-sort]").forEach((btn) => {
      btn.onclick = () => {
        HOF.sort = btn.dataset.hofSort;
        renderArcade();
      };
    });
    root.querySelectorAll("[data-hof-genre]").forEach((btn) => {
      btn.onclick = () => {
        HOF.genre = btn.dataset.hofGenre;
        renderArcade();
      };
    });
    root.querySelectorAll("[data-hof-author]").forEach((btn) => {
      btn.onclick = () => {
        HOF.name = btn.dataset.hofAuthor;
        renderArcade();
      };
    });
  }


  const ZONA_MODES = [
    ["hof", "Hall of Fame", "Podium pasir dan 20 penulis teratas", "gold"],
    ["radarp", "Radar Penulis Kembar", "5 pengarang paling mirip", "teal"],
    ["duelp", "Duel Penulis", "8 pengarang sampai juara", "coral"],
    ["authors", "Koleksi Penulis", "Semua karya satu pengarang", "gold"],
    ["timeline", "Garis Waktu Penulis", "Karya dari tahun awal ke terbaru", "teal"],
    ["gachap", "Gacha Kartu Pengarang", "Tarik kartu penulis Legenda, Populer, Permata", "coral"],
    ["wheelp", "Roda Acak Penulis", "Putar roda, buka profil dan 3 novel", "gold"],
  ];
  function zonaSwitchHtml() {
    return `<div class="chips zona-switch">${ZONA_MODES.map((m) => `<button class="chip ${ui.arcade === m[0] ? "on" : ""}" data-zona-mode="${m[0]}" type="button">${m[1]}</button>`).join("")}</div>`;
  }
  function bindZonaNav() {
    if ($("zonaBack")) {
      $("zonaBack").onclick = () => {
        stopVisual();
        ui.arcade = "zona";
        renderArcade();
      };
    }
    document.querySelectorAll("#view-arcade [data-zona-mode]").forEach((btn) => {
      btn.onclick = () => {
        stopVisual();
        ui.arcade = btn.dataset.zonaMode;
        go("arcade");
      };
    });
  }
  let TIME_A = { q: "", name: "" };
  function renderAuthorTimeline(root, back) {
    const map = authorMap();
    const q = TIME_A.q.trim().toLowerCase();
    const hits = q ? [...map.keys()].filter((n) => n.toLowerCase().includes(q)).slice(0, 6) : [];
    const top = authorRows().sort((a, b) => b.n - a.n).slice(0, 6);
    const list = TIME_A.name && map.has(TIME_A.name)
      ? map.get(TIME_A.name).slice().sort((a, b) => a.year - b.year || a.days - b.days)
      : [];
    root.innerHTML = `${back}<div class="panel game-panel">${visualBanner("Garis Waktu Karya Penulis", "Dari tahun paling awal ke yang terbaru")}
      <input class="search" id="timeAuthorQ" placeholder="Cari penulis" value="${esc(TIME_A.q)}">
      <div class="chips">${top.map((r) => `<button class="chip ${TIME_A.name === r.name ? "on" : ""}" data-time-author="${esc(r.name)}" type="button">${esc(r.name)}</button>`).join("")}</div>
      <div class="orbit-hits">${hits.map((n) => `<button class="chip" data-time-author="${esc(n)}" type="button">${esc(n)}</button>`).join("")}</div>
    </div>
    ${
      list.length
        ? `<div class="timeline">${list
            .map(
              (b) => `<button class="time-item" data-open="${b.id}" type="button">
                <b>${b.year}</b>
                <span>${esc(b.title)}</span>
                <i>♥ ${fmtLikes(b.likes)}</i>
              </button>`
            )
            .join("")}</div>`
        : `<p class="muted">Pilih penulis untuk melihat garis waktu karyanya.</p>`
    }`;
    bindArcadeBack();
    $("timeAuthorQ").oninput = (e) => {
      TIME_A.q = e.target.value;
      renderArcade();
      $("timeAuthorQ").focus();
      $("timeAuthorQ").setSelectionRange(TIME_A.q.length, TIME_A.q.length);
    };
    root.querySelectorAll("[data-time-author]").forEach((btn) => {
      btn.onclick = () => {
        TIME_A.name = btn.dataset.timeAuthor;
        TIME_A.q = "";
        renderArcade();
      };
    });
  }

  function authorTier(likes) {
    if (likes >= 80000) return ["gold", "Legenda Pasir"];
    if (likes >= 20000) return ["coral", "Populer Kabut"];
    return ["teal", "Permata Mint"];
  }
  let AUTHOR_GACHA = null;
  function renderAuthorGacha(root, back) {
    const card = AUTHOR_GACHA;
    root.innerHTML = `${back}<div class="panel game-panel">${visualBanner("Gacha Kartu Pengarang", "Tarik satu kartu penulis dari katalog")}
      <button class="btn gold wide" id="authorPull" type="button">Tarik Kartu Pengarang</button>
      ${
        card
          ? `<article class="author-card tier-${card.tier[0]}">
              <span class="prize-tier">${card.tier[1]}</span>
              <h3>${esc(card.name)}</h3>
              <p class="muted">${card.n} karya · ${card.likes.toLocaleString("id-ID")} suka</p>
              <div class="tags">${card.genres.map((g) => `<span class="tag lead">${esc(g)}</span>`).join("")}</div>
              ${card.works.map((b) => `<button class="author-work" data-open="${b.id}" type="button">${esc(b.title)}</button>`).join("")}
            </article>`
          : `<p class="muted">Kartu menampilkan karya, suka, genre khas, dan 3 novel teratas.</p>`
      }
    </div>`;
    bindArcadeBack();
    $("authorPull").onclick = () => {
      const rows = authorRows();
      const row = pick(rows);
      AUTHOR_GACHA = {
        name: row.name,
        n: row.n,
        likes: row.likes,
        tier: authorTier(row.likes),
        genres: signatureGenres(row.name),
        works: topWorks(row.name, 3),
      };
      addXp(8, "Gacha pengarang");
      renderArcade();
    };
  }

  let AUTHOR_WHEEL = { angle: 0, spinning: false, name: "" };
  let AUTHOR_WHEEL_RAF = 0;
  function prolificAuthors() {
    return authorRows()
      .filter((r) => r.n >= 3)
      .sort((a, b) => b.likes - a.likes)
      .slice(0, 12)
      .map((r) => r.name);
  }
  function drawAuthorWheel(angle) {
    const c = $("authorWheel");
    if (!c) return;
    const names = prolificAuthors();
    const ctx = c.getContext("2d");
    const cx = 140;
    const cy = 140;
    const r = 128;
    ctx.clearRect(0, 0, 280, 280);
    const colors = ["#32505C", "#B8A378", "#236B55"];
    names.forEach((name, i) => {
      const a0 = angle + (i * Math.PI * 2) / names.length;
      const a1 = angle + ((i + 1) * Math.PI * 2) / names.length;
      ctx.beginPath();
      ctx.moveTo(cx, cy);
      ctx.arc(cx, cy, r, a0, a1);
      ctx.fillStyle = colors[i % colors.length];
      ctx.fill();
      ctx.save();
      ctx.translate(cx, cy);
      ctx.rotate((a0 + a1) / 2);
      ctx.fillStyle = i % 3 === 1 ? "#3F3522" : "#fff";
      ctx.font = "bold 9px sans-serif";
      ctx.fillText(name.slice(0, 14), 42, 3);
      ctx.restore();
    });
    ctx.beginPath();
    ctx.arc(cx, cy, r + 6, 0, Math.PI * 2);
    ctx.strokeStyle = "#CFDCE2";
    ctx.lineWidth = 8;
    ctx.stroke();
    ctx.beginPath();
    ctx.arc(cx, cy, 16, 0, Math.PI * 2);
    ctx.fillStyle = "#F3EFE4";
    ctx.fill();
    ctx.strokeStyle = "#B8A378";
    ctx.lineWidth = 3;
    ctx.stroke();
    ctx.fillStyle = "#242B2D";
    ctx.beginPath();
    ctx.moveTo(140, 8);
    ctx.lineTo(132, 24);
    ctx.lineTo(148, 24);
    ctx.fill();
  }
  function renderAuthorWheel(root, back) {
    const name = AUTHOR_WHEEL.name;
    root.innerHTML = `${back}<div class="panel game-panel">${visualBanner("Roda Acak Penulis", "Putar untuk membuka profil dan 3 novel")}
      <div class="wheel-wrap"><canvas id="authorWheel" width="280" height="280"></canvas></div>
      <button class="btn gold wide" id="authorSpin" type="button">Putar Roda Penulis</button>
      ${
        name
          ? `<div class="panel"><h3>${esc(name)}</h3><p class="muted">${(authorMap().get(name) || []).length} karya</p>
              ${topWorks(name, 3).map((b) => cardHtml(b)).join("")}</div>`
          : ""
      }
    </div>`;
    bindArcadeBack();
    drawAuthorWheel(AUTHOR_WHEEL.angle);
    $("authorSpin").onclick = () => {
      if (AUTHOR_WHEEL.spinning) return;
      AUTHOR_WHEEL.spinning = true;
      const names = prolificAuthors();
      const extra = Math.PI * 6 + Math.random() * Math.PI * 2;
      const start = AUTHOR_WHEEL.angle;
      const t0 = performance.now();
      const frame = (now) => {
        if (ui.arcade !== "wheelp") {
          AUTHOR_WHEEL.spinning = false;
          AUTHOR_WHEEL_RAF = 0;
          return;
        }
        const t = Math.min(1, (now - t0) / 1600);
        const ease = 1 - Math.pow(1 - t, 3);
        AUTHOR_WHEEL.angle = start + extra * ease;
        drawAuthorWheel(AUTHOR_WHEEL.angle);
        if (t < 1) AUTHOR_WHEEL_RAF = requestAnimationFrame(frame);
        else {
          AUTHOR_WHEEL.spinning = false;
          AUTHOR_WHEEL_RAF = 0;
          const norm = ((-AUTHOR_WHEEL.angle - Math.PI / 2) % (Math.PI * 2) + Math.PI * 2) % (Math.PI * 2);
          const idx = Math.floor((norm / (Math.PI * 2)) * names.length) % names.length;
          AUTHOR_WHEEL.name = names[idx];
          addXp(8, "Roda penulis");
          renderArcade();
        }
      };
      AUTHOR_WHEEL_RAF = requestAnimationFrame(frame);
      onVisualStop(() => {
        cancelAnimationFrame(AUTHOR_WHEEL_RAF);
        AUTHOR_WHEEL_RAF = 0;
        AUTHOR_WHEEL.spinning = false;
      });
    };
  }

  function renderZona(root, back) {
    root.innerHTML = `${back}<div class="zona-hero"><span>★</span><div><h2>Zona Penulis</h2><p>Pengarang 52shuku</p></div></div>
      ${zonaSwitchHtml()}
      <div class="zona-grid">${ZONA_MODES.map((m) => `<button class="zona-card ${m[3]}" data-zona-mode="${m[0]}" type="button"><b>${m[1]}</b><small>${m[2]}</small></button>`).join("")}</div>`;
    bindArcadeBack();
    bindZonaNav();
  }

  const PLAY3D_META = {
    lorong: ["Lari Lorong Perpustakaan 3D", "Geser kiri/kanan, lompat rintangan, kumpulkan 10 koin", 10],
    tebas: ["Tebas Buku Terbang 3D", "Swipe untuk menebas 10 buku. Jangan kena bom tinta.", 10],
    basket: ["Lempar Basket Cerita 3D", "Swipe ke atas atau tekan Tembak. Masukkan 5 bola.", 5],
    bowling: ["Bowling Pin Buku 3D", "Bidik lalu swipe atau Lempar. 2 lemparan atau Strike.", 2],
    golf: ["Golf Mini Perpustakaan 3D", "Tarik mundur untuk tenaga, lepaskan untuk putt.", 1],
    ketapel: ["Ketapel Tumpukan Buku 3D", "Tarik ketapel, runtuhkan menara dan 2 medali.", 2],
    biliar: ["Biliar Meja Baca 3D", "Tarik arah stik, lepaskan untuk sodok. Masukkan 3 bola.", 3],
    lompat: ["Lompat Batu Taman 3D", "Tahan untuk isi tenaga, lepaskan untuk lompat 6 kali.", 6],
    plinko3d: ["Plinko Koin Novel 3D", "Geser posisi jatuh, ketuk Jatuhkan. Kejar jackpot.", 3],
  };
  function bootPlay3d(id) {
    PLAY3D = { id, prize: null, won: false, lost: false, note: "", live: { score: 0 } };
  }
  function play3dScore() {
    if (!PLAY3D) return "0";
    const live = PLAY3D.live || {};
    if (PLAY3D.id === "lorong") return (live.coins || 0) + "/10 koin";
    if (PLAY3D.id === "tebas") return (live.sliced || 0) + "/10 tebas";
    if (PLAY3D.id === "basket") return (live.baskets || 0) + "/5 masuk";
    if (PLAY3D.id === "bowling") return (live.pinsDown || 0) + " pin";
    if (PLAY3D.id === "golf") return (live.strokes || 0) + " pukul";
    if (PLAY3D.id === "ketapel") return (live.shots || 0) + " tembak";
    if (PLAY3D.id === "biliar") return (live.sunk || 0) + "/3 bola";
    if (PLAY3D.id === "lompat") return (live.jumps || 0) + "/6 hop";
    if (PLAY3D.id === "plinko3d") return (live.drops || 0) + " koin";
    return (live.score || 0) + " skor";
  }
  function play3dControls() {
    const id = ui.arcade;
    if (id === "lorong") {
      return `<div class="play-pad four">
        <button class="btn ghost" data-play="left" type="button">◀ Kiri</button>
        <button class="btn mint" data-play="jump" type="button">Lompat</button>
        <button class="btn ghost" data-play="right" type="button">Kanan ▶</button>
        <button class="btn gold" data-play="jump" type="button">Atas</button>
      </div>`;
    }
    if (id === "basket") return `<div class="play-pad two"><button class="btn ghost" data-play="aimL" type="button">◀</button><button class="btn mint" data-play="shoot" type="button">Tembak</button></div>`;
    if (id === "bowling") return `<div class="play-pad"><button class="btn ghost" data-play="aimL" type="button">◀ Bidik</button><button class="btn mint" data-play="roll" type="button">Lempar</button><button class="btn ghost" data-play="aimR" type="button">Bidik ▶</button></div>`;
    if (id === "golf") return `<div class="play-pad"><button class="btn ghost" data-play="aimL" type="button">◀</button><button class="btn mint" data-play="putt" type="button">Putt</button><button class="btn ghost" data-play="aimR" type="button">▶</button></div>`;
    if (id === "ketapel") return `<div class="play-pad two"><button class="btn mint" data-play="launch" type="button">Lepas Ketapel</button></div>`;
    if (id === "biliar") return `<div class="play-pad"><button class="btn ghost" data-play="aimL" type="button">◀ Putar</button><button class="btn mint" data-play="cue" type="button">Sodok</button><button class="btn ghost" data-play="aimR" type="button">Putar ▶</button></div>`;
    if (id === "lompat") return `<div class="play-pad two"><button class="btn mint" data-play="hop" type="button">Tahan / Lompat</button></div>`;
    if (id === "plinko3d") return `<div class="play-pad"><button class="btn ghost" data-play="aimL" type="button">◀</button><button class="btn gold" data-play="drop" type="button">Jatuhkan</button><button class="btn ghost" data-play="aimR" type="button">▶</button></div>`;
    return `<div class="play-pad two"><button class="btn mint" data-play="slash" type="button">Tebas dengan swipe</button></div>`;
  }
  function renderPlay3d(root, back) {
    if (!PLAY3D || PLAY3D.id !== ui.arcade || PLAY3D.closed) bootPlay3d(ui.arcade);
    const meta = PLAY3D_META[ui.arcade];
    const prize = PLAY3D.prize ? prizeCard(PLAY3D.prize, PLAY3D.note) : "";
    const again = PLAY3D.won || PLAY3D.lost ? `<button class="btn mint wide" id="playAgain" type="button">Main Lagi</button>` : "";
    root.innerHTML = `${back}<div class="panel game-panel">${visualBanner(meta[0], meta[1])}
      <p class="muted" id="playHint">${esc(PLAY3D.lost ? PLAY3D.note : meta[1])}</p>
      ${play3dControls()}
      ${again}
      <div id="playPrize">${prize}</div>
    </div>`;
    bindArcadeBack();
    root.querySelectorAll("[data-play]").forEach((btn) => {
      btn.onclick = () => {
        if (window.ThreeStage && window.ThreeStage.act) window.ThreeStage.act(btn.dataset.play);
      };
    });
    if ($("playAgain")) {
      $("playAgain").onclick = () => {
        if (window.ThreeStage) window.ThreeStage.stop();
        bootPlay3d(ui.arcade);
        renderArcade();
      };
    }
  }

  function renderArcade() {
    const root = $("view-arcade");
    if (!DATA) {
      root.innerHTML = `<p class="muted">Memuat katalog…</p>`;
      return;
    }
    if (!ui.arcade) {
      const modes = [
        ["orbit", "temukan", "Orbit Kemiripan Novel", "Radar Semesta: 6 novel paling mirip", "coral"],
        ["claw", "visual", "Mesin Capit Novel", "Gerakkan capit, ambil kapsul berhadiah", "gold"],
        ["scratch", "visual", "Kartu Gosok Kejutan", "Gosok foil pasir sampai novel terbuka", "coral"],
        ["slot", "visual", "Mesin Slot Trope", "3 gulungan: genre, trope, tebal halaman", "teal"],
        ["path", "visual", "Peta Pilih Jalan", "4 langkah menuju 3 novel cocok", "gold"],
        ["memory", "visual", "Cocokkan Kartu Memori", "3×4 kartu, 6 pasang novel dan trope", "coral"],
        ["plinko", "visual", "Papan Plinko Novel", "Jatuhkan koin ke 5 slot hadiah", "teal"],
        ["pinata", "visual", "Pecahkan Piñata Buku", "Ketuk 5 kali, 5 novel jatuh", "gold"],
        ["balloon", "visual", "Pecahkan Balon Trope", "Ketuk balon untuk novel kejutan", "coral"],
        ["catch", "visual", "Tangkap Buku Jatuh", "Refleks 20 detik dengan keranjang baca", "teal"],
        ["gasha", "visual", "Mesin Gashapon Putar Kenop", "Putar kenop, kapsul terbuka", "gold"],
        ["cookie", "visual", "Kue Keberuntungan", "Ketuk 3 kali, kue terbuka, novel muncul", "gold"],
        ["stack", "visual", "Susun Menara Buku", "Tumpuk pelan, novel langsung muncul", "coral"],
        ["whack", "visual", "Pukul Buku Muncul", "Pukul buku di kisi 3×3 selama 20 detik", "teal"],
        ["race", "visual", "Balap 4 Genre", "Pilih genre, tonton balapan, dapat 3 novel", "coral"],
        ["pinball", "visual", "Pinball Mini Novel", "Tembak bola, pantul bumper, buka hadiah", "gold"],
        ["safe", "visual", "Buka Brankas Emas", "Tebak 1–50 dengan petunjuk tinggi rendah", "gold"],
        ["soup", "visual", "Dapur Ramuan Cerita", "Pilih 3 rasa, aduk, sajikan 3 novel", "teal"],
        ["lorong", "arcade3d", "Lari Lorong Perpustakaan 3D", "3 jalur, lompat rintangan, kumpulkan 10 koin", "teal"],
        ["tebas", "arcade3d", "Tebas Buku Terbang 3D", "Tebas buku terbang, hindari bom tinta", "coral"],
        ["basket", "arcade3d", "Lempar Basket Cerita 3D", "Swipe atau tahan, masukkan 5 bola perkamen", "gold"],
        ["bowling", "arcade3d", "Bowling Pin Buku 3D", "Bidik, gelindingkan, jatuhkan pin buku", "teal"],
        ["golf", "arcade3d", "Golf Mini Perpustakaan 3D", "Tarik mundur, ayun, masukkan bola ke lubang", "gold"],
        ["ketapel", "arcade3d", "Ketapel Tumpukan Buku 3D", "Tarik ketapel, runtuhkan menara dan medali", "coral"],
        ["biliar", "arcade3d", "Biliar Meja Baca 3D", "Putar stik, sodok, masukkan 3 bola cerita", "teal"],
        ["lompat", "arcade3d", "Lompat Batu Taman 3D", "Tahan untuk isi tenaga, lompat 6 tumpukan", "gold"],
        ["plinko3d", "arcade3d", "Plinko Koin Novel 3D", "Geser posisi, jatuhkan koin ke slot jackpot", "coral"],
        ["swipe", "temukan", "Swipe Buku", "Geser kartu ala Tinder: simpan atau lewati", "teal"],
        ["wheel", "temukan", "Roda Putar Tema", "12 tema, langsung dapat daftar novel", "gold"],
        ["alchemy", "temukan", "Racik Novel", "Campur 2–3 trope", "teal"],
        ["gem", "temukan", "Peti Hidden Gem", "Novel yang jarang dilirik", "coral"],
        ["mood", "temukan", "Apotek Mood Novel", "Pilih mood dan lama baca", "teal"],
        ["tarot", "temukan", "Ramalan Tarot Buku", "3 kartu: masa lalu, hari ini, takdir", "gold"],
        ["time", "temukan", "Mesin Waktu Tahun Rilis", "Top 10 novel terpopuler per tahun", "coral"],
        ["chain", "temukan", "Rantai Trope", "Sambung novel yang berbagi tag", "teal"],
        ["vs", "kuis", "Pilih Mana?", "Turnamen 16 novel sampai juara", "coral"],
        ["guess", "kuis", "Tebak Genre", "Cuplikan sinopsis, 4 pilihan", "gold"],
        ["quiz", "kuis", "Tes Kepribadian Pembaca", "7 soal, arketipe, 5 novel cocok", "coral"],
        ["higher", "kuis", "Tebak Lebih Populer", "Lebih banyak atau lebih sedikit suka", "gold"],
        ["thick", "kuis", "Tebak Tebal Buku", "Tebak rentang halaman novel", "teal"],
        ["duel", "kuis", "Duel Sinopsis", "Pilih sinopsis tanpa melihat judul", "coral"],
        ["tier", "koleksi", "Papan Tier List", "Susun S sampai D, lalu unduh PNG", "gold"],
        ["fortune", "koleksi", "Kapsul Buku Keberuntungan", "Satu kapsul per hari, plus ekstra", "coral"],
        ["map", "koleksi", "Peta Petualangan Baca", "10 stage dari pendek ke epik", "teal"],
        ["dice", "koleksi", "Dadu Petualangan", "Papan 20 petak dan dadu D6", "gold"],
        ["kolase", "koleksi", "Kolase 3×3 Favorit", "Susun 9 novel lalu unduh PNG", "teal"],
        ["thread", "kuis", "Tebak Benang Merah", "4 novel, 1 tema tersembunyi", "coral"],
        ["wrapped", "koleksi", "Wrapped Selera Bacaanmu", "Genre, tag, dan penulis teratas", "gold"],
      ];
      const cats = [
        ["semua", "Semua"],
        ["temukan", "Temukan Buku"],
        ["kuis", "Kuis & Tebakan"],
        ["koleksi", "Kartu & Koleksi"],
        ["visual", "Mini-Game Visual"],
        ["arcade3d", "Arcade 3D"],
      ];
      const shown = modes.filter((m) => ui.arcadeCat === "semua" || m[1] === ui.arcadeCat);
      const showOrbitLaunch = ui.arcadeCat === "semua" || ui.arcadeCat === "temukan";
      const showZonaLaunch = ui.arcadeCat === "semua" || ui.arcadeCat === "koleksi";
      root.innerHTML = `<div class="chips arcade-cats">${cats
        .map((c) => `<button class="chip ${ui.arcadeCat === c[0] ? "on" : ""}" data-arcade-cat="${c[0]}" type="button">${c[1]}</button>`)
        .join("")}</div>
        ${
          showZonaLaunch
            ? `<button class="zona-launch" data-zona type="button"><span>★</span><b>Zona Penulis<small>Pengarang 52shuku · 7 mode khusus</small></b></button>`
            : ""
        }
        ${
          showOrbitLaunch
            ? `<button class="orbit-launch" data-arcade="orbit" type="button"><span>◎</span><b>Orbit Kemiripan Novel<small>Radar Semesta 52shuku · lompat ke 6 novel paling mirip</small></b></button>`
            : ""
        }
        <div class="arcade-grid">${shown
          .map((m) => {
            const style =
              m[4] === "gold"
                ? "background:#F3EFE4;color:#3F3522;box-shadow:0 4px 0 #CDB892;border:2px solid #CDB892"
                : m[4] === "coral"
                  ? "background:#E6EFF3;color:#32505C;box-shadow:0 4px 0 #C5D6DC;border:2px solid #C5D6DC"
                  : "background:#E1F2EC;color:#236B55;box-shadow:0 4px 0 #B7D9CC;border:2px solid #B7D9CC";
            return `<button style="${style}" data-arcade="${m[0]}" type="button">${m[2]}<small>${m[3]}</small></button>`;
          })
          .join("")}</div>`;
      root.querySelectorAll("[data-arcade-cat]").forEach((btn) => {
        btn.onclick = () => {
          ui.arcadeCat = btn.dataset.arcadeCat;
          renderArcade();
        };
      });
      syncPlayChrome();
      return;
    }
    const back = `<button class="mini" id="arcadeBack" type="button">Kembali ke Arcade</button>`;
    const authorBack = `${zonaSwitchHtml()}<button class="mini" id="zonaBack" type="button">Kembali ke Zona Penulis</button>`;
    if (ui.arcade === "zona") renderZona(root, back);
    else if (ui.arcade === "swipe") renderSwipe(root, back);
    else if (ui.arcade === "vs") renderVs(root, back);
    else if (ui.arcade === "wheel") renderWheel(root, back);
    else if (ui.arcade === "alchemy") renderAlchemy(root, back);
    else if (ui.arcade === "map") renderMap(root, back);
    else if (ui.arcade === "guess") renderGuess(root, back);
    else if (ui.arcade === "gem") renderGem(root, back);
    else if (ui.arcade === "fortune") renderFortune(root, back);
    else if (ui.arcade === "tarot") renderTarot(root, back);
    else if (ui.arcade === "tier") renderTier(root, back);
    else if (ui.arcade === "quiz") renderQuiz(root, back);
    else if (ui.arcade === "mood") renderMood(root, back);
    else if (ui.arcade === "higher") renderHigher(root, back);
    else if (ui.arcade === "time") renderTime(root, back);
    else if (ui.arcade === "dice") renderDice(root, back);
    else if (ui.arcade === "thick") renderThick(root, back);
    else if (ui.arcade === "duel") renderDuel(root, back);
    else if (ui.arcade === "chain") renderChain(root, back);
    else if (ui.arcade === "authors") renderAuthors(root, authorBack);
    else if (ui.arcade === "radarp") renderAuthorRadar(root, authorBack);
    else if (ui.arcade === "duelp") renderAuthorDuel(root, authorBack);
    else if (ui.arcade === "hof") renderHall(root, authorBack);
    else if (ui.arcade === "timeline") renderAuthorTimeline(root, authorBack);
    else if (ui.arcade === "gachap") renderAuthorGacha(root, authorBack);
    else if (ui.arcade === "wheelp") renderAuthorWheel(root, authorBack);
    else if (ui.arcade === "kolase") renderKolase(root, back);
    else if (ui.arcade === "thread") renderThread(root, back);
    else if (ui.arcade === "wrapped") renderWrapped(root, back);
    else if (ui.arcade === "orbit") renderOrbit(root, back);
    else if (ui.arcade === "claw") renderClaw(root, back);
    else if (ui.arcade === "scratch") renderScratch(root, back);
    else if (ui.arcade === "slot") renderSlot(root, back);
    else if (ui.arcade === "path") renderPath(root, back);
    else if (ui.arcade === "memory") renderMemory(root, back);
    else if (ui.arcade === "plinko") renderPlinko(root, back);
    else if (ui.arcade === "pinata") renderPinata(root, back);
    else if (ui.arcade === "balloon") renderBalloon(root, back);
    else if (ui.arcade === "catch") renderCatch(root, back);
    else if (ui.arcade === "gasha") renderGasha(root, back);
    else if (ui.arcade === "cookie") renderCookie(root, back);
    else if (ui.arcade === "stack") renderStack(root, back);
    else if (ui.arcade === "whack") renderWhack(root, back);
    else if (ui.arcade === "race") renderRace(root, back);
    else if (ui.arcade === "pinball") renderPinball(root, back);
    else if (ui.arcade === "safe") renderSafe(root, back);
    else if (ui.arcade === "soup") renderSoup(root, back);
    else if (PLAY3D_IDS.includes(ui.arcade)) renderPlay3d(root, back);
    syncPlayChrome();
  }

  let VS = null;
  function startVs() {
    let pool = BOOKS;
    if (ui.vsTheme) pool = BOOKS.filter((b) => hay(b).includes(ui.vsTheme));
    if (pool.length < 16) pool = BOOKS;
    VS = { round: shuffle(pool).slice(0, 16), next: [], i: 0, champ: null };
  }
  function renderVs(root, back) {
    if (!VS) {
      root.innerHTML = `${back}<div class="panel"><h2>Turnamen Pilih Mana?</h2>
        <select id="vsTheme"><option value="">Semua tema</option>${DATA.genres.slice(0, 20).map((g) => `<option value="${esc(g.toLowerCase())}">${esc(g)}</option>`).join("")}</select>
        <button class="btn coral wide mt8" id="vsStart" type="button">Mulai 16 novel</button></div>`;
      $("arcadeBack").onclick = () => {
        stopVisual();
        ui.arcade = "";
        renderArcade();
      };
      $("vsStart").onclick = () => {
        ui.vsTheme = $("vsTheme").value;
        startVs();
        renderArcade();
      };
      $("vsStart").classList.add("btn");
      $("vsStart").style.background = "#32505C";
      return;
    }
    if (VS.champ) {
      const b = VS.champ;
      root.innerHTML = `${back}<div class="panel center"><h2>Juara</h2>${cardHtml(b)}
        <button class="btn gold wide" id="vsAgain" type="button">Main lagi</button></div>`;
      $("arcadeBack").onclick = () => {
        stopVisual();
        ui.arcade = "";
        VS = null;
        renderArcade();
      };
      $("vsAgain").onclick = () => {
        VS = null;
        renderArcade();
      };
      return;
    }
    const a = VS.round[VS.i];
    const b = VS.round[VS.i + 1];
    const left = VS.round.length / 2 - VS.i / 2;
    root.innerHTML = `${back}<p class="muted">Sisa duel babak ini: ${left}</p>
      <div class="vs">${cardHtml(a)} ${cardHtml(b)}</div>
      <div class="row2 mt8">
        <button class="btn" id="pickA" type="button">Pilih kiri</button>
        <button class="btn sky" id="pickB" type="button">Pilih kanan</button>
      </div>`;
    $("arcadeBack").onclick = () => {
      stopVisual();
      ui.arcade = "";
      renderArcade();
    };
    const choose = (winner) => {
      VS.next.push(winner);
      VS.i += 2;
      if (VS.i >= VS.round.length) {
        if (VS.next.length === 1) {
          VS.champ = VS.next[0];
          unlock("juara");
          addXp(40, "Juara turnamen");
        } else {
          VS.round = VS.next;
          VS.next = [];
          VS.i = 0;
        }
      }
      renderArcade();
    };
    $("pickA").onclick = () => choose(a);
    $("pickB").onclick = () => choose(b);
  }

  function renderWheel(root, back) {
    root.innerHTML = `${back}<div class="panel center"><h2>Roda Putar Tema</h2>
      <div class="wheel-wrap"><canvas id="wheel" width="280" height="280"></canvas></div>
      <button class="btn sky wide mt8" id="spinBtn" type="button">Putar</button>
      <div id="wheelOut" class="mt8"></div></div>`;
    $("arcadeBack").onclick = () => {
      stopVisual();
      ui.arcade = "";
      renderArcade();
    };
    drawWheel(ui.wheelAngle);
    $("spinBtn").onclick = spinWheel;
  }
  function drawWheel(angle) {
    const c = $("wheel");
    if (!c) return;
    const ctx = c.getContext("2d");
    const cx = 140, cy = 140, r = 128;
    ctx.clearRect(0, 0, 280, 280);
    const colors = ["#32505C", "#B8A378", "#236B55", "#236B55", "#32505C", "#B8A378"];
    WHEEL.forEach((w, i) => {
      const a0 = angle + (i * Math.PI * 2) / 12;
      const a1 = angle + ((i + 1) * Math.PI * 2) / 12;
      ctx.beginPath();
      ctx.moveTo(cx, cy);
      ctx.arc(cx, cy, r, a0, a1);
      ctx.fillStyle = colors[i % colors.length];
      ctx.fill();
      ctx.save();
      ctx.translate(cx, cy);
      ctx.rotate((a0 + a1) / 2);
      ctx.fillStyle = colors[i % colors.length] === "#B8A378" ? "#3F3522" : "#fff";
      ctx.font = "bold 11px sans-serif";
      ctx.fillText(w[0], 46, 4);
      ctx.restore();
    });
    ctx.beginPath();
    ctx.arc(cx, cy, r + 6, 0, Math.PI * 2);
    ctx.strokeStyle = "#CFDCE2";
    ctx.lineWidth = 8;
    ctx.stroke();
    ctx.beginPath();
    ctx.arc(cx, cy, 16, 0, Math.PI * 2);
    ctx.fillStyle = "#E1F2EC";
    ctx.fill();
    ctx.strokeStyle = "#49A37F";
    ctx.lineWidth = 3;
    ctx.stroke();
    ctx.fillStyle = "#242B2D";
    ctx.beginPath();
    ctx.moveTo(140, 8);
    ctx.lineTo(132, 24);
    ctx.lineTo(148, 24);
    ctx.fill();
  }
  let WHEEL_RAF = 0;
  function spinWheel() {
    if (ui.wheelSpinning) return;
    ui.wheelSpinning = true;
    const extra = Math.PI * 6 + Math.random() * Math.PI * 2;
    const start = ui.wheelAngle;
    const t0 = performance.now();
    const dur = 1800;
    const frame = (now) => {
      if (ui.arcade !== "wheel") {
        ui.wheelSpinning = false;
        WHEEL_RAF = 0;
        return;
      }
      const t = Math.min(1, (now - t0) / dur);
      const ease = 1 - Math.pow(1 - t, 3);
      ui.wheelAngle = start + extra * ease;
      drawWheel(ui.wheelAngle);
      if (t < 1) WHEEL_RAF = requestAnimationFrame(frame);
      else {
        ui.wheelSpinning = false;
        WHEEL_RAF = 0;
        const norm = ((-ui.wheelAngle - Math.PI / 2) % (Math.PI * 2) + Math.PI * 2) % (Math.PI * 2);
        const idx = Math.floor((norm / (Math.PI * 2)) * 12) % 12;
        showWheel(idx);
      }
    };
    WHEEL_RAF = requestAnimationFrame(frame);
    onVisualStop(() => {
      cancelAnimationFrame(WHEEL_RAF);
      WHEEL_RAF = 0;
      ui.wheelSpinning = false;
    });
  }
  function showWheel(idx) {
    if (!$("wheelOut")) return;
    const [name, keys] = WHEEL[idx];
    const list = BOOKS.filter((b) => matchKeys(b, keys)).slice(0, 8);
    unlock("roda");
    bumpQuest("wheel1");
    S.stats.wheel += 1;
    addXp(10, "Roda tema");
    $("wheelOut").innerHTML = `<h2>${esc(name)}</h2>
      <div class="row2"><button class="btn violet" id="toGacha" type="button">Ke Gacha</button>
      <button class="btn mint" id="toList" type="button">Ke Pustaka</button></div>
      ${list.map((b) => cardHtml(b)).join("")}`;
    $("toGacha").onclick = () => {
      ui.gachaShelf = "";
      ui.gachaKeys = keys;
      go("gacha");
    };
    $("toList").onclick = () => {
      ui.q = name;
      ui.shown = PAGE;
      go("beranda");
    };
  }

  const INGS = ["Kultivasi / Xianxia", "Dunia Hiburan", "CEO / Dunia Kerja", "Kampus", "Transmigrasi", "Masuk ke Novel", "Terlahir Kembali", "Istana", "Kuno / Kerajaan", "Sistem", "ABO", "Kiamat", "Manis", "Angst", "Menyamar Jadi Laki-Laki", "Pernikahan Kontrak"];
  function renderAlchemy(root, back) {
    root.innerHTML = `${back}<div class="panel"><h2>Racik Novel</h2>
      <p class="muted">Pilih 2 atau 3 bahan trope, lalu racik.</p>
      <div class="ings mt8">${INGS.map((t) => `<button class="chip ${ui.alchemy.includes(t) ? "on" : ""}" data-ing="${esc(t)}" type="button">${esc(t)}</button>`).join("")}</div>
      <button class="btn violet wide mt8" id="brewBtn" type="button">Racik!</button>
      <div id="brewOut" class="mt8"></div></div>`;
    $("arcadeBack").onclick = () => {
      stopVisual();
      ui.arcade = "";
      renderArcade();
    };
    root.querySelectorAll("[data-ing]").forEach((btn) => {
      btn.onclick = () => {
        const t = btn.dataset.ing;
        if (ui.alchemy.includes(t)) ui.alchemy = ui.alchemy.filter((x) => x !== t);
        else if (ui.alchemy.length < 3) ui.alchemy.push(t);
        renderArcade();
      };
    });
    $("brewBtn").onclick = brew;
  }
  function brew() {
    if (ui.alchemy.length < 2) return toast("Pilih minimal 2 bahan");
    const keys = ui.alchemy.map((t) => t.toLowerCase());
    let list = BOOKS.filter((b) => keys.every((k) => hay(b).includes(k.split(" ")[0]) || hay(b).includes(k)));
    let note = `${list.length} novel memuat semua bahan.`;
    if (list.length < 4) {
      list = BOOKS.filter((b) => keys.filter((k) => hay(b).includes(k.split(" / ")[0].toLowerCase()) || hay(b).includes(k)).length >= 2);
      note = "Kombinasi ketat sepi, ini yang paling dekat.";
    }
    unlock("racik");
    addXp(12, "Racik novel");
    $("brewOut").innerHTML = `<p class="muted">${esc(note)}</p>` + list.slice(0, 10).map((b) => cardHtml(b)).join("");
  }

  const STAGES = [
    [1, "Pemanasan", 1, 99],
    [2, "Langkah Ringan", 100, 130],
    [3, "Mulai Panjang", 131, 160],
    [4, "Napas Sedang", 161, 190],
    [5, "Setengah Jalan", 191, 220],
    [6, "Rak Tebal", 221, 260],
    [7, "Hampir Epik", 261, 300],
    [8, "Lembaran Berat", 301, 350],
    [9, "Menjelang Boss", 351, 399],
    [10, "Boss Novel Epik", 400, 9999],
  ];
  function renderMap(root, back) {
    root.innerHTML = `${back}<div class="panel"><h2>Peta Petualangan Baca</h2><p class="muted">Selesaikan 1 novel di stage untuk membuka berikutnya.</p></div>
      <div class="map">${STAGES.map((st) => {
        const locked = st[0] > S.map;
        const done = !!S.mapDone[st[0]];
        return `<div class="stage ${locked ? "lock" : ""} ${done ? "done" : ""}">
          <div class="dot">${done ? "★" : st[0]}</div>
          <div class="body"><b>Stage ${st[0]}: ${esc(st[1])}</b>
          <p class="muted">${st[2]}–${st[3] > 9000 ? "400+" : st[3]} hal</p>
          ${locked ? `<span class="muted">Terkunci</span>` : `<button class="mini" data-stage="${st[0]}" type="button">Buka novel</button>`}</div>
        </div>`;
      }).join("")}</div>`;
    $("arcadeBack").onclick = () => {
      stopVisual();
      ui.arcade = "";
      renderArcade();
    };
    root.querySelectorAll("[data-stage]").forEach((btn) => {
      btn.onclick = () => openStage(Number(btn.dataset.stage));
    });
  }
  function openStage(n) {
    const st = STAGES[n - 1];
    const list = BOOKS.filter((b) => b.pages >= st[2] && b.pages <= st[3]).slice(0, 12);
    $("sheet").classList.add("on");
    $("sheetCard").classList.remove("novel-sheet");
    $("sheetCard").innerHTML = `<button class="mini" id="closeSheet" type="button">Tutup</button>
      <h2>Stage ${n}: ${esc(st[1])}</h2>
      ${list.map((b) => cardHtml(b, `<button class="mini" data-cleared="${n}" data-book="${b.id}" type="button">Tandai stage</button>`)).join("")}`;
    $("closeSheet").onclick = closeSheet;
    $("sheetCard").querySelectorAll("[data-cleared]").forEach((btn) => {
      btn.onclick = (e) => {
        e.stopPropagation();
        const stage = Number(btn.dataset.cleared);
        S.mapDone[stage] = Number(btn.dataset.book);
        if (S.map === stage && stage < 10) S.map = stage + 1;
        unlock("peta");
        addXp(18, "Stage " + stage);
        closeSheet();
        renderArcade();
      };
    });
  }

  function renderGuess(root, back) {
    if (!ui.guess) {
      root.innerHTML = `${back}<div class="panel"><h2>Tebak Genre</h2><p class="muted">Menyiapkan cuplikan…</p></div>`;
      $("arcadeBack").onclick = () => {
        stopVisual();
        ui.arcade = "";
        renderArcade();
      };
      newGuess();
      return;
    }
    const g = ui.guess;
    root.innerHTML = `${back}<div class="panel"><h2>Tebak Genre</h2>
      <p class="syn">${esc(g.snip)}</p>
      <div class="stack">${g.opts.map((o) => `<button class="btn ghost" data-guess="${esc(o)}" type="button">${esc(o)}</button>`).join("")}</div>
      <div id="guessOut" class="mt8"></div></div>`;
    $("arcadeBack").onclick = () => {
      stopVisual();
      ui.arcade = "";
      renderArcade();
    };
    root.querySelectorAll("[data-guess]").forEach((btn) => {
      btn.onclick = () => answerGuess(btn.dataset.guess);
    });
  }
  async function newGuess() {
    const b = pick(BOOKS);
    const syn = await synopsis(b.id);
    const snip = syn.replace(/\s+/g, " ").slice(80, 260) + "…";
    const opts = shuffle([b.genre, ...shuffle(DATA.genres.filter((g) => g !== b.genre)).slice(0, 3)]);
    ui.guess = { id: b.id, snip, opts, answer: b.genre };
    if (ui.arcade === "guess") renderArcade();
  }
  async function answerGuess(val) {
    const g = ui.guess;
    if (!g) return;
    const ok = val === g.answer;
    bumpQuest("guess1");
    if (ok) {
      S.guessOk += 1;
      addXp(15, "Tebakan benar");
      if (S.guessOk >= 3) unlock("tebak");
    } else toast("Belum tepat");
    const b = book(g.id);
    $("guessOut").innerHTML = `<p><b>${ok ? "Benar" : "Kurang tepat"}.</b> Genre: ${esc(g.answer)}</p>${cardHtml(b)}
      <button class="btn sky wide" id="guessAgain" type="button">Soal berikutnya</button>`;
    $("guessAgain").onclick = () => {
      ui.guess = null;
      newGuess();
    };
  }

  function renderGem(root, back) {
    root.innerHTML = `${back}<div class="panel center"><h2>Peti Hidden Gem</h2>
      <div class="chest" id="chest"></div>
      <button class="btn gold wide" id="openChest" type="button">Buka Peti</button>
      <div id="gemOut" class="mt8"></div></div>`;
    $("arcadeBack").onclick = () => {
      stopVisual();
      ui.arcade = "";
      renderArcade();
    };
    $("openChest").onclick = openChest;
  }
  async function openChest() {
    $("chest").classList.add("open");
    const rareTags = DATA.tags
      .map((t, i) => [t, BOOKS.filter((b) => b.tags.includes(t)).length])
      .filter((x) => x[1] > 0 && x[1] <= 40)
      .map((x) => x[0]);
    let pool = BOOKS.filter((b) => b.likes < 900 || b.tags.some((t) => rareTags.includes(t)));
    if (!pool.length) pool = BOOKS.filter((b) => b.likes < 1500);
    const b = pick(pool);
    const syn = await synopsis(b.id);
    unlock("peti");
    bumpQuest("gem1");
    S.stats.gem += 1;
    addXp(12, "Hidden gem");
    $("gemOut").innerHTML = `${cardHtml(b)}<div class="syn">${esc(syn)}</div>
      <a class="btn mint wide" style="display:grid;place-items:center;text-decoration:none" href="${esc(urlOf(b))}" target="_blank" rel="noopener">Baca di 52shuku</a>`;
  }

  function renderFortune(root, back) {
    ensureFortune(false);
    const b = S.fortuneId != null ? book(S.fortuneId) : null;
    root.innerHTML = `${back}<div class="panel center"><h2>Kapsul Buku Keberuntungan</h2>
      <div class="capsule"></div>
      <p>${esc(S.fortuneMsg)}</p>
      <div id="fortuneBook">${b ? cardHtml(b) : ""}</div>
      <button class="btn coral wide mt8" id="crackMore" type="button">Pecah kapsul lagi</button></div>`;
    $("arcadeBack").onclick = () => {
      stopVisual();
      ui.arcade = "";
      renderArcade();
    };
    $("crackMore").onclick = () => {
      ensureFortune(true);
      renderArcade();
    };
    if (b) synopsis(b.id).then((syn) => {
      const box = $("fortuneBook");
      if (box) box.innerHTML = cardHtml(b) + `<div class="syn">${esc(syn)}</div>`;
    });
  }
  function ensureFortune(force) {
    const day = today();
    if (!force && S.fortuneDay === day && S.fortuneId != null) return;
    const rand = rng(seed("fortune-" + day + (force ? "-" + Date.now() : "")));
    const b = BOOKS[Math.floor(rand() * BOOKS.length)];
    S.fortuneDay = day;
    S.fortuneId = b.id;
    S.fortuneMsg = FORTUNES[Math.floor(rand() * FORTUNES.length)];
    unlock("kapsul");
    save();
  }

  function renderProfil() {
    const root = $("view-profil");
    const info = levelInfo(S.xp);
    const want = S.want.map((id) => book(id)).filter(Boolean);
    const read = S.read.map((id) => book(id)).filter(Boolean);
    root.innerHTML = `
      <div class="profile-banner">
        <div class="profile-top">
          <span class="rank-emblem" aria-hidden="true">Lv.${info.lv}</span>
          <div>
            <h2>Kartu Pembaca</h2>
            <p>${esc(info.name)} · ${S.xp} XP</p>
          </div>
        </div>
        <div class="xp profile-xp" aria-hidden="true"><i style="width:${info.pct}%"></i></div>
        <div class="profile-stats">
          <div class="pstat coral"><b>${S.want.length}</b><span>Ingin Dibaca</span></div>
          <div class="pstat mint"><b>${S.read.length}</b><span>Sudah Dibaca</span></div>
          <div class="pstat coral"><b>${S.album.length}</b><span>Kartu Gacha</span></div>
          <div class="pstat gold"><b>${S.badges.length}</b><span>Lencana</span></div>
        </div>
        <button class="btn gold wide profile-dl" id="dlProfil" type="button">Unduh Kartu Profil (PNG)</button>
      </div>
      ${questHtml()}
      <div class="panel"><h2>Lencana</h2>
        <div class="tags badge-show">${BADGES.map((b) => `<span class="tag ${S.badges.includes(b[0]) ? "got" : "lock"}">${esc(b[1])}</span>`).join("")}</div>
      </div>
      <div class="panel"><h2>Ingin Dibaca</h2>${want.slice(0, 12).map((b) => cardHtml(b)).join("") || `<p class="muted">Rak masih kosong.</p>`}</div>
      <div class="panel"><h2>Sudah Dibaca</h2>${read.slice(0, 12).map((b) => cardHtml(b)).join("") || `<p class="muted">Belum ada yang ditandai.</p>`}</div>
    `;
    $("dlProfil").onclick = downloadProfil;
  }
  function downloadProfil() {
    const info = levelInfo(S.xp);
    const c = document.createElement("canvas");
    c.width = 900;
    c.height = 1200;
    const ctx = c.getContext("2d");
    ctx.fillStyle = "#E6EEF1";
    ctx.fillRect(0, 0, 900, 1200);
    ctx.fillStyle = "#32505C";
    ctx.fillRect(0, 0, 900, 180);
    ctx.fillStyle = "#fff";
    ctx.font = "bold 48px sans-serif";
    ctx.fillText("Kartu Pembaca 52shuku", 48, 90);
    ctx.font = "28px sans-serif";
    ctx.fillText(`Lv. ${info.lv} ${info.name}`, 48, 140);
    ctx.fillStyle = "#242B2D";
    ctx.font = "bold 32px sans-serif";
    ctx.fillText(`${S.xp} XP`, 48, 250);
    ctx.fillText(`${S.read.length} sudah dibaca`, 48, 310);
    ctx.fillText(`${S.want.length} ingin dibaca`, 48, 370);
    ctx.fillText(`${S.album.length} kartu gacha`, 48, 430);
    ctx.fillText(`${S.badges.length} lencana`, 48, 490);
    ctx.font = "24px sans-serif";
    BADGES.filter((b) => S.badges.includes(b[0])).slice(0, 10).forEach((b, i) => {
      ctx.fillText("★ " + b[1], 48, 560 + i * 40);
    });
    const a = document.createElement("a");
    a.href = c.toDataURL("image/png");
    a.download = "kartu-profil-52shuku.png";
    a.click();
  }

  function go(view) {
    if (ui.view !== view) ui.playFs = false;
    ui.view = view;
    document.querySelectorAll(".view").forEach((el) => el.classList.toggle("on", el.dataset.view === view));
    document.querySelectorAll(".nav button").forEach((btn) => btn.classList.toggle("on", btn.dataset.go === view));
    if (view === "beranda") renderBeranda();
    if (view === "bingo") renderBingo();
    if (view === "gacha") renderGacha();
    if (view === "arcade") renderArcade();
    if (view === "profil") renderProfil();
    if (view !== "bingo" && view !== "gacha") ui.playFs = false;
    syncPlayChrome();
    window.scrollTo(0, 0);
  }

  function claimQuest(id) {
    const q = QUEST_POOL.find((x) => x[0] === id);
    const need = id === "open3" ? 3 : 1;
    if ((S.questProg[id] || 0) < need || S.claimed.includes(id)) return;
    S.claimed.push(id);
    addXp(q[2], "Misi harian");
    if (S.claimed.length >= 3) unlock("misi");
    save();
    go(ui.view);
  }

  document.addEventListener("click", (e) => {
    if (e.target.closest("#footerTop")) {
      window.scrollTo({ top: 0, behavior: "smooth" });
      return;
    }
    const goBtn = e.target.closest("[data-go]");
    if (goBtn) {
      stopVisual();
      ui.arcade = "";
      go(goBtn.dataset.go);
      return;
    }
    const zonaBtn = e.target.closest("[data-zona]");
    if (zonaBtn) {
      stopVisual();
      ui.arcade = "zona";
      go("arcade");
      return;
    }
    const arc = e.target.closest("[data-arcade]");
    if (arc) {
      stopVisual();
      ui.arcade = arc.dataset.arcade;
      go("arcade");
      return;
    }
    const want = e.target.closest("[data-want]");
    if (want) {
      e.stopPropagation();
      toggleWant(Number(want.dataset.want));
      refreshSheetActions(Number(want.dataset.want));
      go(ui.view);
      return;
    }
    const read = e.target.closest("[data-read]");
    if (read) {
      e.stopPropagation();
      toggleRead(Number(read.dataset.read));
      refreshSheetActions(Number(read.dataset.read));
      go(ui.view);
      return;
    }
    const claim = e.target.closest("[data-claim]");
    if (claim) {
      claimQuest(claim.dataset.claim);
      return;
    }
    const openBtn = e.target.closest("button[data-open]");
    if (openBtn) {
      openNovel(Number(openBtn.dataset.open));
      return;
    }
    const open = e.target.closest("[data-open]");
    if (open && !e.target.closest("button")) {
      openNovel(Number(open.dataset.open));
      return;
    }
    if (open && e.target.closest("[data-open]") && e.target.matches("[data-open], .ttl, .teaser, .meta, .card")) {
      openNovel(Number(open.dataset.open));
    }
  });
  $("sheet").addEventListener("click", (e) => {
    if (e.target.id === "sheet") closeSheet();
  });
  $("badgeBtn").onclick = () => go("profil");
  if ($("gameHudBack")) $("gameHudBack").onclick = () => exitPlay();
  if ($("gameHudMute")) $("gameHudMute").onclick = () => window.dispatchEvent(new Event("p52-mute-toggle"));
  window.addEventListener("three-ready", () => {
    if (ui.view === "arcade" && ui.arcade) renderArcade();
    else if (playModeOn()) mountThree();
  });
  window.P52 = {
    snapshot() {
      return {
        claw: CLAW,
        pinata: PINATA,
        pinball: PINBALL,
        stack: STACK,
        cookie: COOKIE,
        plinko: PLINKO,
        slot: SLOT,
        gasha: GASHA,
        race: RACE,
        whack: WHACK,
        safe: SAFE,
        soup: SOUP,
        balloon: BALLOON,
        catch: CATCH,
      };
    },
    pinataHit() {
      if ($("pinataBtn")) $("pinataBtn").click();
      else if ($("pinataTap")) $("pinataTap").click();
    },
    cookieHit() {
      if ($("cookieTapBtn")) $("cookieTapBtn").click();
      else if ($("cookieTap")) $("cookieTap").click();
    },
    whackHit(i) {
      const btn = document.querySelector(`[data-whack="${i}"]`);
      if (btn) btn.click();
    },
    balloonHit(i) {
      const btn = document.querySelector(`[data-balloon="${i}"]`);
      if (btn) btn.click();
    },
    catchMove(pct) {
      if (!CATCH) return;
      CATCH.basket = Math.max(12, Math.min(88, pct));
    },
    clawAim(pos) {
      if (!CLAW || CLAW.busy) return;
      CLAW.pos = pos;
      renderArcade();
    },
    clawDrop() {
      if ($("clawDrop")) $("clawDrop").click();
    },
    pinballShoot() {
      if ($("pinballShoot") && !$("pinballShoot").disabled) $("pinballShoot").click();
    },
    stackDrop() {
      if ($("stackDrop")) $("stackDrop").click();
    },
    plinkoDrop() {
      if ($("plinkoDrop") && !$("plinkoDrop").disabled) $("plinkoDrop").click();
    },
    slotSpin() {
      if ($("slotSpin") && !$("slotSpin").disabled) $("slotSpin").click();
    },
    gashaSpin() {
      if ($("gashaKnob")) $("gashaKnob").click();
    },
    scratchDrag() {
      if ($("scratchAll") && SCRATCH && !SCRATCH.revealed) $("scratchAll").click();
    },
    playHud(state) {
      if (!PLAY3D || !state) return;
      PLAY3D.live = state;
      if ($("gameHudScore")) $("gameHudScore").textContent = play3dScore();
    },
    playWin(note) {
      if (!PLAY3D || PLAY3D.prize) return;
      PLAY3D.won = true;
      PLAY3D.note = note || "Hadiah Arcade 3D";
      PLAY3D.prize = pick(BOOKS);
      addXp(12, PLAY3D.note);
      renderArcade();
    },
    playLose(note) {
      if (!PLAY3D) return;
      PLAY3D.lost = true;
      PLAY3D.note = note || "Ronde selesai";
      renderArcade();
    },
  };

  async function boot() {
    paintHud();
    ensureQuests();
    try {
      await loadHome();
      renderBeranda();
      await loadIndex();
      renderBeranda();
    } catch (err) {
      $("view-beranda").innerHTML = `<p>Katalog gagal dimuat. Coba muat ulang.</p>`;
      console.error(err);
    }
  }
  boot();
})();
