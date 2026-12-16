/* ==========================================================================
   EcoPulse v10 — Unified Client-Side Engine
   By Kevin (1143501) & York (1143513) · IBPI Apartment
   ========================================================================== */

const KEYS = {
    PROFILE: "ecopulse_profile_v10",
    LOGS: "ecopulse_logs_v10",
    GAME: "ecopulse_gamestate_v10",
    THEME: "ecopulse_theme_v10",
    BOT_CHAT: "ecopulse_bot_history_v10"
};

const YEARLY_RANKS = [
    { id: "beginner", name: "Beginner", emoji: "🌱", min: 0, mascot: "Sprout Bunny", color: "#16a34a", bg: "#dcfce7", desc: "Fresh campus eco-explorer taking first green steps." },
    { id: "bronze", name: "Bronze", emoji: "🥉", min: 1000, mascot: "Acorn Squirrel", color: "#b45309", bg: "#fef3c7", desc: "Consistent habit builder saving plastic & energy weekly." },
    { id: "silver", name: "Silver", emoji: "🥈", min: 3000, mascot: "River Otter", color: "#475569", bg: "#e2e8f0", desc: "Dedicated campus advocate inspiring dorm & class peers." },
    { id: "gold", name: "Gold", emoji: "🥇", min: 6000, mascot: "Formosan Sun Bear", color: "#d97706", bg: "#fef9c3", desc: "High-impact climate defender leading low-carbon campus life." },
    { id: "emerald", name: "Emerald", emoji: "💚", min: 10000, mascot: "Taiwan Blue Magpie", color: "#059669", bg: "#d1fae5", desc: "Elite forest keeper championing SDG 12 & SDG 13 all semester." },
    { id: "diamond", name: "Diamond", emoji: "💎", min: 15000, mascot: "Clouded Leopard", color: "#0284c7", bg: "#e0f2fe", desc: "Rare sustainability steward setting the gold standard on campus." },
    { id: "master", name: "Master Legend", emoji: "👑", min: 22000, mascot: "Cypress Forest Spirit", color: "#7c3aed", bg: "#f3e8ff", desc: "Legendary year-round guardian of a net-zero campus." }
];

const TREE_STAGES = [
    { stage: 1, name: "Magic Acorn", emoji: "🌰", minXp: 0, rewardPts: 0 },
    { stage: 2, name: "Tiny Sprout", emoji: "🌱", minXp: 50, rewardPts: 150 },
    { stage: 3, name: "Young Sapling", emoji: "🌿", minXp: 150, rewardPts: 250 },
    { stage: 4, name: "Blooming Campus Tree", emoji: "🌸", minXp: 300, rewardPts: 400 },
    { stage: 5, name: "Ancient Forest Guardian", emoji: "🌳", minXp: 500, rewardPts: 1000 }
];

const TRASH_POOL = [
    { name: "Rinsed PET Boba Cup", emoji: "🧋", bin: "recycle", hint: "Empty liquid & tear off plastic film first" },
    { name: "Greasy Pizza Box", emoji: "🍕", bin: "general", hint: "Oil-soaked cardboard contaminates paper pulp" },
    { name: "Thermal Store Receipt", emoji: "🧾", bin: "general", hint: "BPA/BPS chemical coating cannot be recycled" },
    { name: "Flattened Tetra Pak Milk Carton", emoji: "🧃", bin: "recycle", hint: "Rinse & flatten aseptic drink cartons" },
    { name: "Leftover Bento Rice & Veggies", emoji: "🍱", bin: "compost", hint: "Edible food scraps go to compost/swill" },
    { name: "Hard Pork Bones & Clam Shells", emoji: "🦴", bin: "general", hint: "Hard shells & big bones damage compost grinders" },
    { name: "Used Coffee Grounds", emoji: "☕", bin: "compost", hint: "Great organic matter for campus soil compost" },
    { name: "Rinsed Aluminum Soda Can", emoji: "🥫", bin: "recycle", hint: "Clean aluminum is 100% infinitely recyclable" },
    { name: "PE-Lined Hot Coffee Paper Cup", emoji: "🥤", bin: "general", hint: "Plastic inner lining requires special processing; rinse or trash if soiled" },
    { name: "Used AA / AAA Batteries", emoji: "🔋", bin: "recycle", hint: "Drop off at convenience store battery recycling bin" },
    { name: "Disposable Bamboo Chopsticks", emoji: "🥢", bin: "general", hint: "Single-use bamboo/wood belongs in general waste" },
    { name: "Clean A4 Lecture Notes", emoji: "📄", bin: "recycle", hint: "Clean unsoiled paper goes in paper recycling" },
    { name: "Banana Peel & Apple Core", emoji: "🍌", bin: "compost", hint: "Fruit scraps belong in organic food waste" },
    { name: "Rinsed #5 PP Lunchbox", emoji: "🥡", bin: "recycle", hint: "Rinse oil off plastic #5 food containers before recycling" },
    { name: "Boba Plastic Straw & Sealing Film", emoji: "🎞️", bin: "general", hint: "Small loose plastic films & straws go in general trash" },
    { name: "Crushed Eggshells", emoji: "🥚", bin: "compost", hint: "Calcium-rich organic waste for composting" },
    { name: "Glass Soy Sauce / Tea Bottle", emoji: "🍾", bin: "recycle", hint: "Rinse glass bottles and remove metal caps" },
    { name: "Used Tissue & Napkins", emoji: "🤧", bin: "general", hint: "Short fibers & hygiene waste are non-recyclable" },
    { name: "Clean Corrugated Parcel Box", emoji: "📦", bin: "recycle", hint: "Remove tape & flatten cardboard boxes" },
    { name: "Spoiled Dorm Yogurt (Emptied)", emoji: "🥛", bin: "compost", hint: "Pour spoiled dairy into food waste; rinse cup separately" },
    { name: "Broken Ceramic Mug", emoji: "🏺", bin: "general", hint: "Ceramics have a different melting point from glass" },
    { name: "Clean Tin Cookie Box", emoji: "🍪", bin: "recycle", hint: "Metal containers go in metal/can recycling" },
    { name: "Tea Leaves & Paper Tea Bag", emoji: "🍵", bin: "compost", hint: "Loose tea leaves go straight into compost" },
    { name: "Styrofoam Takeout Tray", emoji: "⬜", bin: "general", hint: "Soiled expanded polystyrene goes in general trash" },
    { name: "Rinsed Shampoo HDPE Bottle", emoji: "🧴", bin: "recycle", hint: "Plastic #2 bottles are high-value recyclables" },
    { name: "Old Cotton Dorm T-Shirt (Clean)", emoji: "👕", bin: "recycle", hint: "Clean wearable textiles go to campus clothing collection" },
    { name: "Bubble Wrap & Foam Mailer", emoji: "🫧", bin: "general", hint: "Mixed mailing plastics belong in general waste" },
    { name: "Avocado Pit & Mango Seed", emoji: "🥭", bin: "compost", hint: "Fruit pits go into organic waste" }
];

const HIGHER_LOWER_POOL = [
    { title: "1 Braised Beef Bento Box", sub: "Lunch at campus food court", co2: 2.50, emoji: "🥩" },
    { title: "15 Single-Use Boba Cups", sub: "2 weeks of afternoon takeout drinks", co2: 2.25, emoji: "🧋" },
    { title: "10 km Scooter Commute", sub: "Round-trip gas scooter ride", co2: 1.20, emoji: "🛵" },
    { title: "Dorm AC at 20°C for 6 Hours", sub: "Without electric fan circulation", co2: 1.85, emoji: "❄️" },
    { title: "1 New Fast-Fashion T-Shirt", sub: "Cotton farming, dyeing & shipping", co2: 6.50, emoji: "👕" },
    { title: "30 Days of Paperless E-Invoices", sub: "Using mobile carrier barcode", co2: 2.40, emoji: "📱" },
    { title: "1 Vegetarian Tofu & Veggie Bento", sub: "Plant-powered campus lunch", co2: 0.45, emoji: "🥗" },
    { title: "10 km UBike / Walking Trip", sub: "Zero-tailpipe campus commute", co2: 0.05, emoji: "🚲" },
    { title: "4 Hot-Water Dorm Laundry Loads", sub: "Heating water for washing machine", co2: 2.20, emoji: "🧺" },
    { title: "1 Bottled Water Every Day for a Week", sub: "7 single-use 600ml PET bottles", co2: 1.26, emoji: "💧" },
    { title: "150 km High-Speed Rail Trip", sub: "Taoyuan to Taichung round trip", co2: 4.80, emoji: "🚄" },
    { title: "150 km Solo Gasoline Car Drive", sub: "Highway weekend trip", co2: 28.50, emoji: "🚗" },
    { title: "Leaving PC & Chargers On 24/7 (1 Wk)", sub: "Standby vampire power draw", co2: 1.75, emoji: "🔌" },
    { title: "1 Locally Grown Guava & Banana Pack", sub: "Zero air-freight campus snack", co2: 0.18, emoji: "🍌" },
    { title: "1 Imported Air-Freighted Steak Dinner", sub: "High-emission beef + cold cargo", co2: 7.80, emoji: "🍽️" },
    { title: "20 Flights of Campus Stairs", sub: "Skipping the elevator all week", co2: 0.02, emoji: "🏃" }
];

/* ==========================================================================
   1. Real-Time Taiwan Standard Time (Asia/Taipei) Helpers
   ========================================================================== */
function getTaiwanNowInfo() {
    const now = new Date();
    const fmt = new Intl.DateTimeFormat("en-CA", {
        timeZone: "Asia/Taipei",
        year: "numeric",
        month: "2-digit",
        day: "2-digit",
        hour: "2-digit",
        minute: "2-digit",
        second: "2-digit",
        hour12: false
    });
    const parts = {};
    fmt.formatToParts(now).forEach(p => {
        if (p.type !== "literal") parts[p.type] = p.value;
    });
    const hour = parts.hour === "24" ? "00" : parts.hour;
    const dateKey = `${parts.year}-${parts.month}-${parts.day}`;
    const timeStr = `${hour}:${parts.minute}:${parts.second}`;

    // Compute exact milliseconds until next Taiwan midnight (UTC+8)
    const twNowMs = now.getTime() + 8 * 3600 * 1000;
    const msPerDay = 24 * 3600 * 1000;
    const msIntoDay = ((twNowMs % msPerDay) + msPerDay) % msPerDay;
    const msUntilMidnight = msPerDay - msIntoDay;

    const remSec = Math.floor(msUntilMidnight / 1000);
    const hh = String(Math.floor(remSec / 3600)).padStart(2, "0");
    const mm = String(Math.floor((remSec % 3600) / 60)).padStart(2, "0");
    const ss = String(remSec % 60).padStart(2, "0");
    const countdownStr = `${hh}:${mm}:${ss}`;

    // Compute Taiwan Monday-anchored Week Key & Weekly Countdown
    const twDayIndex = Math.floor(twNowMs / msPerDay); // days since 1970-01-01 (Thursday = 0)
    // Thursday is day 0 -> Monday is (dayIndex - 4) mod 7
    const daysSinceMonday = (((twDayIndex - 4) % 7) + 7) % 7;
    const mondayDayIndex = twDayIndex - daysSinceMonday;
    const weekKey = `TW-W-${mondayDayIndex}`;

    const msIntoWeek = daysSinceMonday * msPerDay + msIntoDay;
    const msPerWeek = 7 * msPerDay;
    const msUntilNextMonday = msPerWeek - msIntoWeek;
    const wSec = Math.floor(msUntilNextMonday / 1000);
    const wd = Math.floor(wSec / 86400);
    const wh = String(Math.floor((wSec % 86400) / 3600)).padStart(2, "0");
    const wm = String(Math.floor((wSec % 3600) / 60)).padStart(2, "0");
    const ws = String(wSec % 60).padStart(2, "0");
    const weeklyCountdownStr = `${wd}d ${wh}h ${wm}m ${ws}s`;

    return { dateKey, timeStr, countdownStr, weekKey, weeklyCountdownStr };
}

/* ==========================================================================
   2. State & LocalStorage Accessors
   ========================================================================== */
function getProfile() {
    const raw = JSON.parse(localStorage.getItem(KEYS.PROFILE));
    return raw || {
        isRegistered: false,
        name: "Guest",
        studentId: "",
        dept: "IBPI Apartment",
        dailyGoal: 5.0
    };
}

function saveProfile(prof) {
    localStorage.setItem(KEYS.PROFILE, JSON.stringify(prof));
}

function getLogs() {
    return JSON.parse(localStorage.getItem(KEYS.LOGS)) || {};
}

function saveLogs(logs) {
    localStorage.setItem(KEYS.LOGS, JSON.stringify(logs));
}

function getGameState() {
    const tw = getTaiwanNowInfo();
    const raw = JSON.parse(localStorage.getItem(KEYS.GAME)) || {};
    const state = {
        bonusPoints: Number(raw.bonusPoints) || 0,
        questState: raw.questState || { weekKey: tw.weekKey, completed: {} },
        treeXp: Number(raw.treeXp) || 0,
        treeClaimedStages: Array.isArray(raw.treeClaimedStages) ? raw.treeClaimedStages : [],
        treeWaterDate: raw.treeWaterDate || "",
        treeSunDate: raw.treeSunDate || "",
        trashPlayedDate: raw.trashPlayedDate || "",
        trashBestScore: Number(raw.trashBestScore) || 0,
        trashLastPoints: Number(raw.trashLastPoints) || 0,
        hlPlayedDate: raw.hlPlayedDate || "",
        hlLastSummary: raw.hlLastSummary || ""
    };

    // Automatic Weekly Quest Reset on Taiwan Monday 00:00
    if (state.questState.weekKey !== tw.weekKey) {
        state.questState = { weekKey: tw.weekKey, completed: {} };
        saveGameState(state);
    }
    return state;
}

function saveGameState(state) {
    localStorage.setItem(KEYS.GAME, JSON.stringify(state));
}

function computeUserTotals() {
    const profile = getProfile();
    const logs = getLogs();
    const game = getGameState();
    const entries = Object.values(logs);
    const activeDays = entries.length;
    const totalCo2 = entries.reduce((sum, e) => sum + (Number(e.totalCo2) || 0), 0);

    // Every 1 kg CO2e saved = 100 Eco-Points + 50 pts per logged day + game/quest/tree milestone points
    const logPoints = Math.round(totalCo2 * 100) + activeDays * 50;
    const totalPoints = logPoints + game.bonusPoints;

    let rankIdx = 0;
    for (let i = 0; i < YEARLY_RANKS.length; i++) {
        if (totalPoints >= YEARLY_RANKS[i].min) rankIdx = i;
    }
    const currentRank = YEARLY_RANKS[rankIdx];
    const nextRank = YEARLY_RANKS[rankIdx + 1] || null;

    // Independent Virtual Tree stage
    let treeIdx = 0;
    for (let i = 0; i < TREE_STAGES.length; i++) {
        if (game.treeXp >= TREE_STAGES[i].minXp) treeIdx = i;
    }

    return {
        profile,
        logs,
        game,
        activeDays,
        totalCo2,
        totalPoints,
        rankIdx,
        currentRank,
        nextRank,
        treeIdx,
        treeStage: TREE_STAGES[treeIdx],
        nextTreeStage: TREE_STAGES[treeIdx + 1] || null
    };
}

/* ==========================================================================
   3. Built-In Scannable QR Code Matrix Generator (Online + 100% Offline Ready)
   ========================================================================== */
function renderQRCodeToElement(container, text, size = 176) {
    if (!container) return;
    container.innerHTML = "";

    // Use qrcode-generator library if loaded, otherwise use built-in pure JS QR matrix encoder
    if (typeof window.qrcode === "function") {
        try {
            const qr = window.qrcode(0, "M");
            qr.addData(text);
            qr.make();
            const count = qr.getModuleCount();
            const canvas = document.createElement("canvas");
            canvas.width = size;
            canvas.height = size;
            const ctx = canvas.getContext("2d");
            const tile = size / (count + 4);
            ctx.fillStyle = "#ffffff";
            ctx.fillRect(0, 0, size, size);
            ctx.fillStyle = "#0f172a";
            for (let r = 0; r < count; r++) {
                for (let c = 0; c < count; c++) {
                    if (qr.isDark(r, c)) {
                        ctx.fillRect(
                            Math.round((c + 2) * tile),
                            Math.round((r + 2) * tile),
                            Math.ceil(tile),
                            Math.ceil(tile)
                        );
                    }
                }
            }
            container.appendChild(canvas);
            return canvas;
        } catch (e) {
            // Fall through to built-in ISO QR encoder
        }
    }

    // Pure Vanilla JS ISO-18004 Byte-Mode QR Code Encoder (Versions 1-6, ECC Level L)
    const canvas = buildPureJsQrCanvas(text, size);
    container.appendChild(canvas);
    return canvas;
}

function buildPureJsQrCanvas(text, size = 176) {
    const dataBytes = Array.from(new TextEncoder().encode(text));
    // Version capacities for Byte mode, ECC-L: V1=17, V2=32, V3=53, V4=78, V5=106, V6=134
    const versions = [
        { v: 1, cap: 17, total: 26, dataCw: 19, ecCw: 7, align: [] },
        { v: 2, cap: 32, total: 44, dataCw: 34, ecCw: 10, align: [6, 18] },
        { v: 3, cap: 53, total: 70, dataCw: 55, ecCw: 15, align: [6, 22] },
        { v: 4, cap: 78, total: 100, dataCw: 80, ecCw: 20, align: [6, 26] },
        { v: 5, cap: 106, total: 134, dataCw: 108, ecCw: 26, align: [6, 30] },
        { v: 6, cap: 134, total: 172, dataCw: 136, ecCw: 36, align: [6, 34] }
    ];
    let spec = versions.find(x => dataBytes.length <= x.cap);
    if (!spec) {
        spec = versions[versions.length - 1];
        dataBytes.length = spec.cap;
    }

    const v = spec.v;
    const n = 17 + v * 4;
    const grid = Array.from({ length: n }, () => Array(n).fill(null));
    const fixed = Array.from({ length: n }, () => Array(n).fill(false));

    function setMod(r, c, val, isFixed = true) {
        if (r >= 0 && r < n && c >= 0 && c < n) {
            grid[r][c] = val ? 1 : 0;
            if (isFixed) fixed[r][c] = true;
        }
    }

    function placeFinder(r0, c0) {
        for (let r = -1; r <= 7; r++) {
            for (let c = -1; c <= 7; c++) {
                const inBox = r >= 0 && r <= 6 && c >= 0 && c <= 6;
                const dark = inBox && (r === 0 || r === 6 || c === 0 || c === 6 || (r >= 2 && r <= 4 && c >= 2 && c <= 4));
                setMod(r0 + r, c0 + c, dark, true);
            }
        }
    }

    placeFinder(0, 0);
    placeFinder(0, n - 7);
    placeFinder(n - 7, 0);

    // Alignment pattern
    if (spec.align.length > 0) {
        const ac = spec.align[1];
        for (let r = -2; r <= 2; r++) {
            for (let c = -2; c <= 2; c++) {
                const dark = Math.abs(r) === 2 || Math.abs(c) === 2 || (r === 0 && c === 0);
                setMod(ac + r, ac + c, dark, true);
            }
        }
    }

    // Timing patterns
    for (let i = 8; i < n - 8; i++) {
        setMod(6, i, i % 2 === 0, true);
        setMod(i, 6, i % 2 === 0, true);
    }

    // Reserve format info + dark module
    for (let i = 0; i < 9; i++) {
        if (!fixed[8][i]) setMod(8, i, 0, true);
        if (!fixed[i][8]) setMod(i, 8, 0, true);
    }
    for (let i = 0; i < 8; i++) {
        setMod(8, n - 1 - i, 0, true);
        setMod(n - 1 - i, 8, 0, true);
    }
    setMod(n - 8, 8, 1, true);

    // Build bitstream (Byte mode = 0100)
    const bits = [];
    const pushBits = (val, len) => {
        for (let i = len - 1; i >= 0; i--) bits.push((val >> i) & 1);
    };
    pushBits(0b0100, 4);
    pushBits(dataBytes.length, 8);
    dataBytes.forEach(b => pushBits(b, 8));
    pushBits(0, Math.min(4, spec.dataCw * 8 - bits.length));
    while (bits.length % 8 !== 0) bits.push(0);
    const padBytes = [0xec, 0x11];
    let padIdx = 0;
    while (bits.length < spec.dataCw * 8) {
        pushBits(padBytes[padIdx % 2], 8);
        padIdx++;
    }

    const dataCw = [];
    for (let i = 0; i < bits.length; i += 8) {
        let byte = 0;
        for (let j = 0; j < 8; j++) byte = (byte << 1) | bits[i + j];
        dataCw.push(byte);
    }

    // GF(256) Reed-Solomon Error Correction
    const gfExp = new Array(512);
    const gfLog = new Array(256);
    let x = 1;
    for (let i = 0; i < 255; i++) {
        gfExp[i] = x;
        gfLog[x] = i;
        x <<= 1;
        if (x & 0x100) x ^= 0x11d;
    }
    for (let i = 255; i < 512; i++) gfExp[i] = gfExp[i - 255];
    const gfMul = (a, b) => (a === 0 || b === 0 ? 0 : gfExp[gfLog[a] + gfLog[b]]);

    let gen = [1];
    for (let i = 0; i < spec.ecCw; i++) {
        const next = new Array(gen.length + 1).fill(0);
        const factor = gfExp[i];
        for (let j = 0; j < gen.length; j++) {
            next[j] ^= gen[j];
            next[j + 1] ^= gfMul(gen[j], factor);
        }
        gen = next;
    }

    const msg = dataCw.concat(new Array(spec.ecCw).fill(0));
    for (let i = 0; i < dataCw.length; i++) {
        const coef = msg[i];
        if (coef !== 0) {
            for (let j = 0; j < gen.length; j++) {
                msg[i + j] ^= gfMul(gen[j], coef);
            }
        }
    }
    const allCw = dataCw.concat(msg.slice(dataCw.length));
    const allBits = [];
    allCw.forEach(cw => {
        for (let i = 7; i >= 0; i--) allBits.push((cw >> i) & 1);
    });

    // Zigzag placement + Mask 0 ((r + c) % 2 === 0)
    let bitPtr = 0;
    let upward = true;
    for (let col = n - 1; col > 0; col -= 2) {
        if (col === 6) col--;
        for (let step = 0; step < n; step++) {
            const r = upward ? n - 1 - step : step;
            for (let dx = 0; dx < 2; dx++) {
                const c = col - dx;
                if (!fixed[r][c]) {
                    const rawBit = bitPtr < allBits.length ? allBits[bitPtr++] : 0;
                    const masked = rawBit ^ ((r + c) % 2 === 0 ? 1 : 0);
                    grid[r][c] = masked;
                }
            }
        }
        upward = !upward;
    }

    // Format string for ECC-L (01) + Mask 0 (000) -> 0x77c4 (15 bits: 111011111000100)
    const fmtBits = [1, 1, 1, 0, 1, 1, 1, 1, 1, 0, 0, 0, 1, 0, 0];
    const fmtCoords1 = [
        [8, 0], [8, 1], [8, 2], [8, 3], [8, 4], [8, 5], [8, 7], [8, 8],
        [7, 8], [5, 8], [4, 8], [3, 8], [2, 8], [1, 8], [0, 8]
    ];
    const fmtCoords2 = [
        [n - 1, 8], [n - 2, 8], [n - 3, 8], [n - 4, 8], [n - 5, 8], [n - 6, 8], [n - 7, 8],
        [8, n - 8], [8, n - 7], [8, n - 6], [8, n - 5], [8, n - 4], [8, n - 3], [8, n - 2], [8, n - 1]
    ];
    for (let i = 0; i < 15; i++) {
        grid[fmtCoords1[i][0]][fmtCoords1[i][1]] = fmtBits[i];
        grid[fmtCoords2[i][0]][fmtCoords2[i][1]] = fmtBits[i];
    }

    const canvas = document.createElement("canvas");
    canvas.width = size;
    canvas.height = size;
    const ctx = canvas.getContext("2d");
    const tile = size / (n + 4);
    ctx.fillStyle = "#ffffff";
    ctx.fillRect(0, 0, size, size);
    ctx.fillStyle = "#0f172a";
    for (let r = 0; r < n; r++) {
        for (let c = 0; c < n; c++) {
            if (grid[r][c] === 1) {
                ctx.fillRect(
                    Math.round((c + 2) * tile),
                    Math.round((r + 2) * tile),
                    Math.ceil(tile),
                    Math.ceil(tile)
                );
            }
        }
    }
    return canvas;
}

/* ==========================================================================
   4. Cute Mascot Badge PNG Generator (HTML5 Canvas)
   ========================================================================== */
function drawMascotBadgeCanvas(canvas, tierIdx, totals) {
    if (!canvas) return;
    const ctx = canvas.getContext("2d");
    const tier = YEARLY_RANKS[tierIdx] || YEARLY_RANKS[0];
    const isUnlocked = totals.totalPoints >= tier.min;
    const w = canvas.width;
    const h = canvas.height;

    ctx.clearRect(0, 0, w, h);

    // Card Background
    ctx.fillStyle = "#ffffff";
    ctx.fillRect(0, 0, w, h);

    // Top Ribbon Header
    const grad = ctx.createLinearGradient(0, 0, w, 120);
    grad.addColorStop(0, "#14532d");
    grad.addColorStop(1, tier.color);
    ctx.fillStyle = grad;
    ctx.fillRect(0, 0, w, 112);

    ctx.fillStyle = "#ffffff";
    ctx.font = "bold 17px sans-serif";
    ctx.textAlign = "center";
    ctx.fillText("🌱 ECOPULSE YEARLY ACHIEVEMENT", w / 2, 36);
    ctx.font = "bold 22px sans-serif";
    ctx.fillText(`${tier.emoji} ${tier.name.toUpperCase()} TIER`, w / 2, 70);
    ctx.font = "12px monospace";
    ctx.fillText(`UNLOCK THRESHOLD: ${tier.min.toLocaleString()} PTS`, w / 2, 94);

    // Outer Medallion Ring
    const cx = w / 2;
    const cy = 205;
    ctx.beginPath();
    ctx.arc(cx, cy, 74, 0, Math.PI * 2);
    ctx.fillStyle = tier.bg;
    ctx.fill();
    ctx.lineWidth = 6;
    ctx.strokeStyle = tier.color;
    ctx.stroke();

    // Draw Cute Custom Vector Mascot Avatar inside Medallion
    drawCuteMascotIllustration(ctx, cx, cy + 8, tier.id, tier.color);

    // Mascot Name Pill
    ctx.fillStyle = tier.bg;
    ctx.fillRect(45, 294, w - 90, 28);
    ctx.fillStyle = tier.color;
    ctx.font = "bold 13px sans-serif";
    ctx.fillText(`MASCOT: ${tier.mascot.toUpperCase()}`, w / 2, 313);

    // Student & Affiliation Info
    ctx.fillStyle = "#1e293b";
    ctx.font = "bold 18px sans-serif";
    const displayName = totals.profile.name || "Campus Eco-Hero";
    ctx.fillText(displayName, w / 2, 348);

    ctx.fillStyle = "#475569";
    ctx.font = "13px sans-serif";
    const idStr = totals.profile.studentId ? `ID: ${totals.profile.studentId} · ` : "";
    ctx.fillText(`${idStr}${totals.profile.dept}`, w / 2, 370);

    ctx.fillStyle = tier.color;
    ctx.font = "bold 14px monospace";
    ctx.fillText(`CURRENT SCORE: ${totals.totalPoints.toLocaleString()} PTS`, w / 2, 396);

    ctx.fillStyle = "#64748b";
    ctx.font = "11px monospace";
    ctx.fillText(`ISSUED: ${getTaiwanNowInfo().dateKey} (TAIWAN TIME)`, w / 2, 416);

    // Watermark if previewing a higher tier not yet unlocked
    if (!isUnlocked) {
        ctx.save();
        ctx.translate(w / 2, h / 2);
        ctx.rotate(-0.35);
        ctx.fillStyle = "rgba(234, 88, 12, 0.16)";
        ctx.fillRect(-150, -24, 300, 48);
        ctx.strokeStyle = "#ea580c";
        ctx.lineWidth = 2;
        ctx.strokeRect(-150, -24, 300, 48);
        ctx.fillStyle = "#ea580c";
        ctx.font = "bold 16px sans-serif";
        ctx.fillText(`LOCKED · NEED ${(tier.min - totals.totalPoints).toLocaleString()} PTS`, 0, 6);
        ctx.restore();
    }
}

function drawCuteMascotIllustration(ctx, cx, cy, tierId, accentColor) {
    ctx.save();
    // Ears / Crown by Tier
    if (tierId === "beginner") {
        // Sprout Bunny: tall white bunny ears + green leaf sprout
        ctx.fillStyle = "#ffffff";
        ctx.strokeStyle = "#334155";
        ctx.lineWidth = 2.5;
        ctx.beginPath(); ctx.ellipse(cx - 18, cy - 42, 9, 24, -0.15, 0, Math.PI * 2); ctx.fill(); ctx.stroke();
        ctx.beginPath(); ctx.ellipse(cx + 18, cy - 42, 9, 24, 0.15, 0, Math.PI * 2); ctx.fill(); ctx.stroke();
        ctx.fillStyle = "#fbcfe8";
        ctx.beginPath(); ctx.ellipse(cx - 18, cy - 42, 4, 15, -0.15, 0, Math.PI * 2); ctx.fill();
        ctx.beginPath(); ctx.ellipse(cx + 18, cy - 42, 4, 15, 0.15, 0, Math.PI * 2); ctx.fill();
        // Green sprout leaf on top
        ctx.fillStyle = "#16a34a";
        ctx.beginPath(); ctx.ellipse(cx + 7, cy - 38, 10, 5, -0.5, 0, Math.PI * 2); ctx.fill();
    } else if (tierId === "bronze" || tierId === "silver" || tierId === "gold" || tierId === "diamond") {
        // Round bear / squirrel / otter / leopard ears
        const earColor = tierId === "bronze" ? "#b45309" : tierId === "silver" ? "#64748b" : tierId === "gold" ? "#1e293b" : "#0284c7";
        ctx.fillStyle = earColor;
        ctx.beginPath(); ctx.arc(cx - 26, cy - 26, 12, 0, Math.PI * 2); ctx.fill();
        ctx.beginPath(); ctx.arc(cx + 26, cy - 26, 12, 0, Math.PI * 2); ctx.fill();
        ctx.fillStyle = "#fde68a";
        ctx.beginPath(); ctx.arc(cx - 26, cy - 26, 6, 0, Math.PI * 2); ctx.fill();
        ctx.beginPath(); ctx.arc(cx + 26, cy - 26, 6, 0, Math.PI * 2); ctx.fill();
    } else if (tierId === "emerald") {
        // Taiwan Blue Magpie feather crest
        ctx.fillStyle = "#0284c7";
        ctx.beginPath(); ctx.moveTo(cx, cy - 32); ctx.lineTo(cx - 14, cy - 58); ctx.lineTo(cx + 4, cy - 46); ctx.closePath(); ctx.fill();
        ctx.fillStyle = "#10b981";
        ctx.beginPath(); ctx.moveTo(cx + 4, cy - 32); ctx.lineTo(cx + 16, cy - 56); ctx.lineTo(cx + 18, cy - 38); ctx.closePath(); ctx.fill();
    } else {
        // Master Cypress Spirit Golden Crown
        ctx.fillStyle = "#fbbf24";
        ctx.beginPath();
        ctx.moveTo(cx - 24, cy - 30);
        ctx.lineTo(cx - 16, cy - 52);
        ctx.lineTo(cx, cy - 38);
        ctx.lineTo(cx + 16, cy - 52);
        ctx.lineTo(cx + 24, cy - 30);
        ctx.closePath();
        ctx.fill();
    }

    // Face Base
    const faceColors = {
        beginner: "#ffffff",
        bronze: "#d97706",
        silver: "#94a3b8",
        gold: "#1e293b",
        emerald: "#0284c7",
        diamond: "#38bdf8",
        master: "#15803d"
    };
    ctx.fillStyle = faceColors[tierId] || "#ffffff";
    ctx.strokeStyle = "#1e293b";
    ctx.lineWidth = 2.5;
    ctx.beginPath();
    ctx.arc(cx, cy, 34, 0, Math.PI * 2);
    ctx.fill();
    ctx.stroke();

    // Formosan Sun Bear Golden V-Mark for Gold tier
    if (tierId === "gold") {
        ctx.strokeStyle = "#fbbf24";
        ctx.lineWidth = 4;
        ctx.beginPath();
        ctx.moveTo(cx - 14, cy + 20);
        ctx.lineTo(cx, cy + 30);
        ctx.lineTo(cx + 14, cy + 20);
        ctx.stroke();
    }

    // Cute Eyes
    ctx.fillStyle = tierId === "gold" ? "#ffffff" : "#0f172a";
    ctx.beginPath(); ctx.arc(cx - 12, cy - 4, 4.2, 0, Math.PI * 2); ctx.fill();
    ctx.beginPath(); ctx.arc(cx + 12, cy - 4, 4.2, 0, Math.PI * 2); ctx.fill();
    // Eye Sparkles
    ctx.fillStyle = tierId === "gold" ? "#0f172a" : "#ffffff";
    ctx.beginPath(); ctx.arc(cx - 10.5, cy - 5.5, 1.6, 0, Math.PI * 2); ctx.fill();
    ctx.beginPath(); ctx.arc(cx + 13.5, cy - 5.5, 1.6, 0, Math.PI * 2); ctx.fill();

    // Rosy Cheeks
    ctx.fillStyle = "rgba(244, 114, 182, 0.65)";
    ctx.beginPath(); ctx.ellipse(cx - 20, cy + 5, 5.5, 3.5, 0, 0, Math.PI * 2); ctx.fill();
    ctx.beginPath(); ctx.ellipse(cx + 20, cy + 5, 5.5, 3.5, 0, 0, Math.PI * 2); ctx.fill();

    // Muzzle & Smile
    ctx.fillStyle = "#fef3c7";
    ctx.beginPath(); ctx.ellipse(cx, cy + 8, 11, 8, 0, 0, Math.PI * 2); ctx.fill();
    ctx.fillStyle = "#0f172a";
    ctx.beginPath(); ctx.arc(cx, cy + 5, 3, 0, Math.PI * 2); ctx.fill();
    ctx.strokeStyle = "#0f172a";
    ctx.lineWidth = 2;
    ctx.beginPath();
    ctx.arc(cx, cy + 8, 6, 0.15 * Math.PI, 0.85 * Math.PI);
    ctx.stroke();

    // Accent Ribbon Bow at bottom
    ctx.fillStyle = accentColor;
    ctx.beginPath();
    ctx.moveTo(cx, cy + 36);
    ctx.lineTo(cx - 14, cy + 29);
    ctx.lineTo(cx - 14, cy + 43);
    ctx.closePath();
    ctx.fill();
    ctx.beginPath();
    ctx.moveTo(cx, cy + 36);
    ctx.lineTo(cx + 14, cy + 29);
    ctx.lineTo(cx + 14, cy + 43);
    ctx.closePath();
    ctx.fill();
    ctx.restore();
}

/* ==========================================================================
   5. Floating "Ask EcoBot" Smart Campus Coach (All 4 Pages)
   ========================================================================== */
function initFloatingEcoBot() {
    if (document.getElementById("ecobot-launcher")) return;

    const launcher = document.createElement("button");
    launcher.id = "ecobot-launcher";
    launcher.className = "ecobot-launcher";
    launcher.innerHTML = "🌱 Ask EcoBot";
    document.body.appendChild(launcher);

    const win = document.createElement("div");
    win.id = "ecobot-window";
    win.className = "ecobot-window hidden";
    win.innerHTML = `
        <div class="ecobot-header">
            <strong>🌱 EcoBot · Smart Campus Coach</strong>
            <button type="button" id="ecobot-close-btn" aria-label="Close EcoBot">✕</button>
        </div>
        <div id="ecobot-messages" class="ecobot-messages"></div>
        <div class="ecobot-chips">
            <button type="button" class="ecobot-chip" data-bot-q="How many points until my next rank?">🏅 Next Rank</button>
            <button type="button" class="ecobot-chip" data-bot-q="Thermal receipt & boba cup sorting rules">♻️ Sorting Rules</button>
            <button type="button" class="ecobot-chip" data-bot-q="Suggest a 3 kg CO2 combo for today">⚡ 3 kg Combo</button>
            <button type="button" class="ecobot-chip" data-bot-q="How is my Virtual Eco-Tree doing?">🌳 My Eco-Tree</button>
        </div>
        <form id="ecobot-form" class="ecobot-input-row">
            <input type="text" id="ecobot-input" placeholder="Ask about ranks, trash bins, CO₂..." autocomplete="off">
            <button type="submit">Send</button>
        </form>
    `;
    document.body.appendChild(win);

    const msgBox = document.getElementById("ecobot-messages");
    const totals = computeUserTotals();
    const savedChat = JSON.parse(sessionStorage.getItem(KEYS.BOT_CHAT) || "null");

    function appendMessage(role, htmlText, save = true) {
        const div = document.createElement("div");
        div.className = role === "user" ? "user-msg" : "bot-msg";
        div.innerHTML = htmlText;
        msgBox.appendChild(div);
        msgBox.scrollTop = msgBox.scrollHeight;

        if (save) {
            const hist = JSON.parse(sessionStorage.getItem(KEYS.BOT_CHAT) || "[]");
            hist.push({ role, html: htmlText });
            sessionStorage.setItem(KEYS.BOT_CHAT, JSON.stringify(hist.slice(-20)));
        }
    }

    if (savedChat && savedChat.length > 0) {
        savedChat.forEach(m => appendMessage(m.role, m.html, false));
    } else {
        appendMessage(
            "bot",
            `Hi <strong>${totals.profile.name}</strong> (${totals.profile.dept})! You currently have <strong>${totals.totalPoints.toLocaleString()} pts</strong> (${totals.currentRank.emoji} ${totals.currentRank.name}). Ask me about rank medals, Taiwan recycling traps, or daily CO₂ combos!`,
            true
        );
    }

    function generateBotReply(query) {
        const q = query.toLowerCase();
        const t = computeUserTotals();
        const tw = getTaiwanNowInfo();

        // 1. Rank / Medal / Points intent
        if (q.includes("rank") || q.includes("medal") || q.includes("point") || q.includes("badge") || q.includes("next")) {
            if (!t.nextRank) {
                return `👑 You've reached the highest yearly tier: <strong>Master Legend</strong> with <strong>${t.totalPoints.toLocaleString()} pts</strong>! You can download your Cypress Forest Spirit PNG badge on the Mission Wall.<br><a href="missions.html" class="bot-jump-link">Open Mission Wall →</a>`;
            }
            const diff = t.nextRank.min - t.totalPoints;
            return `You're currently <strong>${t.currentRank.emoji} ${t.currentRank.name}</strong> (${t.totalPoints.toLocaleString()} pts). You need <strong>${diff.toLocaleString()} more pts</strong> to unlock <strong>${t.nextRank.emoji} ${t.nextRank.name}</strong> and its <em>${t.nextRank.mascot}</em> PNG badge!<br><a href="missions.html" class="bot-jump-link">View Rank Rewards →</a>`;
        }

        // 2. Virtual Eco-Tree intent
        if (q.includes("tree") || q.includes("water") || q.includes("sun") || q.includes("xp")) {
            const watered = t.game.treeWaterDate === tw.dateKey;
            const sunned = t.game.treeSunDate === tw.dateKey;
            const nextInfo = t.nextTreeStage
                ? `Next stage: <strong>${t.nextTreeStage.emoji} ${t.nextTreeStage.name}</strong> at ${t.nextTreeStage.minXp} XP (+${t.nextTreeStage.rewardPts} Eco-Points award).`
                : `Max stage reached (<strong>Ancient Forest Guardian</strong>)!`;
            return `Your independent Eco-Tree is at <strong>${t.treeStage.emoji} ${t.treeStage.name}</strong> (<strong>${t.game.treeXp} Tree XP</strong>). Today in Taiwan (${tw.dateKey}): Water ${watered ? "✅ Done" : "💧 Available"}, Sun-Charge ${sunned ? "✅ Done" : "☀️ Available"}. ${nextInfo}<br><a href="missions.html" class="bot-jump-link">Visit Eco-Tree →</a>`;
        }

        // 3. Trash Sorter / Recycling rules intent
        if (q.includes("trash") || q.includes("recycl") || q.includes("receipt") || q.includes("pizza") || q.includes("boba") || q.includes("cup") || q.includes("sort") || q.includes("bone") || q.includes("chopstick") || q.includes("batter")) {
            const matched = TRASH_POOL.find(item =>
                q.split(/\s+/).some(word => word.length > 3 && item.name.toLowerCase().includes(word))
            );
            if (matched) {
                const binName = matched.bin === "recycle" ? "♻️ Recyclables" : matched.bin === "compost" ? "🌱 Food Waste" : "🗑️ General Trash";
                return `<strong>${matched.emoji} ${matched.name}</strong> goes into <strong>${binName}</strong>! Tip: ${matched.hint}.<br><a href="missions.html" class="bot-jump-link">Play Trash Sorter →</a>`;
            }
            return `Quick Taiwan campus sorting rule: <strong>Rinsed PET boba cups & Tetra Paks</strong> → ♻️ Recyclables; <strong>Leftover rice & coffee grounds</strong> → 🌱 Food Waste; <strong>Greasy pizza boxes, thermal store receipts, sealing films & pork bones</strong> → 🗑️ General Trash!<br><a href="missions.html" class="bot-jump-link">Test Your Skills in Eco-Arcade →</a>`;
        }

        // 4. Carbon Combo / Calculator / Weakest Category intent
        if (q.includes("combo") || q.includes("co2") || q.includes("calc") || q.includes("save") || q.includes("tip") || q.includes("habit")) {
            return `Want an easy <strong>3.85 kg CO₂e</strong> combo today? Pair a <strong>Vegetarian Meal (-2.50 kg)</strong> + <strong>Walk/UBike/Transit (-1.20 kg)</strong> + <strong>Reusable Boba Cup (-0.15 kg)</strong>—that's +385 Eco-Points in one day!<br><a href="calculator.html" class="bot-jump-link">Open Carbon Calculator →</a>`;
        }

        // 5. Mini-games / Higher Lower / QR / IBPI intent
        if (q.includes("game") || q.includes("duel") || q.includes("higher") || q.includes("lower") || q.includes("qr") || q.includes("ibpi")) {
            return `In the <strong>Daily Eco-Arcade</strong> (resets at 00:00 Taiwan Time, currently ${tw.timeStr}), you can play both <strong>🗑️ Campus Trash Sorter</strong> and <strong>⚖️ Carbon Higher / Lower</strong> once per day, or generate a live <strong>QR Friend Challenge</strong>!<br><a href="missions.html" class="bot-jump-link">Go to Mission Wall →</a>`;
        }

        return `I can check your <strong>yearly rank progress</strong>, inspect your <strong>independent Eco-Tree</strong>, answer <strong>Taiwan campus recycling rules</strong>, or suggest a <strong>high-CO₂ daily combo</strong>. Try one of the quick buttons below!`;
    }

    launcher.addEventListener("click", () => {
        win.classList.toggle("hidden");
    });

    document.getElementById("ecobot-close-btn").addEventListener("click", () => {
        win.classList.add("hidden");
    });

    document.querySelectorAll(".ecobot-chip").forEach(chip => {
        chip.addEventListener("click", () => {
            const q = chip.getAttribute("data-bot-q");
            appendMessage("user", q);
            setTimeout(() => appendMessage("bot", generateBotReply(q)), 180);
        });
    });

    document.getElementById("ecobot-form").addEventListener("submit", e => {
        e.preventDefault();
        const input = document.getElementById("ecobot-input");
        const val = input.value.trim();
        if (!val) return;
        appendMessage("user", val);
        input.value = "";
        setTimeout(() => appendMessage("bot", generateBotReply(val)), 180);
    });
}

/* ==========================================================================
   6. Shared Navbar, Theme Switcher, Profile & QR Sync Modal
   ========================================================================== */
function initSharedShell(onStateUpdated) {
    // 1. Theme Toggle
    const savedTheme = localStorage.getItem(KEYS.THEME) || "light";
    if (savedTheme === "dark") {
        document.documentElement.setAttribute("data-theme", "dark");
    }
    const themeBtn = document.getElementById("theme-toggle-btn");
    if (themeBtn) {
        themeBtn.innerText = savedTheme === "dark" ? "☀️" : "🌙";
        themeBtn.addEventListener("click", () => {
            const isDark = document.documentElement.getAttribute("data-theme") === "dark";
            const next = isDark ? "light" : "dark";
            document.documentElement.setAttribute("data-theme", next);
            localStorage.setItem(KEYS.THEME, next);
            themeBtn.innerText = next === "dark" ? "☀️" : "🌙";
        });
    }

    // 2. Refresh Navbar Profile Pill
    function refreshNavPill() {
        const t = computeUserTotals();
        const nameEl = document.getElementById("nav-profile-name");
        const avatarEl = document.getElementById("nav-profile-avatar");
        if (nameEl) {
            nameEl.innerText = t.profile.isRegistered
                ? `${t.profile.name} (${t.totalPoints.toLocaleString()} pts)`
                : `Guest (${t.totalPoints} pts)`;
        }
        if (avatarEl) {
            avatarEl.innerText = t.currentRank.emoji;
        }
    }
    refreshNavPill();

    // 3. Profile Modal & Live QR Sync
    const profileModal = document.getElementById("profile-modal");
    const openProfileBtn = document.getElementById("open-profile-btn");
    let currentQrMode = "challenge";

    function buildChallengeUrl() {
        const t = computeUserTotals();
        const base = window.location.href.split("?")[0].replace(/[^/]*$/, "missions.html");
        const params = new URLSearchParams({
            challenger: t.profile.name || "Student",
            dept: t.profile.dept || "IBPI Apartment",
            pts: String(t.totalPoints),
            co2: t.totalCo2.toFixed(1)
        });
        return `${base}?${params.toString()}`;
    }

    function updateProfileQrBox() {
        const qrBox = document.getElementById("profile-qr-box");
        const caption = document.getElementById("profile-qr-caption");
        if (!qrBox) return;
        const t = computeUserTotals();
        if (currentQrMode === "challenge") {
            const url = buildChallengeUrl();
            renderQRCodeToElement(qrBox, url, 168);
            if (caption) caption.innerText = `Scan to challenge ${t.profile.name} (${t.totalPoints.toLocaleString()} pts)!`;
        } else {
            const compact = JSON.stringify({
                n: t.profile.name,
                id: t.profile.studentId,
                d: t.profile.dept,
                p: t.totalPoints,
                c: Number(t.totalCo2.toFixed(2)),
                tx: t.game.treeXp
            });
            renderQRCodeToElement(qrBox, compact, 168);
            if (caption) caption.innerText = `Compact JSON snapshot for ${t.profile.name} (${t.profile.dept})`;
        }
    }

    function populateProfileForm() {
        const p = getProfile();
        const nInput = document.getElementById("prof-name");
        const idInput = document.getElementById("prof-id");
        const deptSel = document.getElementById("prof-dept");
        const goalInput = document.getElementById("prof-goal");
        if (nInput) nInput.value = p.isRegistered ? p.name : "";
        if (idInput) idInput.value = p.studentId || "";
        if (deptSel) deptSel.value = p.dept || "IBPI Apartment";
        if (goalInput) goalInput.value = p.dailyGoal || 5.0;
        updateProfileQrBox();
    }

    if (openProfileBtn && profileModal) {
        openProfileBtn.addEventListener("click", () => {
            populateProfileForm();
            profileModal.classList.remove("hidden");
        });
    }

    document.querySelectorAll("[data-close-modal]").forEach(btn => {
        btn.addEventListener("click", () => {
            const targetId = btn.getAttribute("data-close-modal");
            const el = document.getElementById(targetId);
            if (el) el.classList.add("hidden");
        });
    });

    document.querySelectorAll(".qr-tab").forEach(tab => {
        tab.addEventListener("click", () => {
            document.querySelectorAll(".qr-tab").forEach(t => t.classList.remove("active"));
            tab.classList.add("active");
            currentQrMode = tab.getAttribute("data-qr-mode");
            updateProfileQrBox();
        });
    });

    const profileForm = document.getElementById("profile-form");
    if (profileForm) {
        profileForm.addEventListener("submit", e => {
            e.preventDefault();
            const nameVal = document.getElementById("prof-name").value.trim() || "Student";
            const idVal = document.getElementById("prof-id").value.trim();
            const deptVal = document.getElementById("prof-dept").value;
            const goalVal = parseFloat(document.getElementById("prof-goal").value) || 5.0;
            saveProfile({
                isRegistered: true,
                name: nameVal,
                studentId: idVal,
                dept: deptVal,
                dailyGoal: goalVal
            });
            refreshNavPill();
            updateProfileQrBox();
            if (onStateUpdated) onStateUpdated();
            profileModal.classList.add("hidden");
        });
    }

    // Demo Profile Loaders (Kevin & York from IBPI Apartment + Reset to 0-pt Guest)
    function loadDemoAccount(name, studentId, bonusPoints, treeXp, seedDays) {
        saveProfile({
            isRegistered: true,
            name,
            studentId,
            dept: "IBPI Apartment",
            dailyGoal: 5.0
        });
        const logs = {};
        const sampleCombos = [
            { totalCo2: 4.25, categories: { Food: 2.65, Commute: 1.20, Energy: 0.40, Lifestyle: 0 }, checkedIds: ["cup", "veggie", "transit", "lights"] },
            { totalCo2: 3.10, categories: { Food: 0.50, Commute: 1.20, Energy: 0.80, Lifestyle: 0.60 }, checkedIds: ["cup", "utensils", "transit", "ac", "laundry"] },
            { totalCo2: 5.15, categories: { Food: 3.10, Commute: 1.30, Energy: 0.25, Lifestyle: 0.50 }, checkedIds: ["cup", "zerowaste", "veggie", "transit", "stairs", "unplug", "localfood"] },
            { totalCo2: 2.60, categories: { Food: 0.33, Commute: 1.20, Energy: 0.80, Lifestyle: 0.27 }, checkedIds: ["cup", "bottle", "transit", "ac", "einvoice"] },
            { totalCo2: 4.80, categories: { Food: 2.85, Commute: 1.20, Energy: 0.40, Lifestyle: 0.35 }, checkedIds: ["cup", "bag", "veggie", "transit", "lights", "einvoice"] }
        ];
        for (let i = seedDays - 1; i >= 0; i--) {
            const d = new Date();
            d.setDate(d.getDate() - i);
            const key = d.toISOString().split("T")[0];
            logs[key] = sampleCombos[(seedDays - 1 - i) % sampleCombos.length];
        }
        saveLogs(logs);

        const tw = getTaiwanNowInfo();
        saveGameState({
            bonusPoints,
            questState: { weekKey: tw.weekKey, completed: {} },
            treeXp,
            treeClaimedStages: treeXp >= 150 ? [1, 2] : [1],
            treeWaterDate: "",
            treeSunDate: "",
            trashPlayedDate: "",
            trashBestScore: 420,
            trashLastPoints: 0,
            hlPlayedDate: "",
            hlLastSummary: ""
        });

        populateProfileForm();
        refreshNavPill();
        if (onStateUpdated) onStateUpdated();
    }

    const kevinBtn = document.getElementById("preset-kevin-btn");
    if (kevinBtn) {
        kevinBtn.addEventListener("click", () => {
            loadDemoAccount("Kevin", "1143501", 3450, 210, 7);
        });
    }

    const yorkBtn = document.getElementById("preset-york-btn");
    if (yorkBtn) {
        yorkBtn.addEventListener("click", () => {
            loadDemoAccount("York", "1143513", 2850, 180, 6);
        });
    }

    const guestBtn = document.getElementById("preset-guest-btn");
    if (guestBtn) {
        guestBtn.addEventListener("click", () => {
            localStorage.removeItem(KEYS.PROFILE);
            localStorage.removeItem(KEYS.LOGS);
            localStorage.removeItem(KEYS.GAME);
            populateProfileForm();
            refreshNavPill();
            if (onStateUpdated) onStateUpdated();
        });
    }

    // Export / Import JSON Backup
    const exportBtn = document.getElementById("export-json-btn");
    if (exportBtn) {
        exportBtn.addEventListener("click", () => {
            const payload = {
                profile: getProfile(),
                logs: getLogs(),
                game: getGameState()
            };
            const blob = new Blob([JSON.stringify(payload, null, 2)], { type: "application/json" });
            const link = document.createElement("a");
            link.href = URL.createObjectURL(blob);
            link.download = `EcoPulse-Backup-${getTaiwanNowInfo().dateKey}.json`;
            link.click();
        });
    }

    const importInput = document.getElementById("import-json-input");
    if (importInput) {
        importInput.addEventListener("change", e => {
            const file = e.target.files[0];
            if (!file) return;
            const reader = new FileReader();
            reader.onload = ev => {
                try {
                    const data = JSON.parse(ev.target.result);
                    if (data.profile) saveProfile(data.profile);
                    if (data.logs) saveLogs(data.logs);
                    if (data.game) saveGameState(data.game);
                    populateProfileForm();
                    refreshNavPill();
                    if (onStateUpdated) onStateUpdated();
                    alert("EcoPulse backup restored successfully!");
                } catch (err) {
                    alert("Invalid JSON backup file.");
                }
            };
            reader.readAsText(file);
        });
    }

    return { refreshNavPill, buildChallengeUrl };
}

/* ==========================================================================
   7. Page-Specific Controllers
   ========================================================================== */
document.addEventListener("DOMContentLoaded", () => {
    let pageRefreshCallback = null;
    const shell = initSharedShell(() => {
        if (typeof pageRefreshCallback === "function") pageRefreshCallback();
    });
    initFloatingEcoBot();

    /* ----------------------------------------------------------------------
       A. HOME PAGE (index.html)
       ---------------------------------------------------------------------- */
    const campusSvg = document.getElementById("campus-eco-svg");
    if (campusSvg) {
        const stageLabel = document.getElementById("campus-stage-label");
        const stageCaption = document.getElementById("campus-svg-caption");
        const layer2 = document.getElementById("svg-stage-2");
        const layer3 = document.getElementById("svg-stage-3");
        const stageBtns = document.querySelectorAll("[data-svg-stage]");

        function setCampusStage(stageNum, isPreview = false) {
            stageBtns.forEach(b => b.classList.toggle("active", Number(b.getAttribute("data-svg-stage")) === stageNum));
            if (stageNum >= 2) layer2.classList.add("visible");
            else layer2.classList.remove("visible");
            if (stageNum >= 3) layer3.classList.add("visible");
            else layer3.classList.remove("visible");

            const labels = {
                1: "🌱 Stage 1: Seedling Campus",
                2: "☀️ Stage 2: Solar IBPI & Campus",
                3: "🌍 Stage 3: Net-Zero Eco-Campus"
            };
            stageLabel.innerText = labels[stageNum] || labels[1];
            if (isPreview) {
                stageCaption.innerText = `Previewing Stage ${stageNum} — save CO₂ logs in the Calculator to unlock permanently!`;
            }
        }

        stageBtns.forEach(btn => {
            btn.addEventListener("click", () => {
                setCampusStage(Number(btn.getAttribute("data-svg-stage")), true);
            });
        });

        const stat1Val = document.getElementById("stat-1-val");
        const stat2Val = document.getElementById("stat-2-val");
        const stat3Val = document.getElementById("stat-3-val");
        const stat1Label = document.getElementById("stat-1-label");
        const stat2Label = document.getElementById("stat-2-label");
        const stat3Label = document.getElementById("stat-3-label");
        const campusBtn = document.getElementById("view-campus-btn");
        const personalBtn = document.getElementById("view-personal-btn");

        function animateNum(el, target, dec = 0) {
            const start = performance.now();
            const dur = 750;
            function step(now) {
                const p = Math.min((now - start) / dur, 1);
                const v = p * target;
                el.innerText = dec > 0 ? v.toFixed(dec) : Math.floor(v).toLocaleString();
                if (p < 1) requestAnimationFrame(step);
                else el.innerText = dec > 0 ? target.toFixed(dec) : target.toLocaleString();
            }
            requestAnimationFrame(step);
        }

        function renderHome() {
            const t = computeUserTotals();
            const autoStage = t.totalCo2 >= 15 ? 3 : t.totalCo2 >= 4 ? 2 : 1;
            setCampusStage(autoStage, false);
            stageCaption.innerText = `Your saved ${t.totalCo2.toFixed(1)} kg CO₂e powers Stage ${autoStage} of our Campus & IBPI Ecosystem!`;

            if (personalBtn && personalBtn.classList.contains("active")) {
                stat1Label.innerText = "Your Active Days Logged";
                stat2Label.innerText = "Your Total Carbon Saved (kg CO₂e)";
                stat3Label.innerText = "Your Yearly Eco-Points";
                animateNum(stat1Val, t.activeDays, 0);
                animateNum(stat2Val, t.totalCo2, 2);
                animateNum(stat3Val, t.totalPoints, 0);
            } else {
                stat1Label.innerText = "Active Campus & IBPI Participants";
                stat2Label.innerText = "Carbon Reduced This Month (kg CO₂e)";
                stat3Label.innerText = "Equivalent Trees Planted";
                animateNum(stat1Val, 1248 + (t.profile.isRegistered ? 1 : 0), 0);
                animateNum(stat2Val, Math.round(3890 + t.totalCo2), 0);
                animateNum(stat3Val, Math.round(324 + t.totalCo2 / 0.033), 0);
            }
        }

        campusBtn.addEventListener("click", () => {
            campusBtn.classList.add("active");
            personalBtn.classList.remove("active");
            renderHome();
        });

        personalBtn.addEventListener("click", () => {
            personalBtn.classList.add("active");
            campusBtn.classList.remove("active");
            renderHome();
        });

        const homeDemoBtn = document.getElementById("home-demo-seed-btn");
        if (homeDemoBtn) {
            homeDemoBtn.addEventListener("click", () => {
                document.getElementById("preset-kevin-btn").click();
                homeDemoBtn.innerText = "✅ Loaded Kevin (IBPI) Demo!";
            });
        }

        pageRefreshCallback = renderHome;
        renderHome();
    }

    /* ----------------------------------------------------------------------
       B. CARBON CALCULATOR PAGE (calculator.html)
       ---------------------------------------------------------------------- */
    const checkboxes = document.querySelectorAll(".carbon-check");
    if (checkboxes.length > 0) {
        const totalCo2El = document.getElementById("total-co2");
        const treeCountEl = document.getElementById("tree-count");
        const progressFill = document.getElementById("progress-fill");
        const progressPercent = document.getElementById("progress-percent");
        const goalLabel = document.getElementById("goal-target-label");
        const feedbackMsg = document.getElementById("feedback-msg");
        const selectedCountEl = document.getElementById("selected-count");
        const selectAllBtn = document.getElementById("select-all-btn");
        const saveLogBtn = document.getElementById("save-log-btn");
        const resetBtn = document.getElementById("reset-btn");

        // What-If Slider
        const whatifSlider = document.getElementById("whatif-slider");
        const whatifDaysLabel = document.getElementById("whatif-days-label");
        const whatifCo2El = document.getElementById("whatif-co2");
        const whatifTreesEl = document.getElementById("whatif-trees");
        const presetBtns = document.querySelectorAll(".preset-mini");

        let currentDailyCo2 = 0;

        function formatDaysLabel(days) {
            if (days === 7) return "7 days (1 Week)";
            if (days === 126) return "126 days (1 Semester)";
            if (days === 365) return "365 days (1 Year)";
            if (days === 1460) return "1,460 days (4-Yr Degree)";
            return `${days} days`;
        }

        function updateWhatIf() {
            const days = Number(whatifSlider.value);
            whatifDaysLabel.innerText = formatDaysLabel(days);
            const projectedCo2 = currentDailyCo2 * days;
            // 1 mature tree absorbs ~22 kg CO2/year
            const matureTreeYears = projectedCo2 / 22;
            whatifCo2El.innerText = `${projectedCo2.toFixed(1)} kg`;
            whatifTreesEl.innerText = `${matureTreeYears.toFixed(1)} trees`;
        }

        whatifSlider.addEventListener("input", () => {
            presetBtns.forEach(b => b.classList.toggle("active", Number(b.getAttribute("data-days")) === Number(whatifSlider.value)));
            updateWhatIf();
        });

        presetBtns.forEach(btn => {
            btn.addEventListener("click", () => {
                const d = Number(btn.getAttribute("data-days"));
                whatifSlider.value = d;
                presetBtns.forEach(b => b.classList.remove("active"));
                btn.classList.add("active");
                updateWhatIf();
            });
        });

        function recalculateCalc() {
            const profile = getProfile();
            const dailyGoal = Number(profile.dailyGoal) || 5.0;
            if (goalLabel) goalLabel.innerText = dailyGoal.toFixed(1);

            let totalCo2 = 0;
            const categories = { Food: 0, Commute: 0, Energy: 0, Lifestyle: 0 };
            const checkedIds = [];

            checkboxes.forEach(box => {
                if (box.checked) {
                    const val = parseFloat(box.getAttribute("data-co2"));
                    const cat = box.getAttribute("data-cat");
                    totalCo2 += val;
                    categories[cat] = (categories[cat] || 0) + val;
                    checkedIds.push(box.getAttribute("data-id"));
                }
            });

            currentDailyCo2 = totalCo2;
            selectedCountEl.innerText = checkedIds.length;
            const trees = totalCo2 / 0.033;
            const percent = Math.min(Math.round((totalCo2 / dailyGoal) * 100), 100);

            totalCo2El.innerText = totalCo2.toFixed(2);
            treeCountEl.innerText = trees.toFixed(1);
            progressFill.style.width = `${percent}%`;
            progressPercent.innerText = `${percent}%`;

            if (totalCo2 === 0) {
                feedbackMsg.innerText = "Check off your eco-friendly actions on the left to see live impact!";
            } else if (totalCo2 < dailyGoal * 0.5) {
                feedbackMsg.innerText = `Nice start! You'll earn +${Math.round(totalCo2 * 100) + 50} Eco-Points when you save today's log.`;
            } else if (totalCo2 < dailyGoal) {
                feedbackMsg.innerText = `Strong momentum! Almost at your ${dailyGoal.toFixed(1)} kg daily target.`;
            } else {
                feedbackMsg.innerText = `🎉 100% Daily Target Achieved! Saving this log awards +${Math.round(totalCo2 * 100) + 50} Eco-Points!`;
            }

            updateWhatIf();
            return { totalCo2, trees, categories, checkedIds };
        }

        // Restore today's saved checkboxes
        const todayKey = getTaiwanNowInfo().dateKey;
        const existing = getLogs()[todayKey];
        if (existing && Array.isArray(existing.checkedIds)) {
            checkboxes.forEach(box => {
                if (existing.checkedIds.includes(box.getAttribute("data-id"))) {
                    box.checked = true;
                }
            });
        }

        checkboxes.forEach(box => box.addEventListener("change", recalculateCalc));

        selectAllBtn.addEventListener("click", () => {
            const allChecked = Array.from(checkboxes).every(b => b.checked);
            checkboxes.forEach(box => (box.checked = !allChecked));
            selectAllBtn.innerText = allChecked ? "✨ Select All" : "Deselect All";
            recalculateCalc();
        });

        saveLogBtn.addEventListener("click", () => {
            const summary = recalculateCalc();
            const logs = getLogs();
            logs[getTaiwanNowInfo().dateKey] = summary;
            saveLogs(logs);
            shell.refreshNavPill();
            saveLogBtn.innerText = "✅ Saved to Today's Log!";
            setTimeout(() => (saveLogBtn.innerText = "💾 Save to Today's Log"), 1800);
        });

        resetBtn.addEventListener("click", () => {
            checkboxes.forEach(box => (box.checked = false));
            selectAllBtn.innerText = "✨ Select All";
            recalculateCalc();
        });

        pageRefreshCallback = recalculateCalc;
        recalculateCalc();
    }

    /* ----------------------------------------------------------------------
       C. MISSION WALL & ECO-ARCADE PAGE (missions.html)
       ---------------------------------------------------------------------- */
    const questListEl = document.getElementById("quest-list");
    if (questListEl) {
        // 1. Check URL Parameters for Head-to-Head Friend Challenge
        const urlParams = new URLSearchParams(window.location.search);
        const challengerName = urlParams.get("challenger");
        if (challengerName) {
            const banner = document.getElementById("friend-challenge-banner");
            const cDept = urlParams.get("dept") || "Campus";
            const cPts = Number(urlParams.get("pts")) || 0;
            const cCo2 = Number(urlParams.get("co2")) || 0;
            const t = computeUserTotals();

            document.getElementById("challenger-name-display").innerText = challengerName;
            document.getElementById("challenger-dept-display").innerText = cDept;
            document.getElementById("challenger-pts-display").innerText = `${cPts.toLocaleString()} pts`;
            document.getElementById("challenger-co2-display").innerText = `${cCo2.toFixed(1)} kg CO₂e`;

            document.getElementById("your-challenge-name").innerText = t.profile.name;
            document.getElementById("your-challenge-dept").innerText = t.profile.dept;
            document.getElementById("your-challenge-pts").innerText = `${t.totalPoints.toLocaleString()} pts`;
            document.getElementById("your-challenge-co2").innerText = `${t.totalCo2.toFixed(1)} kg CO₂e`;

            const diff = t.totalPoints - cPts;
            const verdict = document.getElementById("challenge-verdict-msg");
            if (diff > 0) {
                verdict.innerText = `🏆 You're ahead of ${challengerName} by +${diff.toLocaleString()} Eco-Points!`;
            } else if (diff < 0) {
                verdict.innerText = `🔥 ${challengerName} leads by ${Math.abs(diff).toLocaleString()} pts — play today's Eco-Arcade or complete a quest to catch up!`;
            } else {
                verdict.innerText = `🤝 Dead heat! Both of you are tied at ${cPts.toLocaleString()} Eco-Points!`;
            }

            banner.classList.remove("hidden");
            document.getElementById("dismiss-challenge-btn").addEventListener("click", () => {
                banner.classList.add("hidden");
            });
        }

        // 2. Live Taiwan Clock & Weekly Quest Reset Timer
        function updateTaiwanTimers() {
            const tw = getTaiwanNowInfo();
            const clockEl = document.getElementById("tw-clock-display");
            const cdEl = document.getElementById("tw-countdown-display");
            const wEl = document.getElementById("weekly-reset-timer");
            if (clockEl) clockEl.innerText = `${tw.dateKey} ${tw.timeStr}`;
            if (cdEl) cdEl.innerText = tw.countdownStr;
            if (wEl) wEl.innerText = tw.weeklyCountdownStr;
            document.querySelectorAll(".tw-countdown-sync").forEach(el => {
                el.innerText = tw.countdownStr;
            });
        }
        updateTaiwanTimers();
        setInterval(updateTaiwanTimers, 1000);

        // 3. Render Banner, Rank Progress, Independent Eco-Tree, Quests, Arcade Locks & Leaderboard
        let lbMode = "students";

        function renderMissionWall() {
            const t = computeUserTotals();
            const tw = getTaiwanNowInfo();

            document.getElementById("eco-points").innerText = t.totalPoints.toLocaleString();
            document.getElementById("active-days").innerText = t.activeDays;
            document.getElementById("current-rank-badge").innerText = `${t.currentRank.emoji} ${t.currentRank.name}`;

            const miniFill = document.getElementById("rank-mini-fill");
            const nextHint = document.getElementById("rank-next-hint");
            if (t.nextRank) {
                const span = t.nextRank.min - t.currentRank.min;
                const pct = Math.min(Math.round(((t.totalPoints - t.currentRank.min) / span) * 100), 100);
                miniFill.style.width = `${pct}%`;
                nextHint.innerText = `${t.totalPoints.toLocaleString()} / ${t.nextRank.min.toLocaleString()} pts to ${t.nextRank.emoji} ${t.nextRank.name}`;
            } else {
                miniFill.style.width = "100%";
                nextHint.innerText = `👑 Maximum Yearly Rank Achieved!`;
            }

            // Independent Virtual Campus Eco-Tree Companion
            document.getElementById("eco-tree-stage-emoji").innerText = t.treeStage.emoji;
            document.getElementById("eco-tree-stage-badge").innerText = `Stage ${t.treeStage.stage} / 5 · ${t.treeStage.name}`;

            const treeXpLabel = document.getElementById("tree-xp-label");
            const treeXpFill = document.getElementById("tree-xp-fill");
            const treeRewardNote = document.getElementById("tree-reward-status");
            if (t.nextTreeStage) {
                treeXpLabel.innerText = `${t.game.treeXp} / ${t.nextTreeStage.minXp} Tree XP`;
                const treePct = Math.min(Math.round(((t.game.treeXp - t.treeStage.minXp) / (t.nextTreeStage.minXp - t.treeStage.minXp)) * 100), 100);
                treeXpFill.style.width = `${treePct}%`;
                treeRewardNote.innerText = `Next Stage Award: +${t.nextTreeStage.rewardPts.toLocaleString()} Eco-Points at ${t.nextTreeStage.emoji} ${t.nextTreeStage.name}`;
            } else {
                treeXpLabel.innerText = `${t.game.treeXp} Tree XP (MAX)`;
                treeXpFill.style.width = "100%";
                treeRewardNote.innerText = `🏆 Max Stage Reached! Total Tree Milestone Rewards Claimed!`;
            }

            const waterBtn = document.getElementById("water-tree-btn");
            const sunBtn = document.getElementById("sun-tree-btn");
            const wateredToday = t.game.treeWaterDate === tw.dateKey;
            const sunnedToday = t.game.treeSunDate === tw.dateKey;
            waterBtn.disabled = wateredToday;
            waterBtn.innerText = wateredToday ? "✅ Watered Today (TW)" : "💧 Daily Water (+20 Tree XP)";
            sunBtn.disabled = sunnedToday;
            sunBtn.innerText = sunnedToday ? "✅ Sun-Charged Today (TW)" : "☀️ Daily Sun-Charge (+30 Tree XP)";

            // Trash Sorter Daily Lock State
            const trashPlayed = t.game.trashPlayedDate === tw.dateKey;
            const trashBadge = document.getElementById("trash-lock-badge");
            document.getElementById("trash-best-score").innerText = t.game.trashBestScore;
            if (trashPlayed) {
                trashBadge.className = "lock-badge locked";
                trashBadge.innerText = "🔒 Played Today";
                document.getElementById("trash-start-view").classList.add("hidden");
                document.getElementById("trash-play-view").classList.add("hidden");
                document.getElementById("trash-done-view").classList.remove("hidden");
                document.getElementById("trash-result-summary").innerText = `You earned +${t.game.trashLastPoints} Eco-Points from today's round!`;
            } else {
                trashBadge.className = "lock-badge open";
                trashBadge.innerText = "🟢 Ready Today";
                document.getElementById("trash-done-view").classList.add("hidden");
                if (document.getElementById("trash-play-view").classList.contains("hidden")) {
                    document.getElementById("trash-start-view").classList.remove("hidden");
                }
            }

            // Carbon Higher / Lower Daily Lock State
            const hlPlayed = t.game.hlPlayedDate === tw.dateKey;
            const hlBadge = document.getElementById("hl-lock-badge");
            if (hlPlayed) {
                hlBadge.className = "lock-badge locked";
                hlBadge.innerText = "🔒 Played Today";
                document.getElementById("hl-start-view").classList.add("hidden");
                document.getElementById("hl-play-view").classList.add("hidden");
                document.getElementById("hl-done-view").classList.remove("hidden");
                if (t.game.hlLastSummary) {
                    document.getElementById("hl-result-summary").innerText = t.game.hlLastSummary;
                }
            } else {
                hlBadge.className = "lock-badge open";
                hlBadge.innerText = "🟢 Ready Today";
                document.getElementById("hl-done-view").classList.add("hidden");
                if (document.getElementById("hl-play-view").classList.contains("hidden")) {
                    document.getElementById("hl-start-view").classList.remove("hidden");
                }
            }

            // Weekly Campus Quests
            document.querySelectorAll(".quest-card").forEach(card => {
                const qId = card.getAttribute("data-quest");
                const pts = Number(card.getAttribute("data-pts"));
                const btn = card.querySelector(".quest-toggle-btn");
                const isDone = Boolean(t.game.questState.completed[qId]);
                card.classList.toggle("quest-completed", isDone);
                btn.innerText = isDone ? `✅ Done (+${pts} pts) · Undo` : `Mark as Done (+${pts} pts)`;
            });

            // Leaderboard (0-pt start for new users; Kevin & York pre-registered demo profiles)
            renderLeaderboard(t);
            shell.refreshNavPill();
        }

        function renderLeaderboard(t) {
            const tbody = document.getElementById("leaderboard-tbody");
            const theadRow = document.getElementById("lb-thead-row");
            if (!tbody) return;

            const baseStudents = [
                { name: "Kevin (1143501)", dept: "IBPI Apartment", pts: 4250 },
                { name: "York (1143513)", dept: "IBPI Apartment", pts: 3450 },
                { name: "Lin Chia-Hao", dept: "CSIE", pts: 0 },
                { name: "Chen Yi-Ting", dept: "Design", pts: 0 },
                { name: "Wang Po-Han", dept: "Management", pts: 0 },
                { name: "Wu Yu-Chieh", dept: "Electrical Eng.", pts: 0 }
            ];

            // Replace matching demo entry if signed in as Kevin or York, or insert active user
            const userLabel = t.profile.isRegistered
                ? `${t.profile.name}${t.profile.studentId ? ` (${t.profile.studentId})` : ""} (You)`
                : `${t.profile.name} (You)`;

            let students = baseStudents.filter(s => {
                if (t.profile.isRegistered && t.profile.studentId === "1143501" && s.name.includes("1143501")) return false;
                if (t.profile.isRegistered && t.profile.studentId === "1143513" && s.name.includes("1143513")) return false;
                return true;
            });
            students.push({ name: userLabel, dept: t.profile.dept, pts: t.totalPoints, isYou: true });
            students.sort((a, b) => b.pts - a.pts);

            if (lbMode === "students") {
                theadRow.innerHTML = `
                    <th>Rank</th>
                    <th>Student / Resident</th>
                    <th>Affiliation</th>
                    <th>Yearly Tier</th>
                    <th style="text-align: right;">Eco-Points</th>
                `;
                tbody.innerHTML = students.map((s, idx) => {
                    let tier = YEARLY_RANKS[0];
                    for (const r of YEARLY_RANKS) if (s.pts >= r.min) tier = r;
                    return `
                        <tr class="${s.isYou ? "lb-row-you" : ""}">
                            <td><strong>#${idx + 1}</strong></td>
                            <td>${s.name}</td>
                            <td><span class="dept-chip">${s.dept}</span></td>
                            <td>${tier.emoji} ${tier.name}</td>
                            <td style="text-align: right;"><strong>${s.pts.toLocaleString()} pts</strong></td>
                        </tr>
                    `;
                }).join("");
            } else {
                theadRow.innerHTML = `
                    <th>Rank</th>
                    <th>Department / Apartment</th>
                    <th>Active Members</th>
                    <th>Status</th>
                    <th style="text-align: right;">Total Eco-Points</th>
                `;
                const deptMap = {
                    "IBPI Apartment": 0,
                    "CSIE": 0,
                    "Management": 0,
                    "Design": 0,
                    "Electrical Eng.": 0,
                    "Humanities": 0
                };
                students.forEach(s => {
                    deptMap[s.dept] = (deptMap[s.dept] || 0) + s.pts;
                });
                const deptRows = Object.entries(deptMap)
                    .map(([dept, pts]) => ({ dept, pts, isYourDept: dept === t.profile.dept }))
                    .sort((a, b) => b.pts - a.pts);

                tbody.innerHTML = deptRows.map((d, idx) => `
                    <tr class="${d.isYourDept ? "lb-row-you" : ""}">
                        <td><strong>#${idx + 1}</strong></td>
                        <td><span class="dept-chip">${d.dept}</span> ${d.isYourDept ? "(Your Group)" : ""}</td>
                        <td>${d.dept === "IBPI Apartment" ? "Kevin, York & Residents" : "Campus Cohort"}</td>
                        <td>${d.pts > 0 ? "🔥 Active" : "🌱 Starting"}</td>
                        <td style="text-align: right;"><strong>${d.pts.toLocaleString()} pts</strong></td>
                    </tr>
                `).join("");
            }
        }

        document.getElementById("lb-tab-students").addEventListener("click", e => {
            lbMode = "students";
            e.target.classList.add("active");
            document.getElementById("lb-tab-depts").classList.remove("active");
            renderMissionWall();
        });

        document.getElementById("lb-tab-depts").addEventListener("click", e => {
            lbMode = "depts";
            e.target.classList.add("active");
            document.getElementById("lb-tab-students").classList.remove("active");
            renderMissionWall();
        });

        // 4. Independent Virtual Eco-Tree Care Handlers
        function careForTree(xpGain, type) {
            const tw = getTaiwanNowInfo();
            const game = getGameState();
            if (type === "water" && game.treeWaterDate === tw.dateKey) return;
            if (type === "sun" && game.treeSunDate === tw.dateKey) return;

            if (type === "water") game.treeWaterDate = tw.dateKey;
            if (type === "sun") game.treeSunDate = tw.dateKey;
            game.treeXp += xpGain;

            // Check if a new stage milestone was unlocked & award Eco-Points (capped at 1000 max)
            let awardedNow = 0;
            let unlockedStageName = "";
            TREE_STAGES.forEach((st, idx) => {
                if (idx > 0 && game.treeXp >= st.minXp && !game.treeClaimedStages.includes(idx)) {
                    game.treeClaimedStages.push(idx);
                    const reward = Math.min(st.rewardPts, 1000);
                    game.bonusPoints += reward;
                    awardedNow += reward;
                    unlockedStageName = `${st.emoji} ${st.name}`;
                }
            });

            saveGameState(game);
            renderMissionWall();

            const circle = document.getElementById("eco-tree-stage-emoji");
            circle.style.transform = "scale(1.16)";
            setTimeout(() => (circle.style.transform = "scale(1)"), 260);

            if (awardedNow > 0) {
                alert(`🎉 Your Virtual Eco-Tree evolved into ${unlockedStageName}!\nYou earned +${awardedNow.toLocaleString()} Eco-Points milestone reward!`);
            }
        }

        document.getElementById("water-tree-btn").addEventListener("click", () => careForTree(20, "water"));
        document.getElementById("sun-tree-btn").addEventListener("click", () => careForTree(30, "sun"));

        // 5. Weekly Quests Manual Toggle
        document.querySelectorAll(".quest-card").forEach(card => {
            const btn = card.querySelector(".quest-toggle-btn");
            btn.addEventListener("click", () => {
                const qId = card.getAttribute("data-quest");
                const pts = Number(card.getAttribute("data-pts"));
                const game = getGameState();
                const wasDone = Boolean(game.questState.completed[qId]);
                if (wasDone) {
                    delete game.questState.completed[qId];
                    game.bonusPoints = Math.max(0, game.bonusPoints - pts);
                } else {
                    game.questState.completed[qId] = true;
                    game.bonusPoints += pts;
                }
                saveGameState(game);
                renderMissionWall();
            });
        });

        // 6. Mini-Game #1: Campus Trash Sorter (30s Blitz)
        let trashInterval = null;
        let trashTimeLeft = 30;
        let trashScore = 0;
        let trashCombo = 1;
        let currentTrash = null;

        function nextTrashItem() {
            currentTrash = TRASH_POOL[Math.floor(Math.random() * TRASH_POOL.length)];
            document.getElementById("trash-item-emoji").innerText = currentTrash.emoji;
            document.getElementById("trash-item-name").innerText = currentTrash.name;
            document.getElementById("trash-item-hint").innerText = "Choose the right Taiwan campus bin!";
        }

        function finishTrashGame() {
            clearInterval(trashInterval);
            const tw = getTaiwanNowInfo();
            const game = getGameState();
            const earnedPts = Math.max(50, Math.round(trashScore * 0.5));
            game.playedTrash = true;
            game.trashPlayedDate = tw.dateKey;
            game.trashLastPoints = earnedPts;
            if (trashScore > game.trashBestScore) game.trashBestScore = trashScore;
            game.bonusPoints += earnedPts;
            saveGameState(game);
            renderMissionWall();
        }

        document.getElementById("start-trash-btn").addEventListener("click", () => {
            const tw = getTaiwanNowInfo();
            if (getGameState().trashPlayedDate === tw.dateKey) return;

            trashTimeLeft = 30;
            trashScore = 0;
            trashCombo = 1;
            document.getElementById("trash-timer").innerText = trashTimeLeft;
            document.getElementById("trash-score").innerText = 0;
            document.getElementById("trash-combo").innerText = "1x";
            document.getElementById("trash-feedback").innerText = "Sort fast to build your 3x combo!";

            document.getElementById("trash-start-view").classList.add("hidden");
            document.getElementById("trash-play-view").classList.remove("hidden");
            nextTrashItem();

            trashInterval = setInterval(() => {
                trashTimeLeft--;
                document.getElementById("trash-timer").innerText = trashTimeLeft;
                if (trashTimeLeft <= 0) finishTrashGame();
            }, 1000);
        });

        document.querySelectorAll(".bin-btn").forEach(btn => {
            btn.addEventListener("click", () => {
                if (!currentTrash || trashTimeLeft <= 0) return;
                const chosen = btn.getAttribute("data-bin");
                const fb = document.getElementById("trash-feedback");
                if (chosen === currentTrash.bin) {
                    const gain = 20 * trashCombo;
                    trashScore += gain;
                    trashCombo = Math.min(3, trashCombo + 1);
                    fb.innerHTML = `<span style="color:#16a34a;">✅ +${gain} pts!</span> ${currentTrash.hint}`;
                } else {
                    trashCombo = 1;
                    const rightBin = currentTrash.bin === "recycle" ? "♻️ Recyclables" : currentTrash.bin === "compost" ? "🌱 Food Waste" : "🗑️ General Trash";
                    fb.innerHTML = `<span style="color:#ea580c;">❌ Goes to ${rightBin}!</span> ${currentTrash.hint}`;
                }
                document.getElementById("trash-score").innerText = trashScore;
                document.getElementById("trash-combo").innerText = `${trashCombo}x`;
                nextTrashItem();
            });
        });

        // 7. Mini-Game #2: Carbon Higher / Lower Daily Duel (5 Rounds)
        let hlSequence = [];
        let hlRoundIdx = 0;
        let hlCorrectCount = 0;
        let hlPointsEarned = 0;
        let hlBusy = false;

        function buildHigherLowerSequence() {
            const shuffled = [...HIGHER_LOWER_POOL].sort(() => Math.random() - 0.5);
            const seq = [shuffled[0]];
            for (let i = 1; i < shuffled.length && seq.length < 6; i++) {
                if (Math.abs(shuffled[i].co2 - seq[seq.length - 1].co2) >= 0.15) {
                    seq.push(shuffled[i]);
                }
            }
            return seq;
        }

        function renderHigherLowerRound() {
            const itemA = hlSequence[hlRoundIdx];
            const itemB = hlSequence[hlRoundIdx + 1];
            document.getElementById("hl-round").innerText = hlRoundIdx + 1;
            document.getElementById("hl-correct").innerText = hlCorrectCount;
            document.getElementById("hl-score").innerText = hlPointsEarned;

            document.getElementById("hl-a-emoji").innerText = itemA.emoji;
            document.getElementById("hl-a-title").innerText = itemA.title;
            document.getElementById("hl-a-sub").innerText = itemA.sub;
            document.getElementById("hl-a-co2").innerText = `${itemA.co2.toFixed(2)} kg CO₂e`;

            document.getElementById("hl-b-emoji").innerText = itemB.emoji;
            document.getElementById("hl-b-title").innerText = itemB.title;
            document.getElementById("hl-b-sub").innerText = itemB.sub;
            const bCo2El = document.getElementById("hl-b-co2");
            bCo2El.innerText = "??? kg CO₂e";
            bCo2El.classList.add("mystery");
            document.getElementById("hl-guess-btns").classList.remove("hidden");
            document.getElementById("hl-feedback").innerText = `Does "${itemB.title}" emit HIGHER or LOWER CO₂e than "${itemA.title}"?`;
            hlBusy = false;
        }

        function handleHigherLowerGuess(guessHigher) {
            if (hlBusy) return;
            hlBusy = true;
            const itemA = hlSequence[hlRoundIdx];
            const itemB = hlSequence[hlRoundIdx + 1];
            const isActuallyHigher = itemB.co2 > itemA.co2;
            const right = guessHigher === isActuallyHigher;

            const bCo2El = document.getElementById("hl-b-co2");
            bCo2El.innerText = `${itemB.co2.toFixed(2)} kg CO₂e`;
            bCo2El.classList.remove("mystery");
            document.getElementById("hl-guess-btns").classList.add("hidden");

            const fb = document.getElementById("hl-feedback");
            if (right) {
                hlCorrectCount++;
                hlPointsEarned += 40;
                fb.innerHTML = `<span style="color:#16a34a;">✅ Spot on! (+40 pts)</span> ${itemB.title} = ${itemB.co2.toFixed(2)} kg CO₂e.`;
            } else {
                fb.innerHTML = `<span style="color:#ea580c;">❌ Close!</span> ${itemB.title} actually emits ${itemB.co2.toFixed(2)} kg CO₂e.`;
            }

            document.getElementById("hl-correct").innerText = hlCorrectCount;
            document.getElementById("hl-score").innerText = hlPointsEarned;

            setTimeout(() => {
                hlRoundIdx++;
                if (hlRoundIdx >= 5) {
                    const perfectBonus = hlCorrectCount === 5 ? 100 : 0;
                    const totalAward = hlPointsEarned + perfectBonus;
                    const tw = getTaiwanNowInfo();
                    const game = getGameState();
                    game.hlPlayedDate = tw.dateKey;
                    game.hlLastSummary = `You got ${hlCorrectCount}/5 right${perfectBonus ? " (+100 Perfect Bonus!)" : ""} and earned +${totalAward} Eco-Points!`;
                    game.bonusPoints += totalAward;
                    saveGameState(game);
                    renderMissionWall();
                } else {
                    renderHigherLowerRound();
                }
            }, 1350);
        }

        document.getElementById("start-hl-btn").addEventListener("click", () => {
            const tw = getTaiwanNowInfo();
            if (getGameState().hlPlayedDate === tw.dateKey) return;
            hlSequence = buildHigherLowerSequence();
            hlRoundIdx = 0;
            hlCorrectCount = 0;
            hlPointsEarned = 0;
            document.getElementById("hl-start-view").classList.add("hidden");
            document.getElementById("hl-play-view").classList.remove("hidden");
            renderHigherLowerRound();
        });

        document.getElementById("hl-higher-btn").addEventListener("click", () => handleHigherLowerGuess(true));
        document.getElementById("hl-lower-btn").addEventListener("click", () => handleHigherLowerGuess(false));

        // 8. Yearly Rank Info & Mascot Badge Modal
        const rankModal = document.getElementById("rank-info-modal");
        const mascotSelect = document.getElementById("mascot-tier-select");
        const badgeCanvas = document.getElementById("rankBadgeCanvas");

        function openRankModal(defaultTierIdx = null) {
            const t = computeUserTotals();
            const activeIdx = defaultTierIdx !== null ? defaultTierIdx : t.rankIdx;

            const callout = document.getElementById("rank-progress-callout");
            if (t.nextRank) {
                callout.innerText = `Your Score: ${t.totalPoints.toLocaleString()} pts (${t.currentRank.emoji} ${t.currentRank.name}) · Need ${(t.nextRank.min - t.totalPoints).toLocaleString()} more pts for ${t.nextRank.emoji} ${t.nextRank.name}`;
            } else {
                callout.innerText = `👑 Legendary! You've unlocked all 7 yearly tiers with ${t.totalPoints.toLocaleString()} pts!`;
            }

            const listEl = document.getElementById("rank-tier-list");
            listEl.innerHTML = YEARLY_RANKS.map((r, i) => {
                const nextMin = YEARLY_RANKS[i + 1] ? `${(YEARLY_RANKS[i + 1].min - 1).toLocaleString()} pts` : "∞";
                const unlocked = t.totalPoints >= r.min;
                return `
                    <div class="rank-tier-row ${i === t.rankIdx ? "current" : ""}">
                        <span>${r.emoji} <strong>${r.name}</strong> · <em>${r.mascot}</em></span>
                        <span>${r.min.toLocaleString()} – ${nextMin} ${unlocked ? "✅" : "🔒"}</span>
                    </div>
                `;
            }).join("");

            mascotSelect.innerHTML = YEARLY_RANKS.map((r, i) => {
                const unlocked = t.totalPoints >= r.min;
                return `<option value="${i}" ${i === activeIdx ? "selected" : ""}>${r.emoji} ${r.name} — ${r.mascot} (${unlocked ? "Unlocked" : `Need ${r.min.toLocaleString()} pts`})</option>`;
            }).join("");

            drawMascotBadgeCanvas(badgeCanvas, activeIdx, t);
            rankModal.classList.remove("hidden");
        }

        document.getElementById("open-rank-info-btn").addEventListener("click", () => openRankModal());
        document.getElementById("open-mascot-reward-btn").addEventListener("click", () => openRankModal());

        mascotSelect.addEventListener("change", () => {
            drawMascotBadgeCanvas(badgeCanvas, Number(mascotSelect.value), computeUserTotals());
        });

        document.getElementById("download-mascot-badge-btn").addEventListener("click", () => {
            const idx = Number(mascotSelect.value);
            const tier = YEARLY_RANKS[idx];
            const link = document.createElement("a");
            link.download = `EcoPulse-${tier.name.replace(/\s+/g, "-")}-Badge.png`;
            link.href = badgeCanvas.toDataURL("image/png");
            link.click();
        });

        // 9. Live Scannable QR Friend Challenge Modal
        const challengeModal = document.getElementById("challenge-qr-modal");
        let lastChallengeQrCanvas = null;

        document.getElementById("open-challenge-qr-btn").addEventListener("click", () => {
            const url = shell.buildChallengeUrl();
            document.getElementById("challenge-url-input").value = url;
            lastChallengeQrCanvas = renderQRCodeToElement(document.getElementById("challenge-qr-box"), url, 196);
            challengeModal.classList.remove("hidden");
        });

        document.getElementById("copy-challenge-link-btn").addEventListener("click", () => {
            const input = document.getElementById("challenge-url-input");
            input.select();
            navigator.clipboard?.writeText(input.value);
            const btn = document.getElementById("copy-challenge-link-btn");
            btn.innerText = "✅ Copied Link!";
            setTimeout(() => (btn.innerText = "📋 Copy Challenge Link"), 1800);
        });

        document.getElementById("download-challenge-qr-btn").addEventListener("click", () => {
            if (!lastChallengeQrCanvas) return;
            const link = document.createElement("a");
            link.download = `EcoPulse-Challenge-QR.png`;
            link.href = lastChallengeQrCanvas.toDataURL("image/png");
            link.click();
        });

        pageRefreshCallback = renderMissionWall;
        renderMissionWall();
    }

    /* ----------------------------------------------------------------------
       D. ANALYTICS DASHBOARD PAGE (dashboard.html)
       ---------------------------------------------------------------------- */
    const trendCanvas = document.getElementById("trendChart");
    const receiptCanvas = document.getElementById("receiptCanvas");
    if (trendCanvas && receiptCanvas) {
        let rangeDays = 7;

        function computeStreak(logs) {
            let streak = 0;
            const d = new Date();
            for (let i = 0; i < 365; i++) {
                const check = new Date(d);
                check.setDate(d.getDate() - i);
                const key = check.toISOString().split("T")[0];
                if (logs[key] && logs[key].totalCo2 > 0) streak++;
                else if (i > 0) break;
            }
            return streak;
        }

        function renderDashboard() {
            const t = computeUserTotals();
            const logs = t.logs;
            const sortedDates = Object.keys(logs).sort().slice(-rangeDays);

            const periodCo2 = sortedDates.reduce((s, d) => s + (logs[d].totalCo2 || 0), 0);
            const activeCount = sortedDates.length;
            const dailyAvg = activeCount > 0 ? periodCo2 / activeCount : 0;
            const streak = computeStreak(logs);
            const trees = periodCo2 / 0.033;

            document.getElementById("kpi-period-co2").innerText = `${periodCo2.toFixed(2)} kg`;
            document.getElementById("kpi-daily-avg").innerText = `${dailyAvg.toFixed(2)} kg`;
            document.getElementById("kpi-streak").innerText = `${streak} days`;
            document.getElementById("kpi-trees").innerText = `${trees.toFixed(1)} trees`;
            document.getElementById("trend-chart-title").innerText = `${rangeDays}-Day Carbon Reduction Trend (kg CO₂e)`;

            const labels = sortedDates.length ? sortedDates.map(d => d.slice(5)) : ["No Data"];
            const values = sortedDates.length ? sortedDates.map(d => logs[d].totalCo2) : [0];

            const catTotals = { Food: 0, Commute: 0, Energy: 0, Lifestyle: 0 };
            sortedDates.forEach(d => {
                const c = logs[d].categories || {};
                catTotals.Food += c.Food || 0;
                catTotals.Commute += c.Commute || 0;
                catTotals.Energy += c.Energy || 0;
                catTotals.Lifestyle += c.Lifestyle || 0;
            });

            // Smart Habit Coaching Tip
            const coachEl = document.getElementById("smart-coach-tip");
            if (activeCount === 0) {
                coachEl.innerHTML = `No logs yet in this ${rangeDays}-day window. Head to the <strong>Carbon Calculator</strong> or click <strong>Load 7-Day Demo</strong> to preview your personal insights!`;
            } else {
                const pairs = [
                    { name: "Food & Waste (SDG 12)", val: catTotals.Food, tip: "Try swapping just 1 red-meat meal per week (-2.50 kg CO₂e) for a huge boost!" },
                    { name: "Green Commute", val: catTotals.Commute, tip: "Riding UBike or taking transit instead of a scooter saves -1.20 kg CO₂e per day." },
                    { name: "Energy Saving", val: catTotals.Energy, tip: "Setting dorm/apartment AC to 26°C+ with a fan saves -0.80 kg CO₂e daily." },
                    { name: "Mindful Lifestyle", val: catTotals.Lifestyle, tip: "Air-drying cold-water laundry (-0.55 kg) and using e-invoices add easy daily points." }
                ];
                pairs.sort((a, b) => b.val - a.val);
                const strongest = pairs[0];
                const weakest = pairs[pairs.length - 1];
                coachEl.innerHTML = `🌟 <strong>Strongest Pillar:</strong> ${strongest.name} (<strong>${strongest.val.toFixed(2)} kg CO₂e</strong>).<br>🎯 <strong>#1 Growth Opportunity:</strong> ${weakest.name} — ${weakest.tip}`;
            }

            if (typeof Chart !== "undefined") {
                if (window.ecoTrendChart) window.ecoTrendChart.destroy();
                if (window.ecoCatChart) window.ecoCatChart.destroy();

                window.ecoTrendChart = new Chart(trendCanvas, {
                    type: "line",
                    data: {
                        labels,
                        datasets: [{
                            label: "kg CO₂e Saved",
                            data: values,
                            borderColor: "#16a34a",
                            backgroundColor: "rgba(22, 163, 74, 0.16)",
                            fill: true,
                            tension: 0.35
                        }]
                    },
                    options: {
                        responsive: true,
                        maintainAspectRatio: false,
                        plugins: { legend: { display: false } }
                    }
                });

                window.ecoCatChart = new Chart(document.getElementById("categoryChart"), {
                    type: "doughnut",
                    data: {
                        labels: ["Food & Waste", "Green Commute", "Energy Saving", "Mindful Lifestyle"],
                        datasets: [{
                            data: [catTotals.Food, catTotals.Commute, catTotals.Energy, catTotals.Lifestyle],
                            backgroundColor: ["#ea580c", "#0284c7", "#d97706", "#7c3aed"]
                        }]
                    },
                    options: {
                        responsive: true,
                        maintainAspectRatio: false
                    }
                });
            }

            drawReceiptCard(t, catTotals, periodCo2, trees);
            shell.refreshNavPill();
        }

        function drawReceiptCard(t, catTotals, periodCo2, trees) {
            const ctx = receiptCanvas.getContext("2d");
            const w = receiptCanvas.width;
            const h = receiptCanvas.height;

            ctx.fillStyle = "#fcfdfb";
            ctx.fillRect(0, 0, w, h);

            const grad = ctx.createLinearGradient(0, 0, w, 92);
            grad.addColorStop(0, "#14532d");
            grad.addColorStop(1, "#0f766e");
            ctx.fillStyle = grad;
            ctx.fillRect(0, 0, w, 92);

            ctx.fillStyle = "#ffffff";
            ctx.font = "bold 19px sans-serif";
            ctx.fillText("🌱 ECOPULSE ACHIEVEMENT", 20, 38);
            ctx.font = "bold 12px monospace";
            ctx.fillText(`${t.profile.name.toUpperCase()} · ${t.profile.dept.toUpperCase()}`, 20, 60);
            ctx.font = "11px monospace";
            ctx.fillText(`TIER: ${t.currentRank.name.toUpperCase()} (${t.totalPoints.toLocaleString()} PTS)`, 20, 79);

            ctx.fillStyle = "#1e293b";
            ctx.font = "12.5px monospace";
            ctx.fillText("--------------------------------------", 18, 118);
            ctx.fillText(`REPORT WINDOW:           LAST ${rangeDays} DAYS`, 20, 140);
            ctx.fillText(`FOOD & WASTE (SDG 12):    ${catTotals.Food.toFixed(2)} kg`, 20, 166);
            ctx.fillText(`GREEN COMMUTE (SDG 13):   ${catTotals.Commute.toFixed(2)} kg`, 20, 192);
            ctx.fillText(`ENERGY SAVING (SDG 13):   ${catTotals.Energy.toFixed(2)} kg`, 20, 218);
            ctx.fillText(`MINDFUL LIFESTYLE:        ${catTotals.Lifestyle.toFixed(2)} kg`, 20, 244);
            ctx.fillText("--------------------------------------", 18, 266);

            ctx.fillStyle = "#e8f5e9";
            ctx.fillRect(20, 282, 300, 96);
            ctx.fillStyle = "#14532d";
            ctx.font = "bold 13px sans-serif";
            ctx.fillText(`PERIOD CARBON OFFSET (${rangeDays}D)`, 34, 306);
            ctx.font = "bold 27px sans-serif";
            ctx.fillText(`${periodCo2.toFixed(2)} kg CO₂e`, 34, 340);
            ctx.font = "12.5px sans-serif";
            ctx.fillText(`≈ ${trees.toFixed(1)} Trees Absorbing for 1 Day`, 34, 364);

            ctx.fillStyle = "#475569";
            ctx.font = "11px monospace";
            ctx.fillText(`ISSUED: ${getTaiwanNowInfo().dateKey} · UN SDG 12 & 13`, 26, 412);
            ctx.fillText("KEVIN (1143501) & YORK (1143513) · IBPI", 26, 432);
        }

        document.getElementById("range-7d-btn").addEventListener("click", e => {
            rangeDays = 7;
            e.target.classList.add("active");
            document.getElementById("range-30d-btn").classList.remove("active");
            renderDashboard();
        });

        document.getElementById("range-30d-btn").addEventListener("click", e => {
            rangeDays = 30;
            e.target.classList.add("active");
            document.getElementById("range-7d-btn").classList.remove("active");
            renderDashboard();
        });

        document.getElementById("download-receipt-btn").addEventListener("click", () => {
            const link = document.createElement("a");
            link.download = `EcoPulse-Receipt-${getTaiwanNowInfo().dateKey}.png`;
            link.href = receiptCanvas.toDataURL("image/png");
            link.click();
        });

        document.getElementById("share-receipt-btn").addEventListener("click", () => {
            receiptCanvas.toBlob(async blob => {
                if (blob && navigator.share && navigator.canShare) {
                    const file = new File([blob], "EcoPulse-Achievement.png", { type: "image/png" });
                    if (navigator.canShare({ files: [file] })) {
                        try {
                            await navigator.share({
                                title: "My EcoPulse Sustainability Receipt",
                                text: "Check out my campus carbon reduction progress on EcoPulse!",
                                files: [file]
                            });
                            return;
                        } catch (err) {
                            // Fall back to download
                        }
                    }
                }
                document.getElementById("download-receipt-btn").click();
            });
        });

        function seedDemoLogs(daysCount) {
            const demoLogs = {};
            const templates = [
                { totalCo2: 2.03, categories: { Food: 0.68, Commute: 1.20, Energy: 0, Lifestyle: 0.15 }, checkedIds: ["cup", "bottle", "utensils", "transit", "einvoice"] },
                { totalCo2: 4.30, categories: { Food: 3.10, Commute: 1.20, Energy: 0, Lifestyle: 0 }, checkedIds: ["cup", "zerowaste", "veggie", "transit"] },
                { totalCo2: 3.35, categories: { Food: 0.15, Commute: 1.30, Energy: 1.35, Lifestyle: 0.55 }, checkedIds: ["cup", "transit", "stairs", "ac", "lights", "paperless", "laundry"] },
                { totalCo2: 5.33, categories: { Food: 3.48, Commute: 1.20, Energy: 0.25, Lifestyle: 0.40 }, checkedIds: ["cup", "bottle", "utensils", "veggie", "transit", "unplug", "localfood"] },
                { totalCo2: 2.65, categories: { Food: 0.15, Commute: 0.10, Energy: 1.50, Lifestyle: 0.90 }, checkedIds: ["cup", "stairs", "ac", "lights", "unplug", "secondhand"] },
                { totalCo2: 5.58, categories: { Food: 3.30, Commute: 1.20, Energy: 1.00, Lifestyle: 0.08 }, checkedIds: ["cup", "bag", "zerowaste", "veggie", "transit", "ac", "paperless", "einvoice"] }
            ];
            for (let i = daysCount - 1; i >= 0; i--) {
                const d = new Date();
                d.setDate(d.getDate() - i);
                demoLogs[d.toISOString().split("T")[0]] = templates[(daysCount - 1 - i) % templates.length];
            }
            saveLogs(demoLogs);
            renderDashboard();
        }

        document.getElementById("seed-demo-btn").addEventListener("click", () => seedDemoLogs(7));
        document.getElementById("seed-30d-btn").addEventListener("click", () => {
            rangeDays = 30;
            document.getElementById("range-30d-btn").classList.add("active");
            document.getElementById("range-7d-btn").classList.remove("active");
            seedDemoLogs(30);
        });

        pageRefreshCallback = renderDashboard;
        renderDashboard();
    }
});
