(() => {
  // ============================================================
  // 1. CURATED HOT WHEELS VALUATION DATABASE (48 REAL CASTINGS)
  // ============================================================
  const CARS_DB = [
    { id: 'sth-datsun-510-wagon', name: "'71 Datsun 510 Wagon", year: 2024, code: 'HKL05', series: 'HW Wagons · Super Treasure Hunt', category: 'STH', tier: 'JACKPOT', cardedLow: 85, cardedHigh: 135, looseLow: 50, looseHigh: 75, retail: 1.25, rarity: 97, color: '#e11d74', tells: ['Spectraflame Pink paint', 'Real Riders rubber tires', '"TH" logo on rear quarter', 'Gold flame hidden behind car'] },
    { id: 'sth-83-silverado', name: "'83 Chevy Silverado", year: 2024, code: 'HTB50', series: 'HW Hot Trucks · Super Treasure Hunt', category: 'STH', tier: 'JACKPOT', cardedLow: 90, cardedHigh: 150, looseLow: 55, looseHigh: 85, retail: 1.25, rarity: 98, color: '#0284c7', tells: ['Spectraflame Ice Blue paint', 'Real Riders 5-spoke wheels', 'Gold flame behind car', 'Ultra-high truck collector demand'] },
    { id: 'sth-ferrari-f40', name: 'Ferrari F40 Competizione', year: 2026, code: 'JBC40', series: 'HW Exotics · Super Treasure Hunt', category: 'STH', tier: 'JACKPOT', cardedLow: 95, cardedHigh: 165, looseLow: 60, looseHigh: 95, retail: 1.25, rarity: 99, color: '#dc2626', tells: ['Spectraflame Rosso Red', 'Real Riders gold mesh wheels', 'Gold flame on card', 'Ferrari licensing comeback grail'] },
    { id: 'sth-560-sec-amg', name: "'89 Mercedes-Benz 560 SEC AMG", year: 2024, code: 'HTB31', series: 'Turbo · Super Treasure Hunt', category: 'STH', tier: 'JACKPOT', cardedLow: 65, cardedHigh: 105, looseLow: 40, looseHigh: 65, retail: 1.25, rarity: 95, color: '#334155', tells: ['Spectraflame Dark Grey/Black', 'Real Riders Euro wheels', '"TH" on rear trunk', 'Gold flame behind car'] },
    { id: 'sth-nissan-180sx', name: "'96 Nissan 180SX Type X", year: 2024, code: 'HTB48', series: 'HW J-Imports · Super Treasure Hunt', category: 'STH', tier: 'JACKPOT', cardedLow: 60, cardedHigh: 95, looseLow: 38, looseHigh: 58, retail: 1.25, rarity: 94, color: '#1d4ed8', tells: ['Spectraflame Dark Blue', 'White Real Riders 6-spoke', 'Gold flame behind car', 'Top JDM casting'] },
    { id: 'sth-porsche-911-rallye', name: 'Porsche 911 Rallye', year: 2025, code: 'JBC19', series: 'Safari · Super Treasure Hunt', category: 'STH', tier: 'JACKPOT', cardedLow: 65, cardedHigh: 105, looseLow: 42, looseHigh: 65, retail: 1.25, rarity: 95, color: '#1e40af', tells: ['Spectraflame Blue & White livery', 'Off-road Real Riders tires', 'Gold flame behind car', '"TH" near rear fender'] },
    { id: 'sth-mazda-787b', name: 'Mazda 787B', year: 2024, code: 'HTB37', series: 'HW Race Day · Super Treasure Hunt', category: 'STH', tier: 'JACKPOT', cardedLow: 55, cardedHigh: 85, looseLow: 35, looseHigh: 55, retail: 1.25, rarity: 93, color: '#ea580c', tells: ['Spectraflame Orange Renown-inspired', 'Real Riders aero wheels', 'Gold flame behind car', 'Le Mans legend'] },
    { id: 'sth-lambo-huracan', name: 'Lamborghini Huracan LP 620-2 Super Trofeo', year: 2024, code: 'HTB44', series: 'HW Exotics · Super Treasure Hunt', category: 'STH', tier: 'JACKPOT', cardedLow: 50, cardedHigh: 80, looseLow: 32, looseHigh: 50, retail: 1.25, rarity: 92, color: '#2563eb', tells: ['Spectraflame Blue metallic', 'Real Riders exotic wheels', 'Gold flame on card', '"TH" on rear wing'] },
    { id: 'sth-71-porsche-911', name: "'71 Porsche 911", year: 2024, code: 'HTB29', series: 'Magnus Walker · Super Treasure Hunt', category: 'STH', tier: 'JACKPOT', cardedLow: 55, cardedHigh: 90, looseLow: 35, looseHigh: 55, retail: 1.25, rarity: 93, color: '#1e293b', tells: ['Spectraflame Black/Gold stripes', 'Real Riders rubber tires', 'Gold flame behind car'] },
    { id: 'sth-corvette-gasser', name: "'62 Corvette Gasser", year: 2025, code: 'JBC08', series: 'HW Gassers · Super Treasure Hunt', category: 'STH', tier: 'JACKPOT', cardedLow: 55, cardedHigh: 85, looseLow: 35, looseHigh: 52, retail: 1.25, rarity: 92, color: '#be123c', tells: ['Spectraflame Magenta/Red', 'Real Riders drag slicks', 'Gold flame on card'] },
    { id: 'sth-ford-rs200', name: 'Ford RS200', year: 2025, code: 'JBC25', series: 'Peak Pursuit · Super Treasure Hunt', category: 'STH', tier: 'JACKPOT', cardedLow: 50, cardedHigh: 80, looseLow: 30, looseHigh: 48, retail: 1.25, rarity: 91, color: '#0369a1', tells: ['Spectraflame Blue Group B livery', 'Real Riders rally wheels', 'Gold flame behind car'] },
    { id: 'sth-aston-db4gt', name: 'Aston Martin DB4GT High-Speed', year: 2025, code: 'JBC02', series: 'HW Race Day · Super Treasure Hunt', category: 'STH', tier: 'JACKPOT', cardedLow: 45, cardedHigh: 72, looseLow: 28, looseHigh: 44, retail: 1.25, rarity: 90, color: '#15803d', tells: ['Spectraflame British Racing Green', 'Real Riders wire/spoke', 'Gold flame behind car'] },
    { id: 'sth-77-firebird', name: "'77 Pontiac Firebird T/A", year: 2024, code: 'HTB39', series: 'Muscle Mania · Super Treasure Hunt', category: 'STH', tier: 'JACKPOT', cardedLow: 45, cardedHigh: 70, looseLow: 28, looseHigh: 42, retail: 1.25, rarity: 90, color: '#ca8a04', tells: ['Spectraflame Gold paint', 'Gold snowflake Real Riders', 'Gold flame on card'] },
    { id: 'sth-hirohata-merc', name: 'Hirohata Merc', year: 2025, code: 'JBC04', series: 'Rod Squad · Super Treasure Hunt', category: 'STH', tier: 'JACKPOT', cardedLow: 40, cardedHigh: 65, looseLow: 24, looseHigh: 40, retail: 1.25, rarity: 89, color: '#0f766e', tells: ['Spectraflame Teal/Green', 'Whitewall Real Riders', 'Gold flame behind car'] },
    { id: 'sth-audi-90-quattro', name: "Audi '90 Quattro", year: 2024, code: 'HTB34', series: 'Retro Racers · Super Treasure Hunt', category: 'STH', tier: 'JACKPOT', cardedLow: 35, cardedHigh: 55, looseLow: 22, looseHigh: 35, retail: 1.25, rarity: 88, color: '#475569', tells: ['Spectraflame Silver/White', 'Real Riders aero turbofans', 'Gold flame behind car'] },
    { id: 'sth-68-copo-camaro', name: "'68 COPO Camaro", year: 2023, code: 'HKL01', series: 'HW Muscle Mania · Super Treasure Hunt', category: 'STH', tier: 'JACKPOT', cardedLow: 55, cardedHigh: 90, looseLow: 35, looseHigh: 55, retail: 1.25, rarity: 93, color: '#1d4ed8', tells: ['Spectraflame Blue paint', 'Real Riders muscle wheels', 'Gold flame behind car'] },
    { id: 'sth-civic-ef', name: "'90 Honda Civic EF", year: 2025, code: 'JBC14', series: 'HW J-Imports · Super Treasure Hunt', category: 'STH', tier: 'JACKPOT', cardedLow: 70, cardedHigh: 115, looseLow: 42, looseHigh: 68, retail: 1.25, rarity: 96, color: '#b91c1c', tells: ['Spectraflame Red hatch', 'Real Riders bronze wheels', 'Gold flame behind car', 'Huge Honda collector demand'] },

    { id: 'chase-lb-er34', name: 'LB-ER34 Super Silhouette Nissan Skyline (0/5)', year: 2022, code: 'HCJ90', series: 'Car Culture: Mountain Drifters · 0/5 Chase', category: 'CHASE', tier: 'JACKPOT', cardedLow: 140, cardedHigh: 220, looseLow: 95, looseHigh: 145, retail: 6.49, rarity: 99, color: '#111827', tells: ['Card numbered 0/5 bottom-right', 'All-black stealth Chase finish', 'Metal/Metal + Real Riders', 'Top modern Car Culture Chase'] },
    { id: 'chase-roxy-porsche', name: 'Porsche 911 GT3 R "Roxy" Pink (0/5)', year: 2024, code: 'HRV95', series: 'Car Culture: Race Day · 0/5 Chase', category: 'CHASE', tier: 'JACKPOT', cardedLow: 110, cardedHigh: 175, looseLow: 75, looseHigh: 115, retail: 6.49, rarity: 98, color: '#ec4899', tells: ['Card numbered 0/5', 'Pink AO Racing "Roxy" Dino livery (vs Green Rexy)', 'Metal/Metal + Real Riders'] },
    { id: 'chase-porsche-gt3-rs', name: 'Porsche 911 GT3 RS (0/5 Black Chase)', year: 2024, code: 'FPY86', series: 'Car Culture: Race Day · 0/5 Chase', category: 'CHASE', tier: 'JACKPOT', cardedLow: 65, cardedHigh: 110, looseLow: 42, looseHigh: 68, retail: 6.49, rarity: 95, color: '#18181b', tells: ['Card numbered 0/5 bottom-right', 'All-black Chase colorway', 'Metal body & base + Real Riders'] },
    { id: 'chase-countach-lpi', name: 'Lamborghini Countach LPI 800-4 (0/5)', year: 2023, code: 'HKC65', series: 'Car Culture: Spettacolare · 0/5 Chase', category: 'CHASE', tier: 'JACKPOT', cardedLow: 65, cardedHigh: 100, looseLow: 40, looseHigh: 62, retail: 6.49, rarity: 94, color: '#18181b', tells: ['Card numbered 0/5', 'Gloss black Chase finish', 'Metal/Metal + Real Riders'] },
    { id: 'chase-gr-corolla', name: '2023 Toyota GR Corolla (0/5 Chase)', year: 2024, code: 'HRV72', series: 'Car Culture: Slide Street 2 · 0/5 Chase', category: 'CHASE', tier: 'JACKPOT', cardedLow: 60, cardedHigh: 95, looseLow: 38, looseHigh: 58, retail: 6.49, rarity: 93, color: '#111827', tells: ['Card numbered 0/5', 'Blackout Chase livery', 'Metal/Metal + Real Riders'] },
    { id: 'chase-c63-amg', name: 'Mercedes-Benz C63 AMG Black Series (0/5)', year: 2022, code: 'HCJ82', series: 'Car Culture: Deutschland Design · 0/5 Chase', category: 'CHASE', tier: 'JACKPOT', cardedLow: 60, cardedHigh: 95, looseLow: 38, looseHigh: 58, retail: 6.49, rarity: 93, color: '#09090b', tells: ['Card numbered 0/5', 'All-black Chase edition', 'Metal/Metal + Real Riders'] },

    { id: 'rlc-rwb-930', name: 'RLC Exclusive RWB Porsche 930', year: 2020, code: 'GDF88', series: 'Red Line Club · Acrylic Case', category: 'RLC', tier: 'JACKPOT', cardedLow: 160, cardedHigh: 260, looseLow: 110, looseHigh: 170, retail: 30.00, rarity: 99, color: '#18181b', tells: ['Numbered RLC sticker (12,000 made)', 'Matte Black w/ Akira Nakai figure', 'Opening engine lid + Real Riders'] },
    { id: 'rlc-skyline-ht2000', name: "RLC '72 Skyline H/T 2000GT-R", year: 2023, code: 'HNL18', series: 'Red Line Club · Blister Card', category: 'RLC', tier: 'JACKPOT', cardedLow: 75, cardedHigh: 130, looseLow: 50, looseHigh: 80, retail: 25.00, rarity: 96, color: '#0e7490', tells: ['Spectraflame paint', 'Opening hood with detailed engine', 'RLC hologram seal'] },
    { id: 'redline-68-camaro', name: '1968 Custom Camaro (Sweet 16 Redline)', year: 1968, code: '6208', series: 'Original 1968 Redline · Sweet 16', category: 'RLC', tier: 'JACKPOT', cardedLow: 350, cardedHigh: 900, looseLow: 120, looseHigh: 350, retail: 0.69, rarity: 99, color: '#0284c7', tells: ['Red stripe on tires (Redline)', 'Original 1968 US or Hong Kong metal base', 'Opening hood + Spectraflame'] },
    { id: 'redline-beach-bomb', name: '1969 Volkswagen Beach Bomb (Side-Loader)', year: 1969, code: '6274', series: 'Original 1969 Redline', category: 'RLC', tier: 'JACKPOT', cardedLow: 250, cardedHigh: 650, looseLow: 85, looseHigh: 260, retail: 0.69, rarity: 98, color: '#16a34a', tells: ['Redline wheels + side surfboard pods', 'Original surfboards add 30-50% value', 'Note: Rear-loader prototype is $100k+'] },
    { id: 'redline-boss-hoss', name: '1970 Boss Hoss Mustang (Club Kit)', year: 1970, code: '6499', series: 'Original 1970 Redline · Club Exclusive', category: 'RLC', tier: 'JACKPOT', cardedLow: 220, cardedHigh: 450, looseLow: 90, looseHigh: 210, retail: 1.00, rarity: 97, color: '#94a3b8', tells: ['Chrome-plated body', 'Redline wheels', 'Vintage 1970 Hot Wheels Club mail-in'] },

    { id: 'th-59-impala', name: "'59 Chevy Impala", year: 2024, code: 'HTB55', series: 'HW Art Cars · Regular Treasure Hunt', category: 'TH', tier: 'GRAB', cardedLow: 5, cardedHigh: 10, looseLow: 3, looseHigh: 6, retail: 1.25, rarity: 76, color: '#0d9488', tells: ['Silver/grey flame circle behind car', 'Circle-flame logo hidden in tampo', '1 per mainline case (~$1.25 retail)'] },
    { id: 'th-porsche-928s', name: 'Porsche 928S Safari', year: 2024, code: 'HTB63', series: 'HW Dirt · Regular Treasure Hunt', category: 'TH', tier: 'GRAB', cardedLow: 6, cardedHigh: 12, looseLow: 3, looseHigh: 7, retail: 1.25, rarity: 80, color: '#b45309', tells: ['Silver flame behind car on card', 'Circle-flame logo on door', 'Porsche Regular TH holds higher value'] },
    { id: 'th-honda-city-turbo', name: 'Honda City Turbo II', year: 2025, code: 'JBC52', series: 'Compact Kings · Regular Treasure Hunt', category: 'TH', tier: 'GRAB', cardedLow: 6, cardedHigh: 11, looseLow: 3, looseHigh: 6, retail: 1.25, rarity: 79, color: '#e11d48', tells: ['Silver flame printed behind car', 'Circle-flame on side stripe', 'Popular JDM Regular TH'] },
    { id: 'th-bone-shaker', name: 'Bone Shaker', year: 2024, code: 'HTB58', series: 'HW Dream Garage · Regular Treasure Hunt', category: 'TH', tier: 'GRAB', cardedLow: 4, cardedHigh: 9, looseLow: 2, looseHigh: 5, retail: 1.25, rarity: 74, color: '#1e293b', tells: ['Silver flame behind car', 'Iconic Hot Wheels casting', 'Easy pickup at $1.25'] },
    { id: 'th-custom-53-chevy', name: "Custom '53 Chevy", year: 2024, code: 'HTB61', series: 'HW Art Cars · Regular Treasure Hunt', category: 'TH', tier: 'GRAB', cardedLow: 4, cardedHigh: 8, looseLow: 2, looseHigh: 5, retail: 1.25, rarity: 72, color: '#7c3aed', tells: ['Silver flame behind car', 'Circle-flame emblem on hood', 'Classic lowrider styling'] },
    { id: 'th-supervan-4', name: 'Ford Performance Supervan 4', year: 2025, code: 'JBC50', series: 'HW Green Speed · Regular Treasure Hunt', category: 'TH', tier: 'GRAB', cardedLow: 3, cardedHigh: 7, looseLow: 2, looseHigh: 4, retail: 1.25, rarity: 70, color: '#2563eb', tells: ['Silver flame circle on card', 'Circle-flame graphic on rear panel'] },
    { id: 'th-aint-fare', name: "Ain't Fare", year: 2024, code: 'HTB52', series: 'HW Metro · Regular Treasure Hunt', category: 'TH', tier: 'GRAB', cardedLow: 3, cardedHigh: 6, looseLow: 2, looseHigh: 4, retail: 1.25, rarity: 66, color: '#d97706', tells: ['Silver flame behind car', 'Fantasy TH — lower resale than licensed THs'] },

    { id: 'excl-skyline-zamac', name: 'Nissan Skyline GT-R (BCNR33) — ZAMAC', year: 2024, code: 'HYW18', series: 'Walmart Exclusive · ZAMAC', category: 'EXCLUSIVE', tier: 'GRAB', cardedLow: 7, cardedHigh: 15, looseLow: 4, looseHigh: 9, retail: 1.25, rarity: 82, color: '#94a3b8', tells: ['Unpainted bare metal finish (ZAMAC)', 'Walmart Exclusive badge on card', 'Skyline casting commands strong premium'] },
    { id: 'excl-civic-zamac', name: "'90 Honda Civic EF — ZAMAC", year: 2024, code: 'HTG14', series: 'Walmart Exclusive · ZAMAC', category: 'EXCLUSIVE', tier: 'GRAB', cardedLow: 7, cardedHigh: 14, looseLow: 4, looseHigh: 8, retail: 1.25, rarity: 81, color: '#94a3b8', tells: ['Bare zinc/aluminum finish', 'Walmart ZAMAC shield on card', 'High JDM collector demand'] },
    { id: 'excl-supra-red', name: 'Toyota Supra (MK4) — Red Edition', year: 2024, code: 'HTF31', series: 'Target Exclusive · Red Edition', category: 'EXCLUSIVE', tier: 'GRAB', cardedLow: 8, cardedHigh: 16, looseLow: 5, looseHigh: 10, retail: 1.25, rarity: 83, color: '#dc2626', tells: ['Target Red Edition badge on card', 'Red/White/Silver exclusive deco', 'MK4 Supra sells quickly'] },
    { id: 'excl-porsche-red', name: 'Porsche 911 Carrera RS 2.7 — Red Edition', year: 2024, code: 'HTF22', series: 'Target Exclusive · Red Edition', category: 'EXCLUSIVE', tier: 'GRAB', cardedLow: 6, cardedHigh: 12, looseLow: 4, looseHigh: 7, retail: 1.25, rarity: 79, color: '#dc2626', tells: ['Target Red Edition card logo', 'Classic Carrera 2.7 casting'] },

    { id: 'main-r32-godzilla', name: 'Nissan Skyline GT-R (BNR32) "Godzilla"', year: 2024, code: 'HKK65', series: 'HW J-Imports · Mainline', category: 'MAINLINE', tier: 'GRAB', cardedLow: 5, cardedHigh: 12, looseLow: 3, looseHigh: 6, retail: 1.25, rarity: 75, color: '#e2e8f0', tells: ['Iconic Godzilla side tampo', 'Standard mainline that consistently trades 4x–8x retail'] },
    { id: 'main-supra-mk4', name: "'94 Toyota Supra", year: 2024, code: 'HKK71', series: 'Then and Now · Mainline', category: 'MAINLINE', tier: 'GRAB', cardedLow: 4, cardedHigh: 10, looseLow: 2, looseHigh: 5, retail: 1.25, rarity: 71, color: '#f97316', tells: ['High-demand JDM mainline', 'Great trade bait at $1.25 retail'] },
    { id: 'main-civic-ek9', name: "'99 Honda Civic Type R (EK9)", year: 2024, code: 'HKG55', series: 'HW J-Imports · Mainline', category: 'MAINLINE', tier: 'GRAB', cardedLow: 4, cardedHigh: 9, looseLow: 2, looseHigh: 5, retail: 1.25, rarity: 70, color: '#eab308', tells: ['Spoon/Championship styling', 'Rarely sits on pegs long'] },
    { id: 'main-porsche-gt3', name: 'Porsche 911 GT3', year: 2024, code: 'HKG42', series: 'Factory Fresh · Mainline', category: 'MAINLINE', tier: 'GRAB', cardedLow: 3, cardedHigh: 7, looseLow: 2, looseHigh: 4, retail: 1.25, rarity: 65, color: '#0284c7', tells: ['Clean licensed Porsche mainline', 'Worth grabbing for personal collection or trade'] },
    { id: 'main-cybertruck', name: 'Tesla Cybertruck', year: 2024, code: 'HCT12', series: 'HW Rolling Metal · Mainline', category: 'MAINLINE', tier: 'GRAB', cardedLow: 4, cardedHigh: 9, looseLow: 2, looseHigh: 5, retail: 1.25, rarity: 68, color: '#94a3b8', tells: ['High mainstream crossover demand', 'Often cleared off pegs quickly'] },

    { id: 'pass-deora-iii', name: 'Deora III', year: 2024, code: 'HTB91', series: 'HW EV · Mainline Fantasy', category: 'MAINLINE', tier: 'PASS', cardedLow: 1, cardedHigh: 2, looseLow: 1, looseHigh: 1, retail: 1.25, rarity: 12, color: '#38bdf8', tells: ['Common peg warmer fantasy casting', 'Buy only if you personally like it'] },
    { id: 'pass-wheelie-chair', name: 'Wheelie Chair', year: 2024, code: 'HTB84', series: 'HW Xtreme Sports · Mainline Fantasy', category: 'MAINLINE', tier: 'PASS', cardedLow: 1, cardedHigh: 2, looseLow: 1, looseHigh: 1, retail: 1.25, rarity: 10, color: '#f43f5e', tells: ['Common mainline fantasy casting', 'No secondary-market premium'] },
    { id: 'pass-gotta-go', name: 'Gotta Go', year: 2024, code: 'HTB95', series: 'Experimotors · Mainline Fantasy', category: 'MAINLINE', tier: 'PASS', cardedLow: 1, cardedHigh: 2, looseLow: 1, looseHigh: 1, retail: 1.25, rarity: 14, color: '#a855f7', tells: ['Novelty mainline (note: only the 2022 TH version has extra value)', 'Standard release is retail value'] },
    { id: 'pass-twin-mill-gene', name: 'Twin Mill Gen-E', year: 2024, code: 'HTB92', series: 'HW Dream Garage · Mainline Fantasy', category: 'MAINLINE', tier: 'PASS', cardedLow: 1, cardedHigh: 2, looseLow: 1, looseHigh: 1, retail: 1.25, rarity: 16, color: '#10b981', tells: ['Standard modern fantasy mainline', 'Widely available at $1.25 retail'] }
  ];

  const DEMO_IDS = ['sth-datsun-510-wagon', 'chase-porsche-gt3-rs', 'th-59-impala', 'main-r32-godzilla', 'pass-deora-iii'];
  const CONDITION_MULTIPLIERS = {
    mint: { label: 'Mint Card', mult: 1.0, useLoose: false },
    soft: { label: 'Soft Corners', mult: 0.78, useLoose: false },
    loose: { label: 'Loose Mint', mult: 1.0, useLoose: true },
    played: { label: 'Played', mult: 0.55, useLoose: true }
  };

  // ============================================================
  // 2. STATE & PERSISTENCE
  // ============================================================
  const STORAGE_HAUL = 'peghunter_haul_v1';
  const STORAGE_SETTINGS = 'peghunter_settings_v1';
  const STORAGE_INSTALL_DISMISSED = 'peghunter_install_dismissed';

  const loadJson = (k, fb) => { try { const v = localStorage.getItem(k); return v ? JSON.parse(v) : fb; } catch { return fb; } };
  const saveJson = (k, v) => { try { localStorage.setItem(k, JSON.stringify(v)); } catch {} };

  const state = {
    activeTab: 'scan',
    currentResult: null,
    currentCondition: 'mint',
    dbCategory: 'ALL',
    dbQuery: '',
    dbSort: 'value-desc',
    spotter: { series: 'mainline', symbol: 'none', finish: 'standard', casting: 'licensed' },
    haul: loadJson(STORAGE_HAUL, []),
    settings: loadJson(STORAGE_SETTINGS, { geminiKey: '', defaultRetail: 1.25, theme: 'dark' }),
    cameraStream: null,
    videoTrack: null,
    torchOn: false,
    barcodeLoopId: null,
    deferredInstallPrompt: null
  };

  const el = (id) => document.getElementById(id);
  const escapeXml = (s) => String(s).replace(/[<>&'"]/g, c => ({ '<': '&lt;', '>': '&gt;', '&': '&amp;', "'": '&apos;', '"': '&quot;' }[c]));
  const escapeHtml = (s) => String(s).replace(/[&<>"']/g, c => ({ '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#39;' }[c]));

  function applyTheme() {
    const theme = state.settings.theme || 'dark';
    document.documentElement.setAttribute('data-theme', theme);
  }

  // ============================================================
  // 3. PWA SERVICE WORKER & PHONE INSTALL BANNER
  // ============================================================
  if ('serviceWorker' in navigator) {
    window.addEventListener('load', () => {
      navigator.serviceWorker.register('./sw.js').then(() => {
        const s = el('offline-status-text');
        if (s) s.textContent = 'Offline store mode active ✓';
      }).catch(() => {});
    });
  }

  const isStandalone = () => window.matchMedia('(display-mode: standalone)').matches || window.navigator.standalone === true;
  const isIos = () => /iphone|ipad|ipod/i.test(navigator.userAgent);

  window.addEventListener('beforeinstallprompt', (e) => {
    e.preventDefault();
    state.deferredInstallPrompt = e;
    if (!isStandalone() && !localStorage.getItem(STORAGE_INSTALL_DISMISSED)) {
      el('install-banner-title').textContent = 'Install PegHunter App';
      el('install-banner-desc').textContent = 'Add to your home screen for instant offline store scanning.';
      el('install-action-btn').textContent = 'Install App';
      el('install-action-btn').classList.remove('hidden');
      el('install-banner').classList.remove('hidden');
    }
  });

  if (isIos() && !isStandalone() && !localStorage.getItem(STORAGE_INSTALL_DISMISSED)) {
    el('install-banner-title').textContent = 'Add PegHunter to iPhone Home Screen';
    el('install-banner-desc').textContent = 'Tap Safari Share (↑) at the bottom, then tap "Add to Home Screen".';
    el('install-action-btn').classList.add('hidden');
    el('install-banner').classList.remove('hidden');
  }

  el('install-action-btn').addEventListener('click', async () => {
    if (!state.deferredInstallPrompt) return;
    state.deferredInstallPrompt.prompt();
    await state.deferredInstallPrompt.userChoice;
    state.deferredInstallPrompt = null;
    el('install-banner').classList.add('hidden');
  });

  el('install-dismiss-btn').addEventListener('click', () => {
    el('install-banner').classList.add('hidden');
    try { localStorage.setItem(STORAGE_INSTALL_DISMISSED, '1'); } catch {}
  });

  // ============================================================
  // 4. SVG MINI BLISTER CARD RENDERER
  // ============================================================
  function renderCarCardSvg(car, large = false) {
    const isChase = car.category === 'CHASE';
    const isSTH = car.category === 'STH';
    const isTH = car.category === 'TH';
    const badgeText = isSTH ? '$TH' : isChase ? '0/5' : isTH ? 'TH' : car.category === 'RLC' ? 'RLC' : car.category === 'EXCLUSIVE' ? 'ZMC' : 'HW';
    const badgeColor = (isSTH || isChase || car.category === 'RLC') ? '#f59e0b' : (isTH || car.tier === 'GRAB') ? '#22c55e' : '#64748b';

    if (!large) {
      return `
        <svg width="72" height="48" viewBox="0 0 72 48" style="border-radius: 6px; flex-shrink: 0;" aria-hidden="true">
          <rect width="72" height="48" rx="6" fill="${car.color}" fill-opacity="0.18" stroke="${badgeColor}" stroke-opacity="0.5"/>
          <path d="M12 31 L18 22 L33 19 L50 20 L58 26 L61 31 Z" fill="${car.color}" />
          <path d="M22 22 L33 20 L45 21 L49 25 L20 25 Z" fill="#ffffff" fill-opacity="0.45"/>
          <circle cx="22" cy="32" r="5" fill="#18181b" stroke="${isSTH || isChase ? '#f59e0b' : '#cbd5e1'}" stroke-width="1.6"/>
          <circle cx="51" cy="32" r="5" fill="#18181b" stroke="${isSTH || isChase ? '#f59e0b' : '#cbd5e1'}" stroke-width="1.6"/>
          <rect x="37" y="3" width="32" height="15" rx="3" fill="${badgeColor}"/>
          <text x="53" y="14.5" text-anchor="middle" font-family="monospace" font-weight="700" font-size="12" fill="#09090b">${badgeText}</text>
        </svg>`;
    }

    return `
      <svg width="220" height="148" viewBox="0 0 220 148" style="max-width: 100%;" aria-hidden="true">
        <rect x="6" y="4" width="208" height="140" rx="12" fill="#0f172a" stroke="${badgeColor}" stroke-width="2"/>
        <rect x="14" y="12" width="192" height="30" rx="6" fill="${car.color}" fill-opacity="0.28"/>
        <text x="24" y="31" font-family="system-ui,sans-serif" font-weight="800" font-size="12" fill="#f8fafc">${escapeXml(car.name.slice(0, 22))}</text>
        <rect x="158" y="16" width="42" height="20" rx="4" fill="${badgeColor}"/>
        <text x="179" y="30" text-anchor="middle" font-family="monospace" font-weight="800" font-size="12" fill="#09090b">${badgeText}</text>
        <rect x="20" y="50" width="180" height="72" rx="10" fill="#1e293b" stroke="#475569" stroke-width="1.2"/>
        ${isSTH ? '<circle cx="110" cy="86" r="22" fill="#f59e0b" fill-opacity="0.25" stroke="#f59e0b" stroke-dasharray="3 2"/>' : ''}
        ${isTH ? '<circle cx="110" cy="86" r="20" fill="#94a3b8" fill-opacity="0.22" stroke="#cbd5e1" stroke-dasharray="3 2"/>' : ''}
        <path d="M40 96 L56 75 L96 67 L146 69 L172 82 L180 96 Z" fill="${car.color}" stroke="#ffffff" stroke-opacity="0.35" stroke-width="1.2"/>
        <path d="M68 76 L98 70 L132 72 L144 82 L64 82 Z" fill="#e2e8f0" fill-opacity="0.55"/>
        <circle cx="70" cy="98" r="13" fill="#09090b" stroke="${isSTH || isChase ? '#f59e0b' : '#cbd5e1'}" stroke-width="3"/>
        <circle cx="70" cy="98" r="5" fill="#94a3b8"/>
        <circle cx="152" cy="98" r="13" fill="#09090b" stroke="${isSTH || isChase ? '#f59e0b' : '#cbd5e1'}" stroke-width="3"/>
        <circle cx="152" cy="98" r="5" fill="#94a3b8"/>
        <text x="22" y="136" font-family="monospace" font-size="12" fill="#94a3b8">CODE ${escapeXml(car.code)} · ${car.year}</text>
      </svg>`;
  }

  // ============================================================
  // 5. TABS
  // ============================================================
  const tabs = ['scan', 'spotter', 'database', 'haul'];
  function setActiveTab(tab) {
    state.activeTab = tab;
    tabs.forEach(t => {
      el(`panel-${t}`).classList.toggle('hidden', t !== tab);
      const btn = el(`tab-${t}`);
      const active = t === tab;
      btn.setAttribute('aria-selected', String(active));
      btn.classList.toggle('active', active);
    });
    if (tab !== 'scan') stopCamera();
    if (tab === 'database') renderDatabase();
    if (tab === 'haul') renderHaul();
    if (tab === 'spotter') renderSpotter();
  }

  document.querySelectorAll('.tab-btn').forEach(btn => btn.addEventListener('click', () => setActiveTab(btn.dataset.tab)));
  el('header-haul-btn').addEventListener('click', () => setActiveTab('haul'));

  // ============================================================
  // 6. DEMO STRIP
  // ============================================================
  function renderDemoStrip() {
    const container = el('demo-cards-strip');
    container.innerHTML = DEMO_IDS.map(id => {
      const car = CARS_DB.find(c => c.id === id);
      if (!car) return '';
      const tag = car.category === 'STH' ? '$TH' : car.category === 'CHASE' ? '0/5' : car.category === 'TH' ? 'TH' : car.tier === 'GRAB' ? 'HYPE' : 'PASS';
      const badgeClass = car.tier === 'JACKPOT' ? 'badge-jackpot' : car.tier === 'GRAB' ? 'badge-grab' : 'badge-pass';
      return `
        <button type="button" data-demo-id="${car.id}" class="demo-card-btn">
          <div class="row-between">
            <span class="badge badge-sq ${badgeClass} mono">${tag}</span>
            <span class="text-xs mono muted">${car.code}</span>
          </div>
          <div class="text-xs font-semi" style="line-height: 1.3;">${escapeHtml(car.name)}</div>
          <div class="text-xs mono font-bold">$${car.cardedLow}–$${car.cardedHigh}</div>
        </button>`;
    }).join('');

    container.querySelectorAll('.demo-card-btn').forEach(btn => {
      btn.addEventListener('click', () => {
        const car = CARS_DB.find(c => c.id === btn.dataset.demoId);
        if (car) runAnimatedDemoScan(car);
      });
    });
  }

  function runAnimatedDemoScan(car) {
    stopCamera();
    el('viewfinder-idle').classList.add('hidden');
    el('uploaded-preview').classList.add('hidden');
    el('camera-video').classList.add('hidden');
    el('camera-controls').classList.add('hidden');

    const demoEl = el('demo-preview');
    demoEl.innerHTML = renderCarCardSvg(car, true);
    demoEl.classList.remove('hidden');

    el('reticle-overlay').classList.remove('hidden');
    el('scan-laser').classList.remove('hidden');
    el('scan-status-pill').textContent = `Reading code ${car.code}...`;

    setTimeout(() => { el('scan-status-pill').textContent = 'Checking paint, tires & flame...'; }, 360);
    setTimeout(() => {
      el('scan-laser').classList.add('hidden');
      el('scan-status-pill').textContent = `Match: ${car.category} (${car.code})`;
      showVerdict(car, { source: 'Visual + Code Scan' });
    }, 740);
  }

  // ============================================================
  // 7. LIVE CAMERA, TORCH, BARCODE & GEMINI VISION AI
  // ============================================================
  const hasBarcodeDetector = typeof window !== 'undefined' && 'BarcodeDetector' in window;
  el('barcode-support-label').textContent = hasBarcodeDetector ? 'Barcode + Visual ready' : 'Camera + Code ready';

  function updateModeBadge() {
    const badge = el('scanner-mode-badge');
    if (state.settings.geminiKey && state.settings.geminiKey.trim().length > 10) {
      badge.textContent = 'Gemini AI Vision + Offline DB';
      badge.className = 'badge badge-grab';
    } else {
      badge.textContent = 'Offline DB + Visual';
      badge.className = 'badge badge-primary';
    }
  }

  el('start-camera-btn').addEventListener('click', startCamera);
  el('stop-camera-btn').addEventListener('click', stopCamera);
  el('torch-btn').addEventListener('click', toggleTorch);
  el('capture-frame-btn').addEventListener('click', captureVideoFrame);
  el('photo-upload-input').addEventListener('change', handlePhotoUpload);

  async function startCamera() {
    if (!navigator.mediaDevices || !navigator.mediaDevices.getUserMedia) {
      showInfoNotice('Live camera is unavailable here. Use "Snap / Upload" or enter the 5-char Toy Code below.');
      return;
    }
    try {
      const stream = await navigator.mediaDevices.getUserMedia({
        video: { facingMode: { ideal: 'environment' }, width: { ideal: 1280 }, height: { ideal: 720 } },
        audio: false
      });
      state.cameraStream = stream;
      state.videoTrack = stream.getVideoTracks()[0] || null;
      state.torchOn = false;

      const video = el('camera-video');
      video.srcObject = stream;
      await video.play();

      el('viewfinder-idle').classList.add('hidden');
      el('demo-preview').classList.add('hidden');
      el('uploaded-preview').classList.add('hidden');
      video.classList.remove('hidden');
      el('reticle-overlay').classList.remove('hidden');
      el('scan-laser').classList.remove('hidden');
      el('camera-controls').classList.remove('hidden');
      el('scan-status-pill').textContent = hasBarcodeDetector ? 'Aim at barcode or tap Identify Frame' : 'Frame car & tap Identify Frame';

      // Show flashlight toggle on devices that support torch (e.g. Android Chrome)
      const torchBtn = el('torch-btn');
      if (state.videoTrack && typeof state.videoTrack.getCapabilities === 'function') {
        const caps = state.videoTrack.getCapabilities();
        torchBtn.classList.toggle('hidden', !caps.torch);
        torchBtn.textContent = 'Flash';
      } else {
        torchBtn.classList.add('hidden');
      }

      if (hasBarcodeDetector) startLiveBarcodeLoop(video);
    } catch {
      showInfoNotice('Camera permission denied or unavailable. Use "Snap / Upload" to take a photo directly with your phone camera.');
    }
  }

  async function toggleTorch() {
    if (!state.videoTrack) return;
    try {
      state.torchOn = !state.torchOn;
      await state.videoTrack.applyConstraints({ advanced: [{ torch: state.torchOn }] });
      el('torch-btn').textContent = state.torchOn ? 'Flash ON' : 'Flash';
    } catch {}
  }

  function stopCamera() {
    if (state.barcodeLoopId) {
      cancelAnimationFrame(state.barcodeLoopId);
      state.barcodeLoopId = null;
    }
    if (state.cameraStream) {
      state.cameraStream.getTracks().forEach(t => t.stop());
      state.cameraStream = null;
      state.videoTrack = null;
      state.torchOn = false;
    }
    const video = el('camera-video');
    video.srcObject = null;
    video.classList.add('hidden');
    el('camera-controls').classList.add('hidden');
    el('torch-btn').classList.add('hidden');
  }

  function startLiveBarcodeLoop(video) {
    let detector;
    try { detector = new BarcodeDetector({ formats: ['upc_a', 'upc_e', 'ean_13', 'code_128', 'code_39'] }); } catch { return; }
    let lastCheck = 0;
    const tick = async (ts) => {
      if (!state.cameraStream) return;
      if (ts - lastCheck > 420 && video.readyState >= 2) {
        lastCheck = ts;
        try {
          const codes = await detector.detect(video);
          if (codes && codes.length > 0) {
            const val = codes[0].rawValue;
            if (navigator.vibrate) navigator.vibrate(40);
            stopCamera();
            el('quick-code-input').value = val;
            lookupQuery(val, 'Barcode Scan');
            return;
          }
        } catch {}
      }
      state.barcodeLoopId = requestAnimationFrame(tick);
    };
    state.barcodeLoopId = requestAnimationFrame(tick);
  }

  async function captureVideoFrame() {
    const video = el('camera-video');
    if (!video || video.readyState < 2) return;
    const canvas = el('analysis-canvas');
    canvas.width = video.videoWidth || 640;
    canvas.height = video.videoHeight || 480;
    canvas.getContext('2d').drawImage(video, 0, 0, canvas.width, canvas.height);
    const dataUrl = canvas.toDataURL('image/jpeg', 0.85);
    stopCamera();
    await processCapturedImage(dataUrl, canvas);
  }

  function handlePhotoUpload(e) {
    const file = e.target.files && e.target.files[0];
    if (!file) return;
    const reader = new FileReader();
    reader.onload = () => {
      const dataUrl = reader.result;
      const img = new Image();
      img.onload = async () => {
        const canvas = el('analysis-canvas');
        const scale = Math.min(1, 960 / Math.max(img.width, img.height));
        canvas.width = Math.round(img.width * scale);
        canvas.height = Math.round(img.height * scale);
        canvas.getContext('2d').drawImage(img, 0, 0, canvas.width, canvas.height);
        await processCapturedImage(dataUrl, canvas);
      };
      img.src = dataUrl;
    };
    reader.readAsDataURL(file);
    e.target.value = '';
  }

  async function processCapturedImage(dataUrl, canvas) {
    el('viewfinder-idle').classList.add('hidden');
    el('demo-preview').classList.add('hidden');
    el('camera-video').classList.add('hidden');
    const imgEl = el('uploaded-preview');
    imgEl.src = dataUrl;
    imgEl.classList.remove('hidden');
    el('reticle-overlay').classList.remove('hidden');
    el('scan-laser').classList.remove('hidden');
    el('scan-status-pill').textContent = 'Analyzing image...';

    if (hasBarcodeDetector) {
      try {
        const detector = new BarcodeDetector({ formats: ['upc_a', 'upc_e', 'ean_13', 'code_128'] });
        const codes = await detector.detect(canvas);
        if (codes && codes.length > 0) {
          el('scan-laser').classList.add('hidden');
          el('scan-status-pill').textContent = `Barcode: ${codes[0].rawValue}`;
          lookupQuery(codes[0].rawValue, 'Photo Barcode');
          return;
        }
      } catch {}
    }

    if (state.settings.geminiKey && state.settings.geminiKey.trim().length > 10) {
      el('scan-status-pill').textContent = 'Identifying with Gemini AI...';
      try {
        const aiResult = await identifyWithGemini(dataUrl, state.settings.geminiKey.trim());
        if (aiResult) {
          el('scan-laser').classList.add('hidden');
          el('scan-status-pill').textContent = `AI Match: ${aiResult.category}`;
          if (navigator.vibrate) navigator.vibrate([40, 30, 60]);
          showVerdict(aiResult, { source: 'Gemini Vision AI' });
          return;
        }
      } catch {}
    }

    const traits = analyzeCanvasVisuals(canvas);
    setTimeout(() => {
      el('scan-laser').classList.add('hidden');
      el('scan-status-pill').textContent = 'Visual scan complete';
      showPhotoTriageCard(traits);
    }, 520);
  }

  function analyzeCanvasVisuals(canvas) {
    const ctx = canvas.getContext('2d');
    const w = canvas.width, h = canvas.height;
    const data = ctx.getImageData(Math.floor(w * 0.15), Math.floor(h * 0.15), Math.max(1, Math.floor(w * 0.7)), Math.max(1, Math.floor(h * 0.7))).data;
    let darkPx = 0, vividPx = 0, silverPx = 0, redPx = 0, goldPx = 0, total = 0;
    for (let i = 0; i < data.length; i += 16) {
      const r = data[i], g = data[i + 1], b = data[i + 2];
      const max = Math.max(r, g, b), min = Math.min(r, g, b);
      const sat = max === 0 ? 0 : (max - min) / max;
      const lum = (r + g + b) / 3;
      total++;
      if (lum < 48) darkPx++;
      if (sat > 0.65 && lum > 55 && lum < 210) vividPx++;
      if (sat < 0.12 && lum > 140 && lum < 225) silverPx++;
      if (r > 155 && g < 75 && b < 75) redPx++;
      if (r > 170 && g > 125 && b < 80) goldPx++;
    }
    const pct = (n) => Math.round((n / Math.max(1, total)) * 100);
    const signals = [];
    if (pct(goldPx) > 6) signals.push('Gold accent detected — check for Gold Flame ($TH) behind car');
    if (pct(vividPx) > 22) signals.push('High-saturation metallic gloss — check for Spectraflame paint');
    if (pct(darkPx) > 42) signals.push('Stealth black tones — check bottom-right card for "0/5" Chase');
    if (pct(silverPx) > 35) signals.push('Metallic silver tones — check for Walmart ZAMAC bare metal');
    if (pct(redPx) > 22) signals.push('Strong red profile — check for Target Red Edition or Ferrari');
    if (signals.length === 0) signals.push('Standard color profile — check 5-char toy code on back of card');
    return signals;
  }

  async function identifyWithGemini(dataUrl, apiKey) {
    const base64 = dataUrl.split(',')[1];
    const prompt = `You are a Hot Wheels die-cast appraiser. Identify the Hot Wheels car in this image. Look carefully for Super Treasure Hunt ($TH: Spectraflame paint, rubber Real Riders tires, TH logo, gold flame on card), Regular Treasure Hunt (silver flame on card), Car Culture 0/5 Chase, ZAMAC, Target Red Edition, RLC, Vintage Redline, or standard mainline. Return ONLY valid JSON with keys: name (string), year (number), code (5-char toy code if visible else "AI-ID"), series (string), category (one of "STH", "CHASE", "TH", "RLC", "EXCLUSIVE", "MAINLINE"), tier (one of "JACKPOT", "GRAB", "PASS"), cardedLow (number USD), cardedHigh (number USD), looseLow (number USD), looseHigh (number USD), retail (number), rarity (1-100), tells (array of 3 short strings).`;
    const resp = await fetch(`https://generativelanguage.googleapis.com/v1beta/models/gemini-2.0-flash:generateContent?key=${encodeURIComponent(apiKey)}`, {
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify({
        contents: [{ parts: [{ text: prompt }, { inline_data: { mime_type: 'image/jpeg', data: base64 } }] }],
        generationConfig: { responseMimeType: 'application/json' }
      })
    });
    if (!resp.ok) throw new Error('Gemini API error');
    const json = await resp.json();
    const text = json?.candidates?.[0]?.content?.parts?.[0]?.text;
    if (!text) return null;
    const parsed = JSON.parse(text);
    return {
      id: 'ai-' + Date.now(),
      name: parsed.name || 'Identified Hot Wheels Car',
      year: Number(parsed.year) || 2025,
      code: parsed.code || 'AI-ID',
      series: parsed.series || 'Hot Wheels',
      category: parsed.category || 'MAINLINE',
      tier: parsed.tier || 'PASS',
      cardedLow: Number(parsed.cardedLow) || 1,
      cardedHigh: Number(parsed.cardedHigh) || 3,
      looseLow: Number(parsed.looseLow) || 1,
      looseHigh: Number(parsed.looseHigh) || 2,
      retail: Number(parsed.retail) || 1.25,
      rarity: Number(parsed.rarity) || 50,
      color: '#3b82f6',
      tells: Array.isArray(parsed.tells) ? parsed.tells : ['AI visual appraisal']
    };
  }

  // ============================================================
  // 8. DIRECT CODE / UPC / CASTING LOOKUP
  // ============================================================
  el('quick-code-form').addEventListener('submit', (e) => {
    e.preventDefault();
    const q = el('quick-code-input').value.trim();
    if (!q) return;
    lookupQuery(q, 'Direct Lookup');
  });

  function lookupQuery(rawQuery, source) {
    const q = rawQuery.trim();
    const qLower = q.toLowerCase();
    const digitsOnly = q.replace(/\D/g, '');

    const isGenericMattelUpc = digitsOnly.length >= 11 && (
      digitsOnly.startsWith('027084') ||
      digitsOnly.startsWith('887961') ||
      digitsOnly.startsWith('194735') ||
      digitsOnly.startsWith('074299')
    );

    const byCode = CARS_DB.find(c => c.code.toLowerCase() === qLower);
    if (byCode) {
      showVerdict(byCode, { source: `${source} · Exact Code` });
      return;
    }

    if (isGenericMattelUpc) {
      showUpcNotice(digitsOnly);
      return;
    }

    const tokens = qLower.split(/\s+/).filter(Boolean);
    const matches = CARS_DB.map(car => {
      const hay = `${car.name} ${car.code} ${car.series} ${car.category} ${car.year}`.toLowerCase();
      let score = 0;
      if (car.name.toLowerCase().includes(qLower)) score += 10;
      tokens.forEach(tok => { if (hay.includes(tok)) score += 3; });
      if (car.tier === 'JACKPOT') score += 0.5;
      return { car, score };
    }).filter(m => m.score >= 3).sort((a, b) => b.score - a.score);

    if (matches.length === 1) {
      showVerdict(matches[0].car, { source });
      return;
    }
    if (matches.length > 1) {
      showDisambiguationCard(q, matches.slice(0, 6).map(m => m.car));
      return;
    }

    showUnknownCastingCard(q);
  }

  // ============================================================
  // 9. VERDICT & FEEDBACK CARDS
  // ============================================================
  function computeAdjustedRange(car, condKey) {
    const cond = CONDITION_MULTIPLIERS[condKey] || CONDITION_MULTIPLIERS.mint;
    const baseLow = cond.useLoose ? car.looseLow : car.cardedLow;
    const baseHigh = cond.useLoose ? car.looseHigh : car.cardedHigh;
    return {
      low: Math.max(1, Math.round(baseLow * cond.mult)),
      high: Math.max(1, Math.round(baseHigh * cond.mult))
    };
  }

  function showVerdict(car, meta = {}) {
    state.currentResult = car;
    state.currentCondition = 'mint';
    renderCurrentVerdict(meta);
  }

  function renderCurrentVerdict(meta = {}) {
    const car = state.currentResult;
    if (!car) return;

    const section = el('verdict-section');
    section.classList.remove('hidden');

    const { low, high } = computeAdjustedRange(car, state.currentCondition);
    const mid = (low + high) / 2;
    const retail = car.retail || state.settings.defaultRetail || 1.25;
    const mult = (mid / Math.max(0.5, retail)).toFixed(1);

    const cfg = {
      JACKPOT: { label: 'JACKPOT — GRAB IMMEDIATELY', cardClass: 'verdict-jackpot', badgeClass: 'badge-jackpot', priceClass: 'price-jackpot' },
      GRAB: { label: 'WORTH GRABBING', cardClass: 'verdict-grab', badgeClass: 'badge-grab', priceClass: 'price-grab' },
      PASS: { label: 'RETAIL / PASS', cardClass: 'verdict-pass', badgeClass: 'badge-pass', priceClass: '' }
    }[car.tier] || { label: 'EVALUATED', cardClass: 'verdict-pass', badgeClass: 'badge-pass', priceClass: '' };

    const ebayQuery = encodeURIComponent(`Hot Wheels ${car.name} ${car.category === 'STH' ? 'Super Treasure Hunt' : car.category === 'CHASE' ? 'Chase 0/5' : car.category === 'TH' ? 'Treasure Hunt' : ''} ${car.year}`);
    const ebayUrl = `https://www.ebay.com/sch/i.html?_nkw=${ebayQuery}&LH_Sold=1&LH_Complete=1`;

    const conditionPills = Object.entries(CONDITION_MULTIPLIERS).map(([key, c]) => {
      const active = state.currentCondition === key;
      return `<button type="button" data-cond="${key}" class="cond-btn btn btn-sm ${active ? 'btn-primary' : 'btn-surface'}">${c.label}</button>`;
    }).join('');

    section.innerHTML = `
      <div class="verdict-card ${cfg.cardClass} stack-md">
        <div class="row-between" style="align-items: flex-start;">
          <div class="stack-sm min-w-0" style="gap: 4px;">
            <div class="row-wrap">
              <span class="badge ${cfg.badgeClass}">${cfg.label}</span>
              ${meta.source ? `<span class="text-xs muted">${escapeHtml(meta.source)}</span>` : ''}
            </div>
            <div class="font-bold" style="font-size: 18px; line-height: 1.25;">${escapeHtml(car.name)}</div>
            <div class="text-xs muted">${escapeHtml(car.series)} · <span class="mono">${car.year}</span> · Code <span class="mono font-bold" style="color: var(--fg);">${escapeHtml(car.code)}</span></div>
          </div>
          <div style="text-align: right; flex-shrink: 0;">
            <div class="text-xs muted">Est. Sold Value</div>
            <div class="verdict-price mono ${cfg.priceClass}">$${low}–$${high}</div>
            <div class="text-xs mono muted">~${mult}x retail · Rarity ${car.rarity}/100</div>
          </div>
        </div>

        <hr class="divider" />

        <div class="row-wrap">
          <span class="text-xs muted">Condition:</span>
          ${conditionPills}
        </div>

        <div class="stack-sm" style="gap: 6px;">
          <div class="text-xs font-semi muted">Verify in your hand:</div>
          <div class="row-wrap">
            ${car.tells.map(t => `<span class="sub-card text-xs" style="padding: 5px 9px;">${escapeHtml(t)}</span>`).join('')}
          </div>
        </div>

        <hr class="divider" />

        <div class="row-wrap">
          <button id="save-to-haul-btn" type="button" class="btn btn-primary">+ Save to Haul</button>
          <a href="${ebayUrl}" target="_blank" rel="noopener noreferrer" class="btn btn-surface">eBay Sold Comps ↗</a>
          <button id="scan-next-btn" type="button" class="btn btn-surface" style="margin-left: auto;">Scan Next</button>
        </div>
      </div>`;

    section.querySelectorAll('.cond-btn').forEach(btn => {
      btn.addEventListener('click', () => {
        state.currentCondition = btn.dataset.cond;
        renderCurrentVerdict(meta);
      });
    });

    el('save-to-haul-btn').addEventListener('click', () => {
      addToHaul(car, low, high, state.currentCondition);
      const btn = el('save-to-haul-btn');
      btn.textContent = 'Saved to Haul ✓';
      btn.disabled = true;
      btn.style.opacity = '0.75';
    });

    el('scan-next-btn').addEventListener('click', resetScannerView);
    section.scrollIntoView({ behavior: 'smooth', block: 'nearest' });
  }

  function showUpcNotice(upc) {
    const section = el('verdict-section');
    section.classList.remove('hidden');
    section.innerHTML = `
      <div class="card stack-md" style="border-color: var(--warning);">
        <div class="row-wrap">
          <span class="badge badge-jackpot">SHARED ASSORTMENT UPC</span>
          <span class="mono text-xs muted">${escapeHtml(upc)}</span>
        </div>
        <div class="font-bold">Mattel Mainline Assortment Barcode Detected</div>
        <div class="text-xs muted">Mattel prints this exact UPC on all 72 cars in a case—so a $1.25 peg warmer and a $130 Super Treasure Hunt share the same barcode. Flip the card and enter the <strong style="color: var(--fg);">5-char Toy Code</strong> (top-right back) or use the 3-Sec Spotter.</div>
        <div class="row-wrap">
          <button id="upc-open-spotter" type="button" class="btn btn-primary">Open 3-Sec Spotter</button>
          <button id="upc-focus-input" type="button" class="btn btn-surface">Enter 5-Char Code</button>
        </div>
      </div>`;
    el('upc-open-spotter').addEventListener('click', () => setActiveTab('spotter'));
    el('upc-focus-input').addEventListener('click', () => { el('quick-code-input').value = ''; el('quick-code-input').focus(); });
  }

  function showDisambiguationCard(query, cars) {
    const section = el('verdict-section');
    section.classList.remove('hidden');
    section.innerHTML = `
      <div class="card stack-md">
        <div class="row-between">
          <span class="text-xs font-bold">Multiple matches for "${escapeHtml(query)}" — pick one:</span>
          <button id="dismiss-disambig" type="button" class="btn btn-sm btn-surface">Dismiss</button>
        </div>
        <div class="stack-sm">
          ${cars.map(c => {
            const bc = c.tier === 'JACKPOT' ? 'badge-jackpot' : c.tier === 'GRAB' ? 'badge-grab' : 'badge-pass';
            return `
              <button type="button" data-pick-id="${c.id}" class="pick-car-btn sub-card row-between" style="padding: 10px; width: 100%; cursor: pointer; color: var(--fg); text-align: left;">
                <div class="min-w-0">
                  <div class="text-xs font-bold truncate">${escapeHtml(c.name)}</div>
                  <div class="text-xs muted truncate">${escapeHtml(c.series)} · ${c.code}</div>
                </div>
                <span class="badge badge-sq ${bc} mono">$${c.cardedLow}–$${c.cardedHigh}</span>
              </button>`;
          }).join('')}
        </div>
      </div>`;
    el('dismiss-disambig').addEventListener('click', () => section.classList.add('hidden'));
    section.querySelectorAll('.pick-car-btn').forEach(btn => {
      btn.addEventListener('click', () => {
        const car = CARS_DB.find(c => c.id === btn.dataset.pickId);
        if (car) showVerdict(car, { source: 'Selected Match' });
      });
    });
  }

  function showPhotoTriageCard(signals) {
    const section = el('verdict-section');
    section.classList.remove('hidden');
    section.innerHTML = `
      <div class="card stack-md">
        <div class="row-between">
          <span class="badge badge-primary">PHOTO CAPTURED · OFFLINE CHECK</span>
          <button id="triage-dismiss" type="button" class="btn btn-sm btn-surface">Reset</button>
        </div>
        <ul class="text-xs muted" style="margin: 0; padding-left: 18px; display: flex; flex-direction: column; gap: 4px;">
          ${signals.map(s => `<li>${escapeHtml(s)}</li>`).join('')}
        </ul>
        <div class="row-wrap">
          <button id="triage-to-spotter" type="button" class="btn btn-sm btn-primary">Confirm in 3-Sec Spotter</button>
          <button id="triage-focus-code" type="button" class="btn btn-sm btn-surface">Enter Card Toy Code</button>
          <button id="triage-open-ai" type="button" class="btn btn-sm btn-surface">Add Gemini AI Key</button>
        </div>
      </div>`;
    el('triage-dismiss').addEventListener('click', resetScannerView);
    el('triage-to-spotter').addEventListener('click', () => setActiveTab('spotter'));
    el('triage-focus-code').addEventListener('click', () => el('quick-code-input').focus());
    el('triage-open-ai').addEventListener('click', openSettingsModal);
  }

  function showUnknownCastingCard(query) {
    const section = el('verdict-section');
    section.classList.remove('hidden');
    const ebayUrl = `https://www.ebay.com/sch/i.html?_nkw=${encodeURIComponent('Hot Wheels ' + query)}&LH_Sold=1&LH_Complete=1`;
    section.innerHTML = `
      <div class="card stack-md">
        <div class="row-between">
          <span class="badge badge-pass">NOT IN OFFLINE DB</span>
          <button id="unk-close" type="button" class="btn btn-sm btn-surface">Close</button>
        </div>
        <div class="font-bold">No local match for "${escapeHtml(query)}"</div>
        <div class="text-xs muted">Not listed among the built-in 2022–2026 chases &amp; supers. Verify its card symbols in the 3-Sec Spotter or check live eBay Sold comps:</div>
        <div class="row-wrap">
          <a href="${ebayUrl}" target="_blank" rel="noopener noreferrer" class="btn btn-primary">Check eBay Sold Comps ↗</a>
          <button id="unk-spotter" type="button" class="btn btn-surface">Run 3-Sec Spotter</button>
        </div>
      </div>`;
    el('unk-close').addEventListener('click', () => section.classList.add('hidden'));
    el('unk-spotter').addEventListener('click', () => setActiveTab('spotter'));
  }

  function showInfoNotice(msg) {
    const section = el('verdict-section');
    section.classList.remove('hidden');
    section.innerHTML = `
      <div class="sub-card row-between" style="padding: 12px;">
        <span class="text-xs">${escapeHtml(msg)}</span>
        <button id="info-close" type="button" class="btn btn-sm btn-surface">OK</button>
      </div>`;
    el('info-close').addEventListener('click', () => section.classList.add('hidden'));
  }

  function resetScannerView() {
    stopCamera();
    state.currentResult = null;
    el('verdict-section').classList.add('hidden');
    el('demo-preview').classList.add('hidden');
    el('uploaded-preview').classList.add('hidden');
    el('reticle-overlay').classList.add('hidden');
    el('viewfinder-idle').classList.remove('hidden');
    el('quick-code-input').value = '';
  }

  // ============================================================
  // 10. 3-SECOND SPOTTER
  // ============================================================
  document.querySelectorAll('[data-spotter-group]').forEach(group => {
    const key = group.dataset.spotterGroup;
    group.querySelectorAll('.spotter-opt').forEach(btn => {
      btn.addEventListener('click', () => {
        state.spotter[key] = btn.dataset.val;
        renderSpotter();
      });
    });
  });

  el('spotter-reset-btn').addEventListener('click', () => {
    state.spotter = { series: 'mainline', symbol: 'none', finish: 'standard', casting: 'licensed' };
    renderSpotter();
  });

  function evaluateSpotter() {
    const { series, symbol, finish, casting } = state.spotter;
    if (series === 'redline') return { tier: 'JACKPOT', title: 'Vintage Redline (1968–1977)', low: casting === 'hype' ? 95 : 40, high: casting === 'hype' ? 350 : 140, retail: 1.25, reason: 'Authentic Spectraflame Redlines with red-stripe wheels carry strong vintage value. Check base stamp (USA / Hong Kong).' };
    if (symbol === 'gold-flame' || (series === 'mainline' && finish === 'spectra-rr')) return { tier: 'JACKPOT', title: 'Super Treasure Hunt ($TH)', low: casting === 'hype' ? 65 : casting === 'licensed' ? 40 : 25, high: casting === 'hype' ? 140 : casting === 'licensed' ? 80 : 45, retail: 1.25, reason: 'Gold flame behind car + Spectraflame paint + Real Riders rubber tires = Super Treasure Hunt! Grab immediately.' };
    if (symbol === 'chase-05') return { tier: 'JACKPOT', title: 'Car Culture 0/5 Chase', low: casting === 'hype' ? 75 : 45, high: casting === 'hype' ? 160 : 85, retail: 6.49, reason: 'Numbered 0/5 Premium Chase car (usually 1 per several master cases). Instant grab.' };
    if (series === 'rlc') return { tier: 'JACKPOT', title: 'RLC / Convention Exclusive', low: casting === 'hype' ? 65 : 35, high: casting === 'hype' ? 160 : 75, retail: 25.00, reason: 'Limited Red Line Club or Convention release. Top JDM/Porsche/Gasser castings often double or triple retail.' };
    if (symbol === 'silver-flame') return { tier: 'GRAB', title: 'Regular Treasure Hunt (TH)', low: casting === 'hype' ? 5 : 3, high: casting === 'hype' ? 12 : 7, retail: 1.25, reason: '~1 per mainline case. Solid $1.25 pickup—licensed cars hold 2x the value of fantasy THs.' };
    if (finish === 'zamac') return { tier: 'GRAB', title: 'Store Exclusive (ZAMAC / Red Edition)', low: casting === 'hype' ? 6 : 3, high: casting === 'hype' ? 15 : 7, retail: 1.25, reason: 'Walmart ZAMAC and Target Red Editions trade well above retail on JDM & Porsche castings.' };
    if (finish === 'error') return { tier: 'GRAB', title: 'Factory Error Variant', low: casting === 'hype' ? 10 : 5, high: casting === 'hype' ? 35 : 15, retail: 1.25, reason: 'Major errors (unspun rivets, wrong wheels, missing tampos) on popular real cars attract error collectors.' };
    if (series === 'premium' && casting === 'hype') return { tier: 'GRAB', title: 'High-Demand Premium Casting', low: 10, high: 22, retail: 6.49, reason: 'Metal/Metal + Real Riders on top castings (Skyline, Porsche, Ferrari) sell out quickly.' };
    if (casting === 'hype') return { tier: 'GRAB', title: 'Hyped Mainline / Trade Bait', low: 4, high: 10, retail: 1.25, reason: 'Popular real-world castings (Skyline, Supra, Civic, Porsche, Datsun) make strong trade bait at $1.25.' };
    return { tier: 'PASS', title: series === 'premium' ? 'Standard Premium (Retail)' : 'Standard Mainline (Retail)', low: series === 'premium' ? 6 : 1, high: series === 'premium' ? 9 : 2, retail: series === 'premium' ? 6.49 : 1.25, reason: 'No chase, treasure hunt, or exclusivity signals detected. Buy only if you like it!' };
  }

  function renderSpotter() {
    document.querySelectorAll('[data-spotter-group]').forEach(group => {
      const key = group.dataset.spotterGroup;
      group.querySelectorAll('.spotter-opt').forEach(btn => btn.classList.toggle('selected', state.spotter[key] === btn.dataset.val));
    });

    const res = evaluateSpotter();
    const cardClass = res.tier === 'JACKPOT' ? 'verdict-jackpot' : res.tier === 'GRAB' ? 'verdict-grab' : 'verdict-pass';
    const badgeClass = res.tier === 'JACKPOT' ? 'badge-jackpot' : res.tier === 'GRAB' ? 'badge-grab' : 'badge-pass';
    const verdictText = res.tier === 'JACKPOT' ? 'JACKPOT — GRAB IT' : res.tier === 'GRAB' ? 'WORTH GRABBING' : 'PASS / RETAIL VALUE';

    el('spotter-result').innerHTML = `
      <div class="verdict-card ${cardClass} stack-sm">
        <div class="row-between">
          <div>
            <span class="badge ${badgeClass}">${verdictText}</span>
            <div class="font-bold" style="font-size: 16px; margin-top: 6px;">${escapeHtml(res.title)}</div>
          </div>
          <div style="text-align: right;">
            <div class="text-xs muted">Estimated Range</div>
            <div class="verdict-price mono" style="font-size: 24px;">$${res.low}–$${res.high}</div>
          </div>
        </div>
        <div class="text-xs muted">${escapeHtml(res.reason)}</div>
        <div style="padding-top: 4px;">
          <button id="spotter-save-btn" type="button" class="btn btn-sm btn-primary">+ Save Estimate to Haul</button>
        </div>
      </div>`;

    el('spotter-save-btn').addEventListener('click', () => {
      addToHaul({ id: 'spot-' + Date.now(), name: res.title, year: 2025, code: 'SPOT', series: '3-Sec Visual Spotter', category: res.tier === 'JACKPOT' ? 'STH' : res.tier === 'GRAB' ? 'TH' : 'MAINLINE', tier: res.tier, retail: res.retail }, res.low, res.high, 'mint');
      const btn = el('spotter-save-btn');
      btn.textContent = 'Saved to Haul ✓';
      btn.disabled = true;
    });
  }

  // ============================================================
  // 11. PRICE GUIDE / DATABASE
  // ============================================================
  const DB_FILTERS = [
    { key: 'ALL', label: 'All' },
    { key: 'STH', label: '$TH Supers' },
    { key: 'CHASE', label: '0/5 Chases' },
    { key: 'TH', label: 'Regular TH' },
    { key: 'RLC', label: 'RLC / Redline' },
    { key: 'EXCLUSIVE', label: 'ZAMAC / Red' },
    { key: 'MAINLINE', label: 'Mainlines' }
  ];

  el('db-search-input').addEventListener('input', (e) => { state.dbQuery = e.target.value.trim().toLowerCase(); renderDatabase(); });
  el('db-sort-select').addEventListener('change', (e) => { state.dbSort = e.target.value; renderDatabase(); });

  function renderDatabase() {
    el('db-count-pill').textContent = String(CARS_DB.length);
    const pillsEl = el('db-filter-pills');
    pillsEl.innerHTML = DB_FILTERS.map(f => `<button type="button" data-cat="${f.key}" class="filter-pill ${state.dbCategory === f.key ? 'active' : ''}">${f.label}</button>`).join('');
    pillsEl.querySelectorAll('.filter-pill').forEach(btn => btn.addEventListener('click', () => { state.dbCategory = btn.dataset.cat; renderDatabase(); }));

    const list = CARS_DB.filter(c => {
      if (state.dbCategory !== 'ALL' && c.category !== state.dbCategory) return false;
      if (!state.dbQuery) return true;
      return `${c.name} ${c.code} ${c.series} ${c.year} ${c.category}`.toLowerCase().includes(state.dbQuery);
    }).sort((a, b) => {
      if (state.dbSort === 'value-desc') return b.cardedHigh - a.cardedHigh;
      if (state.dbSort === 'value-asc') return a.cardedLow - b.cardedLow;
      if (state.dbSort === 'year-desc') return b.year - a.year;
      return a.name.localeCompare(b.name);
    });

    const listEl = el('db-list');
    if (list.length === 0) {
      listEl.innerHTML = `<div class="text-xs muted" style="text-align: center; padding: 28px 12px;">No cars match your filter.</div>`;
      return;
    }

    listEl.innerHTML = list.map(car => {
      const bc = car.tier === 'JACKPOT' ? 'badge-jackpot' : car.tier === 'GRAB' ? 'badge-grab' : 'badge-pass';
      return `
        <button type="button" data-db-id="${car.id}" class="db-row">
          <div class="row min-w-0" style="gap: 10px;">
            ${renderCarCardSvg(car, false)}
            <div class="min-w-0">
              <div class="font-bold text-sm truncate">${escapeHtml(car.name)}</div>
              <div class="text-xs muted truncate">${escapeHtml(car.series)} · <span class="mono">${car.year}</span> · <span class="mono">${escapeHtml(car.code)}</span></div>
            </div>
          </div>
          <div style="text-align: right; flex-shrink: 0;">
            <div class="font-bold mono text-sm">$${car.cardedLow}–$${car.cardedHigh}</div>
            <span class="badge badge-sq ${bc} mono">${car.tier}</span>
          </div>
        </button>`;
    }).join('');

    listEl.querySelectorAll('.db-row').forEach(btn => {
      btn.addEventListener('click', () => {
        const car = CARS_DB.find(c => c.id === btn.dataset.dbId);
        if (car) { setActiveTab('scan'); runAnimatedDemoScan(car); }
      });
    });
  }

  // ============================================================
  // 12. HAUL TRACKER
  // ============================================================
  function addToHaul(car, low, high, condition) {
    const paid = typeof car.retail === 'number' ? car.retail : (Number(state.settings.defaultRetail) || 1.25);
    state.haul.unshift({
      uid: Date.now() + '-' + Math.random().toString(36).slice(2, 6),
      name: car.name, code: car.code, category: car.category, tier: car.tier,
      condition: CONDITION_MULTIPLIERS[condition]?.label || 'Mint Card',
      estLow: low, estHigh: high, estMid: Math.round((low + high) / 2),
      paid, addedAt: new Date().toLocaleDateString()
    });
    saveJson(STORAGE_HAUL, state.haul);
    updateHaulSummary();
  }

  function updateHaulSummary() {
    const count = state.haul.length;
    const totalPaid = state.haul.reduce((s, i) => s + Number(i.paid || 0), 0);
    const totalVal = state.haul.reduce((s, i) => s + Number(i.estMid || 0), 0);
    const profit = totalVal - totalPaid;

    el('haul-count-pill').textContent = String(count);
    el('header-haul-total').textContent = `$${Math.round(totalVal)}`;
    el('haul-stat-count').textContent = String(count);
    el('haul-stat-paid').textContent = `$${totalPaid.toFixed(2)}`;
    el('haul-stat-value').textContent = `$${Math.round(totalVal)}`;
    el('haul-stat-profit').textContent = `${profit >= 0 ? '+' : '-'}$${Math.abs(Math.round(profit))}`;
  }

  function renderHaul() {
    updateHaulSummary();
    const listEl = el('haul-list');
    if (state.haul.length === 0) {
      listEl.innerHTML = `<div style="text-align: center; padding: 32px 12px;"><div class="font-bold">Your haul is empty</div><div class="text-xs muted" style="margin-top: 4px;">Scan a car or tap a test card in the Scanner tab and save your finds here.</div></div>`;
      return;
    }

    listEl.innerHTML = state.haul.map(item => {
      const bc = item.tier === 'JACKPOT' ? 'badge-jackpot' : item.tier === 'GRAB' ? 'badge-grab' : 'badge-pass';
      return `
        <div class="sub-card row-between" style="padding: 10px 12px;">
          <div class="min-w-0" style="flex: 1 1 180px;">
            <div class="row">
              <span class="badge badge-sq ${bc} mono">${escapeHtml(item.category)}</span>
              <span class="font-bold text-sm truncate">${escapeHtml(item.name)}</span>
            </div>
            <div class="text-xs muted" style="margin-top: 2px;">${escapeHtml(item.condition)} · Code <span class="mono">${escapeHtml(item.code)}</span> · ${escapeHtml(item.addedAt)}</div>
          </div>
          <div class="row" style="flex-shrink: 0;">
            <label class="text-xs muted row" style="gap: 4px;">
              $
              <input type="number" step="0.01" min="0" value="${Number(item.paid).toFixed(2)}" data-paid-uid="${item.uid}" class="haul-paid-input input mono" style="width: 68px; padding: 5px 6px; font-size: 12px;" />
            </label>
            <div class="mono font-bold text-xs" style="color: var(--success);">$${item.estLow}–$${item.estHigh}</div>
            <button type="button" data-del-uid="${item.uid}" class="haul-del-btn btn btn-sm btn-surface" aria-label="Remove">✕</button>
          </div>
        </div>`;
    }).join('');

    listEl.querySelectorAll('.haul-paid-input').forEach(inp => {
      inp.addEventListener('change', () => {
        const target = state.haul.find(h => h.uid === inp.dataset.paidUid);
        if (target) { target.paid = Math.max(0, parseFloat(inp.value) || 0); saveJson(STORAGE_HAUL, state.haul); updateHaulSummary(); }
      });
    });

    listEl.querySelectorAll('.haul-del-btn').forEach(btn => {
      btn.addEventListener('click', () => {
        state.haul = state.haul.filter(h => h.uid !== btn.dataset.delUid);
        saveJson(STORAGE_HAUL, state.haul);
        renderHaul();
      });
    });
  }

  el('clear-haul-btn').addEventListener('click', () => {
    if (state.haul.length === 0) return;
    state.haul = [];
    saveJson(STORAGE_HAUL, state.haul);
    renderHaul();
  });

  el('export-haul-btn').addEventListener('click', () => {
    if (state.haul.length === 0) return;
    const header = 'Name,Code,Category,Condition,PaidUSD,EstLowUSD,EstHighUSD,Date\n';
    const rows = state.haul.map(h => `"${h.name.replace(/"/g, '""')}",${h.code},${h.category},"${h.condition}",${h.paid},${h.estLow},${h.estHigh},${h.addedAt}`).join('\n');
    const blob = new Blob([header + rows], { type: 'text/csv;charset=utf-8;' });
    const url = URL.createObjectURL(blob);
    const a = document.createElement('a');
    a.href = url;
    a.download = 'peghunter-hotwheels-haul.csv';
    a.click();
    URL.revokeObjectURL(url);
  });

  // ============================================================
  // 13. SETTINGS MODAL
  // ============================================================
  function openSettingsModal() {
    el('gemini-key-input').value = state.settings.geminiKey || '';
    el('default-retail-input').value = state.settings.defaultRetail ?? 1.25;
    el('theme-select').value = state.settings.theme || 'dark';
    el('settings-modal').classList.remove('hidden');
  }

  el('open-settings-btn').addEventListener('click', openSettingsModal);
  el('close-settings-btn').addEventListener('click', () => el('settings-modal').classList.add('hidden'));
  el('settings-modal').addEventListener('click', (e) => { if (e.target === el('settings-modal')) el('settings-modal').classList.add('hidden'); });
  el('save-settings-btn').addEventListener('click', () => {
    state.settings.geminiKey = el('gemini-key-input').value.trim();
    state.settings.defaultRetail = Math.max(0, parseFloat(el('default-retail-input').value) || 1.25);
    state.settings.theme = el('theme-select').value || 'dark';
    saveJson(STORAGE_SETTINGS, state.settings);
    applyTheme();
    updateModeBadge();
    el('settings-modal').classList.add('hidden');
  });

  // ============================================================
  // 14. BOOTSTRAP
  // ============================================================
  applyTheme();
  updateModeBadge();
  renderDemoStrip();
  updateHaulSummary();
  setActiveTab('scan');
})();
