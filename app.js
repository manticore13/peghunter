(() => {
  // ============================================================
  // 1. EXPANDED HOT WHEELS DATABASE (84 CASTINGS: VINTAGE LOOSE + MODERN)
  // ============================================================
  const CARS_DB = [
    // --- 1968 ORIGINAL SWEET 16 REDLINES (LOOSE VINTAGE GRAILS) ---
    { id: 'rl-68-camaro', name: 'Custom Camaro (1968 Sweet 16)', year: 1968, code: '6208', baseStamp: 'CUSTOM CAMARO ©1967 U.S.A. / HONG KONG', series: '1968 Original Sweet 16 · Redline', category: 'REDLINE', tier: 'JACKPOT', vintage: true, rareColorMult: 2.8, cardedLow: 350, cardedHigh: 950, looseLow: 95, looseHigh: 320, retail: 0.69, rarity: 99, color: '#0284c7', tells: ['Redline wheels (red stripe on tires)', 'Metal base stamped U.S.A. or Hong Kong (NOT Malaysia)', 'Opening hood + Spectraflame paint', 'White Enamel / Pink / Antifreeze worth 3x+'] },
    { id: 'rl-68-mustang', name: 'Custom Mustang (1968 Sweet 16)', year: 1968, code: '6206', baseStamp: 'CUSTOM MUSTANG ©1967 U.S.A. / HONG KONG', series: '1968 Original Sweet 16 · Redline', category: 'REDLINE', tier: 'JACKPOT', vintage: true, rareColorMult: 2.6, cardedLow: 300, cardedHigh: 850, looseLow: 85, looseHigh: 260, retail: 0.69, rarity: 98, color: '#16a34a', tells: ['Redline tires + opening hood', 'Check for rare open-hood scoop (OHS) early casting', 'Base must say U.S.A. or Hong Kong'] },
    { id: 'rl-68-cougar', name: 'Custom Cougar (1968 Sweet 16)', year: 1968, code: '6205', baseStamp: 'CUSTOM COUGAR ©1967 U.S.A. / HONG KONG', series: '1968 Original Sweet 16 · Redline', category: 'REDLINE', tier: 'JACKPOT', vintage: true, rareColorMult: 2.5, cardedLow: 240, cardedHigh: 650, looseLow: 65, looseHigh: 195, retail: 0.69, rarity: 96, color: '#ea580c', tells: ['Opening hood + Redline wheels', 'Metal base U.S.A. or Hong Kong', 'Hot Pink & Creamy Pink command top dollar'] },
    { id: 'rl-68-corvette', name: 'Custom Corvette (1968 Sweet 16)', year: 1968, code: '6215', baseStamp: 'CUSTOM CORVETTE ©1967 U.S.A. / HONG KONG', series: '1968 Original Sweet 16 · Redline', category: 'REDLINE', tier: 'JACKPOT', vintage: true, rareColorMult: 2.4, cardedLow: 220, cardedHigh: 600, looseLow: 55, looseHigh: 175, retail: 0.69, rarity: 95, color: '#dc2626', tells: ['Opening hood + Redline wheels', 'Base stamped U.S.A. or Hong Kong', 'Check intact hood hinge'] },
    { id: 'rl-68-barracuda', name: 'Custom Barracuda (1968 Sweet 16)', year: 1968, code: '6211', baseStamp: 'CUSTOM BARRACUDA ©1967 U.S.A. / HONG KONG', series: '1968 Original Sweet 16 · Redline', category: 'REDLINE', tier: 'JACKPOT', vintage: true, rareColorMult: 2.5, cardedLow: 220, cardedHigh: 580, looseLow: 55, looseHigh: 170, retail: 0.69, rarity: 95, color: '#7c3aed', tells: ['Redline wheels + opening hood', 'Base stamped U.S.A. or Hong Kong', 'Spectraflame Purple/Pink fetch huge premiums'] },
    { id: 'rl-68-firebird', name: 'Custom Firebird (1968 Sweet 16)', year: 1968, code: '6212', baseStamp: 'CUSTOM FIREBIRD ©1967 U.S.A. / HONG KONG', series: '1968 Original Sweet 16 · Redline', category: 'REDLINE', tier: 'JACKPOT', vintage: true, rareColorMult: 2.4, cardedLow: 210, cardedHigh: 550, looseLow: 55, looseHigh: 165, retail: 0.69, rarity: 95, color: '#2563eb', tells: ['Opening hood + Redline wheels', 'Base stamped U.S.A. or Hong Kong'] },
    { id: 'rl-68-eldorado', name: 'Custom Eldorado (1968 Sweet 16)', year: 1968, code: '6218', baseStamp: 'CUSTOM ELDORADO ©1967 U.S.A. / HONG KONG', series: '1968 Original Sweet 16 · Redline', category: 'REDLINE', tier: 'JACKPOT', vintage: true, rareColorMult: 2.5, cardedLow: 240, cardedHigh: 620, looseLow: 60, looseHigh: 185, retail: 0.69, rarity: 96, color: '#ca8a04', tells: ['Textured black roof + opening hood', 'Redline wheels + U.S.A. or Hong Kong base'] },
    { id: 'rl-68-fleetside', name: 'Custom Fleetside (1968 Sweet 16)', year: 1968, code: '6213', baseStamp: 'CUSTOM FLEETSIDE ©1967 U.S.A. / HONG KONG', series: '1968 Original Sweet 16 · Redline', category: 'REDLINE', tier: 'JACKPOT', vintage: true, rareColorMult: 2.6, cardedLow: 260, cardedHigh: 680, looseLow: 65, looseHigh: 210, retail: 0.69, rarity: 97, color: '#0d9488', tells: ['Black tonneau bed cover (intact cover adds value)', 'Redline wheels + U.S.A. or Hong Kong base'] },
    { id: 'rl-68-tbird', name: 'Custom T-Bird (1968 Sweet 16)', year: 1968, code: '6207', baseStamp: 'CUSTOM T-BIRD ©1967 U.S.A. / HONG KONG', series: '1968 Original Sweet 16 · Redline', category: 'REDLINE', tier: 'JACKPOT', vintage: true, rareColorMult: 2.3, cardedLow: 200, cardedHigh: 520, looseLow: 50, looseHigh: 150, retail: 0.69, rarity: 94, color: '#0e7490', tells: ['Opening hood + Redline wheels', 'Base stamped U.S.A. or Hong Kong'] },
    { id: 'rl-68-vw', name: 'Custom Volkswagen (1968 Sweet 16)', year: 1968, code: '6220', baseStamp: 'CUSTOM VOLKSWAGEN ©1967 U.S.A. / HONG KONG', series: '1968 Original Sweet 16 · Redline', category: 'REDLINE', tier: 'JACKPOT', vintage: true, rareColorMult: 2.8, cardedLow: 280, cardedHigh: 750, looseLow: 70, looseHigh: 230, retail: 0.69, rarity: 97, color: '#e11d74', tells: ['Sunroof Bug with Redline wheels', 'Check for rare no-sunroof German variant', 'Base stamped U.S.A. or Hong Kong'] },
    { id: 'rl-68-deora', name: 'Deora (1968 Sweet 16)', year: 1968, code: '6210', baseStamp: 'DEORA ©1967 U.S.A. / HONG KONG', series: '1968 Original Sweet 16 · Redline', category: 'REDLINE', tier: 'JACKPOT', vintage: true, rareColorMult: 2.5, cardedLow: 260, cardedHigh: 720, looseLow: 70, looseHigh: 220, retail: 0.69, rarity: 97, color: '#0284c7', tells: ['Original yellow/orange surfboards add 30–50% value', 'Redline wheels + U.S.A. or Hong Kong base'] },
    { id: 'rl-68-python', name: 'Python / Cheetah (1968 Sweet 16)', year: 1968, code: '6216', baseStamp: 'PYTHON (or rare CHEETAH) ©1967 U.S.A. / HK', series: '1968 Original Sweet 16 · Redline', category: 'REDLINE', tier: 'JACKPOT', vintage: true, rareColorMult: 2.5, cardedLow: 200, cardedHigh: 550, looseLow: 45, looseHigh: 150, retail: 0.69, rarity: 95, color: '#b91c1c', tells: ['Black textured roof + Redline tires', 'HOLY GRAIL CHECK: If base says "CHEETAH" instead of "PYTHON", worth $500–$3,000+!'] },
    { id: 'rl-68-beatnik', name: 'Beatnik Bandit (1968 Sweet 16)', year: 1968, code: '6217', baseStamp: 'BEATNIK BANDIT ©1967 U.S.A. / HONG KONG', series: '1968 Original Sweet 16 · Redline', category: 'REDLINE', tier: 'JACKPOT', vintage: true, rareColorMult: 2.4, cardedLow: 190, cardedHigh: 480, looseLow: 45, looseHigh: 135, retail: 0.69, rarity: 94, color: '#9333ea', tells: ['Clear bubble canopy (intact hinge adds value)', 'Redline wheels + U.S.A. or Hong Kong base'] },
    { id: 'rl-68-silhouette', name: 'Silhouette (1968 Sweet 16)', year: 1968, code: '6209', baseStamp: 'SILHOUETTE ©1967 U.S.A. / HONG KONG', series: '1968 Original Sweet 16 · Redline', category: 'REDLINE', tier: 'JACKPOT', vintage: true, rareColorMult: 2.4, cardedLow: 180, cardedHigh: 450, looseLow: 40, looseHigh: 130, retail: 0.69, rarity: 93, color: '#7c3aed', tells: ['Opening bubble canopy + Redline wheels', 'Base stamped U.S.A. or Hong Kong'] },
    { id: 'rl-68-hot-heap', name: 'Hot Heap (1968 Sweet 16)', year: 1968, code: '6219', baseStamp: 'HOT HEAP ©1967 U.S.A. / HONG KONG', series: '1968 Original Sweet 16 · Redline', category: 'REDLINE', tier: 'JACKPOT', vintage: true, rareColorMult: 2.3, cardedLow: 170, cardedHigh: 420, looseLow: 40, looseHigh: 120, retail: 0.69, rarity: 92, color: '#d97706', tells: ['Exposed chrome engine + Redline wheels', 'Base stamped U.S.A. or Hong Kong'] },
    { id: 'rl-68-ford-jcar', name: 'Ford J-Car (1968 Sweet 16)', year: 1968, code: '6214', baseStamp: 'FORD J-CAR ©1967 U.S.A. / HONG KONG', series: '1968 Original Sweet 16 · Redline', category: 'REDLINE', tier: 'JACKPOT', vintage: true, rareColorMult: 2.3, cardedLow: 180, cardedHigh: 440, looseLow: 42, looseHigh: 125, retail: 0.69, rarity: 93, color: '#e11d48', tells: ['Opening rear engine deck + Redline wheels', 'Base stamped U.S.A. or Hong Kong'] },

    // --- 1969–1977 ICONIC VINTAGE REDLINES ---
    { id: 'rl-69-beach-bomb', name: '1969 Volkswagen Beach Bomb (Side-Loader)', year: 1969, code: '6274', baseStamp: 'VOLKSWAGEN BEACH BOMB ©1969 HONG KONG', series: '1969 Original Redline', category: 'REDLINE', tier: 'JACKPOT', vintage: true, rareColorMult: 2.5, cardedLow: 250, cardedHigh: 680, looseLow: 85, looseHigh: 270, retail: 0.69, rarity: 98, color: '#16a34a', tells: ['Side surfboard pods + Redline wheels', 'Original surfboards add 30–50% value', 'Note: Rear-loader prototype (boards out back window) is $100,000+'] },
    { id: 'rl-69-twin-mill', name: '1969 Twin Mill (Original Redline)', year: 1969, code: '6264', baseStamp: 'TWIN MILL ©1969 U.S.A. / HONG KONG', series: '1969 Original Redline', category: 'REDLINE', tier: 'JACKPOT', vintage: true, rareColorMult: 2.5, cardedLow: 220, cardedHigh: 600, looseLow: 55, looseHigh: 190, retail: 0.69, rarity: 96, color: '#15803d', tells: ['Dual chrome engines + Redline wheels', 'Must say U.S.A. or Hong Kong on base (NOT 1993+ Malaysia reissue)', 'Pink/Purple/Brown are top rare colors'] },
    { id: 'rl-70-red-baron', name: '1970 Red Baron (Pointed Helmet Redline)', year: 1970, code: '6400', baseStamp: 'RED BARON ©1969 U.S.A. / HONG KONG', series: '1970 Original Redline', category: 'REDLINE', tier: 'JACKPOT', vintage: true, rareColorMult: 3.0, cardedLow: 160, cardedHigh: 450, looseLow: 40, looseHigh: 135, retail: 0.69, rarity: 95, color: '#dc2626', tells: ['Redline wheels + metal base U.S.A. or Hong Kong', 'GRAIL CHECK: White interior version (1970 early run) is worth $2,000–$5,000+!'] },
    { id: 'rl-70-olds-442', name: '1971 Olds 442 (Redline)', year: 1971, code: '6467', baseStamp: 'OLDS 442 ©1970 HONG KONG', series: '1971 Original Redline · Grail Casting', category: 'REDLINE', tier: 'JACKPOT', vintage: true, rareColorMult: 2.4, cardedLow: 700, cardedHigh: 2200, looseLow: 240, looseHigh: 750, retail: 0.69, rarity: 99, color: '#7c3aed', tells: ['One of the highest-value regular production Redlines!', 'Hong Kong metal base + Redline wheels + rear wing', 'Verify NOT the 1998+ reissue (check base country & wheels)'] },
    { id: 'rl-70-boss-hoss', name: '1970 Boss Hoss Mustang (Club Kit)', year: 1970, code: '6499', baseStamp: 'BOSS HOSS ©1969 U.S.A. / HONG KONG', series: '1970 Original Redline · Club Exclusive', category: 'REDLINE', tier: 'JACKPOT', vintage: true, rareColorMult: 1.8, cardedLow: 220, cardedHigh: 480, looseLow: 85, looseHigh: 220, retail: 1.00, rarity: 97, color: '#94a3b8', tells: ['Chrome-plated Mustang body + Redline wheels', 'Exposed engine blower', 'Vintage 1970 Hot Wheels Club mail-in'] },
    { id: 'rl-70-heavy-chevy', name: '1970 Heavy Chevy (Spoilers Redline)', year: 1970, code: '6408', baseStamp: 'HEAVY CHEVY ©1969 U.S.A. / HONG KONG', series: '1970 Spoilers · Redline', category: 'REDLINE', tier: 'JACKPOT', vintage: true, rareColorMult: 2.5, cardedLow: 220, cardedHigh: 600, looseLow: 60, looseHigh: 195, retail: 0.79, rarity: 96, color: '#f59e0b', tells: ['Massive exposed chrome engine + rear spoiler', 'Redline wheels + U.S.A. or Hong Kong base'] },
    { id: 'rl-70-snake', name: '1970 The Snake (Don Prudhomme Funny Car)', year: 1970, code: '6409', baseStamp: 'THE SNAKE ©1969 U.S.A. / HONG KONG', series: '1970 Drag Racing · Redline', category: 'REDLINE', tier: 'JACKPOT', vintage: true, rareColorMult: 2.0, cardedLow: 220, cardedHigh: 550, looseLow: 60, looseHigh: 185, retail: 0.79, rarity: 96, color: '#eab308', tells: ['Yellow flip-up Plymouth Barracuda funny car body', 'Intact decals & hood prop add major value', 'Base stamped U.S.A. or Hong Kong'] },
    { id: 'rl-70-mongoose', name: '1970 The Mongoose (Tom McEwen Funny Car)', year: 1970, code: '6410', baseStamp: 'THE MONGOOSE ©1969 U.S.A. / HONG KONG', series: '1970 Drag Racing · Redline', category: 'REDLINE', tier: 'JACKPOT', vintage: true, rareColorMult: 2.0, cardedLow: 220, cardedHigh: 550, looseLow: 60, looseHigh: 185, retail: 0.79, rarity: 96, color: '#dc2626', tells: ['Red flip-up Plymouth Duster funny car body', 'Redline wheels + U.S.A. or Hong Kong base'] },
    { id: 'rl-70-king-kuda', name: '1970 King Kuda (Spoilers Redline)', year: 1970, code: '6411', baseStamp: 'KING KUDA ©1969 U.S.A. / HONG KONG', series: '1970 Spoilers · Redline', category: 'REDLINE', tier: 'JACKPOT', vintage: true, rareColorMult: 2.4, cardedLow: 190, cardedHigh: 500, looseLow: 50, looseHigh: 165, retail: 0.79, rarity: 95, color: '#16a34a', tells: ['Spoilers Plymouth Barracuda + Redline wheels', 'Check for intact chrome engine & U.S.A./HK base'] },
    { id: 'rl-71-bye-focal', name: '1971 Bye Focal (Redline)', year: 1971, code: '6187', baseStamp: 'BYE FOCAL ©1970 U.S.A. / HONG KONG', series: '1971 Original Redline', category: 'REDLINE', tier: 'JACKPOT', vintage: true, rareColorMult: 2.4, cardedLow: 260, cardedHigh: 650, looseLow: 70, looseHigh: 210, retail: 0.79, rarity: 96, color: '#0284c7', tells: ['Clear/tinted hood showing dual engines', 'Very prone to metal crumbler/toning — clean examples command top prices'] },
    { id: 'rl-70-paddy-wagon', name: '1970 Paddy Wagon (Redline)', year: 1970, code: '6402', baseStamp: 'PADDY WAGON ©1969 U.S.A. / HONG KONG', series: '1970 Original Redline', category: 'REDLINE', tier: 'GRAB', vintage: true, rareColorMult: 1.8, cardedLow: 120, cardedHigh: 320, looseLow: 25, looseHigh: 75, retail: 0.69, rarity: 87, color: '#1d4ed8', tells: ['Blue police truck w/ white roof + Redline wheels', 'Note: Blackwall 1977+ versions worth $5–$15'] },
    { id: 'rl-74-rodger-dodger', name: '1974 Rodger Dodger (Flying Colors Redline)', year: 1974, code: '8259', baseStamp: 'RODGER DODGER ©1973 HONG KONG', series: '1974 Flying Colors · Redline', category: 'REDLINE', tier: 'JACKPOT', vintage: true, rareColorMult: 2.5, cardedLow: 220, cardedHigh: 550, looseLow: 55, looseHigh: 190, retail: 0.89, rarity: 95, color: '#ec4899', tells: ['Plum/Magenta Dodge Charger w/ huge chrome blower', 'Redline wheels + Hong Kong metal base', 'Blue Enamel 1974 version is ultra-rare ($400+)'] },
    { id: 'rl-75-super-van', name: '1975 Super Van (Flying Colors Redline)', year: 1975, code: '7649', baseStamp: 'SUPER VAN ©1974 HONG KONG', series: '1975 Flying Colors · Redline', category: 'REDLINE', tier: 'JACKPOT', vintage: true, rareColorMult: 2.0, cardedLow: 140, cardedHigh: 340, looseLow: 35, looseHigh: 110, retail: 0.89, rarity: 91, color: '#18181b', tells: ['Black van w/ flames OR plum/chrome variations', 'Redline wheels + Hong Kong metal base'] },

    // --- 1977–1999 VINTAGE BLACKWALLS, REAL RIDERS & EARLY GRAILS ---
    { id: 'bw-80-stutz', name: '1980 Stutz Blackhawk (Blackwall)', year: 1980, code: '1122', baseStamp: 'STUTZ BLACKHAWK ©1979 HONG KONG / MALAYSIA', series: '1980 Vintage Blackwall', category: 'VINTAGE', tier: 'GRAB', vintage: true, rareColorMult: 1.8, cardedLow: 45, cardedHigh: 120, looseLow: 12, looseHigh: 38, retail: 0.99, rarity: 84, color: '#991b1b', tells: ['Blackwall tires + Hong Kong/Malaysia metal base', 'Gold/Maroon/Black versions sought after by BW collectors'] },
    { id: 'bw-83-rr-baja', name: '1983 Baja Breaker (Vintage Real Riders)', year: 1983, code: '4353', baseStamp: 'BAJA BREAKER ©1977 HONG KONG / MALAYSIA', series: '1983–1986 Vintage Real Riders', category: 'VINTAGE', tier: 'JACKPOT', vintage: true, rareColorMult: 2.0, cardedLow: 90, cardedHigh: 220, looseLow: 30, looseHigh: 85, retail: 1.49, rarity: 92, color: '#2563eb', tells: ['Chunky white-letter rubber Real Riders tires', 'White-hub version worth 2x grey-hub version', 'Opening hood van'] },
    { id: 'bw-83-rr-woodie', name: "1983 '40s Woodie (Vintage Real Riders)", year: 1983, code: '4356', baseStamp: "'40's WOODIE ©1979 HONG KONG / MALAYSIA", series: '1983 Vintage Real Riders', category: 'VINTAGE', tier: 'JACKPOT', vintage: true, rareColorMult: 1.8, cardedLow: 80, cardedHigh: 190, looseLow: 28, looseHigh: 75, retail: 1.49, rarity: 91, color: '#eab308', tells: ['Original rubber Real Riders tires (check white hubs)', 'Metal base Hong Kong or Malaysia'] },
    { id: 'bw-95-th-camaro', name: "1995 '67 Camaro (First-Year Treasure Hunt)", year: 1995, code: '13314', baseStamp: "'67 CAMARO ©1982 MALAYSIA", series: '1995 Treasure Hunt (10,000 Made) · Grail', category: 'VINTAGE', tier: 'JACKPOT', vintage: true, rareColorMult: 1.0, cardedLow: 650, cardedHigh: 1100, looseLow: 280, looseHigh: 520, retail: 0.99, rarity: 99, color: '#f8fafc', tells: ['White body with orange racing stripes + Real Riders rubber tires', 'Opening metal hood + metal Malaysia base', 'One of the most famous modern Hot Wheels grails (10,000 made)'] },
    { id: 'bw-96-drag-bus', name: '1996 Volkswagen Drag Bus (First Edition)', year: 1996, code: '14910', baseStamp: 'VW DRAG BUS ©1995 MALAYSIA', series: '1996 First Editions · Heavy Metal Icon', category: 'VINTAGE', tier: 'JACKPOT', vintage: true, rareColorMult: 1.6, cardedLow: 70, cardedHigh: 145, looseLow: 30, looseHigh: 65, retail: 0.99, rarity: 94, color: '#1d4ed8', tells: ['Heavy all-metal flip-up VW Bus body', 'Blue with Hot Wheels race livery (Phil Riehlman design)', 'Almost all vintage Drag Buses carry strong loose value ($25–$100+)'] },
    { id: 'bw-98-dairy', name: '1998 Dairy Delivery (First Edition)', year: 1998, code: '18534', baseStamp: 'DAIRY DELIVERY ©1997 MALAYSIA', series: '1998 First Editions', category: 'VINTAGE', tier: 'GRAB', vintage: true, rareColorMult: 1.6, cardedLow: 20, cardedHigh: 45, looseLow: 10, looseHigh: 24, retail: 0.99, rarity: 85, color: '#f8fafc', tells: ['Heavy metal milk truck with opening rear door', 'White with blue "Hot Wheels Milk" tampo'] },
    { id: 'bw-55-gasser', name: "'55 Chevy Bel Air Gasser (Early Mainline / RLC)", year: 2013, code: 'X1622', baseStamp: "'55 CHEVY BEL AIR GASSER ©2012 MALAYSIA", series: 'Collector Favorite Casting', category: 'VINTAGE', tier: 'GRAB', vintage: false, rareColorMult: 1.5, cardedLow: 15, cardedHigh: 40, looseLow: 8, looseHigh: 22, retail: 1.25, rarity: 86, color: '#ea580c', tells: ['Iconic Brendon Vetuskey gasser casting', 'Candy Striper RLC version is $1,500+; early 2013–2016 releases fetch $10–$35 loose'] },

    // --- MODERN SUPER TREASURE HUNTS ($TH) ---
    { id: 'sth-datsun-510-wagon', name: "'71 Datsun 510 Wagon ($TH)", year: 2024, code: 'HKL05', baseStamp: "'71 DATSUN BLUEBIRD 510 WAGON", series: 'HW Wagons · Super Treasure Hunt', category: 'STH', tier: 'JACKPOT', cardedLow: 85, cardedHigh: 135, looseLow: 50, looseHigh: 75, retail: 1.25, rarity: 97, color: '#e11d74', tells: ['Spectraflame Pink paint', 'Real Riders rubber tires', '"TH" logo on rear quarter', 'Gold flame hidden behind car'] },
    { id: 'sth-83-silverado', name: "'83 Chevy Silverado ($TH)", year: 2024, code: 'HTB50', baseStamp: "'83 CHEVY SILVERADO", series: 'HW Hot Trucks · Super Treasure Hunt', category: 'STH', tier: 'JACKPOT', cardedLow: 90, cardedHigh: 150, looseLow: 55, looseHigh: 85, retail: 1.25, rarity: 98, color: '#0284c7', tells: ['Spectraflame Ice Blue paint', 'Real Riders 5-spoke wheels', 'Gold flame behind car', 'Ultra-high truck collector demand'] },
    { id: 'sth-ferrari-f40', name: 'Ferrari F40 Competizione ($TH)', year: 2026, code: 'JBC40', baseStamp: 'FERRARI F40 COMPETIZIONE', series: 'HW Exotics · Super Treasure Hunt', category: 'STH', tier: 'JACKPOT', cardedLow: 95, cardedHigh: 165, looseLow: 60, looseHigh: 95, retail: 1.25, rarity: 99, color: '#dc2626', tells: ['Spectraflame Rosso Red', 'Real Riders gold mesh wheels', 'Gold flame on card', 'Ferrari licensing comeback grail'] },
    { id: 'sth-560-sec-amg', name: "'89 Mercedes-Benz 560 SEC AMG ($TH)", year: 2024, code: 'HTB31', baseStamp: "'89 MERCEDES-BENZ 560 SEC AMG", series: 'Turbo · Super Treasure Hunt', category: 'STH', tier: 'JACKPOT', cardedLow: 65, cardedHigh: 105, looseLow: 40, looseHigh: 65, retail: 1.25, rarity: 95, color: '#334155', tells: ['Spectraflame Dark Grey/Black', 'Real Riders Euro wheels', '"TH" on rear trunk', 'Gold flame behind car'] },
    { id: 'sth-nissan-180sx', name: "'96 Nissan 180SX Type X ($TH)", year: 2024, code: 'HTB48', baseStamp: "'96 NISSAN 180SX TYPE X", series: 'HW J-Imports · Super Treasure Hunt', category: 'STH', tier: 'JACKPOT', cardedLow: 60, cardedHigh: 95, looseLow: 38, looseHigh: 58, retail: 1.25, rarity: 94, color: '#1d4ed8', tells: ['Spectraflame Dark Blue', 'White Real Riders 6-spoke', 'Gold flame behind car', 'Top JDM casting'] },
    { id: 'sth-porsche-911-rallye', name: 'Porsche 911 Rallye ($TH)', year: 2025, code: 'JBC19', baseStamp: 'PORSCHE 911 RALLYE', series: 'Safari · Super Treasure Hunt', category: 'STH', tier: 'JACKPOT', cardedLow: 65, cardedHigh: 105, looseLow: 42, looseHigh: 65, retail: 1.25, rarity: 95, color: '#1e40af', tells: ['Spectraflame Blue & White livery', 'Off-road Real Riders tires', 'Gold flame behind car', '"TH" near rear fender'] },
    { id: 'sth-mazda-787b', name: 'Mazda 787B ($TH)', year: 2024, code: 'HTB37', baseStamp: 'MAZDA 787B', series: 'HW Race Day · Super Treasure Hunt', category: 'STH', tier: 'JACKPOT', cardedLow: 55, cardedHigh: 85, looseLow: 35, looseHigh: 55, retail: 1.25, rarity: 93, color: '#ea580c', tells: ['Spectraflame Orange Renown-inspired', 'Real Riders aero wheels', 'Gold flame behind car', 'Le Mans legend'] },
    { id: 'sth-lambo-huracan', name: 'Lamborghini Huracan Super Trofeo ($TH)', year: 2024, code: 'HTB44', baseStamp: 'LAMBORGHINI HURACAN LP 620-2', series: 'HW Exotics · Super Treasure Hunt', category: 'STH', tier: 'JACKPOT', cardedLow: 50, cardedHigh: 80, looseLow: 32, looseHigh: 50, retail: 1.25, rarity: 92, color: '#2563eb', tells: ['Spectraflame Blue metallic', 'Real Riders exotic wheels', 'Gold flame on card', '"TH" on rear wing'] },
    { id: 'sth-71-porsche-911', name: "'71 Porsche 911 ($TH)", year: 2024, code: 'HTB29', baseStamp: "'71 PORSCHE 911", series: 'Magnus Walker · Super Treasure Hunt', category: 'STH', tier: 'JACKPOT', cardedLow: 55, cardedHigh: 90, looseLow: 35, looseHigh: 55, retail: 1.25, rarity: 93, color: '#1e293b', tells: ['Spectraflame Black/Gold stripes', 'Real Riders rubber tires', 'Gold flame behind car'] },
    { id: 'sth-corvette-gasser', name: "'62 Corvette Gasser ($TH)", year: 2025, code: 'JBC08', baseStamp: "'62 CORVETTE GASSER", series: 'HW Gassers · Super Treasure Hunt', category: 'STH', tier: 'JACKPOT', cardedLow: 55, cardedHigh: 85, looseLow: 35, looseHigh: 52, retail: 1.25, rarity: 92, color: '#be123c', tells: ['Spectraflame Magenta/Red', 'Real Riders drag slicks', 'Gold flame on card'] },
    { id: 'sth-ford-rs200', name: 'Ford RS200 ($TH)', year: 2025, code: 'JBC25', baseStamp: 'FORD RS200', series: 'Peak Pursuit · Super Treasure Hunt', category: 'STH', tier: 'JACKPOT', cardedLow: 50, cardedHigh: 80, looseLow: 30, looseHigh: 48, retail: 1.25, rarity: 91, color: '#0369a1', tells: ['Spectraflame Blue Group B livery', 'Real Riders rally wheels', 'Gold flame behind car'] },
    { id: 'sth-aston-db4gt', name: 'Aston Martin DB4GT High-Speed ($TH)', year: 2025, code: 'JBC02', baseStamp: 'ASTON MARTIN DB4GT', series: 'HW Race Day · Super Treasure Hunt', category: 'STH', tier: 'JACKPOT', cardedLow: 45, cardedHigh: 72, looseLow: 28, looseHigh: 44, retail: 1.25, rarity: 90, color: '#15803d', tells: ['Spectraflame British Racing Green', 'Real Riders wire/spoke', 'Gold flame behind car'] },
    { id: 'sth-77-firebird', name: "'77 Pontiac Firebird T/A ($TH)", year: 2024, code: 'HTB39', baseStamp: "'77 PONTIAC FIREBIRD T/A", series: 'Muscle Mania · Super Treasure Hunt', category: 'STH', tier: 'JACKPOT', cardedLow: 45, cardedHigh: 70, looseLow: 28, looseHigh: 42, retail: 1.25, rarity: 90, color: '#ca8a04', tells: ['Spectraflame Gold paint', 'Gold snowflake Real Riders', 'Gold flame on card'] },
    { id: 'sth-hirohata-merc', name: 'Hirohata Merc ($TH)', year: 2025, code: 'JBC04', baseStamp: 'HIROHATA MERC', series: 'Rod Squad · Super Treasure Hunt', category: 'STH', tier: 'JACKPOT', cardedLow: 40, cardedHigh: 65, looseLow: 24, looseHigh: 40, retail: 1.25, rarity: 89, color: '#0f766e', tells: ['Spectraflame Teal/Green', 'Whitewall Real Riders', 'Gold flame behind car'] },
    { id: 'sth-audi-90-quattro', name: "Audi '90 Quattro ($TH)", year: 2024, code: 'HTB34', baseStamp: "AUDI '90 QUATTRO", series: 'Retro Racers · Super Treasure Hunt', category: 'STH', tier: 'JACKPOT', cardedLow: 35, cardedHigh: 55, looseLow: 22, looseHigh: 35, retail: 1.25, rarity: 88, color: '#475569', tells: ['Spectraflame Silver/White', 'Real Riders aero turbofans', 'Gold flame behind car'] },
    { id: 'sth-68-copo-camaro', name: "'68 COPO Camaro ($TH)", year: 2023, code: 'HKL01', baseStamp: "'68 COPO CAMARO", series: 'HW Muscle Mania · Super Treasure Hunt', category: 'STH', tier: 'JACKPOT', cardedLow: 55, cardedHigh: 90, looseLow: 35, looseHigh: 55, retail: 1.25, rarity: 93, color: '#1d4ed8', tells: ['Spectraflame Blue paint', 'Real Riders muscle wheels', 'Gold flame behind car'] },
    { id: 'sth-civic-ef', name: "'90 Honda Civic EF ($TH)", year: 2025, code: 'JBC14', baseStamp: "'90 HONDA CIVIC EF", series: 'HW J-Imports · Super Treasure Hunt', category: 'STH', tier: 'JACKPOT', cardedLow: 70, cardedHigh: 115, looseLow: 42, looseHigh: 68, retail: 1.25, rarity: 96, color: '#b91c1c', tells: ['Spectraflame Red hatch', 'Real Riders bronze wheels', 'Gold flame behind car'] },

    // --- CAR CULTURE 0/5 CHASES ---
    { id: 'chase-lb-er34', name: 'LB-ER34 Super Silhouette Skyline (0/5)', year: 2022, code: 'HCJ90', baseStamp: 'LB-ER34 SUPER SILHOUETTE NISSAN SKYLINE', series: 'Car Culture: Mountain Drifters · 0/5 Chase', category: 'CHASE', tier: 'JACKPOT', cardedLow: 140, cardedHigh: 220, looseLow: 95, looseHigh: 145, retail: 6.49, rarity: 99, color: '#111827', tells: ['All-black stealth Chase finish', 'Metal/Metal + Real Riders', 'Card numbered 0/5 bottom-right'] },
    { id: 'chase-roxy-porsche', name: 'Porsche 911 GT3 R "Roxy" Pink (0/5)', year: 2024, code: 'HRV95', baseStamp: 'PORSCHE 911 GT3 R (992)', series: 'Car Culture: Race Day · 0/5 Chase', category: 'CHASE', tier: 'JACKPOT', cardedLow: 110, cardedHigh: 175, looseLow: 75, looseHigh: 115, retail: 6.49, rarity: 98, color: '#ec4899', tells: ['Pink AO Racing "Roxy" Dino livery (vs Green Rexy)', 'Metal/Metal + Real Riders', 'Card numbered 0/5'] },
    { id: 'chase-porsche-gt3-rs', name: 'Porsche 911 GT3 RS (0/5 Black Chase)', year: 2024, code: 'FPY86', baseStamp: 'PORSCHE 911 GT3 RS', series: 'Car Culture: Race Day · 0/5 Chase', category: 'CHASE', tier: 'JACKPOT', cardedLow: 65, cardedHigh: 110, looseLow: 42, looseHigh: 68, retail: 6.49, rarity: 95, color: '#18181b', tells: ['All-black Chase colorway', 'Metal body & base + Real Riders', 'Card numbered 0/5'] },
    { id: 'chase-countach-lpi', name: 'Lamborghini Countach LPI 800-4 (0/5)', year: 2023, code: 'HKC65', baseStamp: 'LAMBORGHINI COUNTACH LPI 800-4', series: 'Car Culture: Spettacolare · 0/5 Chase', category: 'CHASE', tier: 'JACKPOT', cardedLow: 65, cardedHigh: 100, looseLow: 40, looseHigh: 62, retail: 6.49, rarity: 94, color: '#18181b', tells: ['Gloss black Chase finish', 'Metal/Metal + Real Riders'] },
    { id: 'chase-gr-corolla', name: '2023 Toyota GR Corolla (0/5 Chase)', year: 2024, code: 'HRV72', baseStamp: '2023 TOYOTA GR COROLLA', series: 'Car Culture: Slide Street 2 · 0/5 Chase', category: 'CHASE', tier: 'JACKPOT', cardedLow: 60, cardedHigh: 95, looseLow: 38, looseHigh: 58, retail: 6.49, rarity: 93, color: '#111827', tells: ['Blackout Chase livery', 'Metal/Metal + Real Riders'] },
    { id: 'chase-c63-amg', name: 'Mercedes-Benz C63 AMG Black Series (0/5)', year: 2022, code: 'HCJ82', baseStamp: 'MERCEDES-BENZ C63 AMG COUPE BLACK SERIES', series: 'Car Culture: Deutschland Design · 0/5 Chase', category: 'CHASE', tier: 'JACKPOT', cardedLow: 60, cardedHigh: 95, looseLow: 38, looseHigh: 58, retail: 6.49, rarity: 93, color: '#09090b', tells: ['All-black Chase edition', 'Metal/Metal + Real Riders'] },

    // --- RLC EXCLUSIVES ---
    { id: 'rlc-rwb-930', name: 'RLC Exclusive RWB Porsche 930', year: 2020, code: 'GDF88', baseStamp: 'RWB PORSCHE 930', series: 'Red Line Club · Acrylic Case', category: 'RLC', tier: 'JACKPOT', cardedLow: 160, cardedHigh: 260, looseLow: 110, looseHigh: 170, retail: 30.00, rarity: 99, color: '#18181b', tells: ['Matte Black widebody w/ Akira Nakai figure', 'Opening engine lid + Real Riders'] },
    { id: 'rlc-skyline-ht2000', name: "RLC '72 Skyline H/T 2000GT-R", year: 2023, code: 'HNL18', baseStamp: "'72 SKYLINE H/T 2000GT-R", series: 'Red Line Club · Blister Card', category: 'RLC', tier: 'JACKPOT', cardedLow: 75, cardedHigh: 130, looseLow: 50, looseHigh: 80, retail: 25.00, rarity: 96, color: '#0e7490', tells: ['Spectraflame paint', 'Opening hood with detailed engine'] },

    // --- REGULAR TREASURE HUNTS (TH) ---
    { id: 'th-59-impala', name: "'59 Chevy Impala (TH)", year: 2024, code: 'HTB55', baseStamp: "'59 CHEVY IMPALA", series: 'HW Art Cars · Regular Treasure Hunt', category: 'TH', tier: 'GRAB', cardedLow: 5, cardedHigh: 10, looseLow: 3, looseHigh: 6, retail: 1.25, rarity: 76, color: '#0d9488', tells: ['Circle-flame logo hidden in tampo', 'Silver flame behind car if carded'] },
    { id: 'th-porsche-928s', name: 'Porsche 928S Safari (TH)', year: 2024, code: 'HTB63', baseStamp: 'PORSCHE 928S SAFARI', series: 'HW Dirt · Regular Treasure Hunt', category: 'TH', tier: 'GRAB', cardedLow: 6, cardedHigh: 12, looseLow: 3, looseHigh: 7, retail: 1.25, rarity: 80, color: '#b45309', tells: ['Circle-flame logo on door', 'Porsche Regular TH holds higher value'] },
    { id: 'th-honda-city-turbo', name: 'Honda City Turbo II (TH)', year: 2025, code: 'JBC52', baseStamp: 'HONDA CITY TURBO II', series: 'Compact Kings · Regular Treasure Hunt', category: 'TH', tier: 'GRAB', cardedLow: 6, cardedHigh: 11, looseLow: 3, looseHigh: 6, retail: 1.25, rarity: 79, color: '#e11d48', tells: ['Circle-flame on side stripe', 'Popular JDM Regular TH'] },
    { id: 'th-bone-shaker', name: 'Bone Shaker (TH)', year: 2024, code: 'HTB58', baseStamp: 'BONE SHAKER', series: 'HW Dream Garage · Regular Treasure Hunt', category: 'TH', tier: 'GRAB', cardedLow: 4, cardedHigh: 9, looseLow: 2, looseHigh: 5, retail: 1.25, rarity: 74, color: '#1e293b', tells: ['Circle-flame logo on car', 'Iconic Hot Wheels casting'] },
    { id: 'th-custom-53-chevy', name: "Custom '53 Chevy (TH)", year: 2024, code: 'HTB61', baseStamp: "CUSTOM '53 CHEVY", series: 'HW Art Cars · Regular Treasure Hunt', category: 'TH', tier: 'GRAB', cardedLow: 4, cardedHigh: 8, looseLow: 2, looseHigh: 5, retail: 1.25, rarity: 72, color: '#7c3aed', tells: ['Circle-flame emblem on hood', 'Classic lowrider styling'] },
    { id: 'th-supervan-4', name: 'Ford Performance Supervan 4 (TH)', year: 2025, code: 'JBC50', baseStamp: 'FORD PERFORMANCE SUPERVAN 4', series: 'HW Green Speed · Regular Treasure Hunt', category: 'TH', tier: 'GRAB', cardedLow: 3, cardedHigh: 7, looseLow: 2, looseHigh: 4, retail: 1.25, rarity: 70, color: '#2563eb', tells: ['Circle-flame graphic on rear panel'] },
    { id: 'th-aint-fare', name: "Ain't Fare (TH)", year: 2024, code: 'HTB52', baseStamp: "AIN'T FARE", series: 'HW Metro · Regular Treasure Hunt', category: 'TH', tier: 'GRAB', cardedLow: 3, cardedHigh: 6, looseLow: 2, looseHigh: 4, retail: 1.25, rarity: 66, color: '#d97706', tells: ['Fantasy TH — lower resale than licensed THs'] },

    // --- STORE EXCLUSIVES ---
    { id: 'excl-skyline-zamac', name: 'Nissan Skyline GT-R (BCNR33) — ZAMAC', year: 2024, code: 'HYW18', baseStamp: 'NISSAN SKYLINE GT-R (BCNR33)', series: 'Walmart Exclusive · ZAMAC', category: 'EXCLUSIVE', tier: 'GRAB', cardedLow: 7, cardedHigh: 15, looseLow: 4, looseHigh: 9, retail: 1.25, rarity: 82, color: '#94a3b8', tells: ['Unpainted bare metal finish (ZAMAC)', 'Skyline casting commands strong premium'] },
    { id: 'excl-civic-zamac', name: "'90 Honda Civic EF — ZAMAC", year: 2024, code: 'HTG14', baseStamp: "'90 HONDA CIVIC EF", series: 'Walmart Exclusive · ZAMAC', category: 'EXCLUSIVE', tier: 'GRAB', cardedLow: 7, cardedHigh: 14, looseLow: 4, looseHigh: 8, retail: 1.25, rarity: 81, color: '#94a3b8', tells: ['Bare zinc/aluminum finish', 'High JDM collector demand'] },
    { id: 'excl-supra-red', name: 'Toyota Supra (MK4) — Red Edition', year: 2024, code: 'HTF31', baseStamp: "'94 TOYOTA SUPRA", series: 'Target Exclusive · Red Edition', category: 'EXCLUSIVE', tier: 'GRAB', cardedLow: 8, cardedHigh: 16, looseLow: 5, looseHigh: 10, retail: 1.25, rarity: 83, color: '#dc2626', tells: ['Red/White/Silver Target exclusive deco', 'MK4 Supra sells quickly'] },
    { id: 'excl-porsche-red', name: 'Porsche 911 Carrera RS 2.7 — Red Edition', year: 2024, code: 'HTF22', baseStamp: 'PORSCHE 911 CARRERA RS 2.7', series: 'Target Exclusive · Red Edition', category: 'EXCLUSIVE', tier: 'GRAB', cardedLow: 6, cardedHigh: 12, looseLow: 4, looseHigh: 7, retail: 1.25, rarity: 79, color: '#dc2626', tells: ['Target Red Edition exclusive colorway'] },

    // --- HYPED & COMMON MAINLINES ---
    { id: 'main-r32-godzilla', name: 'Nissan Skyline GT-R (BNR32) "Godzilla"', year: 2024, code: 'HKK65', baseStamp: 'NISSAN SKYLINE GT-R (BNR32)', series: 'HW J-Imports · Mainline', category: 'MAINLINE', tier: 'GRAB', cardedLow: 5, cardedHigh: 12, looseLow: 3, looseHigh: 6, retail: 1.25, rarity: 75, color: '#e2e8f0', tells: ['Iconic Godzilla side tampo', 'Trades 4x–8x retail'] },
    { id: 'main-supra-mk4', name: "'94 Toyota Supra", year: 2024, code: 'HKK71', baseStamp: "'94 TOYOTA SUPRA", series: 'Then and Now · Mainline', category: 'MAINLINE', tier: 'GRAB', cardedLow: 4, cardedHigh: 10, looseLow: 2, looseHigh: 5, retail: 1.25, rarity: 71, color: '#f97316', tells: ['High-demand JDM mainline'] },
    { id: 'main-civic-ek9', name: "'99 Honda Civic Type R (EK9)", year: 2024, code: 'HKG55', baseStamp: "'99 HONDA CIVIC TYPE R (EK9)", series: 'HW J-Imports · Mainline', category: 'MAINLINE', tier: 'GRAB', cardedLow: 4, cardedHigh: 9, looseLow: 2, looseHigh: 5, retail: 1.25, rarity: 70, color: '#eab308', tells: ['Championship/Spoon styling'] },
    { id: 'main-porsche-gt3', name: 'Porsche 911 GT3', year: 2024, code: 'HKG42', baseStamp: 'PORSCHE 911 GT3', series: 'Factory Fresh · Mainline', category: 'MAINLINE', tier: 'GRAB', cardedLow: 3, cardedHigh: 7, looseLow: 2, looseHigh: 4, retail: 1.25, rarity: 65, color: '#0284c7', tells: ['Clean licensed Porsche mainline'] },
    { id: 'main-cybertruck', name: 'Tesla Cybertruck', year: 2024, code: 'HCT12', baseStamp: 'TESLA CYBERTRUCK', series: 'HW Rolling Metal · Mainline', category: 'MAINLINE', tier: 'GRAB', cardedLow: 4, cardedHigh: 9, looseLow: 2, looseHigh: 5, retail: 1.25, rarity: 68, color: '#94a3b8', tells: ['Strong crossover demand'] },
    { id: 'pass-deora-iii', name: 'Deora III', year: 2024, code: 'HTB91', baseStamp: 'DEORA III', series: 'HW EV · Mainline Fantasy', category: 'MAINLINE', tier: 'PASS', cardedLow: 1, cardedHigh: 2, looseLow: 1, looseHigh: 1, retail: 1.25, rarity: 12, color: '#38bdf8', tells: ['Common modern fantasy mainline', 'Retail value only'] },
    { id: 'pass-wheelie-chair', name: 'Wheelie Chair', year: 2024, code: 'HTB84', baseStamp: 'WHEELIE CHAIR', series: 'HW Xtreme Sports · Mainline Fantasy', category: 'MAINLINE', tier: 'PASS', cardedLow: 1, cardedHigh: 2, looseLow: 1, looseHigh: 1, retail: 1.25, rarity: 10, color: '#f43f5e', tells: ['Common modern fantasy mainline'] },
    { id: 'pass-gotta-go', name: 'Gotta Go', year: 2024, code: 'HTB95', baseStamp: 'GOTTA GO', series: 'Experimotors · Mainline Fantasy', category: 'MAINLINE', tier: 'PASS', cardedLow: 1, cardedHigh: 2, looseLow: 1, looseHigh: 1, retail: 1.25, rarity: 14, color: '#a855f7', tells: ['Common novelty mainline (only 2022 TH adds value)'] },
    { id: 'pass-twin-mill-gene', name: 'Twin Mill Gen-E', year: 2024, code: 'HTB92', baseStamp: 'TWIN MILL GEN-E', series: 'HW Dream Garage · Mainline Fantasy', category: 'MAINLINE', tier: 'PASS', cardedLow: 1, cardedHigh: 2, looseLow: 1, looseHigh: 1, retail: 1.25, rarity: 16, color: '#10b981', tells: ['Modern fantasy release — do NOT confuse with 1969 Original Redline Twin Mill'] }
  ];

  const LOOSE_DEMO_IDS = ['rl-68-camaro', 'rl-70-olds-442', 'rl-69-twin-mill', 'bw-96-drag-bus', 'pass-twin-mill-gene'];
  const CARDED_DEMO_IDS = ['sth-datsun-510-wagon', 'chase-porsche-gt3-rs', 'th-59-impala', 'main-r32-godzilla', 'pass-deora-iii'];

  const LOOSE_CONDITIONS = {
    nm: { label: 'Loose Near Mint', mult: 1.0, useLoose: true },
    exc: { label: 'Light Play', mult: 0.65, useLoose: true },
    played: { label: 'Played / Chipped', mult: 0.38, useLoose: true },
    beater: { label: 'Beater', mult: 0.18, useLoose: true }
  };

  const CARDED_CONDITIONS = {
    mint: { label: 'Mint Card', mult: 1.0, useLoose: false },
    soft: { label: 'Soft Corners', mult: 0.78, useLoose: false },
    nm: { label: 'Loose Mint', mult: 1.0, useLoose: true },
    played: { label: 'Played', mult: 0.45, useLoose: true }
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
    scanMode: 'loose', // 'loose' | 'carded'
    currentResult: null,
    currentCondition: 'nm',
    rareColorOn: false,
    carPhotoUrl: null,
    basePhotoUrl: null,
    dbCategory: 'ALL',
    dbQuery: '',
    dbSort: 'loose-desc',
    spotter: { wheels: 'redline', country: 'usa', paint: 'spectra', wear: 'nm' },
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
    document.documentElement.setAttribute('data-theme', state.settings.theme || 'dark');
  }

  // ============================================================
  // 3. SERVICE WORKER & PHONE INSTALL BANNER
  // ============================================================
  if ('serviceWorker' in navigator) {
    window.addEventListener('load', () => {
      navigator.serviceWorker.register('./sw.js').then(() => {
        const s = el('offline-status-text');
        if (s) s.textContent = 'Offline mode active (v2) ✓';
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
      el('install-banner-desc').textContent = 'Add to your home screen for flea markets & stores.';
      el('install-action-btn').textContent = 'Install App';
      el('install-action-btn').classList.remove('hidden');
      el('install-banner').classList.remove('hidden');
    }
  });

  if (isIos() && !isStandalone() && !localStorage.getItem(STORAGE_INSTALL_DISMISSED)) {
    el('install-banner-title').textContent = 'Add PegHunter to iPhone Home Screen';
    el('install-banner-desc').textContent = 'Tap Safari Share (↑) at the bottom, then "Add to Home Screen".';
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
  // 4. LOOSE vs CARDED MODE SWITCH
  // ============================================================
  function setScanMode(mode) {
    state.scanMode = mode;
    el('mode-loose-btn').classList.toggle('active', mode === 'loose');
    el('mode-carded-btn').classList.toggle('active', mode === 'carded');

    if (mode === 'loose') {
      el('scanner-heading').textContent = 'Loose Car Scanner';
      el('idle-title').textContent = 'Snap the car side — plus the bottom base for vintage ID';
      el('idle-desc').textContent = 'Identifies 1968–1977 Redlines, Blackwalls, Vintage Real Riders, loose Supers & rare colors without any box.';
      el('quick-code-input').placeholder = 'Type name on bottom (Twin Mill, 1968 Camaro, Red Baron)...';
      el('demo-strip-label').textContent = 'Test loose vintage scans:';
    } else {
      el('scanner-heading').textContent = 'Carded Peg Scanner';
      el('idle-title').textContent = 'Point at card front, 5-char Toy Code, or barcode';
      el('idle-desc').textContent = 'Instantly flags Super Treasure Hunts ($TH), Regular TH, 0/5 Chases, Zamacs & hyped mainlines.';
      el('quick-code-input').placeholder = '5-char Toy Code (HKL05), UPC, or car name...';
      el('demo-strip-label').textContent = 'Test carded peg scans:';
    }
    renderDemoStrip();
  }

  el('mode-loose-btn').addEventListener('click', () => setScanMode('loose'));
  el('mode-carded-btn').addEventListener('click', () => setScanMode('carded'));

  // ============================================================
  // 5. SVG CAR RENDERER (LOOSE CAR VIEW & CARD VIEW)
  // ============================================================
  function renderCarSvg(car, large = false) {
    const isRedline = car.category === 'REDLINE';
    const isSTH = car.category === 'STH';
    const isChase = car.category === 'CHASE';
    const isTH = car.category === 'TH';
    const badgeText = isRedline ? 'RED' : car.category === 'VINTAGE' ? 'VTG' : isSTH ? '$TH' : isChase ? '0/5' : isTH ? 'TH' : car.category === 'RLC' ? 'RLC' : car.category === 'EXCLUSIVE' ? 'ZMC' : 'HW';
    const badgeColor = (isRedline || isSTH || isChase || car.category === 'RLC') ? '#f59e0b' : (car.tier === 'GRAB' || isTH) ? '#22c55e' : '#64748b';
    const wheelRing = isRedline ? '#ef4444' : (isSTH || isChase) ? '#f59e0b' : '#cbd5e1';

    if (!large) {
      return `
        <svg width="72" height="48" viewBox="0 0 72 48" style="border-radius: 6px; flex-shrink: 0;" aria-hidden="true">
          <rect width="72" height="48" rx="6" fill="${car.color}" fill-opacity="0.18" stroke="${badgeColor}" stroke-opacity="0.5"/>
          <path d="M12 31 L18 22 L33 19 L50 20 L58 26 L61 31 Z" fill="${car.color}" />
          <path d="M22 22 L33 20 L45 21 L49 25 L20 25 Z" fill="#ffffff" fill-opacity="0.45"/>
          <circle cx="22" cy="32" r="5" fill="#18181b" stroke="${wheelRing}" stroke-width="1.8"/>
          <circle cx="51" cy="32" r="5" fill="#18181b" stroke="${wheelRing}" stroke-width="1.8"/>
          <rect x="37" y="3" width="32" height="15" rx="3" fill="${badgeColor}"/>
          <text x="53" y="14.5" text-anchor="middle" font-family="monospace" font-weight="700" font-size="12" fill="#09090b">${badgeText}</text>
        </svg>`;
    }

    return `
      <svg width="240" height="148" viewBox="0 0 240 148" style="max-width: 100%;" aria-hidden="true">
        <rect x="4" y="4" width="232" height="140" rx="12" fill="#0f172a" stroke="${badgeColor}" stroke-width="2"/>
        <text x="16" y="26" font-family="system-ui,sans-serif" font-weight="800" font-size="12" fill="#f8fafc">${escapeXml(car.name.slice(0, 24))}</text>
        <rect x="182" y="12" width="44" height="20" rx="4" fill="${badgeColor}"/>
        <text x="204" y="26" text-anchor="middle" font-family="monospace" font-weight="800" font-size="12" fill="#09090b">${badgeText}</text>
        <!-- Ground shadow for loose car -->
        <ellipse cx="120" cy="112" rx="84" ry="8" fill="#000000" fill-opacity="0.55"/>
        <!-- Car silhouette -->
        <path d="M36 96 L56 70 L102 60 L156 62 L188 78 L202 96 Z" fill="${car.color}" stroke="#ffffff" stroke-opacity="0.4" stroke-width="1.4"/>
        <path d="M68 71 L104 63 L144 65 L158 78 L62 78 Z" fill="#e2e8f0" fill-opacity="0.6"/>
        <circle cx="74" cy="98" r="15" fill="#09090b" stroke="${wheelRing}" stroke-width="3.2"/>
        <circle cx="74" cy="98" r="5" fill="#94a3b8"/>
        <circle cx="168" cy="98" r="15" fill="#09090b" stroke="${wheelRing}" stroke-width="3.2"/>
        <circle cx="168" cy="98" r="5" fill="#94a3b8"/>
        <text x="16" y="135" font-family="monospace" font-size="12" fill="#94a3b8">${isRedline ? 'REDLINE TIRES · ' : ''}${car.year} · ${escapeXml(car.code)}</text>
      </svg>`;
  }

  // ============================================================
  // 6. TABS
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
  // 7. DEMO STRIP
  // ============================================================
  function renderDemoStrip() {
    const ids = state.scanMode === 'loose' ? LOOSE_DEMO_IDS : CARDED_DEMO_IDS;
    const container = el('demo-cards-strip');
    container.innerHTML = ids.map(id => {
      const car = CARS_DB.find(c => c.id === id);
      if (!car) return '';
      const tag = car.category === 'REDLINE' ? 'RED' : car.category === 'VINTAGE' ? 'VTG' : car.category === 'STH' ? '$TH' : car.category === 'CHASE' ? '0/5' : car.category === 'TH' ? 'TH' : car.tier === 'GRAB' ? 'HYPE' : 'PASS';
      const bc = car.tier === 'JACKPOT' ? 'badge-jackpot' : car.tier === 'GRAB' ? 'badge-grab' : 'badge-pass';
      const low = state.scanMode === 'loose' ? car.looseLow : car.cardedLow;
      const high = state.scanMode === 'loose' ? car.looseHigh : car.cardedHigh;
      return `
        <button type="button" data-demo-id="${car.id}" class="demo-card-btn">
          <div class="row-between">
            <span class="badge badge-sq ${bc} mono">${tag}</span>
            <span class="text-xs mono muted">${car.year}</span>
          </div>
          <div class="text-xs font-semi" style="line-height: 1.3;">${escapeHtml(car.name)}</div>
          <div class="text-xs mono font-bold">$${low}–$${high}</div>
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
    clearTwoShot();
    el('viewfinder-idle').classList.add('hidden');
    el('uploaded-preview').classList.add('hidden');
    el('camera-video').classList.add('hidden');
    el('camera-controls').classList.add('hidden');

    const demoEl = el('demo-preview');
    demoEl.innerHTML = renderCarSvg(car, true);
    demoEl.classList.remove('hidden');

    el('reticle-overlay').classList.remove('hidden');
    el('scan-laser').classList.remove('hidden');
    el('scan-status-pill').textContent = state.scanMode === 'loose' ? 'Analyzing casting & wheels...' : `Reading code ${car.code}...`;

    setTimeout(() => {
      el('scan-status-pill').textContent = state.scanMode === 'loose' ? 'Checking Spectraflame & base era...' : 'Checking paint, tires & flame...';
    }, 350);
    setTimeout(() => {
      el('scan-laser').classList.add('hidden');
      el('scan-status-pill').textContent = `Match: ${car.category} (${car.year})`;
      showVerdict(car, { source: state.scanMode === 'loose' ? 'Loose Visual Match' : 'Carded Scan' });
    }, 720);
  }

  // ============================================================
  // 8. LIVE CAMERA, 2-SHOT CAR+BASE CAPTURE & GEMINI VISION AI
  // ============================================================
  const hasBarcodeDetector = typeof window !== 'undefined' && 'BarcodeDetector' in window;
  el('barcode-support-label').textContent = hasBarcodeDetector ? 'Camera + Barcode ready' : 'Camera + Visual ready';

  function hasGeminiKey() {
    return Boolean(state.settings.geminiKey && state.settings.geminiKey.trim().length > 10);
  }

  function updateModeBadge() {
    const badge = el('scanner-mode-badge');
    const nudge = el('ai-setup-banner');
    if (hasGeminiKey()) {
      badge.textContent = 'Gemini AI Vision Active';
      badge.className = 'badge badge-grab';
      nudge.classList.add('hidden');
    } else {
      badge.textContent = 'Offline DB + Visual';
      badge.className = 'badge badge-primary';
      nudge.classList.remove('hidden');
    }
  }

  el('ai-banner-setup-btn').addEventListener('click', openSettingsModal);
  el('start-camera-btn').addEventListener('click', startCamera);
  el('stop-camera-btn').addEventListener('click', stopCamera);
  el('torch-btn').addEventListener('click', toggleTorch);
  el('capture-frame-btn').addEventListener('click', captureVideoFrame);
  el('photo-upload-input').addEventListener('change', (e) => handlePhotoUpload(e, 'car'));
  el('base-photo-input').addEventListener('change', (e) => handlePhotoUpload(e, 'base'));
  el('reanalyze-shots-btn').addEventListener('click', () => {
    if (state.carPhotoUrl) runPhotoAnalysis();
  });

  function clearTwoShot() {
    state.carPhotoUrl = null;
    state.basePhotoUrl = null;
    el('two-shot-bar').classList.add('hidden');
    el('thumb-base').classList.add('hidden');
    el('reanalyze-shots-btn').classList.add('hidden');
  }

  function updateTwoShotBar() {
    if (!state.carPhotoUrl) {
      el('two-shot-bar').classList.add('hidden');
      return;
    }
    el('two-shot-bar').classList.remove('hidden');
    el('thumb-car').src = state.carPhotoUrl;
    if (state.basePhotoUrl) {
      el('thumb-base').src = state.basePhotoUrl;
      el('thumb-base').classList.remove('hidden');
      el('two-shot-label').textContent = 'Car + Bottom Base photos ready';
      el('reanalyze-shots-btn').classList.remove('hidden');
    } else {
      el('thumb-base').classList.add('hidden');
      el('two-shot-label').textContent = 'Car photo captured (1 of 2)';
      el('reanalyze-shots-btn').classList.add('hidden');
    }
  }

  async function startCamera() {
    if (!navigator.mediaDevices || !navigator.mediaDevices.getUserMedia) {
      showInfoNotice('Live camera unavailable here. Tap "Snap Car Photo" to use your phone camera directly.');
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
      el('scan-status-pill').textContent = state.scanMode === 'loose' ? 'Frame the loose car & tap Identify Car' : 'Aim at barcode or tap Identify Car';

      const torchBtn = el('torch-btn');
      if (state.videoTrack && typeof state.videoTrack.getCapabilities === 'function') {
        const caps = state.videoTrack.getCapabilities();
        torchBtn.classList.toggle('hidden', !caps.torch);
        torchBtn.textContent = 'Flash';
      } else {
        torchBtn.classList.add('hidden');
      }

      if (hasBarcodeDetector && state.scanMode === 'carded') startLiveBarcodeLoop(video);
    } catch {
      showInfoNotice('Camera permission blocked or unavailable. Tap "Snap Car Photo" to take a photo directly with your phone camera.');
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
    if (state.barcodeLoopId) { cancelAnimationFrame(state.barcodeLoopId); state.barcodeLoopId = null; }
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
    const scale = Math.min(1, 1024 / Math.max(video.videoWidth || 640, video.videoHeight || 480));
    canvas.width = Math.round((video.videoWidth || 640) * scale);
    canvas.height = Math.round((video.videoHeight || 480) * scale);
    canvas.getContext('2d').drawImage(video, 0, 0, canvas.width, canvas.height);
    const dataUrl = canvas.toDataURL('image/jpeg', 0.86);
    stopCamera();
    state.carPhotoUrl = dataUrl;
    state.basePhotoUrl = null;
    updateTwoShotBar();
    await runPhotoAnalysis(canvas);
  }

  function handlePhotoUpload(e, slot) {
    const file = e.target.files && e.target.files[0];
    if (!file) return;
    const reader = new FileReader();
    reader.onload = () => {
      const img = new Image();
      img.onload = async () => {
        const canvas = el('analysis-canvas');
        const scale = Math.min(1, 1024 / Math.max(img.width, img.height));
        canvas.width = Math.round(img.width * scale);
        canvas.height = Math.round(img.height * scale);
        canvas.getContext('2d').drawImage(img, 0, 0, canvas.width, canvas.height);
        const compressed = canvas.toDataURL('image/jpeg', 0.86);
        if (slot === 'base') {
          state.basePhotoUrl = compressed;
          updateTwoShotBar();
          await runPhotoAnalysis(canvas);
        } else {
          state.carPhotoUrl = compressed;
          state.basePhotoUrl = null;
          updateTwoShotBar();
          await runPhotoAnalysis(canvas);
        }
      };
      img.src = reader.result;
    };
    reader.readAsDataURL(file);
    e.target.value = '';
  }

  async function runPhotoAnalysis(canvasForOffline) {
    const displayUrl = state.basePhotoUrl || state.carPhotoUrl;
    if (!displayUrl) return;

    el('viewfinder-idle').classList.add('hidden');
    el('demo-preview').classList.add('hidden');
    el('camera-video').classList.add('hidden');
    const imgEl = el('uploaded-preview');
    imgEl.src = displayUrl;
    imgEl.classList.remove('hidden');
    el('reticle-overlay').classList.remove('hidden');
    el('scan-laser').classList.remove('hidden');
    el('scan-status-pill').textContent = state.basePhotoUrl ? 'Reading car + bottom base...' : 'Analyzing loose car...';

    // Barcode check only in carded mode
    if (hasBarcodeDetector && state.scanMode === 'carded' && canvasForOffline) {
      try {
        const detector = new BarcodeDetector({ formats: ['upc_a', 'upc_e', 'ean_13', 'code_128'] });
        const codes = await detector.detect(canvasForOffline);
        if (codes && codes.length > 0) {
          el('scan-laser').classList.add('hidden');
          el('scan-status-pill').textContent = `Barcode: ${codes[0].rawValue}`;
          lookupQuery(codes[0].rawValue, 'Photo Barcode');
          return;
        }
      } catch {}
    }

    // LIVE GEMINI VISION AI (supports 1 photo or 2 photos: Car Side + Bottom Base!)
    if (hasGeminiKey()) {
      el('scan-status-pill').textContent = state.basePhotoUrl ? 'AI reading car + base stamp...' : 'AI identifying loose car...';
      try {
        const aiResult = await identifyWithGemini([state.carPhotoUrl, state.basePhotoUrl].filter(Boolean), state.settings.geminiKey.trim());
        if (aiResult) {
          el('scan-laser').classList.add('hidden');
          el('scan-status-pill').textContent = `AI Match: ${aiResult.category} (${aiResult.year})`;
          if (navigator.vibrate) navigator.vibrate([40, 30, 60]);
          showVerdict(aiResult, { source: state.basePhotoUrl ? 'Gemini AI (Car + Base)' : 'Gemini Vision AI', aiNotes: aiResult.authenticityNote });
          return;
        }
      } catch (err) {
        el('scan-laser').classList.add('hidden');
        el('scan-status-pill').textContent = 'AI request failed';
        showInfoNotice(`Gemini AI error: ${err.message || 'Check API key or internet connection'}. Falling back to offline visual check below.`);
      }
    }

    // Offline client-side visual check
    const signals = canvasForOffline ? analyzeCanvasVisuals(canvasForOffline) : ['Photo captured — use Base ID or enable Gemini AI for automatic identification.'];
    setTimeout(() => {
      el('scan-laser').classList.add('hidden');
      el('scan-status-pill').textContent = 'Offline visual check done';
      showPhotoTriageCard(signals);
    }, 480);
  }

  function analyzeCanvasVisuals(canvas) {
    const ctx = canvas.getContext('2d');
    const w = canvas.width, h = canvas.height;
    const data = ctx.getImageData(Math.floor(w * 0.12), Math.floor(h * 0.12), Math.max(1, Math.floor(w * 0.76)), Math.max(1, Math.floor(h * 0.76))).data;
    let darkPx = 0, vividPx = 0, silverPx = 0, redPx = 0, pinkPurplePx = 0, total = 0;
    for (let i = 0; i < data.length; i += 16) {
      const r = data[i], g = data[i + 1], b = data[i + 2];
      const max = Math.max(r, g, b), min = Math.min(r, g, b);
      const sat = max === 0 ? 0 : (max - min) / max;
      const lum = (r + g + b) / 3;
      total++;
      if (lum < 48) darkPx++;
      if (sat > 0.62 && lum > 50 && lum < 215) vividPx++;
      if (sat < 0.14 && lum > 135 && lum < 225) silverPx++;
      if (r > 155 && g < 70 && b < 70) redPx++;
      if (r > 130 && b > 110 && g < 95) pinkPurplePx++;
    }
    const pct = (n) => Math.round((n / Math.max(1, total)) * 100);
    const signals = [];
    if (pct(pinkPurplePx) > 8) signals.push('Pink/Purple/Magenta paint detected — on 1968–1972 Redlines, these rare colors are worth 2.5x–5x!');
    if (pct(vividPx) > 20) signals.push('Deep translucent metallic gloss — check for vintage Spectraflame paint');
    if (pct(redPx) > 10) signals.push('Red accents detected — check tire sidewalls closely for a Redline red ring (1968–1977)');
    if (pct(silverPx) > 30) signals.push('Bare metal / ZAMAC tones — check underside for U.S.A. or HONG KONG stamp');
    if (pct(darkPx) > 40) signals.push('Black finish detected — could be a Blackwall era car or a modern 0/5 Black Chase');
    if (signals.length === 0) signals.push('Flip the car over and read the casting name & country on the bottom base');
    return signals;
  }

  async function identifyWithGemini(imageDataUrls, apiKey) {
    const prompt = `You are a world-class Hot Wheels die-cast appraiser specializing in LOOSE, UNBOXED VINTAGE AND MODERN HOT WHEELS (1968–2026).
Analyze the provided photo(s) of this Hot Wheels car${imageDataUrls.length > 1 ? ' (photo 1 is the car, photo 2 is the underside base stamp)' : ''}.
Carefully identify:
1. Exact casting name & approximate release year (remember base copyright year is the first year of the casting, not always manufacture year; check wheel style & country!).
2. Wheel type: Original Redline (1968-1977), Blackwall (1977-1995), Vintage/Modern Real Riders rubber tires, Ultra Hots, or modern plastic.
3. Paint & color rarity: Spectraflame (note if rare Hot Pink / Creamy Pink / Magenta / Purple / Antifreeze / White Enamel), Flying Colors Enamel, ZAMAC, or standard.
4. Original vs Reissue check: If it looks like a 1968-1974 casting, check whether it's an authentic U.S.A./Hong Kong Redline or a 1993+ Malaysia/Thailand 25th/30th/Classics reissue!
5. Visible condition/playwear (Near Mint, Light Play, Played/Chipped, Beater) and realistic LOOSE sold price range in USD (and carded estimate).

Return ONLY valid JSON with these exact keys:
{
  "name": "string (e.g. 1968 Custom Camaro Redline - Spectraflame Blue)",
  "year": 1968,
  "code": "string (base stamp country/year like USA-1968 or 5-char toy code)",
  "baseStamp": "string (what is stamped on base or expected base stamp)",
  "series": "string (e.g. 1968 Sweet 16 Redline · Loose)",
  "category": "one of REDLINE, VINTAGE, STH, CHASE, TH, RLC, EXCLUSIVE, MAINLINE",
  "tier": "one of JACKPOT, GRAB, PASS",
  "vintage": true or false,
  "detectedCondition": "one of nm, exc, played, beater",
  "cardedLow": number,
  "cardedHigh": number,
  "looseLow": number,
  "looseHigh": number,
  "retail": number,
  "rarity": 1-100,
  "authenticityNote": "1-sentence note on original vs reissue check & visible wear",
  "tells": ["short evidence bullet 1", "short evidence bullet 2", "short evidence bullet 3"]
}`;

    const parts = [{ text: prompt }];
    imageDataUrls.forEach(url => {
      parts.push({ inline_data: { mime_type: 'image/jpeg', data: url.split(',')[1] } });
    });

    const models = ['gemini-2.5-flash', 'gemini-2.0-flash'];
    let lastError = 'API request failed';

    for (const model of models) {
      const resp = await fetch(`https://generativelanguage.googleapis.com/v1beta/models/${model}:generateContent?key=${encodeURIComponent(apiKey)}`, {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({
          contents: [{ parts }],
          generationConfig: { responseMimeType: 'application/json', temperature: 0.2 }
        })
      });

      if (!resp.ok) {
        let detail = `HTTP ${resp.status}`;
        try { const e = await resp.json(); detail = e?.error?.message || detail; } catch {}
        lastError = detail;
        if (resp.status === 404) continue; // try fallback model
        throw new Error(detail);
      }

      const json = await resp.json();
      const text = json?.candidates?.[0]?.content?.parts?.[0]?.text;
      if (!text) continue;
      const parsed = JSON.parse(text);
      return {
        id: 'ai-' + Date.now(),
        name: parsed.name || 'Identified Hot Wheels Car',
        year: Number(parsed.year) || 1975,
        code: parsed.code || 'AI-ID',
        baseStamp: parsed.baseStamp || '',
        series: parsed.series || 'Hot Wheels · Loose',
        category: parsed.category || 'VINTAGE',
        tier: parsed.tier || 'GRAB',
        vintage: Boolean(parsed.vintage),
        rareColorMult: parsed.category === 'REDLINE' ? 2.2 : 1.0,
        detectedCondition: parsed.detectedCondition || 'exc',
        cardedLow: Math.max(1, Number(parsed.cardedLow) || Number(parsed.looseLow) * 2 || 5),
        cardedHigh: Math.max(2, Number(parsed.cardedHigh) || Number(parsed.looseHigh) * 2 || 10),
        looseLow: Math.max(1, Number(parsed.looseLow) || 1),
        looseHigh: Math.max(1, Number(parsed.looseHigh) || 3),
        retail: Number(parsed.retail) || 1.25,
        rarity: Number(parsed.rarity) || 50,
        color: '#f59e0b',
        authenticityNote: parsed.authenticityNote || '',
        tells: Array.isArray(parsed.tells) ? parsed.tells : ['AI visual identification']
      };
    }
    throw new Error(lastError);
  }

  // ============================================================
  // 9. LOOKUP ENGINE (BASE STAMP NAME / YEAR / TOY CODE / UPC)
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
      digitsOnly.startsWith('027084') || digitsOnly.startsWith('887961') ||
      digitsOnly.startsWith('194735') || digitsOnly.startsWith('074299')
    );

    const byCode = CARS_DB.find(c => c.code.toLowerCase() === qLower);
    if (byCode) { showVerdict(byCode, { source: `${source} · Exact Code` }); return; }

    if (isGenericMattelUpc) { showUpcNotice(digitsOnly); return; }

    const tokens = qLower.split(/\s+/).filter(Boolean);
    const matches = CARS_DB.map(car => {
      const hay = `${car.name} ${car.code} ${car.baseStamp || ''} ${car.series} ${car.category} ${car.year}`.toLowerCase();
      let score = 0;
      if (car.name.toLowerCase().includes(qLower)) score += 12;
      if ((car.baseStamp || '').toLowerCase().includes(qLower)) score += 10;
      tokens.forEach(tok => { if (hay.includes(tok)) score += 3; });
      if (state.scanMode === 'loose' && (car.category === 'REDLINE' || car.category === 'VINTAGE')) score += 1.2;
      if (car.tier === 'JACKPOT') score += 0.5;
      return { car, score };
    }).filter(m => m.score >= 3).sort((a, b) => b.score - a.score);

    if (matches.length === 1) { showVerdict(matches[0].car, { source }); return; }
    if (matches.length > 1) { showDisambiguationCard(q, matches.slice(0, 8).map(m => m.car)); return; }
    showUnknownCastingCard(q);
  }

  // ============================================================
  // 10. VERDICT CARD (LOOSE WEAR + RARE COLOR + REISSUE CHECK)
  // ============================================================
  function getActiveConditionsMap() {
    return state.scanMode === 'loose' ? LOOSE_CONDITIONS : CARDED_CONDITIONS;
  }

  function computeAdjustedRange(car, condKey, rareColorOn) {
    const condMap = getActiveConditionsMap();
    const cond = condMap[condKey] || Object.values(condMap)[0];
    const baseLow = cond.useLoose ? car.looseLow : car.cardedLow;
    const baseHigh = cond.useLoose ? car.looseHigh : car.cardedHigh;
    const colorBoost = (rareColorOn && car.rareColorMult && car.rareColorMult > 1) ? car.rareColorMult : 1.0;
    return {
      low: Math.max(1, Math.round(baseLow * cond.mult * colorBoost)),
      high: Math.max(1, Math.round(baseHigh * cond.mult * colorBoost))
    };
  }

  function showVerdict(car, meta = {}) {
    state.currentResult = car;
    state.rareColorOn = false;
    state.currentCondition = state.scanMode === 'loose' ? (car.detectedCondition || 'nm') : 'mint';
    if (!getActiveConditionsMap()[state.currentCondition]) {
      state.currentCondition = Object.keys(getActiveConditionsMap())[0];
    }
    renderCurrentVerdict(meta);
  }

  function renderCurrentVerdict(meta = {}) {
    const car = state.currentResult;
    if (!car) return;

    const section = el('verdict-section');
    section.classList.remove('hidden');

    const { low, high } = computeAdjustedRange(car, state.currentCondition, state.rareColorOn);
    const condMap = getActiveConditionsMap();

    const cfg = {
      JACKPOT: { label: 'JACKPOT — HIGH VALUE', cardClass: 'verdict-jackpot', badgeClass: 'badge-jackpot', priceClass: 'price-jackpot' },
      GRAB: { label: 'WORTH GRABBING', cardClass: 'verdict-grab', badgeClass: 'badge-grab', priceClass: 'price-grab' },
      PASS: { label: 'COMMON / PASS', cardClass: 'verdict-pass', badgeClass: 'badge-pass', priceClass: '' }
    }[car.tier] || { label: 'EVALUATED', cardClass: 'verdict-pass', badgeClass: 'badge-pass', priceClass: '' };

    const looseWord = state.scanMode === 'loose' ? 'loose' : '';
    const ebayQuery = encodeURIComponent(`Hot Wheels ${car.name} ${car.category === 'REDLINE' ? 'Redline' : ''} ${looseWord} ${car.year}`);
    const ebayUrl = `https://www.ebay.com/sch/i.html?_nkw=${ebayQuery}&LH_Sold=1&LH_Complete=1`;

    const conditionPills = Object.entries(condMap).map(([key, c]) => {
      const active = state.currentCondition === key;
      return `<button type="button" data-cond="${key}" class="cond-btn btn btn-sm ${active ? 'btn-primary' : 'btn-surface'}">${c.label}</button>`;
    }).join('');

    const showRareColorToggle = car.rareColorMult && car.rareColorMult > 1;

    section.innerHTML = `
      <div class="verdict-card ${cfg.cardClass} stack-md">
        <div class="row-between" style="align-items: flex-start;">
          <div class="stack-sm min-w-0" style="gap: 4px;">
            <div class="row-wrap">
              <span class="badge ${cfg.badgeClass}">${cfg.label}</span>
              ${meta.source ? `<span class="text-xs muted">${escapeHtml(meta.source)}</span>` : ''}
            </div>
            <div class="font-bold" style="font-size: 18px; line-height: 1.25;">${escapeHtml(car.name)}</div>
            <div class="text-xs muted">${escapeHtml(car.series)} · <span class="mono">${car.year}</span></div>
            ${car.baseStamp ? `<div class="text-xs mono muted">Base: <span style="color: var(--fg);">${escapeHtml(car.baseStamp)}</span></div>` : ''}
          </div>
          <div style="text-align: right; flex-shrink: 0;">
            <div class="text-xs muted">${state.scanMode === 'loose' ? 'Est. Loose Value' : 'Est. Sold Value'}</div>
            <div class="verdict-price mono ${cfg.priceClass}">$${low}–$${high}</div>
            <div class="text-xs mono muted">Rarity ${car.rarity}/100</div>
          </div>
        </div>

        ${meta.aiNotes ? `<div class="sub-card text-xs" style="padding: 9px 11px; border-color: color-mix(in srgb, var(--warning) 40%, var(--border));"><strong style="color: var(--warning);">Authenticity &amp; Wear Note:</strong> ${escapeHtml(meta.aiNotes)}</div>` : ''}

        <hr class="divider" />

        <div class="row-wrap">
          <span class="text-xs muted">Condition:</span>
          ${conditionPills}
        </div>

        ${showRareColorToggle ? `
          <div class="row-wrap">
            <button id="rare-color-toggle" type="button" class="btn btn-sm ${state.rareColorOn ? 'btn-primary' : 'btn-surface'}">
              ${state.rareColorOn ? '✓ Rare Color Boost ON (Pink / Purple / White / Lime)' : '+ Rare Color? (Pink / Purple / White / Antifreeze)'}
            </button>
          </div>` : ''}

        <div class="stack-sm" style="gap: 6px;">
          <div class="text-xs font-semi muted">Verify in your hand (no box needed):</div>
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

    const rareBtn = el('rare-color-toggle');
    if (rareBtn) {
      rareBtn.addEventListener('click', () => {
        state.rareColorOn = !state.rareColorOn;
        renderCurrentVerdict(meta);
      });
    }

    el('save-to-haul-btn').addEventListener('click', () => {
      const condLabel = condMap[state.currentCondition]?.label || 'Loose';
      addToHaul(car, low, high, state.rareColorOn ? `${condLabel} · Rare Color` : condLabel);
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
        <div class="row-wrap"><span class="badge badge-jackpot">SHARED ASSORTMENT UPC</span><span class="mono text-xs muted">${escapeHtml(upc)}</span></div>
        <div class="font-bold">Shared Mattel Mainline Barcode</div>
        <div class="text-xs muted">Mattel prints this same UPC on all 72 cars in a case. Type the casting name or 5-char Toy Code instead.</div>
      </div>`;
  }

  function showDisambiguationCard(query, cars) {
    const section = el('verdict-section');
    section.classList.remove('hidden');
    section.innerHTML = `
      <div class="card stack-md">
        <div class="row-between">
          <span class="text-xs font-bold">Multiple matches for "${escapeHtml(query)}" — pick yours:</span>
          <button id="dismiss-disambig" type="button" class="btn btn-sm btn-surface">Dismiss</button>
        </div>
        <div class="stack-sm">
          ${cars.map(c => {
            const bc = c.tier === 'JACKPOT' ? 'badge-jackpot' : c.tier === 'GRAB' ? 'badge-grab' : 'badge-pass';
            const lo = state.scanMode === 'loose' ? c.looseLow : c.cardedLow;
            const hi = state.scanMode === 'loose' ? c.looseHigh : c.cardedHigh;
            return `
              <button type="button" data-pick-id="${c.id}" class="pick-car-btn sub-card row-between" style="padding: 10px; width: 100%; cursor: pointer; color: var(--fg); text-align: left;">
                <div class="min-w-0">
                  <div class="text-xs font-bold truncate">${escapeHtml(c.name)}</div>
                  <div class="text-xs muted truncate">${escapeHtml(c.series)} · ${c.year}</div>
                </div>
                <span class="badge badge-sq ${bc} mono">$${lo}–$${hi}</span>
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
          <span class="badge badge-primary">PHOTO CAPTURED · OFFLINE MODE</span>
          <button id="triage-dismiss" type="button" class="btn btn-sm btn-surface">Reset</button>
        </div>
        <ul class="text-xs muted" style="margin: 0; padding-left: 18px; display: flex; flex-direction: column; gap: 4px;">
          ${signals.map(s => `<li>${escapeHtml(s)}</li>`).join('')}
        </ul>
        <div class="text-xs muted">For <strong style="color: var(--fg);">automatic loose-car photo recognition</strong> (reading the exact casting, era &amp; bottom stamp from your photo), add a free Gemini API key once in Settings. Or decode it offline right now:</div>
        <div class="row-wrap">
          <button id="triage-open-ai" type="button" class="btn btn-sm btn-primary">Enable Free AI Recognition</button>
          <button id="triage-to-spotter" type="button" class="btn btn-sm btn-surface">Open Base ID Decoder</button>
          <button id="triage-focus-code" type="button" class="btn btn-sm btn-surface">Type Bottom Name</button>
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
    const ebayUrl = `https://www.ebay.com/sch/i.html?_nkw=${encodeURIComponent('Hot Wheels ' + query + (state.scanMode === 'loose' ? ' loose vintage' : ''))}&LH_Sold=1&LH_Complete=1`;
    section.innerHTML = `
      <div class="card stack-md">
        <div class="row-between">
          <span class="badge badge-pass">NOT IN OFFLINE DB</span>
          <button id="unk-close" type="button" class="btn btn-sm btn-surface">Close</button>
        </div>
        <div class="font-bold">No local match for "${escapeHtml(query)}"</div>
        <div class="text-xs muted">Check live eBay Sold prices for this loose car or decode its wheels &amp; bottom stamp in Base ID:</div>
        <div class="row-wrap">
          <a href="${ebayUrl}" target="_blank" rel="noopener noreferrer" class="btn btn-primary">Check eBay Sold Comps ↗</a>
          <button id="unk-spotter" type="button" class="btn btn-surface">Open Base ID Decoder</button>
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
    clearTwoShot();
    state.currentResult = null;
    el('verdict-section').classList.add('hidden');
    el('demo-preview').classList.add('hidden');
    el('uploaded-preview').classList.add('hidden');
    el('reticle-overlay').classList.add('hidden');
    el('viewfinder-idle').classList.remove('hidden');
    el('quick-code-input').value = '';
  }

  // ============================================================
  // 11. LOOSE VINTAGE BASE & WHEEL DECODER (SPOTTER TAB)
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
    state.spotter = { wheels: 'redline', country: 'usa', paint: 'spectra', wear: 'nm' };
    renderSpotter();
  });

  // 2008–2026 3-character Base Date Code Decoder (e.g. A12 -> 2008 Week 12, T08 -> 2024 Week 8)
  const BASE_YEAR_MAP = { A:2008,B:2009,C:2010,D:2011,E:2012,F:2013,G:2014,H:2015,J:2016,K:2017,L:2018,M:2019,N:2020,P:2021,R:2022,S:2023,T:2024,U:2025,V:2026 };
  el('base-code-input').addEventListener('input', (e) => {
    const v = e.target.value.trim().toUpperCase();
    const out = el('base-code-output');
    const m = v.match(/^([A-Z])(\d{2})$/);
    if (!m) { out.textContent = v ? 'Format: Letter + 2 digits (e.g. L34)' : ''; return; }
    const yr = BASE_YEAR_MAP[m[1]];
    const wk = parseInt(m[2], 10);
    if (!yr || wk < 1 || wk > 53) { out.textContent = 'Invalid date code'; return; }
    out.textContent = `Made in ${yr} (Week ${wk})`;
  });

  function evaluateLooseSpotter() {
    const { wheels, country, paint, wear } = state.spotter;
    const wearMult = { nm: 1.0, exc: 0.62, played: 0.34, beater: 0.16 }[wear] || 1.0;

    let tier = 'PASS', title = 'Modern Loose Mainline', baseLow = 1, baseHigh = 3, reason = '';

    if (wheels === 'redline' && (country === 'usa' || country === 'hk' || country === 'foreign')) {
      const isRarePaint = paint === 'rare-spectra';
      const isSpectra = paint === 'spectra' || isRarePaint;
      const foreignBoost = country === 'foreign' ? 1.8 : 1.0;
      tier = 'JACKPOT';
      title = country === 'foreign'
        ? 'Rare Foreign-Market Redline (France/India/Mexico)'
        : isRarePaint
          ? 'Rare-Color Original Redline (1968–1972)'
          : isSpectra
            ? 'Original Spectraflame Redline (1968–1972)'
            : 'Original Enamel / Flying Colors Redline (1973–1977)';
      baseLow = Math.round((isRarePaint ? 140 : isSpectra ? 55 : 30) * foreignBoost);
      baseHigh = Math.round((isRarePaint ? 450 : isSpectra ? 210 : 110) * foreignBoost);
      reason = isRarePaint
        ? 'Authentic 1968–1972 Redline in a rare Spectraflame color (Pink, Purple, White, Lime). Check casting name on the bottom—top castings like Custom Camaro or Olds 442 can exceed $500+.'
        : 'Authentic Redline era Hot Wheels! Verify redline wheels sit on thin springy wire axles and check exact casting name in the Guide tab.';
    } else if (wheels === 'redline' && country === 'modern-country') {
      tier = 'GRAB';
      title = 'Redline Reissue / Classics / RLC (1993–Present)';
      baseLow = paint === 'spectra' || paint === 'rare-spectra' ? 12 : 4;
      baseHigh = paint === 'spectra' || paint === 'rare-spectra' ? 35 : 14;
      reason = 'CAUTION: Malaysia/Thailand/China base with Redline wheels means this is a 1993+ 25th/30th Anniversary, Hot Wheels Classics, or RLC release—NOT an original 1968 Redline. Still nice collector value if Spectraflame!';
    } else if (wheels === 'realriders' && (country === 'hk' || country === 'usa' || country === 'foreign')) {
      tier = 'JACKPOT';
      title = '1983–1987 Vintage Real Riders';
      baseLow = 25; baseHigh = 95;
      reason = 'Early 1980s Hong Kong / vintage rubber-tire Real Riders are highly collectible—especially with white hubs or on trucks/vans like Baja Breaker & Woodie.';
    } else if (wheels === 'realriders') {
      tier = paint === 'spectra' || paint === 'rare-spectra' ? 'JACKPOT' : 'GRAB';
      title = paint === 'spectra' || paint === 'rare-spectra' ? 'Loose Super Treasure Hunt ($TH) or RLC' : 'Loose Premium / Car Culture / Real Riders';
      baseLow = paint === 'spectra' || paint === 'rare-spectra' ? 30 : 6;
      baseHigh = paint === 'spectra' || paint === 'rare-spectra' ? 95 : 22;
      reason = paint === 'spectra' || paint === 'rare-spectra'
        ? 'Mirror Spectraflame paint + rubber Real Riders tires on a modern base almost always means a Super Treasure Hunt ($TH) or Red Line Club (RLC) release!'
        : 'Rubber tires indicate a Premium Car Culture, Boulevard, Pop Culture, or 1995+ Treasure Hunt car.';
    } else if (country === 'foreign') {
      tier = 'JACKPOT';
      title = 'Rare Foreign-Market Blackwall (France/India/Mexico)';
      baseLow = 30; baseHigh = 120;
      reason = 'French, Indian (Leo Mattel), and Mexican (Aurimat/Cipsa) bases are scarce collector variations even without Redline wheels!';
    } else if (wheels === 'blackwall' && (country === 'hk' || country === 'usa')) {
      tier = 'GRAB';
      title = 'Vintage Hong Kong Blackwall (1977–1982)';
      baseLow = 8; baseHigh = 32;
      reason = 'Classic early Blackwall era (1977–1982) with Hong Kong metal base. Clean tampos and popular muscle/real castings bring strong collector demand.';
    } else if (wheels === 'blackwall') {
      tier = 'GRAB';
      title = '1982–1995 Malaysia Blackwall / Ultra Hot';
      baseLow = 3; baseHigh = 12;
      reason = 'Vintage 1980s–early 1990s Blackwall. Worth grabbing in clean condition, especially licensed Ferraris, Porsches, Camaros, or trucks.';
    } else {
      tier = 'PASS';
      title = 'Modern Loose Mainline (Plastic Wheels)';
      baseLow = 1; baseHigh = 3;
      reason = 'Modern Malaysia/Thailand plastic-wheel mainline. Unless it is a rare casting (e.g. VW Drag Bus, early Ferrari, Skyline, or error), loose value is typically $1–$3.';
    }

    const low = Math.max(1, Math.round(baseLow * wearMult));
    const high = Math.max(low, Math.round(baseHigh * wearMult));
    if (high < 6 && tier === 'GRAB') tier = 'PASS';
    return { tier, title, low, high, reason };
  }

  function renderSpotter() {
    document.querySelectorAll('[data-spotter-group]').forEach(group => {
      const key = group.dataset.spotterGroup;
      group.querySelectorAll('.spotter-opt').forEach(btn => btn.classList.toggle('selected', state.spotter[key] === btn.dataset.val));
    });

    const res = evaluateLooseSpotter();
    const cardClass = res.tier === 'JACKPOT' ? 'verdict-jackpot' : res.tier === 'GRAB' ? 'verdict-grab' : 'verdict-pass';
    const badgeClass = res.tier === 'JACKPOT' ? 'badge-jackpot' : res.tier === 'GRAB' ? 'badge-grab' : 'badge-pass';
    const verdictText = res.tier === 'JACKPOT' ? 'JACKPOT — HIGH VALUE' : res.tier === 'GRAB' ? 'WORTH GRABBING' : 'LOW / COMMON VALUE';

    el('spotter-result').innerHTML = `
      <div class="verdict-card ${cardClass} stack-sm">
        <div class="row-between">
          <div>
            <span class="badge ${badgeClass}">${verdictText}</span>
            <div class="font-bold" style="font-size: 16px; margin-top: 6px;">${escapeHtml(res.title)}</div>
          </div>
          <div style="text-align: right;">
            <div class="text-xs muted">Est. Loose Range</div>
            <div class="verdict-price mono" style="font-size: 24px;">$${res.low}–$${res.high}</div>
          </div>
        </div>
        <div class="text-xs muted">${escapeHtml(res.reason)}</div>
        <div style="padding-top: 4px;">
          <button id="spotter-save-btn" type="button" class="btn btn-sm btn-primary">+ Save Loose Estimate to Haul</button>
        </div>
      </div>`;

    el('spotter-save-btn').addEventListener('click', () => {
      addToHaul({ id: 'spot-' + Date.now(), name: res.title, year: 1970, code: 'LOOSE', series: 'Loose Base Decoder', category: res.tier === 'JACKPOT' ? 'REDLINE' : 'VINTAGE', tier: res.tier, retail: state.settings.defaultRetail || 1.25 }, res.low, res.high, 'Loose');
      const btn = el('spotter-save-btn');
      btn.textContent = 'Saved to Haul ✓';
      btn.disabled = true;
    });
  }

  // ============================================================
  // 12. PRICE GUIDE / DATABASE
  // ============================================================
  const DB_FILTERS = [
    { key: 'ALL', label: 'All (84)' },
    { key: 'REDLINE', label: '1968–77 Redlines' },
    { key: 'VINTAGE', label: '77–99 Vintage' },
    { key: 'STH', label: '$TH Supers' },
    { key: 'CHASE', label: '0/5 Chases' },
    { key: 'TH', label: 'Regular TH' },
    { key: 'RLC', label: 'RLC' },
    { key: 'EXCLUSIVE', label: 'ZAMAC / Red' },
    { key: 'MAINLINE', label: 'Mainlines' }
  ];

  el('db-search-input').addEventListener('input', (e) => { state.dbQuery = e.target.value.trim().toLowerCase(); renderDatabase(); });
  el('db-sort-select').addEventListener('change', (e) => { state.dbSort = e.target.value; renderDatabase(); });

  function renderDatabase() {
    el('db-count-pill').textContent = String(CARS_DB.length);
    const pillsEl = el('db-filter-pills');
    pillsEl.innerHTML = DB_FILTERS.map(f => `<button type="button" data-cat="${f.key}" class="filter-pill ${state.dbCategory === f.key ? 'active' : ''}">${f.key === 'ALL' ? `All (${CARS_DB.length})` : f.label}</button>`).join('');
    pillsEl.querySelectorAll('.filter-pill').forEach(btn => btn.addEventListener('click', () => { state.dbCategory = btn.dataset.cat; renderDatabase(); }));

    const list = CARS_DB.filter(c => {
      if (state.dbCategory !== 'ALL' && c.category !== state.dbCategory) return false;
      if (!state.dbQuery) return true;
      return `${c.name} ${c.code} ${c.baseStamp || ''} ${c.series} ${c.year} ${c.category}`.toLowerCase().includes(state.dbQuery);
    }).sort((a, b) => {
      if (state.dbSort === 'loose-desc') return b.looseHigh - a.looseHigh;
      if (state.dbSort === 'value-desc') return b.cardedHigh - a.cardedHigh;
      if (state.dbSort === 'year-asc') return a.year - b.year;
      if (state.dbSort === 'year-desc') return b.year - a.year;
      return a.name.localeCompare(b.name);
    });

    const listEl = el('db-list');
    if (list.length === 0) {
      listEl.innerHTML = `<div class="text-xs muted" style="text-align: center; padding: 28px 12px;">No cars match your search.</div>`;
      return;
    }

    listEl.innerHTML = list.map(car => {
      const bc = car.tier === 'JACKPOT' ? 'badge-jackpot' : car.tier === 'GRAB' ? 'badge-grab' : 'badge-pass';
      return `
        <button type="button" data-db-id="${car.id}" class="db-row">
          <div class="row min-w-0" style="gap: 10px;">
            ${renderCarSvg(car, false)}
            <div class="min-w-0">
              <div class="font-bold text-sm truncate">${escapeHtml(car.name)}</div>
              <div class="text-xs muted truncate">${escapeHtml(car.series)} · <span class="mono">${car.year}</span></div>
            </div>
          </div>
          <div style="text-align: right; flex-shrink: 0;">
            <div class="font-bold mono text-sm">$${car.looseLow}–$${car.looseHigh}</div>
            <div class="text-xs muted mono">Loose · <span class="badge badge-sq ${bc}">${car.category}</span></div>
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
  // 13. HAUL TRACKER
  // ============================================================
  function addToHaul(car, low, high, conditionLabel) {
    const paid = Number(state.settings.defaultRetail) || 1.25;
    state.haul.unshift({
      uid: Date.now() + '-' + Math.random().toString(36).slice(2, 6),
      name: car.name, code: car.code, category: car.category, tier: car.tier,
      condition: conditionLabel || 'Loose',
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
      listEl.innerHTML = `<div style="text-align: center; padding: 32px 12px;"><div class="font-bold">Your haul is empty</div><div class="text-xs muted" style="margin-top: 4px;">Scan a loose or carded Hot Wheels car and save it here to track total value &amp; profit.</div></div>`;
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
            <div class="text-xs muted" style="margin-top: 2px;">${escapeHtml(item.condition)} · ${escapeHtml(item.addedAt)}</div>
          </div>
          <div class="row" style="flex-shrink: 0;">
            <label class="text-xs muted row" style="gap: 4px;">
              $
              <input type="number" step="0.25" min="0" value="${Number(item.paid).toFixed(2)}" data-paid-uid="${item.uid}" class="haul-paid-input input mono" style="width: 68px; padding: 5px 6px; font-size: 12px;" />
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
  // 14. SETTINGS MODAL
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
  // 15. BOOTSTRAP
  // ============================================================
  applyTheme();
  updateModeBadge();
  el('db-count-pill').textContent = String(CARS_DB.length);
  setScanMode('loose');
  updateHaulSummary();
  setActiveTab('scan');
})();
