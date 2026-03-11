import { useState, useEffect, useCallback, useRef } from "react";

const ITEMS = [
  // ── LEVEL 0 STARTERS ──
  { id: 0,  name: "Overpriced Pencil",          emoji: "✏️",  buyPrice: 5,       baseValue: 15,      level: 0,   heatMult: 0.1,  desc: "It's a pencil. You're desperate." },
  { id: 21, name: "Knockoff Sunscreen",          emoji: "🧴",  buyPrice: 8,       baseValue: 22,      level: 0,   heatMult: 0.15, desc: "Mostly water. Smells like coconut." },
  { id: 22, name: "Fake Fidget Spinner",         emoji: "🌀",  buyPrice: 6,       baseValue: 18,      level: 0,   heatMult: 0.1,  desc: "Spins for about 4 seconds." },
  // ── LEVELS 1–10 ──
  { id: 30, name: "Bootleg Vape Pen",            emoji: "💨",  buyPrice: 12,      baseValue: 35,      level: 2,   heatMult: 0.2,  desc: "Tastes like blueberry and regret." },
  { id: 31, name: "Fake Designer Socks",         emoji: "🧦",  buyPrice: 7,       baseValue: 20,      level: 2,   heatMult: 0.06, desc: "Gucci logo slightly smudged." },
  { id: 32, name: "Counterfeit Lego Set",        emoji: "🧱",  buyPrice: 18,      baseValue: 55,      level: 3,   heatMult: 0.12, desc: "Blocks don't quite connect. Close enough." },
  { id: 23, name: "Bootleg Candy",               emoji: "🍬",  buyPrice: 4,       baseValue: 12,      level: 3,   heatMult: 0.08, desc: "Tastes like sugar and regret." },
  { id: 33, name: "Fake Protein Powder",         emoji: "💪",  buyPrice: 22,      baseValue: 68,      level: 4,   heatMult: 0.15, desc: "Mostly flour. Don't tell the gym bros." },
  { id: 24, name: "Fake Friendship Bracelet",    emoji: "🪢",  buyPrice: 3,       baseValue: 10,      level: 4,   heatMult: 0.05, desc: "Handmade. By a machine." },
  { id: 34, name: "Knockoff Beats Headphones",   emoji: "🎵",  buyPrice: 55,      baseValue: 110,     level: 5,   heatMult: 0.7,  desc: "Bass hits different. As in, it doesn't hit at all." },
  { id: 35, name: "Fake Polaroid Camera",        emoji: "📷",  buyPrice: 48,      baseValue: 95,      level: 5,   heatMult: 0.5,  desc: "Prints photos. Sometimes. Mostly just jams." },
  { id: 36, name: "Bootleg Cologne",             emoji: "🌸",  buyPrice: 35,      baseValue: 85,      level: 6,   heatMult: 0.4,  desc: "Smells like Dior for about 10 minutes." },
  { id: 25, name: "Knockoff AirPods",            emoji: "🎧",  buyPrice: 95,      baseValue: 185,     level: 6,   heatMult: 0.9,  desc: "One ear is louder than the other." },
  { id: 37, name: "Fake Stanley Cup",            emoji: "🥤",  buyPrice: 28,      baseValue: 72,      level: 7,   heatMult: 0.3,  desc: "Leaks slightly. Very slightly." },
  { id: 26, name: "Fake Nike Hoodie",            emoji: "🧥",  buyPrice: 75,      baseValue: 150,     level: 7,   heatMult: 0.85, desc: "Tick is slightly crooked." },
  { id: 38, name: "Replica Adidas Tracksuit",    emoji: "🏃",  buyPrice: 88,      baseValue: 175,     level: 8,   heatMult: 0.8,  desc: "Three stripes, four if you look closely." },
  { id: 3,  name: "Fake Air Jordans",            emoji: "👟",  buyPrice: 140,     baseValue: 240,     level: 9,   heatMult: 1.0,  desc: "Swoosh looks a bit... off." },
  { id: 39, name: "Fake North Face Jacket",      emoji: "🧊",  buyPrice: 110,     baseValue: 210,     level: 10,  heatMult: 0.9,  desc: "Not waterproof. Very much not waterproof." },
  // ── LEVELS 11–20 ──
  { id: 4,  name: "Bootleg Perfume",             emoji: "🫧",  buyPrice: 350,     baseValue: 620,     level: 11,  heatMult: 0.8,  desc: "Smells like the original. Mostly." },
  { id: 40, name: "Knockoff Apple Watch",        emoji: "⌚",  buyPrice: 165,     baseValue: 310,     level: 11,  heatMult: 1.1,  desc: "Tells time. That's about it." },
  { id: 1,  name: "Fake Rolex",                  emoji: "🕐",  buyPrice: 220,     baseValue: 420,     level: 12,  heatMult: 1.2,  desc: "Chinese knockoff, decent strap." },
  { id: 41, name: "Fake Supreme Backpack",       emoji: "🎒",  buyPrice: 195,     baseValue: 370,     level: 13,  heatMult: 1.0,  desc: "Box logo is upside down. Nobody will notice." },
  { id: 2,  name: "Knockoff Gucci Bag",          emoji: "👜",  buyPrice: 310,     baseValue: 560,     level: 14,  heatMult: 1.3,  desc: "Almost real. Almost." },
  { id: 42, name: "Bootleg Whiskey",             emoji: "🥃",  buyPrice: 240,     baseValue: 440,     level: 15,  heatMult: 0.85, desc: "Origin: unknown. Taste: questionable." },
  { id: 6,  name: "Fake iPhone Box",             emoji: "📱",  buyPrice: 280,     baseValue: 490,     level: 16,  heatMult: 0.7,  desc: "Box only. Buyer beware." },
  { id: 43, name: "Fake Moncler Puffer",         emoji: "🪶",  buyPrice: 380,     baseValue: 700,     level: 17,  heatMult: 1.2,  desc: "Feathers fall out in strong wind." },
  { id: 5,  name: "Replica Chanel",              emoji: "💍",  buyPrice: 800,     baseValue: 1400,    level: 18,  heatMult: 1.5,  desc: "High risk, high reward." },
  { id: 44, name: "Replica Off-White Belt",      emoji: "🔖",  buyPrice: 290,     baseValue: 530,     level: 19,  heatMult: 1.1,  desc: "Zip tie included. Authenticity not included." },
  { id: 8,  name: "Knockoff Ray-Bans",           emoji: "🕶️",  buyPrice: 420,     baseValue: 740,     level: 20,  heatMult: 0.9,  desc: "UV protection: unknown." },
  // ── LEVELS 21–35 ──
  { id: 45, name: "Fake Dior Saddle Bag",        emoji: "👝",  buyPrice: 520,     baseValue: 950,     level: 21,  heatMult: 1.4,  desc: "Stitching unravels after week two." },
  { id: 7,  name: "Fake Yeezy",                  emoji: "👠",  buyPrice: 680,     baseValue: 1200,    level: 23,  heatMult: 1.1,  desc: "Kanye won't notice." },
  { id: 9,  name: "Fake Louis Vuitton Wallet",   emoji: "💼",  buyPrice: 760,     baseValue: 1350,    level: 25,  heatMult: 1.3,  desc: "Monogram is slightly tilted." },
  { id: 46, name: "Counterfeit Rolex Daytona",   emoji: "🕰️",  buyPrice: 890,     baseValue: 1600,    level: 27,  heatMult: 1.7,  desc: "Even the fake serial number is wrong." },
  { id: 10, name: "Bootleg Supreme Hoodie",      emoji: "👕",  buyPrice: 1100,    baseValue: 1950,    level: 29,  heatMult: 1.0,  desc: "Box logo... box logo-ish." },
  { id: 47, name: "Fake Prada Sunglasses",       emoji: "🕶️",  buyPrice: 640,     baseValue: 1150,    level: 31,  heatMult: 1.3,  desc: "Lenses pop out in direct sunlight." },
  { id: 11, name: "Fake Diamond Ring",           emoji: "💎",  buyPrice: 1800,    baseValue: 3200,    level: 33,  heatMult: 1.8,  desc: "Cubic zirconia never looked better." },
  { id: 48, name: "Replica Omega Seamaster",     emoji: "⏱️",  buyPrice: 1600,    baseValue: 2900,    level: 35,  heatMult: 1.6,  desc: "Not waterproof. Do not submerge. At all." },
  // ── LEVELS 36–55 ──
  { id: 14, name: "Knockoff Hermès Scarf",       emoji: "🧣",  buyPrice: 950,     baseValue: 1700,    level: 37,  heatMult: 1.1,  desc: "Silk-ish." },
  { id: 49, name: "Fake Bvlgari Necklace",       emoji: "📿",  buyPrice: 2200,    baseValue: 3900,    level: 39,  heatMult: 1.8,  desc: "Gold plated. The plate is very thin." },
  { id: 13, name: "Fake Balenciaga Sneakers",    emoji: "🥿",  buyPrice: 2800,    baseValue: 5000,    level: 41,  heatMult: 1.6,  desc: "Triple S? More like Triple Fake." },
  { id: 16, name: "Replica Versace Belt",        emoji: "🔗",  buyPrice: 1900,    baseValue: 3400,    level: 43,  heatMult: 1.2,  desc: "Medusa looks a little sleepy." },
  { id: 50, name: "Bootleg Pokémon Cards",       emoji: "🃏",  buyPrice: 780,     baseValue: 1400,    level: 45,  heatMult: 0.9,  desc: "Charizard has 5 fingers." },
  { id: 51, name: "Fake Givenchy Clutch",        emoji: "👛",  buyPrice: 3400,    baseValue: 6100,    level: 47,  heatMult: 1.7,  desc: "Zipper snags after the third use." },
  { id: 12, name: "Replica Patek Philippe",      emoji: "🕰️",  buyPrice: 4500,    baseValue: 8000,    level: 49,  heatMult: 2.0,  desc: "Only gains 3 minutes a day." },
  { id: 52, name: "Counterfeit Trading Cards",   emoji: "🎴",  buyPrice: 1200,    baseValue: 2200,    level: 51,  heatMult: 1.0,  desc: "PSA 10. They don't know it's printed yesterday." },
  { id: 15, name: "Fake Cartier Bracelet",       emoji: "📿",  buyPrice: 5500,    baseValue: 9800,    level: 53,  heatMult: 1.9,  desc: "Love it. (Don't tell Cartier.)" },
  { id: 17, name: "Fake Lamborghini Merch",      emoji: "🐂",  buyPrice: 3200,    baseValue: 5800,    level: 55,  heatMult: 1.4,  desc: "Raging bull, raging profit." },
  // ── LEVELS 56–75 ──
  { id: 19, name: "Replica Audemars Piguet",     emoji: "⏱️",  buyPrice: 9500,    baseValue: 17000,   level: 57,  heatMult: 2.3,  desc: "Royal Oak knockoff, royal profit." },
  { id: 53, name: "Fake Rolex Submariner",       emoji: "🌊",  buyPrice: 11000,   baseValue: 20000,   level: 59,  heatMult: 2.2,  desc: "Water-resistant to 0 meters." },
  { id: 54, name: "Replica Dior Saddle (Croc)",  emoji: "🐊",  buyPrice: 7800,    baseValue: 14000,   level: 61,  heatMult: 2.0,  desc: "Croc pattern is just embossed plastic." },
  { id: 55, name: "Fake Bottega Veneta Pouch",   emoji: "🪣",  buyPrice: 6500,    baseValue: 11500,   level: 63,  heatMult: 1.8,  desc: "Woven leather pattern, unwoven reality." },
  { id: 56, name: "Counterfeit Chanel No. 5",    emoji: "🌹",  buyPrice: 4800,    baseValue: 8600,    level: 65,  heatMult: 1.6,  desc: "Smells like Chanel. For 4 hours." },
  { id: 57, name: "Fake Rolex Day-Date",         emoji: "📅",  buyPrice: 14000,   baseValue: 25000,   level: 67,  heatMult: 2.4,  desc: "The President's watch. For scammers." },
  { id: 58, name: "Replica Van Cleef Bracelet",  emoji: "🍀",  buyPrice: 8500,    baseValue: 15200,   level: 69,  heatMult: 2.1,  desc: "Four-leaf clover motif. Luck sold separately." },
  { id: 59, name: "Fake Goyard Tote",            emoji: "🛍️",  buyPrice: 12500,   baseValue: 22000,   level: 71,  heatMult: 2.2,  desc: "Pattern is just slightly off. Nobody reads Goyard." },
  { id: 60, name: "Replica Richard Mille",       emoji: "🏎️",  buyPrice: 22000,   baseValue: 39000,   level: 73,  heatMult: 2.7,  desc: "Costs $22k. Real ones cost $250k. Nobody knows." },
  // ── LEVELS 76–95 ──
  { id: 18, name: "Fake Birkin Bag",             emoji: "👛",  buyPrice: 28000,   baseValue: 50000,   level: 76,  heatMult: 2.8,  desc: "The crown jewel of the hustle." },
  { id: 61, name: "Fake Rolex Daytona (Gold)",   emoji: "🥇",  buyPrice: 35000,   baseValue: 62000,   level: 78,  heatMult: 2.9,  desc: "18k gold plate. On a $30 movement." },
  { id: 62, name: "Replica Chopard Watch",       emoji: "💫",  buyPrice: 19000,   baseValue: 34000,   level: 80,  heatMult: 2.5,  desc: "Happy diamonds. Sad authenticity." },
  { id: 63, name: "Fake Hermès Kelly Bag",       emoji: "🎀",  buyPrice: 42000,   baseValue: 75000,   level: 82,  heatMult: 3.0,  desc: "Grace Kelly would not approve." },
  { id: 64, name: "Replica Breguet Classique",   emoji: "🔮",  buyPrice: 30000,   baseValue: 54000,   level: 84,  heatMult: 2.6,  desc: "Napoleon's watch. Or so you say." },
  { id: 65, name: "Fake Lamborghini Parts",      emoji: "🔧",  buyPrice: 55000,   baseValue: 98000,   level: 86,  heatMult: 3.2,  desc: "Fit nothing. Bought by Lambo fans anyway." },
  { id: 66, name: "Counterfeit Art Print",       emoji: "🎨",  buyPrice: 48000,   baseValue: 86000,   level: 88,  heatMult: 2.8,  desc: "'Authentic' Basquiat. Off a printer in Shanghai." },
  { id: 67, name: "Replica Graff Diamond Set",   emoji: "💠",  buyPrice: 68000,   baseValue: 120000,  level: 90,  heatMult: 3.3,  desc: "Cubic zirconia. Very expensive cubic zirconia." },
  { id: 68, name: "Fake Patek Grandmaster Chime",emoji: "🎵",  buyPrice: 85000,   baseValue: 150000,  level: 92,  heatMult: 3.5,  desc: "The most complicated fake watch ever made." },
  { id: 69, name: "Replica Royal Jewels",        emoji: "👸",  buyPrice: 120000,  baseValue: 210000,  level: 94,  heatMult: 3.8,  desc: "Not quite crown jewels. Crown jewel-adjacent." },
  // ── LEVELS 96–115 ──
  { id: 70, name: "Fake Banksy Original",        emoji: "🐀",  buyPrice: 95000,   baseValue: 170000,  level: 96,  heatMult: 3.2,  desc: "'Authenticated' by a guy named Steve." },
  { id: 71, name: "Replica Stradivarius",        emoji: "🎻",  buyPrice: 180000,  baseValue: 320000,  level: 98,  heatMult: 4.0,  desc: "Sounds almost like a violin." },
  { id: 72, name: "Fake McLaren Parts Kit",      emoji: "🏁",  buyPrice: 145000,  baseValue: 260000,  level: 100, heatMult: 3.6,  desc: "Sourced from a factory that makes shopping carts." },
  { id: 73, name: "Counterfeit Swiss Movement",  emoji: "⚙️",  buyPrice: 220000,  baseValue: 390000,  level: 103, heatMult: 4.2,  desc: "Movements from Shenzhen, address says Geneva." },
  { id: 74, name: "Fake Rare Whisky Collection", emoji: "🍾",  buyPrice: 160000,  baseValue: 285000,  level: 106, heatMult: 3.5,  desc: "1926 Macallan. Bottled 2023." },
  { id: 75, name: "Replica Fabergé Egg",         emoji: "🥚",  buyPrice: 290000,  baseValue: 520000,  level: 109, heatMult: 4.5,  desc: "Tsar-quality fakery. Almost." },
  { id: 76, name: "Fake Olympic Gold Medal",     emoji: "🥇",  buyPrice: 350000,  baseValue: 620000,  level: 112, heatMult: 4.3,  desc: "Brass core. 6g gold plate. Convincing." },
  // ── LEVELS 116–130 ──
  { id: 77, name: "Replica Picasso Sketch",      emoji: "🖼️",  buyPrice: 450000,  baseValue: 800000,  level: 116, heatMult: 4.8,  desc: "Five lines on a napkin. 'Authenticated'." },
  { id: 78, name: "Fake Space Mission Patch",    emoji: "🚀",  buyPrice: 320000,  baseValue: 575000,  level: 119, heatMult: 4.0,  desc: "NASA doesn't sell patches. You do." },
  { id: 79, name: "Counterfeit Central Bank Note",emoji: "💵", buyPrice: 500000,  baseValue: 890000,  level: 122, heatMult: 5.5,  desc: "High quality. Very high quality. Very illegal." },
  { id: 80, name: "Replica Crown Jewel Shard",   emoji: "👑",  buyPrice: 680000,  baseValue: 1200000, level: 125, heatMult: 5.0,  desc: "'Genuine fragment'. Sourced from eBay." },
  { id: 81, name: "Fake Meteorite Fragment",     emoji: "🌠",  buyPrice: 750000,  baseValue: 1350000, level: 128, heatMult: 4.8,  desc: "Passed all tests. The tests were also fake." },
  // ── LEVELS 131–150 (ENDGAME) ──
  { id: 82, name: "Replica Magna Carta Page",    emoji: "📜",  buyPrice: 1000000, baseValue: 1800000, level: 131, heatMult: 5.5,  desc: "Aged paper, aged ink. Aged in a microwave." },
  { id: 83, name: "Fake Da Vinci Sketch",        emoji: "✍️",  buyPrice: 1500000, baseValue: 2700000, level: 135, heatMult: 6.0,  desc: "Left-handed mirror writing included. For authenticity." },
  { id: 84, name: "Counterfeit Hope Diamond",    emoji: "🔷",  buyPrice: 2000000, baseValue: 3600000, level: 140, heatMult: 6.5,  desc: "Blue zirconia. Still cursed, probably." },
  { id: 85, name: "Replica Mona Lisa",           emoji: "👩",  buyPrice: 2800000, baseValue: 5000000, level: 145, heatMult: 7.0,  desc: "She still smiles. For a different reason now." },
  { id: 86, name: "The Ultimate Fake",           emoji: "🌌",  buyPrice: 5000000, baseValue: 9000000, level: 150, heatMult: 8.0,  desc: "Nobody knows what this is. That's the point." },
];

const WORKERS = [
  { id: 1, name: "Cousin Vinny",       emoji: "🧔",  cost: 3500,    passiveIncome: 25,   heatReduction: 0,    desc: "Handles small stuff. Chatty but reliable." },
  { id: 2, name: "Sketchy Steve",      emoji: "🕵️",  cost: 9000,    passiveIncome: 50,   heatReduction: 0.25, desc: "Moves product fast. Too fast sometimes." },
  { id: 3, name: "The Accountant",     emoji: "🧮",  cost: 20000,   passiveIncome: 45,   heatReduction: 0.5,  desc: "Keeps the books clean. Worth every penny." },
  { id: 4, name: "Maria from Market",  emoji: "👩‍🦱", cost: 45000,   passiveIncome: 165,  heatReduction: 1,    desc: "Knows everyone. Sells to everyone." },
  { id: 5, name: "Big Mike",           emoji: "💪",  cost: 90000,   passiveIncome: 300,  heatReduction: 1.5,  desc: "Intimidates buyers into not complaining." },
  { id: 6, name: "The Lawyer",         emoji: "⚖️",  cost: 200000,  passiveIncome: 0,    heatReduction: 2.5,  desc: "Doesn't sell. Keeps you out of jail." },
  { id: 7, name: "Hacker Kid",         emoji: "💻",  cost: 500000,  passiveIncome: 600,  heatReduction: 5,    desc: "Runs an automated drop-shipping ring." },
  { id: 8, name: "The Fixer",          emoji: "🔧",  cost: 1500000, passiveIncome: 1200, heatReduction: 8,    desc: "Makes problems disappear. Professionally." },
  { id: 9, name: "Shadow Network",     emoji: "🌐",  cost: 5000000, passiveIncome: 3000, heatReduction: 15,   desc: "A web of operatives. Untraceable." },
];

const THEMES = [
  { id: "default",    name: "Basic HTML",         emoji: "📄",  cost: 0,       trustBonus: 0,  priceBonus: 1.0,  desc: "Looks like it was made in 2003." },
  { id: "dark",       name: "Dark Mode",           emoji: "🌑",  cost: 150,     trustBonus: 0,  priceBonus: 1.1,  desc: "Mysterious. Slightly less embarrassing." },
  { id: "luxury",     name: "Luxury Store",        emoji: "💎",  cost: 800,     trustBonus: 0,  priceBonus: 1.3,  desc: "Gold trim, serif fonts. Looks legit." },
  { id: "premium",    name: "Premium Brand",       emoji: "🏆",  cost: 3500,    trustBonus: 1,  priceBonus: 1.6,  desc: "Customers actually believe you." },
  { id: "elite",      name: "Elite Boutique",      emoji: "👑",  cost: 15000,   trustBonus: 2,  priceBonus: 2.0,  desc: "Indistinguishable from the real thing." },
  { id: "darkweb",    name: "Dark Web Portal",     emoji: "🕸️",  cost: 80000,   trustBonus: 3,  priceBonus: 2.4,  desc: "Hidden market aesthetic. For serious buyers only." },
  { id: "offshore",   name: "Offshore Marketplace",emoji: "🌊",  cost: 350000,  trustBonus: 4,  priceBonus: 2.8,  desc: "Registered in the Caymans. Untouchable." },
  { id: "cartel",     name: "Cartel Storefront",   emoji: "💀",  cost: 1200000, trustBonus: 5,  priceBonus: 3.2,  desc: "They don't question the prices here." },
  { id: "ghost",      name: "Ghost Protocol",      emoji: "👻",  cost: 5000000, trustBonus: 8,  priceBonus: 4.0,  desc: "Untraceable. Undetectable. Unbeatable." },
];

const FEATURES = [
  { id: "logo",         name: "Custom Logo",              emoji: "🎨",  cost: 800,       trustBonus: 0,  priceBonus: 1.05, desc: "A real logo. Well, a fake real logo." },
  { id: "ssl",          name: "SSL Certificate",          emoji: "🔒",  cost: 2000,      trustBonus: 0,  priceBonus: 1.08, desc: "That little padlock. Very reassuring." },
  { id: "reviews",      name: "Fake Reviews",             emoji: "⭐",  cost: 5000,      trustBonus: 0,  priceBonus: 1.1,  desc: "500 five-star reviews. All fake." },
  { id: "livechat",     name: "Fake Live Chat",           emoji: "💬",  cost: 12000,     trustBonus: 0,  priceBonus: 1.12, desc: "Automated bot. Convincingly human." },
  { id: "guarantee",    name: "Money-Back Guarantee",     emoji: "🛡️",  cost: 25000,     trustBonus: 0,  priceBonus: 1.15, desc: "A guarantee you'll never honour." },
  { id: "photos",       name: "Pro Product Photos",       emoji: "📸",  cost: 60000,     trustBonus: 0,  priceBonus: 1.2,  desc: "Real photos of real products. Misleading." },
  { id: "newsletter",   name: "Email Newsletter",         emoji: "📧",  cost: 150000,    trustBonus: 1,  priceBonus: 1.1,  desc: "Spam 10,000 suckers a week." },
  { id: "app",          name: "Mobile App",               emoji: "📲",  cost: 400000,    trustBonus: 2,  priceBonus: 1.25, desc: "Nothing says legit like an app." },
  { id: "vip",          name: "VIP Members Club",         emoji: "🎩",  cost: 1200000,   trustBonus: 2,  priceBonus: 1.3,  desc: "Exclusive membership. They feel special." },
  { id: "escrow",       name: "Fake Escrow Service",      emoji: "🏦",  cost: 4000000,   trustBonus: 3,  priceBonus: 1.4,  desc: "'Protected' payments. Protection racket." },
  { id: "cert",         name: "Authenticity Certificate", emoji: "📜",  cost: 15000000,  trustBonus: 4,  priceBonus: 1.5,  desc: "Hand-signed by 'Dr. Authentication'." },
  { id: "ai",           name: "AI Personalization",       emoji: "🤖",  cost: 60000000,  trustBonus: 5,  priceBonus: 1.6,  desc: "Recommends fake items with frightening accuracy." },
];

const ADS = [
  { id: "google",      name: "Google Ads",          emoji: "🔍",  cost: 8000,       trafficBonus: 15,   heatGain: 3,   desc: "Targets suckers searching for deals." },
  { id: "social",      name: "Social Media Ads",    emoji: "📱",  cost: 25000,      trafficBonus: 25,   heatGain: 5,   desc: "Instagram & TikTok. Goes viral sometimes." },
  { id: "influencer",  name: "Influencer Deal",     emoji: "🌟",  cost: 90000,      trafficBonus: 60,   heatGain: 8,   desc: "Paid a 'celebrity' to hold your bag." },
  { id: "tv",          name: "TV Commercial",       emoji: "📺",  cost: 350000,     trafficBonus: 150,  heatGain: 15,  desc: "Late night spot. Surprisingly effective." },
  { id: "billboard",   name: "Billboard",           emoji: "🪧",  cost: 900000,     trafficBonus: 300,  heatGain: 20,  desc: "Times Square? No. A roundabout in Ohio." },
  { id: "podcast",     name: "Podcast Sponsorship", emoji: "🎙️",  cost: 2500000,    trafficBonus: 500,  heatGain: 25,  desc: "Use code SCAM for 15% off your first fraud." },
  { id: "darkweb_ad",  name: "Dark Web Listings",   emoji: "🕸️",  cost: 8000000,    trafficBonus: 1200, heatGain: 40,  desc: "Reach buyers who don't ask questions." },
  { id: "bot_traffic", name: "Bot Traffic Farm",    emoji: "🤖",  cost: 25000000,   trafficBonus: 3000, heatGain: 60,  desc: "Fake it till you make it. Mostly fake." },
];

const RAM_TIERS = [
  { id:"3gb",   label:"3 GB",   slots:3,   cost:0,        desc:"Default hosting. 3 listings max.",         flavor:"Runs on a Raspberry Pi in someone's closet." },
  { id:"8gb",   label:"8 GB",   slots:8,   cost:2000,     desc:"Decent shared hosting. 8 listings.",        flavor:"Your ISP is suspicious but not alarmed." },
  { id:"16gb",  label:"16 GB",  slots:16,  cost:10000,    desc:"VPS upgrade. 16 listings.",                 flavor:"You told your mum it's for gaming." },
  { id:"32gb",  label:"32 GB",  slots:32,  cost:40000,    desc:"Dedicated server. 32 listings.",            flavor:"Rack-mounted in a data centre somewhere cold." },
  { id:"64gb",  label:"64 GB",  slots:64,  cost:150000,   desc:"High-performance hosting. 64 listings.",    flavor:"Your site loads in 0.2 seconds. Very professional." },
  { id:"128gb", label:"128 GB", slots:128, cost:600000,   desc:"Enterprise tier. 128 listings.",            flavor:"Three sysadmins monitor it 24/7. None of them know what you sell." },
  { id:"256gb", label:"256 GB", slots:256, cost:2500000,  desc:"Datacenter grade. 256 listings.",           flavor:"You are the server farm now." },
  { id:"1tb",   label:"1 TB",   slots:512, cost:12000000, desc:"Terabyte cluster. 512 listings.",           flavor:"The NSA has a dedicated file on your server." },
  { id:"10tb",  label:"10 TB",  slots:999, cost:60000000, desc:"Unlimited scale. 999 listings. Max.",       flavor:"You don't own the servers. You are the servers." },
];

const BASES = [
  { id:"bedroom",    name:"Bedroom Floor",        emoji:"🛏️",  cost:0,           cap:5,    heatDecay:0,   passiveIncome:0,       levelReq:0,   desc:"Your childhood bedroom. 5 items max.",              flavor:"It smells like desperation and old socks." },
  { id:"garage",     name:"Mom's Garage",          emoji:"🚗",  cost:200,         cap:20,   heatDecay:0,   passiveIncome:0,       levelReq:4,   desc:"More space. Still embarrassing.",                   flavor:"She thinks you're 'working on a project'." },
  { id:"locker",     name:"Storage Locker",        emoji:"🔐",  cost:1200,        cap:50,   heatDecay:0,   passiveIncome:0,       levelReq:8,   desc:"Anonymous. Hard to trace.",                         flavor:"Unit 47B. Nobody asks questions here." },
  { id:"shopfront",  name:"Dodgy Shopfront",       emoji:"🏪",  cost:8000,        cap:120,  heatDecay:0.5, passiveIncome:80,      levelReq:15,  desc:"Real address. Looks legit. +$80/min.",              flavor:"'Premium Imports & Exports Ltd.' Very official." },
  { id:"warehouse",  name:"Warehouse",             emoji:"🏭",  cost:40000,       cap:250,  heatDecay:1,   passiveIncome:240,     levelReq:25,  desc:"Industrial district. No questions. +$240/min.",     flavor:"Loading dock 3. Cash only. No cameras." },
  { id:"mansion",    name:"Private Mansion",       emoji:"🏛️",  cost:200000,      cap:400,  heatDecay:3,   passiveIncome:600,     levelReq:40,  desc:"Gated community. +$600/min.",                       flavor:"HOA doesn't know what you do for a living. Yet." },
  { id:"bunker",     name:"Underground Bunker",    emoji:"🪖",  cost:750000,      cap:600,  heatDecay:5,   passiveIncome:1600,    levelReq:60,  desc:"Off the grid. Impenetrable. +$1.6k/min.",           flavor:"3 feet of concrete. FBI needs a warrant." },
  { id:"island",     name:"Private Island",        emoji:"🏝️",  cost:3000000,     cap:900,  heatDecay:10,  passiveIncome:4000,    levelReq:75,  desc:"No extradition. +$4k/min.",                         flavor:"International waters. Technically sovereign." },
  { id:"airport",    name:"Private Airport",       emoji:"✈️",  cost:10000000,    cap:1200, heatDecay:15,  passiveIncome:12000,   levelReq:85,  desc:"Ship anything anywhere. +$12k/min.",                flavor:"Customs? What customs? The runway is yours." },
  { id:"submarine",  name:"Stealth Submarine",     emoji:"🤿",  cost:40000000,    cap:1600, heatDecay:22,  passiveIncome:30000,   levelReq:100, desc:"Underwater operation. Undetectable. +$30k/min.",    flavor:"Surface only to resupply. And to flex." },
  { id:"spaceport",  name:"Private Spaceport",     emoji:"🚀",  cost:150000000,   cap:2000, heatDecay:35,  passiveIncome:80000,   levelReq:115, desc:"Orbit-level operation. Beyond law. +$80k/min.",     flavor:"Technically not in any country's jurisdiction." },
  { id:"moonbase",   name:"Lunar Base",            emoji:"🌕",  cost:500000000,   cap:2500, heatDecay:50,  passiveIncome:200000,  levelReq:130, desc:"The moon. You own the moon. +$200k/min.",           flavor:"Local ordinance: none. Heat decay: maximum." },
  { id:"darkside",   name:"Dark Side of the Moon", emoji:"🌑",  cost:2000000000,  cap:3000, heatDecay:100, passiveIncome:500000,  levelReq:145, desc:"Literally untouchable. Max storage. +$500k/min.",   flavor:"They can't extradite you if they can't find you." },
];

const SUPPLIERS = [
  { id:"cousin_parts", name:"Cousin's Parts Bin",   emoji:"🧰",  trustReq:20, levelReq:8,   discount:0.10, desc:"Your cousin knows a guy. 10% off everything.",                    flavor:"Smells like a van. Delivers like one too." },
  { id:"backstreet",   name:"Backstreet Boris",      emoji:"🚚",  trustReq:35, levelReq:14,  discount:0.20, desc:"Boris operates from a car park in the east. 20% bulk discount.",  flavor:"Cash only. Don't look him in the eyes." },
  { id:"shenzhen",     name:"Shenzhen Direct",       emoji:"🏭",  trustReq:50, levelReq:22,  discount:0.30, desc:"Straight from the source. 30% cheaper.",                          flavor:"Ships from 'Gift Shop LLC'. Customs never noticed. Yet." },
  { id:"silk_road",    name:"The Silk Connection",   emoji:"🌏",  trustReq:65, levelReq:35,  discount:0.40, desc:"Anonymous network of distributors. 40% off, bulk only.",          flavor:"Payment in crypto. Address changes weekly." },
  { id:"cartel",       name:"Cartel Surplus",        emoji:"💀",  trustReq:80, levelReq:50,  discount:0.55, desc:"55% off. Don't be late on payment.",                              flavor:"They know where you live. They're also your landlord." },
  { id:"shadow",       name:"Shadow Syndicate",      emoji:"🌑",  trustReq:90, levelReq:80,  discount:0.65, desc:"65% off. No name. No face. Just product.",                        flavor:"They contact you. You never contact them." },
  { id:"ghost_supply", name:"Ghost Supply Chain",    emoji:"👻",  trustReq:100,levelReq:120, discount:0.75, desc:"75% off everything. Nobody knows they exist.",                    flavor:"Invoices written in disappearing ink." },
];

const TEAM = [
  { id:"buyer1",  role:"buyer",  tier:1, name:"Petty Pete",      emoji:"🛍️",  cost:15000,   levelReq:10, salary:10,  intervalSec:45, qty:1,  desc:"Buys 1 random affordable item every 45s.",    flavor:"Always buying the cheapest thing he can find." },
  { id:"buyer2",  role:"buyer",  tier:2, name:"Bulk Barry",      emoji:"🧺",  cost:60000,   levelReq:20, salary:40,  intervalSec:60, qty:3,  desc:"Buys 3 items every minute.",                  flavor:"Has a trolley and no shame." },
  { id:"buyer3",  role:"buyer",  tier:3, name:"Wholesale Wang",  emoji:"📦",  cost:200000,  levelReq:35, salary:100, intervalSec:30, qty:5,  desc:"Buys 5 items every 30 seconds.",              flavor:"Practically lives at the supplier warehouse." },
  { id:"pricer1", role:"pricer", tier:1, name:"Bargain Bob",     emoji:"🏷️",  cost:20000,   levelReq:12, salary:15,  efficiency:0.6, desc:"Sets prices at 60% of sweet spot.",           flavor:"'Just move the product, boss.'" },
  { id:"pricer2", role:"pricer", tier:2, name:"Margin Mike",     emoji:"💹",  cost:75000,   levelReq:25, salary:50,  efficiency:0.85,desc:"Sets prices at 85% of sweet spot.",           flavor:"Has a spreadsheet. Takes it very seriously." },
  { id:"pricer3", role:"pricer", tier:3, name:"Professor Price", emoji:"🎓",  cost:250000,  levelReq:40, salary:120, efficiency:1.0, desc:"Sets prices at exact sweet spot.",            flavor:"PhD in Deceptive Commerce. Online, obviously." },
  { id:"lister1", role:"lister", tier:1, name:"Lazy Leon",       emoji:"😴",  cost:25000,   levelReq:15, salary:20,  intervalSec:90, qty:2,  desc:"Lists up to 2 items every 90 seconds.",       flavor:"He'll get to it eventually." },
  { id:"lister2", role:"lister", tier:2, name:"Speedy Sandra",   emoji:"⚡",  cost:90000,   levelReq:28, salary:60,  intervalSec:30, qty:5,  desc:"Lists up to 5 items every 30 seconds.",       flavor:"Types 200 WPM. All fingers." },
  { id:"lister3", role:"lister", tier:3, name:"The Algorithm",   emoji:"🤖",  cost:400000,  levelReq:45, salary:150, intervalSec:10, qty:10, desc:"Lists up to 10 items every 10 seconds.",      flavor:"Not human. You stopped asking questions." },
];

const SITE_NAMES = ["LuxeDeals","AuthenticFinds","PremiumOutlet","VIPDrops","ExclusiveMart","EliteGoods","TopFlips","RealStyleCo","SwagDrop","FlexStore"];

const TROPHIES = [
  { id:"first_sale",      name:"First Sale",           emoji:"🏅",  desc:"Your website makes its first sale." },
  { id:"broke_100",       name:"Triple Digits",         emoji:"💯",  desc:"Reach $100 cash." },
  { id:"broke_1000",      name:"Grand Hustle",          emoji:"💰",  desc:"Reach $1,000 cash." },
  { id:"broke_10000",     name:"Ten Large",             emoji:"🤑",  desc:"Reach $10,000 cash." },
  { id:"broke_100000",    name:"Six Figures",           emoji:"🏦",  desc:"Reach $100,000 cash." },
  { id:"broke_1m",        name:"The Million",           emoji:"🤯",  desc:"Reach $1,000,000 cash." },
  { id:"broke_10m",       name:"Ten Million",           emoji:"💸",  desc:"Reach $10,000,000 cash." },
  { id:"broke_1b",        name:"Billionaire Scammer",   emoji:"🌌",  desc:"Reach $1,000,000,000 cash." },
  { id:"sold_50",         name:"Bulk Dealer",           emoji:"📦",  desc:"Sell 50 items total." },
  { id:"sold_200",        name:"Wholesale King",        emoji:"👑",  desc:"Sell 200 items total." },
  { id:"sold_500",        name:"Volume Empire",         emoji:"📊",  desc:"Sell 500 items total." },
  { id:"sold_1000",       name:"Thousand Victims",      emoji:"💀",  desc:"Sell 1,000 items total." },
  { id:"sold_5000",       name:"Scam Industrial",       emoji:"🏭",  desc:"Sell 5,000 items total." },
  { id:"heat_90",         name:"Living Dangerously",    emoji:"🔥",  desc:"Survive with heat at 90+." },
  { id:"heat_survive",    name:"Untouchable",           emoji:"😎",  desc:"Survive max heat for 10 ticks." },
  { id:"busted_5",        name:"Repeat Offender",       emoji:"🚔",  desc:"Get busted 5 times." },
  { id:"hired_all",       name:"Full Crew",             emoji:"👥",  desc:"Hire all 9 crew members." },
  { id:"hired_first",     name:"First Employee",        emoji:"🤝",  desc:"Hire your first crew member." },
  { id:"level_10",        name:"Mid Hustler",           emoji:"⬆️",  desc:"Reach level 10." },
  { id:"level_30",        name:"Crime Boss",            emoji:"🎩",  desc:"Reach level 30." },
  { id:"level_50",        name:"Untouchable Legend",    emoji:"🌟",  desc:"Reach level 50." },
  { id:"level_100",       name:"Century Scammer",       emoji:"💯",  desc:"Reach level 100." },
  { id:"level_150",       name:"The Ghost",             emoji:"👻",  desc:"Reach the maximum level 150." },
  { id:"all_ads",         name:"Ad Empire",             emoji:"📺",  desc:"Run all 8 ad campaigns at once." },
  { id:"elite_site",      name:"Elite Boutique",        emoji:"🌐",  desc:"Upgrade to Elite Boutique theme." },
  { id:"ghost_theme",     name:"Ghost Protocol",        emoji:"👻",  desc:"Unlock the Ghost Protocol theme." },
  { id:"all_features",    name:"Full Package",          emoji:"🎁",  desc:"Unlock all 12 website features." },
  { id:"paid_fine",       name:"Cost of Business",      emoji:"💸",  desc:"Pay your first police fine." },
  { id:"inventory_100",   name:"Warehouse Boss",        emoji:"🏭",  desc:"Hold 100 items in inventory." },
  { id:"site_launched",   name:"We're Live!",           emoji:"🚀",  desc:"Launch your website." },
  { id:"max_traffic",     name:"Going Viral",           emoji:"📈",  desc:"Reach 1,000 total visitors." },
  { id:"traffic_10k",     name:"Influencer Status",     emoji:"📡",  desc:"Reach 10,000 total visitors." },
  { id:"trust_50",        name:"Trusted Dealer",        emoji:"🤜",  desc:"Reach 50 trust score." },
  { id:"trust_100",       name:"Untouchable Rep",       emoji:"💎",  desc:"Max out your trust score." },
  { id:"supplier_cartel", name:"Cartel Connect",        emoji:"💀",  desc:"Unlock the Cartel Surplus supplier." },
  { id:"supplier_ghost",  name:"Ghost Supply",          emoji:"👻",  desc:"Unlock the Ghost Supply Chain." },
  { id:"base_bunker",     name:"Going Underground",     emoji:"🪖",  desc:"Move into the underground bunker." },
  { id:"base_airport",    name:"Wheels Up",             emoji:"✈️",  desc:"Own a private airport." },
  { id:"base_moon",       name:"Moonwalker",            emoji:"🌕",  desc:"Establish a lunar base." },
  { id:"base_darkside",   name:"Dark Side",             emoji:"🌑",  desc:"Conquer the dark side of the moon." },
  { id:"hustle_10",       name:"Phone Scammer",         emoji:"📞",  desc:"Win 10 scam calls." },
  { id:"hustle_50",       name:"Professional Liar",     emoji:"🎭",  desc:"Win 50 scam calls." },
  { id:"hustle_earn_1k",  name:"Phone Millionaire",     emoji:"☎️",  desc:"Earn $1,000 total from hustle calls." },
  { id:"no_heat_sell_50", name:"Ghost Operation",       emoji:"👻",  desc:"Sell 50 items without ever being busted." },
  { id:"bought_ultimate", name:"The Ultimate Hustler",  emoji:"🌌",  desc:"Buy The Ultimate Fake." },
  // Drug Wars
  { id:"dw_first_win",    name:"Street Packager",       emoji:"📦",  desc:"Win your first Drug Wars race." },
  { id:"dw_10_wins",      name:"Assembly Line",         emoji:"🏭",  desc:"Win 10 Drug Wars races." },
  { id:"dw_50_wins",      name:"The Packager",          emoji:"🥇",  desc:"Win 50 Drug Wars races." },
  { id:"dw_streak_5",     name:"On a Roll",             emoji:"🔥",  desc:"Get a 5-race win streak." },
  { id:"dw_streak_10",    name:"Unbeatable",            emoji:"💥",  desc:"Get a 10-race win streak." },
  { id:"dw_respect_100",  name:"Known Name",            emoji:"🤙",  desc:"Reach 100 respect." },
  { id:"dw_respect_500",  name:"City Legend",           emoji:"🏙️",  desc:"Reach 500 respect." },
  { id:"dw_respect_1000", name:"Drug Lord",             emoji:"👑",  desc:"Max out respect at 1,000." },
  // Sales milestones
  { id:"sold_10000",      name:"Ten Thousand Mugs",     emoji:"😈",  desc:"Sell 10,000 items total." },
  { id:"sold_25000",      name:"Scam Dynasty",          emoji:"🏰",  desc:"Sell 25,000 items total." },
  // Cash milestones  
  { id:"broke_100m",      name:"Nine Figures",          emoji:"🤑",  desc:"Reach $100,000,000 cash." },
  { id:"broke_500m",      name:"Half a Billion",        emoji:"💎",  desc:"Reach $500,000,000 cash." },
  // Earned milestones (lifetime)
  { id:"earned_1m",       name:"Earned a Mil",          emoji:"📈",  desc:"Earn $1M lifetime (not just cash on hand)." },
  { id:"earned_100m",     name:"Serial Earner",         emoji:"📊",  desc:"Earn $100M lifetime." },
  { id:"earned_1b",       name:"Lifetime Criminal",     emoji:"🌌",  desc:"Earn $1B lifetime." },
  // Hustle
  { id:"hustle_100",      name:"The Voice",             emoji:"🎤",  desc:"Win 100 scam calls." },
  { id:"hustle_earn_10k", name:"Hustle Millionaire",    emoji:"💵",  desc:"Earn $10,000 total from hustle calls." },
  // Website
  { id:"site_score_50",   name:"Half Legit",            emoji:"🌐",  desc:"Reach a site score of 50." },
  { id:"all_ram",         name:"Server Farm",           emoji:"🖥️",  desc:"Upgrade to 10 TB RAM." },
  { id:"site_10k_sales",  name:"Online Empire",         emoji:"🛒",  desc:"Make 10,000 sales through the website." },
  // Visitors
  { id:"traffic_100k",    name:"Mass Market",           emoji:"📡",  desc:"Reach 100,000 total visitors." },
  { id:"traffic_1m",      name:"Going Global",          emoji:"🌍",  desc:"Reach 1,000,000 total visitors." },
  // Suppliers
  { id:"supplier_silk",   name:"Silk Road II",          emoji:"🌏",  desc:"Unlock The Silk Connection." },
  { id:"supplier_shadow", name:"Shadow Broker",         emoji:"🌑",  desc:"Unlock the Shadow Syndicate." },
  // Bases
  { id:"base_submarine",  name:"Going Deep",            emoji:"🤿",  desc:"Move into the stealth submarine." },
  { id:"base_spaceport",  name:"To Infinity",           emoji:"🚀",  desc:"Own a private spaceport." },
  // Heat & danger
  { id:"busted_1",        name:"First Offence",         emoji:"🚨",  desc:"Get busted for the first time." },
  { id:"busted_20",       name:"Career Criminal",       emoji:"⛓️",  desc:"Get busted 20 times." },
  { id:"heat_50_nocash",  name:"Broke and Hot",         emoji:"🥵",  desc:"Hit max heat with under $100 cash." },
  // Levels
  { id:"level_75",        name:"Three Quarters",        emoji:"🎯",  desc:"Reach level 75." },
  { id:"level_125",       name:"Almost There",          emoji:"⚡",  desc:"Reach level 125." },
  // Inventory
  { id:"inventory_500",   name:"Hoarder",               emoji:"📦",  desc:"Hold 500 items in inventory." },
  { id:"inventory_1000",  name:"Stockpile King",        emoji:"🏔️",  desc:"Hold 1,000 items in inventory." },
  // Team
  { id:"full_team",       name:"Dream Team",            emoji:"🤝",  desc:"Hire all 9 automation team members." },
  { id:"team_earn_1m",    name:"Passive Legend",        emoji:"💤",  desc:"Earn $1M total from team automation." },
  // Misc
  { id:"night_owl",       name:"24/7 Operation",        emoji:"🦉",  desc:"Make 500 sales in a single session." },
  { id:"priceless",       name:"The Gouger",            emoji:"💰",  desc:"Price any item at maximum 4× value." },
];

const XP_PER_LEVEL = (lvl) => lvl * 600;
const MAX_LEVEL = 150;

function formatMoney(n) {
  if (n >= 1000000000) return `$${(n/1000000000).toFixed(2)}B`;
  if (n >= 1000000) return `$${(n/1000000).toFixed(2)}M`;
  if (n >= 1000) return `$${(n/1000).toFixed(1)}k`;
  return `$${Math.abs(n) < 1 ? n.toFixed(2) : n.toFixed(0)}`;
}
function heatColor(h) {
  if (h < 30) return "#22c55e"; if (h < 60) return "#f59e0b";
  if (h < 85) return "#f97316"; return "#ef4444";
}
function heatLabel(h) {
  if (h < 20) return "🟢 Ice Cold"; if (h < 40) return "🟡 Warming Up";
  if (h < 60) return "🟠 Hot";      if (h < 80) return "🔴 Blazing";
  if (h < 95) return "💀 CRITICAL"; return "🚨 BUST IMMINENT";
}

// ── WEBSITE PREVIEW ────────────────────────────────────────────────────────────
function WebsitePreview({ siteName, theme, features, inventory, itemPrices, priceMult }) {
  const S = {
    default:  { bg:"#f0efe8", hdr:"#2c2c2c", acc:"#555",    txt:"#333",    card:"#fff",    bdr:"#ddd",    font:"Georgia,serif" },
    dark:     { bg:"#111827", hdr:"#1f2937", acc:"#818cf8",  txt:"#e5e7eb", card:"#1f2937", bdr:"#374151", font:"'Trebuchet MS',sans-serif" },
    luxury:   { bg:"#faf7f2", hdr:"#1a1208", acc:"#c9a84c",  txt:"#2c1a08", card:"#fffbf0", bdr:"#e8d5a3", font:"Palatino,serif" },
    premium:  { bg:"#0a0a14", hdr:"#120820", acc:"#a855f7",  txt:"#e2d9f3", card:"#150d25", bdr:"#3b2066", font:"Georgia,serif" },
    elite:    { bg:"#0c0c0c", hdr:"#080808", acc:"#d4af37",  txt:"#f0ead6", card:"#111",    bdr:"#3a3020", font:"'Palatino Linotype',serif" },
    darkweb:  { bg:"#03000a", hdr:"#070010", acc:"#00ff41",  txt:"#00cc33", card:"#050010", bdr:"#003311", font:"'Courier New',monospace" },
    offshore: { bg:"#001020", hdr:"#001830", acc:"#00d4ff",  txt:"#a0d8ef", card:"#001828", bdr:"#003355", font:"'Arial',sans-serif" },
    cartel:   { bg:"#0a0000", hdr:"#150000", acc:"#cc0000",  txt:"#ff9999", card:"#100000", bdr:"#330000", font:"'Impact',sans-serif" },
    ghost:    { bg:"#000000", hdr:"#050505", acc:"#ffffff",  txt:"#cccccc", card:"#0a0a0a", bdr:"#222222", font:"'Courier New',monospace" },
  };
  const s = S[theme] || S.default;
  const hasReviews   = features.includes("reviews");
  const hasLogo      = features.includes("logo");
  const hasSSL       = features.includes("ssl");
  const hasChat      = features.includes("livechat");
  const hasGuarantee = features.includes("guarantee");
  const listedItems  = ITEMS.filter(i => (inventory[i.id] || 0) > 0);
  const themeLabel   = {default:"Best Deals Online",dark:"Premium Dark Market",luxury:"Luxury Finds",premium:"Premium Selection",elite:"EXCLUSIVELY YOURS",darkweb:"[REDACTED] MARKETPLACE",offshore:"Offshore Prime",cartel:"No Questions Asked",ghost:"PHANTOM STORE"};

  return (
    <div style={{ background: s.bg, borderRadius: 10, overflow: "hidden", fontFamily: s.font, border: `2px solid ${s.bdr}`, maxHeight: 500, overflowY: "auto" }}>
      <div style={{ background: "#d8d8d8", padding: "5px 10px", display: "flex", alignItems: "center", gap: 6 }}>
        <div style={{ display:"flex", gap:4 }}>
          {["#ff5f57","#febc2e","#28c840"].map(c => <div key={c} style={{ width:8, height:8, borderRadius:"50%", background:c }} />)}
        </div>
        <div style={{ flex:1, background:"#fff", borderRadius:4, padding:"2px 8px", fontSize:9, color:"#666", display:"flex", alignItems:"center", gap:3 }}>
          {hasSSL && <span style={{ color:"#22c55e", fontSize:8 }}>🔒</span>}
          www.{siteName.toLowerCase().replace(/\s/g,"")}.com
        </div>
      </div>
      <div style={{ background: s.hdr, padding:"12px 16px", display:"flex", justifyContent:"space-between", alignItems:"center" }}>
        <div style={{ color: s.acc, fontWeight:"bold", fontSize:15, letterSpacing: theme==="ghost"||theme==="darkweb"?3:0 }}>
          {hasLogo && <span style={{ marginRight:6 }}>◆</span>}{siteName}
        </div>
        <div style={{ display:"flex", gap:12, fontSize:9, color:s.txt, opacity:.6 }}>
          <span>Shop</span><span>About</span><span>Contact</span>
          {hasChat && <span style={{ color:s.acc }}>💬 Chat</span>}
        </div>
      </div>
      <div style={{ background:`linear-gradient(135deg,${s.hdr} 0%,${s.card} 100%)`, padding:"16px", textAlign:"center", borderBottom:`1px solid ${s.bdr}` }}>
        <div style={{ color:s.acc, fontSize:14, fontWeight:"bold", marginBottom:4 }}>{themeLabel[theme]||"Best Deals"}</div>
        <div style={{ color:s.txt, fontSize:9, opacity:.6 }}>Authentic-quality products shipped worldwide</div>
        {hasGuarantee && <div style={{ marginTop:6, color:"#22c55e", fontSize:8, fontWeight:"bold" }}>✓ 100% Money-Back Guarantee</div>}
      </div>
      <div style={{ padding:12 }}>
        {listedItems.length === 0 ? (
          <div style={{ color:s.txt, opacity:.3, textAlign:"center", padding:24, fontSize:11 }}>No items in stock yet</div>
        ) : (
          <div style={{ display:"grid", gridTemplateColumns:"repeat(3,1fr)", gap:8 }}>
            {listedItems.slice(0,9).map(item => {
              const base = itemPrices[item.id] || item.buyPrice;
              const shown = Math.round(base * priceMult);
              return (
                <div key={item.id} style={{ background:s.card, border:`1px solid ${s.bdr}`, borderRadius:7, padding:8, textAlign:"center" }}>
                  <div style={{ fontSize:20 }}>{item.emoji}</div>
                  <div style={{ color:s.txt, fontSize:8, fontWeight:"bold", marginTop:2, lineHeight:1.2 }}>{item.name}</div>
                  <div style={{ color:s.acc, fontSize:10, fontWeight:"bold", marginTop:3 }}>${shown}</div>
                  {hasReviews && <div style={{ color:"#f59e0b", fontSize:7, marginTop:1 }}>★★★★★ (247)</div>}
                  <div style={{ background:s.acc, color: theme==="luxury"||theme==="elite"?"#000":"#fff", borderRadius:3, padding:"2px 5px", fontSize:7, marginTop:5, fontWeight:"bold", cursor:"pointer" }}>BUY NOW</div>
                </div>
              );
            })}
          </div>
        )}
      </div>
      <div style={{ background:s.hdr, padding:"6px 14px", display:"flex", justifyContent:"space-between", color:s.txt, fontSize:8, opacity:.5 }}>
        <span>© 2025 {siteName} — All rights reserved</span>
        <span>{hasSSL ? "🔒 Secure Checkout" : "⚠️ Not Secured"}</span>
      </div>
    </div>
  );
}

// ── MAIN ───────────────────────────────────────────────────────────────────────
export default function ScamEmpire() {
  const [hiredTeam, setHiredTeam]             = useState([]);
  const [totalTeamEarned, setTotalTeamEarned] = useState(0);
  const [salesLastMin, setSalesLastMin]         = useState(0);
  const [salesMinBucket, setSalesMinBucket]     = useState(0);
  const [teamTimers, setTeamTimers]             = useState({});
  const [salesMinTimer, setSalesMinTimer]       = useState(0);
  const [buyQty, setBuyQty]                     = useState(1);
  const [siteRam, setSiteRam]                   = useState("3gb");

  const [cash, setCash]               = useState(5);
  const [heat, setHeat]               = useState(0);
  const [xp, setXp]                   = useState(0);
  const [level, setLevel]             = useState(1);
  const [inventory, setInventory]     = useState({});
  const [workers, setWorkers]         = useState([]);
  const [trophies, setTrophies]       = useState([]);
  const [totalSold, setTotalSold]     = useState(0);
  const [salesTrustBonus, setSalesTrustBonus] = useState(0);
  const [bustedCount, setBustedCount]         = useState(0);
  const [neverBusted, setNeverBusted]         = useState(true);
  const [listedItems, setListedItems]         = useState({}); // items listed on site {itemId: qty}
  const [totalEarned, setTotalEarned] = useState(0);
  const [tab, setTab]                 = useState("shop");
  const [log, setLog]                 = useState(["🕶️ Welcome to Scam Empire. Start with a pencil."]);
  const [notification, setNotification] = useState(null);
  const [heatMaxTicks, setHeatMaxTicks] = useState(0);
  const [currentBase, setCurrentBase]     = useState("bedroom");
  const [heatIdleTimer, setHeatIdleTimer] = useState(0);
  const [btcHistory, setBtcHistory]         = useState(()=>{
    const h=[]; let p=30000;
    for(let i=0;i<60;i++){ p=Math.max(5000,Math.min(500000,p*(0.97+Math.random()*0.06))); h.push(Math.round(p)); }
    return h;
  });
  const [btcOwned, setBtcOwned]             = useState(0);
  const [btcInvested, setBtcInvested]       = useState(0);
  const [btcBuyAmt, setBtcBuyAmt]           = useState(100);
  const [respect, setRespect]               = useState(0);
  const [dwStreak, setDwStreak]             = useState(0);
  const [dwBestTime, setDwBestTime]         = useState(null);
  const [dwWins, setDwWins]                 = useState(0);
  const [dwLosses, setDwLosses]             = useState(0);
  const [dwRace, setDwRace]                 = useState(null);
  const [dwTick, setDwTick]                 = useState(0); // forces re-render for needle animation
  // dwRace: null | { step:0-3, playerMs:[], aiMs:[], startTs, stepStartTs, aiDone, playerDone, result }
  const [activeSupplier, setActiveSupplier] = useState(null);
  const [hustleResult, setHustleResult]   = useState(null);
  const [hustleCooldown, setHustleCooldown] = useState(0);
  const [totalHustleEarned, setTotalHustleEarned] = useState(0);
  const [hustleAttempts, setHustleAttempts] = useState(0);
  const [activeCall, setActiveCall]         = useState(null); // {scam, step, success, pay}
  const [hustleSuccesses, setHustleSuccesses] = useState(0);

  // Website state
  const [siteActive, setSiteActive]       = useState(false);
  const [siteName, setSiteName]           = useState("MyShop");
  const [siteTheme, setSiteTheme]         = useState("default");
  const [siteFeatures, setSiteFeatures]   = useState([]);
  const [activeAds, setActiveAds]         = useState([]);
  const [itemPrices, setItemPrices]       = useState({});
  const [totalVisitors, setTotalVisitors] = useState(0);
  const [websiteTab, setWebsiteTab]       = useState("overview");
  const [editingName, setEditingName]     = useState(false);
  const [tempName, setTempName]           = useState("");

  const addLog = useCallback((msg) => setLog(l => [msg, ...l].slice(0, 80)), []);
  const showNotif = useCallback((msg, type="info") => {
    setNotification({ msg, type });
    setTimeout(() => setNotification(null), 3500);
  }, []);
  const awardTrophy = useCallback((id) => {
    setTrophies(prev => {
      if (prev.includes(id)) return prev;
      const t = TROPHIES.find(t => t.id === id);
      if (t) { showNotif(`🏆 Trophy: ${t.name}!`, "trophy"); addLog(`🏆 Trophy: ${t.name}`); }
      return [...prev, id];
    });
  }, [showNotif, addLog]);

  // Computed website stats
  const websiteScore = (() => {
    if (!siteActive) return 0;
    const theme = THEMES.find(t => t.id === siteTheme) || THEMES[0];
    const fScore = siteFeatures.reduce((s, fid) => s + (FEATURES.find(f => f.id===fid)?.trustBonus||0), 0);
    return Math.min(100, theme.trustBonus + fScore + salesTrustBonus);
  })();

  const listingCap = (RAM_TIERS.find(r=>r.id===siteRam)||RAM_TIERS[0]).slots;
  const totalListed = Object.values(listedItems).reduce((s,v)=>s+v,0);

  const priceMult = (() => {
    if (!siteActive) return 1;
    const theme = THEMES.find(t => t.id === siteTheme) || THEMES[0];
    const fMult = siteFeatures.reduce((m, fid) => m * (FEATURES.find(f => f.id===fid)?.priceBonus||1), 1);
    return theme.priceBonus * fMult;
  })();

  const trafficPerTick = (() => {
    if (!siteActive) return 0;
    const adT = activeAds.reduce((s, aid) => s + (ADS.find(a => a.id===aid)?.trafficBonus||0), 0);
    return Math.max(1, Math.floor(websiteScore * 0.4 + adT));
  })();

  // Team automation tick
  useEffect(() => {
    const id = setInterval(() => {
      // Salary drain per minute / 60
      const totalSalary = hiredTeam.reduce((s,mid) => s+(TEAM.find(m=>m.id===mid)?.salary||0), 0);
      if (totalSalary > 0) setCash(c => c - totalSalary/60);

      // Full team check — need 1 buyer + 1 pricer + 1 lister for automation to work
      const hasFullTeam = ["buyer","pricer","lister"].every(role =>
        hiredTeam.some(id => TEAM.find(m=>m.id===id)?.role===role)
      );

      // Timer countdown
      setTeamTimers(timers => {
        const next = {...timers};
        hiredTeam.forEach(mid => { next[mid] = Math.max(0, (next[mid]||0) - 1); });
        return next;
      });

      if (!hasFullTeam) return; // No work done without a full team

      // Team income — paid per minute based on highest tier of each role hired
      const teamIncome = ["buyer","pricer","lister"].reduce((sum, role) => {
        const best = hiredTeam.map(id=>TEAM.find(m=>m.id===id)).filter(m=>m&&m.role===role).sort((a,b)=>b.tier-a.tier)[0];
        return sum + (best?.income||0);
      }, 0);
      if (teamIncome > 0) { setCash(c => c + teamIncome/60); setTotalTeamEarned(e => e + teamIncome/60); }

      // Buyer action
      const buyerMember = hiredTeam.map(id=>TEAM.find(m=>m.id===id)).filter(m=>m&&m.role==="buyer").sort((a,b)=>b.tier-a.tier)[0];
      if (buyerMember && (teamTimers[buyerMember.id]||0) === 0) {
        setTeamTimers(t=>({...t,[buyerMember.id]:buyerMember.intervalSec}));
        const base = BASES.find(b=>b.id===currentBase)||BASES[0];
        setInventory(inv => {
          const curTotal = Object.values(inv).reduce((s,v)=>s+v,0);
          if (curTotal >= base.cap) return inv;
          const affordable = ITEMS.filter(i => i.level<=level && cash>=i.buyPrice);
          if (affordable.length===0) return inv;
          let newInv = {...inv};
          const toBuy = Math.min(buyerMember.qty, base.cap - curTotal);
          let spent = 0;
          for (let i=0;i<toBuy;i++){
            const sup = TEAM.find(m=>m.id==="supplier") ? null : SUPPLIERS.find(s=>s.id===activeSupplier);
            const disc = sup?sup.discount:0;
            const item = affordable[Math.floor(Math.random()*affordable.length)];
            const cost = Math.round(item.buyPrice*(1-disc));
            if (cash-spent < cost) break;
            newInv[item.id] = (newInv[item.id]||0)+1;
            spent += cost;
          }
          if (spent>0) setCash(c=>c-spent);
          return newInv;
        });
      }

      // Pricer action
      const pricerMember = hiredTeam.map(id=>TEAM.find(m=>m.id===id)).filter(m=>m&&m.role==="pricer").sort((a,b)=>b.tier-a.tier)[0];
      if (pricerMember) {
        setItemPrices(prices => {
          const next = {...prices};
          ITEMS.forEach(item => {
            const sweetSpot = item.buyPrice * 2;
            next[item.id] = Math.round(sweetSpot * pricerMember.efficiency);
          });
          return next;
        });
      }

      // Lister action
      const listerMember = hiredTeam.map(id=>TEAM.find(m=>m.id===id)).filter(m=>m&&m.role==="lister").sort((a,b)=>b.tier-a.tier)[0];
      if (listerMember && (teamTimers[listerMember.id]||0) === 0) {
        setTeamTimers(t=>({...t,[listerMember.id]:listerMember.intervalSec}));
        setInventory(inv => {
          const available = ITEMS.filter(i=>(inv[i.id]||0)>0);
          if (available.length===0) return inv;
          let newInv={...inv};
          let listed=0;
          for (const item of available) {
            if (listed>=listerMember.qty) break;
            newInv[item.id]=(newInv[item.id]||0)-1;
            setListedItems(l=>({...l,[item.id]:(l[item.id]||0)+1}));
            listed++;
          }
          return newInv;
        });
      }
    }, 1000);
    return () => clearInterval(id);
  }, [hiredTeam, teamTimers, cash, level, currentBase, activeSupplier, priceMult, itemPrices]);

  // Bitcoin price tick
  useEffect(() => {
    const id = setInterval(() => {
      setBtcHistory(h => {
        const last = h[h.length-1];
        // 10% chance green (up), 90% chance red (down or flat)
        const anchor = 30000;
        const pull = last > anchor ? 0.9995 : 1.0005;
        const roll = Math.random();
        let next;
        if (roll < 0.20) {
          // flat — stays same or ±0.1%
          next = Math.round(last * (0.999 + Math.random()*0.002) * pull);
        } else if (roll < 0.55) {
          // tiny down — 0.2% to 0.8%
          next = Math.round(last * (0.992 + Math.random()*0.006) * pull);
        } else if (roll < 0.80) {
          // tiny up — 0.2% to 0.8%
          next = Math.round(last * (1.002 + Math.random()*0.006) * pull);
        } else if (roll < 0.93) {
          // medium move up or down — 1% to 5%
          const dir = Math.random() < 0.35 ? 1 : -1;
          next = Math.round(last * (1 + dir*(0.01 + Math.random()*0.04)) * pull);
        } else if (roll < 0.99) {
          // big green pump — 5% to 25%
          next = Math.round(last * (1.05 + Math.random()*0.20) * pull);
        } else {
          // ultra rare spike — 50% to 200% gain (the 3x moment)
          next = Math.round(last * (1.5 + Math.random()*1.5) * pull);
        }
        next = Math.max(5000, Math.min(next, 500000));
        return [...h.slice(-59), next];
      });
    }, 5000);
    return () => clearInterval(id);
  }, []);

  // Drug wars needle animation tick — moves needle incrementally so CSS transition works
  useEffect(() => {
    if (!dwRace || dwRace.phase !== "seal") return;
    const id = setInterval(() => {
      setDwRace(r => {
        if (!r || r.phase !== "seal") return r;
        // Player needle
        const speed = 2.5 + Math.min(3, r.sealAttempts || 0) * 0.6;
        let newPos = (r.needlePos || 0) + (r.needleDir || 1) * speed;
        let newDir = r.needleDir || 1;
        if (newPos >= 100) { newPos = 100; newDir = -1; }
        if (newPos <= 0)   { newPos = 0;   newDir = 1;  }
        // AI needle — only moves after AI finishes grab+wrap
        const aiTotal = Date.now() - r.startTs;
        const aiSealStart = r.aiStepMs[0] + r.aiStepMs[1];
        const tier = Math.min(10, Math.floor(0)); // respect not accessible here, use stored
        const aiSpeed = (r.aiNeedleSpeed || 2.2);
        let aiPos = r.aiNeedlePos || 0;
        let aiDir = r.aiNeedleDir || 1;
        if (aiTotal >= aiSealStart) {
          aiPos = aiPos + aiDir * aiSpeed;
          if (aiPos >= 100) { aiPos = 100; aiDir = -1; }
          if (aiPos <= 0)   { aiPos = 0;   aiDir = 1;  }
        }
        return { ...r, needlePos: newPos, needleDir: newDir, aiNeedlePos: aiPos, aiNeedleDir: aiDir };
      });
    }, 16); // ~60fps
    return () => clearInterval(id);
  }, [dwRace?.phase]);

  // Worker + base tick
  useEffect(() => {
    const id = setInterval(() => {
      const income   = workers.reduce((s,wid) => s+(WORKERS.find(w=>w.id===wid)?.passiveIncome||0), 0);
      const hRed     = workers.reduce((s,wid) => s+(WORKERS.find(w=>w.id===wid)?.heatReduction||0), 0);
      const base     = BASES.find(b=>b.id===currentBase) || BASES[0];
      const baseIncome = base.passiveIncome;
      const baseDecay  = base.heatDecay;
      if (income > 0) setCash(c => c + income/60);
      if (baseIncome > 0) setCash(c => c + baseIncome/60);
      setHeatIdleTimer(t => t + 1);
      setSalesMinTimer(t => { const nt=t+1; if(nt>=60){ setSalesLastMin(salesMinBucket); setSalesMinBucket(0); return 0; } return nt; });
      setHeat(h => {
        if (h <= 0) return 0;
        const idleDecay = heatIdleTimer >= 30 ? 0.5 : 0.02;
        const workerDecay = heatIdleTimer >= 10 ? hRed : 0;
        const baseDecayActive = heatIdleTimer >= 15 ? baseDecay : 0;
        const totalDecay = idleDecay + workerDecay + baseDecayActive;
        return Math.max(0, h - totalDecay);
      });
      setHustleCooldown(cd => Math.max(0, cd - 1));
    }, 1000);
    return () => clearInterval(id);
  }, [workers, currentBase]);

  // Sale + ad tick (every 3s)
  useEffect(() => {
    const id = setInterval(() => {
      if (!siteActive) return;
      // Traffic
      setTotalVisitors(v => v + trafficPerTick);
      // Ads are one-time purchases — no daily drain
      // Ad heat
      const adHeat = activeAds.reduce((s,aid) => s+(ADS.find(a=>a.id===aid)?.heatGain||0), 0);
      if (adHeat > 0) { setHeat(h => Math.min(100, h + adHeat*0.004)); setHeatIdleTimer(0); }
      // Attempt sale: 8% base chance + 20% chance of a second item selling
      const doSell = (listed, allowDouble) => {
        const stocked = ITEMS.filter(i => (listed[i.id]||0) > 0);
        if (stocked.length === 0) return listed;
        const item = stocked[Math.floor(Math.random()*stocked.length)];
        const base     = itemPrices[item.id] || item.buyPrice;
        const final    = Math.round(base * priceMult);
        const markup   = final / item.baseValue;
        const penaltyFactor = Math.min(1.0, Math.pow(item.buyPrice * 2 / Math.max(item.buyPrice * 2, base), 4));
        const trustBoost = 0.10 + (websiteScore / 100) * 0.55;
        const conv = trustBoost * penaltyFactor;
        if (Math.random() >= conv) return listed;
        const hGain    = item.heatMult * markup * 1.4;
        const earnedXp = Math.round(markup * 10);
        setCash(c => c + final);
        setHeat(h => Math.min(100, h + hGain)); setHeatIdleTimer(0);
        setXp(x => x + earnedXp);
        setTotalSold(t => {
          const n = t+1;
          if (n===1) setTimeout(()=>awardTrophy("first_sale"),0);
          if (n>=50)  setTimeout(()=>awardTrophy("sold_50"),0);
          if (n>=200) setTimeout(()=>awardTrophy("sold_200"),0);
          if (n>=500) setTimeout(()=>awardTrophy("sold_500"),0);
          if (n>=1000) setTimeout(()=>awardTrophy("sold_1000"),0); if (n>=5000) setTimeout(()=>awardTrophy("sold_5000"),0);
          if (neverBusted && n>=50) setTimeout(()=>awardTrophy("no_heat_sell_50"),0);
          if (n % 100 === 0) {
            setSalesTrustBonus(b => b + 1);
            addLog(`⭐ ${n} items sold — +1 trust bonus!`);
            showNotif(`+1 Trust! (${n} items sold)`, "success");
          }
          return n;
        });
        setTotalEarned(e => e + final);
        setSalesMinBucket(b => b + final);
        addLog(`🛒 Sold ${item.emoji} ${item.name} → ${formatMoney(final)}`);
        if (item.id===86) setTimeout(()=>awardTrophy("bought_ultimate"),0); if (item.id===18) setTimeout(()=>awardTrophy("sold_birkin"),0);
        const next = { ...listed, [item.id]: listed[item.id]-1 };
        // 20% chance a second customer buys right after
        if (allowDouble && Math.random() < 0.20) return doSell(next, false);
        return next;
      };
      setListedItems(listed => doSell(listed, true));
    }, 5000);
    return () => clearInterval(id);
  }, [siteActive, websiteScore, priceMult, trafficPerTick, activeAds, itemPrices, addLog, awardTrophy, salesTrustBonus, listedItems]);

  // Trophy + bust checks
  useEffect(() => {
    if (cash>=100)    awardTrophy("broke_100");
    if (cash>=1000)   awardTrophy("broke_1000");
    if (cash>=10000)  awardTrophy("broke_10000");
    if (cash>=100000) awardTrophy("broke_100000");
    if (cash>=1000000) awardTrophy("broke_1m"); if (cash>=10000000) awardTrophy("broke_10m"); if (cash>=1000000000) awardTrophy("broke_1b");
  }, [cash, awardTrophy]);

  useEffect(() => {
    if (heat >= 90) awardTrophy("heat_90");
    if (heat >= 95) setHeatMaxTicks(t => t+1);
    if (heat >= 100) {
      const fine = cash * 0.55;
      setCash(c => Math.max(0, c-fine));
      setHeat(50); setHeatIdleTimer(0);
      setBustedCount(b => { const nb=b+1; if(nb>=5) setTimeout(()=>awardTrophy("busted_5"),0); return nb; });
      setNeverBusted(false);
      addLog(`🚨 BUSTED! Paid ${formatMoney(fine)} fine.`);
      showNotif("🚨 BUSTED! Paid a hefty fine!", "danger");
      awardTrophy("paid_fine");
        awardTrophy("busted_1");
    }
  }, [heat]);

  useEffect(() => { if (heatMaxTicks>=10) awardTrophy("heat_survive"); }, [heatMaxTicks, awardTrophy]);
  useEffect(() => { if (workers.length===WORKERS.length) awardTrophy("hired_all"); }, [workers, awardTrophy]);
  useEffect(() => { if (level>=10) awardTrophy("level_10"); if (level>=30) awardTrophy("level_30"); if (level>=50) awardTrophy("level_50"); if (level>=100) awardTrophy("level_100"); if (level>=150) awardTrophy("level_150"); }, [level, awardTrophy]);
  useEffect(() => { if (totalVisitors>=1000) awardTrophy("max_traffic"); if (totalVisitors>=10000) awardTrophy("traffic_10k"); }, [totalVisitors, awardTrophy]);
  useEffect(() => { if (activeAds.length===ADS.length) awardTrophy("all_ads"); }, [activeAds, awardTrophy]);
  useEffect(() => { if (websiteScore>=50) awardTrophy("trust_50"); if (websiteScore>=100) awardTrophy("trust_100"); }, [websiteScore, awardTrophy]);
  useEffect(() => { if (activeSupplier==="cartel") awardTrophy("supplier_cartel"); if (activeSupplier==="ghost_supply") awardTrophy("supplier_ghost"); }, [activeSupplier, awardTrophy]);
  useEffect(() => { if (currentBase==="bunker") awardTrophy("base_bunker"); if (currentBase==="airport") awardTrophy("base_airport"); if (currentBase==="moonbase") awardTrophy("base_moon"); if (currentBase==="darkside") awardTrophy("base_darkside"); }, [currentBase, awardTrophy]);
  useEffect(() => { if (workers.length>=1) awardTrophy("hired_first"); }, [workers, awardTrophy]);
  useEffect(() => { if (siteFeatures.length===FEATURES.length) awardTrophy("all_features"); }, [siteFeatures, awardTrophy]);

  useEffect(() => {
    const needed = XP_PER_LEVEL(level);
    if (xp >= needed) {
      if (level < MAX_LEVEL) { setLevel(l => l+1); setXp(x => x-needed); } else { setXp(x => x-needed); }
      showNotif(`⬆️ LEVEL UP! Now Level ${level+1}`, "level");
      addLog(`⬆️ Leveled up to ${level+1}!`);
    }
  }, [xp, level, showNotif, addLog]);

  const totalInventory = Object.values(inventory).reduce((s,v)=>s+v, 0);
  useEffect(() => { if (totalInventory>=100) awardTrophy("inventory_100"); }, [totalInventory, awardTrophy]);

  const buyItem = (item, qty=1) => {
    const base = BASES.find(b=>b.id===currentBase) || BASES[0];
    const curTotal = Object.values(inventory).reduce((s,v)=>s+v,0);
    const sup = SUPPLIERS.find(s=>s.id===activeSupplier);
    const discount = sup ? sup.discount : 0;
    const actualCost = Math.round(item.buyPrice * (1 - discount));
    const realQty = Math.min(qty, base.cap - curTotal, Math.floor(cash / actualCost));
    if (realQty <= 0) { showNotif(cash < actualCost ? "Not enough cash!" : `Storage full!`, "danger"); return; }
    if (item.level > level) { showNotif(`Need level ${item.level}!`, "danger"); return; }
    setCash(c => c - actualCost * realQty);
    setInventory(inv => ({ ...inv, [item.id]: (inv[item.id]||0)+realQty }));
    if (item.id===18) awardTrophy("bought_birkin");
    const discStr = discount > 0 ? ` (${Math.round(discount*100)}% off!)` : "";
    addLog(`📦 Bought ${realQty}× ${item.emoji} ${item.name} — ${formatMoney(actualCost * realQty)}${discStr}`);
  };

  const hireWorker = (w) => {
    if (cash < w.cost)        { showNotif("Not enough cash!", "danger"); return; }
    if (workers.includes(w.id)) { showNotif("Already hired!", "danger"); return; }
    setCash(c => c - w.cost);
    setWorkers(ws => [...ws, w.id]);
    addLog(`👤 Hired ${w.emoji} ${w.name}`);
    showNotif(`${w.emoji} ${w.name} joins the crew!`, "success");
  };

  const listItem = (itemId, qty=1) => {
    const cap = (RAM_TIERS.find(r=>r.id===siteRam)||RAM_TIERS[0]).slots;
    const curListed = Object.values(listedItems).reduce((s,v)=>s+v,0);
    const available = Math.min(qty, cap - curListed, inventory[itemId]||0);
    if (available <= 0) return false;
    setInventory(inv => ({ ...inv, [itemId]: (inv[itemId]||0) - available }));
    setListedItems(l => ({ ...l, [itemId]: (l[itemId]||0) + available }));
    return true;
  };
  const unlistItem = (itemId, qty=1) => {
    setListedItems(l => {
      const have = l[itemId]||0;
      if (have < qty) return l;
      setInventory(inv => ({ ...inv, [itemId]: (inv[itemId]||0)+qty }));
      return { ...l, [itemId]: have - qty };
    });
  };

  const hireTeamMember = (member) => {
    if (hiredTeam.includes(member.id)) return;
    if (level < member.levelReq) { showNotif(`Need level ${member.levelReq}!`, "danger"); return; }
    if (cash < member.cost) { showNotif("Not enough cash!", "danger"); return; }
    // Can only hire one per role per tier — replace higher tier with new if same role
    setCash(c => c - member.cost);
    setHiredTeam(t => [...t.filter(id => {
      const m = TEAM.find(m=>m.id===id);
      return !(m && m.role===member.role && m.tier===member.tier);
    }), member.id]);
    addLog(`👔 Hired ${member.name} (${member.role})`);
    showNotif(`${member.emoji} ${member.name} hired!`, "success");
  };

  const buyBase = (base) => {
    if (base.id === currentBase) return;
    const curIdx = BASES.findIndex(b=>b.id===currentBase);
    const newIdx = BASES.findIndex(b=>b.id===base.id);
    if (newIdx > curIdx+1) { showNotif("Unlock previous base first!", "danger"); return; }
    if (base.levelReq > level) { showNotif(`Need level ${base.levelReq}!`, "danger"); return; }
    if (cash < base.cost) { showNotif("Not enough cash!", "danger"); return; }
    setCash(c=>c-base.cost);
    setCurrentBase(base.id);
    addLog(`🏠 Moved operations to: ${base.name}`);
    showNotif(`${base.emoji} ${base.name} unlocked!`, "success");
  };

  const buySupplier = (sup) => {
    if (activeSupplier === sup.id) return;
    if (websiteScore < sup.trustReq) { showNotif(`Need ${sup.trustReq} trust!`, "danger"); return; }
    if (level < sup.levelReq)        { showNotif(`Need level ${sup.levelReq}!`, "danger"); return; }
    setActiveSupplier(sup.id);
    addLog(`🤝 Supplier deal: ${sup.name}`);
    showNotif(`${sup.emoji} ${sup.name} locked in!`, "success");
  };

  const launchSite = () => {
    if (siteActive) { setSiteActive(false); addLog("🔴 Website taken offline."); showNotif("Website offline.", "info"); return; }
    setSiteActive(true);
    awardTrophy("site_launched");
    addLog(`🚀 "${siteName}" is LIVE!`);
    showNotif(`🚀 ${siteName} is LIVE!`, "success");
  };

  const buyTheme = (theme) => {
    if (theme.id === siteTheme) return;
    const curIdx  = THEMES.findIndex(t => t.id === siteTheme);
    const newIdx  = THEMES.findIndex(t => t.id === theme.id);
    if (newIdx > curIdx + 1) { showNotif("Unlock previous theme first!", "danger"); return; }
    const prevCost = curIdx >= 0 ? THEMES[curIdx].cost : 0;
    const diff = theme.cost - prevCost;
    if (diff > 0 && cash < diff) { showNotif("Not enough cash!", "danger"); return; }
    if (diff > 0) setCash(c => c - diff);
    setSiteTheme(theme.id);
    if (theme.id === "elite") awardTrophy("elite_site");
    addLog(`🎨 Theme upgraded: ${theme.name}`);
    showNotif(`Theme: ${theme.name}!`, "success");
  };

  const buyFeature = (feat) => {
    if (siteFeatures.includes(feat.id)) return;
    if (cash < feat.cost) { showNotif("Not enough cash!", "danger"); return; }
    setCash(c => c - feat.cost);
    setSiteFeatures(f => [...f, feat.id]);
    addLog(`✨ Feature added: ${feat.name}`);
    showNotif(`${feat.emoji} ${feat.name} added!`, "success");
  };

  const toggleAd = (ad) => {
    if (activeAds.includes(ad.id)) {
      setActiveAds(a => a.filter(id => id !== ad.id));
      addLog(`📴 Stopped: ${ad.name}`);
    } else {
      if (cash < ad.cost) { showNotif("Not enough cash!", "danger"); return; }
      setCash(c => c - ad.cost);
      setActiveAds(a => [...a, ad.id]);
      addLog(`📣 Bought & launched: ${ad.name} for ${ad.cost}`);
      showNotif(`${ad.emoji} ${ad.name} is live!`, "success");
    }
  };

  const xpNeeded = XP_PER_LEVEL(level);
  const notifColors = { danger:"#ef4444", trophy:"#a855f7", level:"#3b82f6", success:"#22c55e", info:"#475569" };
  const notifBgs    = { danger:"#7f1d1d", trophy:"#2d1060", level:"#0f2d60", success:"#0d3320", info:"#1e293b" };


  return (
    <div style={{ minHeight:"100vh", background:"#07070f", color:"#e2e8f0", fontFamily:"'Courier New',monospace" }}>
      <style>{`
        @keyframes shake { 0%,100%{transform:translateX(0)} 20%{transform:translateX(-5px)} 40%{transform:translateX(5px)} 60%{transform:translateX(-4px)} 80%{transform:translateX(4px)} }
        .shake { animation: shake 0.4s ease; }
        @keyframes slideIn { from{transform:translateX(110px);opacity:0} to{transform:none;opacity:1} }
        @keyframes hFlicker { 0%,100%{text-shadow:0 0 8px #ef4444} 50%{text-shadow:0 0 22px #ef4444,0 0 44px #f97316} }
        @keyframes blink { 0%,100%{opacity:1} 50%{opacity:.3} }
        .c:hover{transform:translateY(-2px);transition:all .15s}
        .b:hover{filter:brightness(1.15);cursor:pointer}
        ::-webkit-scrollbar{width:5px}::-webkit-scrollbar-track{background:#060610}::-webkit-scrollbar-thumb{background:#2a2a45;border-radius:3px}
        input[type=range]{accent-color:#a855f7;width:100%}
        input[type=text]{outline:none}
      `}</style>

      {notification && (
        <div style={{ position:"fixed",top:14,right:14,zIndex:1000,background:notifBgs[notification.type]||notifBgs.info,border:`1px solid ${notifColors[notification.type]||notifColors.info}`,padding:"10px 18px",borderRadius:8,maxWidth:300,fontSize:12,fontWeight:"bold",boxShadow:"0 4px 24px rgba(0,0,0,.7)",animation:"slideIn .3s ease" }}>
          {notification.msg}
        </div>
      )}

      {/* ── HEADER ── */}
      <div style={{ background:"linear-gradient(135deg,#07070f,#10052a)",borderBottom:"1px solid #1a1740",padding:"10px 16px",position:"sticky",top:0,zIndex:50,display:"flex",alignItems:"center",justifyContent:"space-between",flexWrap:"wrap",gap:8 }}>
        <div style={{ display:"flex",alignItems:"center",gap:10 }}>
          <span style={{ fontSize:20 }}>🕶️</span>
          <span style={{ fontWeight:"bold",fontSize:14,color:"#a855f7",letterSpacing:2 }}>SCAM EMPIRE</span>
          <span style={{ fontSize:9,color:"#252538",letterSpacing:1 }}>v2.0</span>
        </div>
        <div style={{ display:"flex",gap:14,flexWrap:"wrap",alignItems:"center" }}>
          <div style={{ textAlign:"center" }}>
            <div style={{ fontSize:14,fontWeight:"bold",color:"#22c55e" }}>{formatMoney(cash)}</div>
            <div style={{ fontSize:7,color:"#38385a" }}>CASH</div>
          </div>
          <div style={{ minWidth:90 }}>
            <div style={{ display:"flex",justifyContent:"space-between",fontSize:9,marginBottom:2 }}>
              <span style={{ color:"#a855f7" }}>LVL {level}</span>
              <span style={{ color:"#38385a" }}>{xp}/{xpNeeded} XP</span>
            </div>
            <div style={{ height:4,background:"#1e1b4b",borderRadius:2,overflow:"hidden" }}>
              <div style={{ height:"100%",width:`${Math.min(100,(xp/xpNeeded)*100)}%`,background:"linear-gradient(90deg,#7c3aed,#a855f7)",transition:"width .3s" }} />
            </div>
          </div>
          <div style={{ textAlign:"center" }}>
            <div style={{ fontSize:12,fontWeight:"bold",color:heat>75?"#ef4444":heat>40?"#f97316":"#22c55e",animation:heat>75?"hFlicker 1s infinite":"none" }}>{heat.toFixed(0)}%🌡️</div>
            <div style={{ fontSize:7,color:"#38385a" }}>HEAT</div>
          </div>
          <div style={{ minWidth:110 }}>
            <div style={{ display:"flex",justifyContent:"space-between",fontSize:9,marginBottom:2 }}>
              <span style={{ color:["😒","🙂","😏","😎","👑"][Math.floor(websiteScore/25)]||"😒" }}>{["No Rep","Known","Trusted","Respected","Legendary"][Math.floor(websiteScore/25)]||"No Rep"}</span>
              <span style={{ color:"#38385a" }}>{websiteScore}/100</span>
            </div>
            <div style={{ height:4,background:"#1e1b4b",borderRadius:2,overflow:"hidden" }}>
              <div style={{ height:"100%",width:`${websiteScore}%`,background:"linear-gradient(90deg,#0ea5e9,#6366f1)",transition:"width .3s" }} />
            </div>
          </div>
          <div style={{ minWidth:90 }}>
            <div style={{ fontSize:9,color:"#38385a",marginBottom:2 }}>RAM: {(RAM_TIERS.find(r=>r.id===siteRam)||RAM_TIERS[0]).slots} slots</div>
            <div style={{ display:"flex",justifyContent:"space-between",fontSize:9,marginBottom:2 }}>
              <span style={{ color:totalListed>=listingCap?"#ef4444":"#6366f1" }}>{totalListed}/{listingCap} listed</span>
            </div>
            <div style={{ height:4,background:"#1e1b4b",borderRadius:2,overflow:"hidden" }}>
              <div style={{ height:"100%",width:`${Math.min(100,(totalListed/listingCap)*100)}%`,background:totalListed>=listingCap?"#ef4444":"linear-gradient(90deg,#6366f1,#a855f7)",transition:"width .3s" }} />
            </div>
          </div>
          {activeSupplier && (()=>{ const sup=SUPPLIERS.find(s=>s.id===activeSupplier); return sup?<div style={{ background:"#061206",border:"1px solid #14532d",borderRadius:6,padding:"3px 8px",fontSize:9,color:"#22c55e" }}>{sup.emoji} -{Math.round(sup.discount*100)}% off</div>:null; })()}
        </div>
      </div>

      {/* ── NAV TABS ── */}
      <div style={{ display:"flex",background:"#07070f",borderBottom:"1px solid #1a1740",padding:"0 12px",overflowX:"auto" }}>
        {[{id:"shop",l:"🛒 Buy Stock"},{id:"website",l:"🌐 Website"},{id:"hustle",l:"📞 Side Hustle"},{id:"bases",l:"🏠 Base"},{id:"suppliers",l:"🤝 Suppliers"},{id:"team",l:"👔 Team"},{id:"workers",l:"👥 Crew"},{id:"trophies",l:"🏆 Trophies"},{id:"bitcoin",l:"₿ Bitcoin"},{id:"drugwars",l:"🥊 Drug Wars"},{id:"stats",l:"📊 Stats"}].map(t=>(
          <button key={t.id} onClick={()=>setTab(t.id)} style={{ padding:"10px 14px",background:"none",border:"none",color:tab===t.id?"#a855f7":"#38385a",borderBottom:tab===t.id?"2px solid #a855f7":"2px solid transparent",cursor:"pointer",fontFamily:"monospace",fontSize:11,fontWeight:tab===t.id?"bold":"normal",whiteSpace:"nowrap" }}>{t.l}</button>
        ))}
      </div>

      <div style={{ display:"flex",height:"calc(100vh - 150px)" }}>
        <div style={{ flex:1,overflowY:"auto",padding:14 }}>

          {/* ══ SHOP ══ */}
          {tab==="shop" && (
            <div>
              {(()=>{
                const base = BASES.find(b=>b.id===currentBase)||BASES[0];
                const curTotal = Object.values(inventory).reduce((s,v)=>s+v,0);
                return (
                  <div style={{ background:"#0c0c1a",border:`1px solid ${curTotal>=base.cap?"#ef4444":"#1a1740"}`,borderRadius:8,padding:"8px 12px",marginBottom:12,display:"flex",alignItems:"center",gap:12 }}>
                    <span style={{ fontSize:20 }}>{base.emoji}</span>
                    <div style={{ flex:1 }}>
                      <div style={{ display:"flex",justifyContent:"space-between",fontSize:10 }}>
                        <span style={{ color:"#6060a0" }}>{base.name}</span>
                        <span style={{ color:curTotal>=base.cap?"#ef4444":"#a855f7",fontWeight:"bold" }}>{curTotal}/{base.cap} items</span>
                      </div>
                      <div style={{ height:4,background:"#1a1740",borderRadius:2,overflow:"hidden",marginTop:4 }}>
                        <div style={{ height:"100%",width:`${Math.min(100,(curTotal/base.cap)*100)}%`,background:curTotal>=base.cap?"#ef4444":"linear-gradient(90deg,#6366f1,#a855f7)",transition:"width .3s" }} />
                      </div>
                    </div>
                    {curTotal>=base.cap&&<span style={{ fontSize:9,color:"#ef4444",fontWeight:"bold" }}>FULL</span>}
                  </div>
                );
              })()}
              {!siteActive && <div style={{ background:"#1a0808",border:"1px solid #7f1d1d",borderRadius:8,padding:"8px 12px",marginBottom:12,fontSize:10,color:"#f87171" }}>⚠️ Website is offline — go to the Website tab to launch it first.</div>}
              <div style={{ display:"grid",gridTemplateColumns:"repeat(auto-fill,minmax(185px,1fr))",gap:10 }}>
                {ITEMS.filter(i=>i.level<=level).map(item=>(
                  <div key={item.id} className="c" style={{ background:"#0c0c1a",border:`1px solid ${(inventory[item.id]||0)>0?"#1a3a28":"#1a1740"}`,borderRadius:10,padding:12 }}>
                    <div style={{ fontSize:26 }}>{item.emoji}</div>
                    <div style={{ fontSize:12,fontWeight:"bold",margin:"3px 0 2px" }}>{item.name}</div>
                    <div style={{ fontSize:9,color:"#38385a",marginBottom:7 }}>{item.desc}</div>
                    <div style={{ display:"flex",justifyContent:"space-between",fontSize:9,marginBottom:5 }}>
                      {(()=>{ const sup=SUPPLIERS.find(s=>s.id===activeSupplier); const disc=sup?sup.discount:0; const actual=Math.round(item.buyPrice*(1-disc)); return(<>
                        <span style={{color:"#ef4444"}}>{disc>0?<><s style={{opacity:.5}}>{formatMoney(item.buyPrice)}</s> <span style={{color:"#22c55e"}}>{formatMoney(actual)}</span></>:formatMoney(item.buyPrice)}</span>
                        <span style={{color:"#22c55e"}}>~{formatMoney(Math.round(item.baseValue*priceMult))}</span>
                      </>);})()}
                    </div>
                    <div style={{ display:"flex",justifyContent:"space-between",fontSize:9,color:"#38385a",marginBottom:8 }}>
                      <span>🌡️ ×{item.heatMult}</span>
                      <span style={{ color:"#a855f7" }}>Lvl {item.level===0?"FREE":item.level}</span>
                    </div>
                    <div style={{ display:"flex",alignItems:"center",justifyContent:"space-between",marginBottom:6 }}>
                      <div style={{ display:"flex",gap:4,alignItems:"center" }}>
                        {[1,3,5,10].map(q=>(
                          <button key={q} className="b" onClick={()=>setBuyQty(q)} style={{ padding:"3px 6px",border:`1px solid ${buyQty===q?"#6366f1":"#1a1740"}`,borderRadius:4,background:buyQty===q?"#1e1b4b":"#0c0c1a",color:buyQty===q?"#a5b4fc":"#38385a",fontSize:8,fontFamily:"monospace",cursor:"pointer" }}>×{q}</button>
                        ))}
                        <button className="b" onClick={()=>buyItem(item,buyQty)} style={{ background:cash>=item.buyPrice?"linear-gradient(135deg,#1d4ed8,#7c3aed)":"#1a1740",color:cash>=item.buyPrice?"white":"#38385a",border:"none",borderRadius:6,padding:"5px 10px",fontSize:11,fontFamily:"monospace",fontWeight:"bold",cursor:cash>=item.buyPrice?"pointer":"not-allowed" }}>BUY</button>
                      </div>
                      <span style={{ background:"#1a1740",borderRadius:6,padding:"3px 8px",fontSize:11,color:"#a855f7" }}>×{inventory[item.id]||0}</span>
                    </div>
                    {(inventory[item.id]||0)>0&&siteActive&&(()=>{
                      const inStock=(inventory[item.id]||0); const live=(listedItems[item.id]||0);
                      return (
                        <div style={{ display:"flex",flexDirection:"column",gap:4 }}>
                          <div style={{ display:"flex",gap:4,alignItems:"center" }}>
                            <span style={{ fontSize:8,color:"#38385a",whiteSpace:"nowrap" }}>list:</span>
                            <input type="number" min="0" max={inStock} defaultValue={inStock} id={`listqty-${item.id}`}
                              style={{ width:45,background:"#0c0c1a",border:"1px solid #1a1740",borderRadius:4,color:"#c4b5fd",fontFamily:"monospace",fontSize:10,padding:"2px 4px",textAlign:"center" }} />
                            <button className="b" id={`listbtn-${item.id}`} onClick={()=>{
                              const el=document.getElementById(`listqty-${item.id}`);
                              const qty=Math.min(Math.max(1,parseInt(el?.value)||1),inStock);
                              const ok=listItem(item.id,qty);
                              if(ok===false){ const btn=document.getElementById(`listbtn-${item.id}`); if(btn){btn.classList.remove("shake");void btn.offsetWidth;btn.classList.add("shake");btn.style.background="#7f1d1d";btn.style.color="#fca5a5";setTimeout(()=>{btn.style.background="linear-gradient(135deg,#14532d,#166534)";btn.style.color="white";},600);} }
                            }} style={{ flex:1,padding:"4px 0",border:"none",borderRadius:5,fontFamily:"monospace",fontSize:9,fontWeight:"bold",cursor:"pointer",background:"linear-gradient(135deg,#14532d,#166534)",color:"white" }}>+LIST</button>
                            <span style={{ background:"#1a2040",borderRadius:5,padding:"3px 6px",fontSize:9,color:totalListed>=listingCap?"#ef4444":"#6366f1",fontWeight:"bold",whiteSpace:"nowrap" }}>📋{live}</span>
                            <button className="b" onClick={()=>unlistItem(item.id,live)} style={{ padding:"4px 6px",border:"none",borderRadius:5,fontFamily:"monospace",fontSize:9,cursor:"pointer",background:"#2a1010",color:"#f87171" }}>↩</button>
                          </div>
                          {live>0&&(()=>{
                            const base=item.buyPrice; const listed=itemPrices[item.id]||base;
                            const sweetSpot=base*2; const penalty=Math.min(1,Math.pow(sweetSpot/Math.max(sweetSpot,listed),4));
                            const convPct=Math.round((0.10+(websiteScore/100)*0.55)*penalty*100);
                            return(
                              <div style={{ display:"flex",gap:6,alignItems:"center",fontSize:8 }}>
                                <span style={{ color:"#38385a" }}>price:</span>
                                <input type="number" min={item.buyPrice} value={itemPrices[item.id]||item.buyPrice} onChange={e=>setItemPrices(p=>({...p,[item.id]:Math.max(item.buyPrice,parseInt(e.target.value)||item.buyPrice)}))}
                                  style={{ width:60,background:"#0c0c1a",border:`1px solid ${listed>sweetSpot?"#ef444460":"#1a1740"}`,borderRadius:4,color:"#fbbf24",fontFamily:"monospace",fontSize:10,padding:"2px 4px",textAlign:"center" }} />
                                <span style={{ color:convPct>30?"#22c55e":convPct>15?"#f59e0b":"#ef4444" }}>{convPct}% conv</span>
                              </div>
                            );
                          })()}
                        </div>
                      );
                    })()}
                    {(inventory[item.id]||0)>0&&!siteActive&&(
                      <div style={{ fontSize:8,color:"#38385a",textAlign:"center" }}>Launch site to list</div>
                    )}
                  </div>
                ))}
              </div>
              {ITEMS.filter(i=>i.level>level).length>0&&(
                <>
                  <div style={{ margin:"16px 0 8px",color:"#38385a",fontSize:10 }}>🔒 LOCKED — LEVEL UP TO UNLOCK</div>
                  <div style={{ display:"grid",gridTemplateColumns:"repeat(auto-fill,minmax(185px,1fr))",gap:10 }}>
                    {ITEMS.filter(i=>i.level>level).map(item=>(
                      <div key={item.id} style={{ background:"#080810",border:"1px solid #10101e",borderRadius:10,padding:12,opacity:.35,filter:"grayscale(1)" }}>
                        <div style={{ fontSize:24 }}>{item.emoji}</div>
                        <div style={{ fontSize:11,fontWeight:"bold",color:"#38385a",marginTop:3 }}>{item.name}</div>
                        <div style={{ fontSize:9,color:"#252538",marginTop:3 }}>🔒 Level {item.level}</div>
                      </div>
                    ))}
                  </div>
                </>
              )}
            </div>
          )}

          {/* ══ WEBSITE ══ */}
          {tab==="website" && (
            <div>
              {!siteActive?(
                <div style={{ maxWidth:480,margin:"0 auto",padding:"24px 16px" }}>
                  <div style={{ background:"#080818",border:"1px solid #2d1060",borderRadius:16,padding:"28px 24px",textAlign:"center",marginBottom:16 }}>
                    <div style={{ fontSize:44,marginBottom:10 }}>🌐</div>
                    <div style={{ fontSize:18,fontWeight:"bold",color:"#a855f7",marginBottom:4,fontFamily:"monospace" }}>BUILD YOUR EMPIRE</div>
                    <div style={{ fontSize:10,color:"#38385a",marginBottom:20,letterSpacing:1 }}>FAKE STOREFRONT • REAL MONEY</div>
                    <div style={{ display:"flex",gap:8,justifyContent:"center",alignItems:"center",marginBottom:16 }}>
                      <input type="text" value={siteName} onChange={e=>setSiteName(e.target.value)} placeholder="Site name..."
                        style={{ background:"#0c0c1a",border:"1px solid #3b2066",borderRadius:8,color:"#e2e8f0",fontFamily:"monospace",fontSize:13,padding:"8px 12px",textAlign:"center",width:180 }} />
                      <button className="b" onClick={()=>setSiteName(SITE_NAMES[Math.floor(Math.random()*SITE_NAMES.length)])} style={{ background:"#1a1740",border:"1px solid #3b2066",color:"#a855f7",borderRadius:8,padding:"8px 10px",fontFamily:"monospace",fontSize:11,cursor:"pointer",whiteSpace:"nowrap" }}>🎲 Random</button>
                    </div>
                    <div style={{ fontSize:9,color:"#252538",marginBottom:16 }}>www.{siteName.toLowerCase().replace(/\s/g,"")}.com</div>
                    <button className="b" onClick={launchSite} style={{ background:"linear-gradient(135deg,#7c3aed,#4f46e5)",color:"white",border:"none",borderRadius:10,padding:"12px 36px",fontFamily:"monospace",fontSize:14,fontWeight:"bold",cursor:"pointer",letterSpacing:1 }}>🚀 GO LIVE</button>
                  </div>
                  <div style={{ display:"grid",gridTemplateColumns:"1fr 1fr 1fr",gap:8 }}>
                    {[{i:"🎨",t:"Themes",d:"9 custom designs"},{i:"⚡",t:"Features",d:"12 upgrades"},{i:"📣",t:"Ads",d:"8 traffic sources"},{i:"💰",t:"Pricing",d:"Dynamic sweet spot"},{i:"🖥️",t:"RAM",d:"Up to 999 slots"},{i:"👁️",t:"Preview",d:"See what buyers see"}].map(f=>(
                      <div key={f.t} style={{ background:"#080818",border:"1px solid #1a1740",borderRadius:10,padding:"10px 8px",textAlign:"center" }}>
                        <div style={{ fontSize:18,marginBottom:4 }}>{f.i}</div>
                        <div style={{ fontSize:10,fontWeight:"bold",color:"#6060a0" }}>{f.t}</div>
                        <div style={{ fontSize:8,color:"#252538",marginTop:2 }}>{f.d}</div>
                      </div>
                    ))}
                  </div>
                </div>
              ):(
                <div>
                  <div style={{ display:"flex",gap:4,marginBottom:14,flexWrap:"wrap" }}>
                    {["overview","design","features","ads","pricing","ram","preview"].map(t=>(
                      <button key={t} className="b" onClick={()=>setWebsiteTab(t)} style={{ padding:"5px 11px",borderRadius:6,border:"none",fontFamily:"monospace",fontSize:10,cursor:"pointer",background:websiteTab===t?"#a855f7":"#1a1740",color:websiteTab===t?"#fff":"#6060a0",fontWeight:websiteTab===t?"bold":"normal",textTransform:"capitalize" }}>{t}</button>
                    ))}
                  </div>

                  {websiteTab==="overview"&&(
                    <div>
                      <div style={{ background:"#080818",border:"1px solid #22c55e40",borderRadius:10,padding:"10px 14px",marginBottom:12,display:"flex",justifyContent:"space-between",alignItems:"center",flexWrap:"wrap",gap:8 }}>
                        <div>
                          <div style={{ fontSize:9,color:"#38385a",marginBottom:2 }}>LIVE SITE</div>
                          <div style={{ fontSize:14,fontWeight:"bold",color:"#a855f7" }}>🌐 {siteName}.com</div>
                          <div style={{ fontSize:9,color:"#22c55e",marginTop:2 }}>● ONLINE</div>
                        </div>
                        <div style={{ display:"flex",gap:8,alignItems:"center" }}>
                          <input value={siteName} onChange={e=>setSiteName(e.target.value)} style={{ background:"#0c0c1a",border:"1px solid #1a1740",borderRadius:6,color:"#e2e8f0",fontFamily:"monospace",fontSize:11,padding:"4px 8px",width:120 }} />
                          <button className="b" onClick={launchSite} style={{ background:"#1a0808",border:"1px solid #7f1d1d",color:"#f87171",borderRadius:6,padding:"5px 10px",fontFamily:"monospace",fontSize:10,cursor:"pointer" }}>🔴 Take Offline</button>
                        </div>
                      </div>
                      <div style={{ display:"grid",gridTemplateColumns:"repeat(auto-fill,minmax(140px,1fr))",gap:10,marginBottom:14 }}>
                        {[
                          {l:"Site Score",v:`${websiteScore}/100`,c:"#6366f1"},
                          {l:"Price Mult",v:`×${priceMult.toFixed(2)}`,c:"#f59e0b"},
                          {l:"Items Listed",v:`${totalListed}/${listingCap}`,c:"#a855f7"},
                          {l:"Total Sold",v:totalSold,c:"#22c55e"},
                          {l:"Visitors",v:totalVisitors.toLocaleString(),c:"#0ea5e9"},
                          {l:"Active Ads",v:`${activeAds.length}/${ADS.length}`,c:"#ec4899"},
                        ].map(s=>(
                          <div key={s.l} style={{ background:"#0c0c1a",border:"1px solid #1a1740",borderRadius:10,padding:10,textAlign:"center" }}>
                            <div style={{ fontSize:15,fontWeight:"bold",color:s.c }}>{s.v}</div>
                            <div style={{ fontSize:8,color:"#38385a",marginTop:2 }}>{s.l}</div>
                          </div>
                        ))}
                      </div>
                      <div style={{ background:"#0c0c1a",border:"1px solid #1a1740",borderRadius:10,padding:12,marginBottom:12 }}>
                        <div style={{ display:"flex",gap:8 }}>
                          <span style={{ fontSize:9,color:"#38385a" }}>RAM:</span>
                          <span style={{ fontSize:9,color:"#6366f1",fontWeight:"bold" }}>{(RAM_TIERS.find(r=>r.id===siteRam)||RAM_TIERS[0]).label}</span>
                          <span style={{ fontSize:9,color:"#38385a" }}>— {listingCap} listing slots</span>
                        </div>
                        <div style={{ display:"flex",alignItems:"center",justifyContent:"space-between",marginTop:6 }}>
                          <div style={{ display:"flex",gap:6 }}>
                            {siteFeatures.map(fid=>{ const f=FEATURES.find(x=>x.id===fid); return f?<span key={fid} title={f.name} style={{ fontSize:14 }}>{f.emoji}</span>:null; })}
                          </div>
                          <span style={{ fontSize:9,color:"#38385a" }}>{siteFeatures.length}/{FEATURES.length} features</span>
                        </div>
                      </div>
                      <div style={{ background:"#080818",border:"1px solid #1a1740",borderRadius:10,padding:12 }}>
                        <div style={{ fontSize:9,color:"#38385a",marginBottom:10,letterSpacing:1 }}>📊 PERFORMANCE</div>
                        <div style={{ display:"grid",gridTemplateColumns:"1fr 1fr",gap:8 }}>
                          {[
                            {l:"Sales/min",v:salesLastMin>0?`~${formatMoney(salesLastMin)}`:"—",c:"#22c55e"},
                            {l:"Conv Rate",v:`${Math.round((0.10+(websiteScore/100)*0.55)*100)}%`,c:"#3b82f6"},
                            {l:"Traffic/tick",v:`+${trafficPerTick}`,c:"#0ea5e9"},
                            {l:"Trust",v:`${Math.min(100,Math.round((websiteScore/100)*100))}%`,c:"#a855f7"},
                          ].map(s=>(
                            <div key={s.l} style={{ display:"flex",justifyContent:"space-between",padding:"4px 0",borderBottom:"1px solid #0c0c1a" }}>
                              <span style={{ fontSize:9,color:"#38385a" }}>{s.l}</span>
                              <span style={{ fontSize:9,fontWeight:"bold",color:s.c }}>{s.v}</span>
                            </div>
                          ))}
                        </div>
                      </div>
                    </div>
                  )}

                  {websiteTab==="design"&&(
                    <div>
                      <div style={{ display:"grid",gridTemplateColumns:"repeat(auto-fill,minmax(170px,1fr))",gap:10 }}>
                        {THEMES.map(theme=>{
                          const isActive=siteTheme===theme.id; const owned=isActive||theme.cost===0;
                          return (
                            <div key={theme.id} className="c" style={{ background:isActive?"#0a0520":"#0c0c1a",border:`2px solid ${isActive?"#a855f7":"#1a1740"}`,borderRadius:10,padding:12 }}>
                              <div style={{ fontSize:28,marginBottom:6 }}>{theme.emoji}</div>
                              <div style={{ fontSize:12,fontWeight:"bold",color:isActive?"#a855f7":"#e2e8f0",marginBottom:3 }}>{theme.name}</div>
                              <div style={{ fontSize:9,color:"#38385a",marginBottom:8 }}>{theme.desc}</div>
                              <div style={{ display:"flex",gap:12,fontSize:9,marginBottom:10 }}>
                                <span style={{ color:"#f59e0b" }}>×{theme.priceBonus} price</span>
                                {theme.trustBonus>0&&<span style={{ color:"#22c55e" }}>+{theme.trustBonus} trust</span>}
                              </div>
                              <button className="b" onClick={()=>buyTheme(theme)} disabled={isActive} style={{ width:"100%",padding:7,border:"none",borderRadius:7,fontFamily:"monospace",fontSize:10,fontWeight:"bold",cursor:isActive?"default":"pointer",background:isActive?"#2a1060":cash>=theme.cost?"linear-gradient(135deg,#7c3aed,#4f46e5)":"#1a1740",color:isActive?"#a855f7":cash>=theme.cost?"white":"#38385a" }}>
                                {isActive?"✓ ACTIVE":theme.cost===0?"FREE":cash>=theme.cost?`BUY ${formatMoney(theme.cost)}`:`NEED ${formatMoney(theme.cost-cash)} MORE`}
                              </button>
                            </div>
                          );
                        })}
                      </div>
                    </div>
                  )}

                  {websiteTab==="features"&&(
                    <div>
                      <div style={{ display:"grid",gridTemplateColumns:"repeat(auto-fill,minmax(180px,1fr))",gap:10 }}>
                        {FEATURES.map(feat=>{
                          const owned=siteFeatures.includes(feat.id);
                          return (
                            <div key={feat.id} className="c" style={{ background:owned?"#060f06":"#0c0c1a",border:`1px solid ${owned?"#166534":"#1a1740"}`,borderRadius:10,padding:12 }}>
                              <div style={{ fontSize:26 }}>{feat.emoji}</div>
                              <div style={{ fontSize:11,fontWeight:"bold",color:owned?"#22c55e":"#e2e8f0",margin:"4px 0 3px" }}>{feat.name}</div>
                              <div style={{ fontSize:9,color:"#38385a",marginBottom:8 }}>{feat.desc}</div>
                              <div style={{ display:"flex",gap:12,fontSize:9,marginBottom:10 }}>
                                <span style={{ color:"#f59e0b" }}>×{feat.priceBonus} price</span>
                                {feat.trustBonus>0&&<span style={{ color:"#22c55e" }}>+{feat.trustBonus} trust</span>}
                              </div>
                              <button className="b" onClick={()=>buyFeature(feat)} disabled={owned} style={{ width:"100%",padding:7,border:"none",borderRadius:7,fontFamily:"monospace",fontSize:10,fontWeight:"bold",cursor:owned?"default":"pointer",background:owned?"#1a3a1a":cash>=feat.cost?"linear-gradient(135deg,#14532d,#166534)":"#1a1740",color:owned?"#22c55e":cash>=feat.cost?"white":"#38385a" }}>
                                {owned?"✓ ACTIVE":cash>=feat.cost?`BUY ${formatMoney(feat.cost)}`:`NEED ${formatMoney(feat.cost-cash)} MORE`}
                              </button>
                            </div>
                          );
                        })}
                      </div>
                    </div>
                  )}

                  {websiteTab==="ads"&&(
                    <div>
                      <div style={{ display:"grid",gridTemplateColumns:"repeat(auto-fill,minmax(190px,1fr))",gap:10 }}>
                        {ADS.map(ad=>{
                          const running=activeAds.includes(ad.id);
                          return (
                            <div key={ad.id} className="c" style={{ background:running?"#0a0520":"#0c0c1a",border:`1px solid ${running?"#7c3aed":"#1a1740"}`,borderRadius:10,padding:12 }}>
                              <div style={{ fontSize:26 }}>{ad.emoji}</div>
                              <div style={{ fontSize:11,fontWeight:"bold",color:running?"#a855f7":"#e2e8f0",margin:"4px 0 3px" }}>{ad.name}</div>
                              <div style={{ fontSize:9,color:"#38385a",marginBottom:8 }}>{ad.desc}</div>
                              <div style={{ display:"flex",gap:8,fontSize:9,flexWrap:"wrap",marginBottom:10 }}>
                                <span style={{ color:"#f59e0b" }}>one-time: {formatMoney(ad.cost)}</span>
                                <span style={{ color:"#22c55e" }}>+{ad.trafficBonus} traffic</span>
                                <span style={{ color:"#f59e0b" }}>×{ad.convBonus} conv</span>
                              </div>
                              <button className="b" onClick={()=>toggleAd(ad)} disabled={running} style={{ width:"100%",padding:7,border:"none",borderRadius:7,fontFamily:"monospace",fontSize:10,fontWeight:"bold",cursor:running?"default":"pointer",background:running?"#1a3a1a":cash>=ad.cost?"linear-gradient(135deg,#7c3aed,#4f46e5)":"#1a1740",color:running?"#22c55e":cash>=ad.cost?"white":"#38385a" }}>
                                {running?"✓ RUNNING":cash>=ad.cost?"▶ BUY & LAUNCH":`NEED ${formatMoney(ad.cost-cash)} MORE`}
                              </button>
                            </div>
                          );
                        })}
                      </div>
                    </div>
                  )}

                  {websiteTab==="pricing"&&(
                    <div>
                      <div style={{ fontSize:9,color:"#38385a",marginBottom:10 }}>Price any unlocked item — even before you buy it. Sweet spot = 2× cost. After 2× demand drops fast. Max 4×.</div>
                      <div style={{ display:"grid",gridTemplateColumns:"repeat(auto-fill,minmax(220px,1fr))",gap:10 }}>
                        {ITEMS.filter(i=>i.level<=level).map(item=>{
                          const base=item.buyPrice;
                          const price=itemPrices[item.id]||base;
                          const sweetSpot=base*2;
                          const maxPrice=base*4;
                          // Steep drop after 2x: up to 2x uses gentle penalty, after 2x very sharp
                          const ratio=price/sweetSpot;
                          const penalty=ratio<=1 ? 1 : ratio<=2 ? Math.pow(1/ratio,2) : Math.pow(1/ratio,6);
                          const demandPct=Math.round(Math.min(1,penalty)*100); // 0-100, pure price demand
                          const convPct=Math.round((0.10+(websiteScore/100)*0.55)*Math.min(1,penalty)*100);
                          const inStock=(inventory[item.id]||0); const onSite=(listedItems[item.id]||0);
                          const zone=price<=sweetSpot?"green":price<=base*3?"yellow":"red";
                          return (
                            <div key={item.id} style={{ background:"#0c0c1a",border:`1px solid ${onSite>0?"#2d1f5e":inStock>0?"#1a2a1a":"#1a1740"}`,borderRadius:10,padding:14 }}>
                              <div style={{ display:"flex",justifyContent:"space-between",marginBottom:6,fontSize:12 }}>
                                <span>{item.emoji} {item.name}</span>
                                <div style={{ display:"flex",gap:6,fontSize:9 }}>
                                  {inStock>0&&<span style={{ color:"#14b8a6" }}>×{inStock} stocked</span>}
                                  {onSite>0&&<span style={{ color:"#a855f7" }}>×{onSite} live</span>}
                                  {inStock===0&&onSite===0&&<span style={{ color:"#252538" }}>not owned</span>}
                                </div>
                              </div>
                              <div style={{ fontSize:8,color:"#38385a",marginBottom:4,display:"flex",justifyContent:"space-between" }}>
                                <span>Cost {formatMoney(base)} · Sweet {formatMoney(sweetSpot)} · Max {formatMoney(maxPrice)}</span>
                                <span style={{ color:zone==="green"?"#22c55e":zone==="yellow"?"#f59e0b":"#ef4444" }}>
                                  {zone==="green"?"✓ ideal":zone==="yellow"?"⚠ slow":"💀 barely sells"}
                                </span>
                              </div>
                              <input type="range" min={base} max={maxPrice} step={Math.max(1,Math.floor(base/10))} value={Math.min(price,maxPrice)} onChange={e=>setItemPrices(p=>({...p,[item.id]:parseInt(e.target.value)}))} style={{ width:"100%",marginBottom:4,accentColor:zone==="green"?"#22c55e":zone==="yellow"?"#f59e0b":"#ef4444" }} />
                              <div style={{ marginBottom:4 }}>
                                <div style={{ display:"flex",justifyContent:"space-between",fontSize:8,color:"#38385a",marginBottom:2 }}>
                                  <span>demand</span>
                                  <span>{demandPct}%</span>
                                </div>
                                <div style={{ height:5,background:"#1a1740",borderRadius:3,overflow:"hidden",marginBottom:3 }}>
                                  <div style={{ height:"100%",width:`${demandPct}%`,background:demandPct>66?"#22c55e":demandPct>33?"#f59e0b":"#ef4444",transition:"width .15s",borderRadius:3 }} />
                                </div>
                              </div>
                              <div style={{ fontSize:9,color:"#38385a" }}>sale chance: <span style={{ color:convPct>30?"#22c55e":convPct>15?"#f59e0b":"#ef4444",fontWeight:"bold" }}>{convPct}%</span></div>
                              <div style={{ fontSize:10,fontWeight:"bold",color:"#fbbf24" }}>{formatMoney(Math.min(price,maxPrice))}</div>
                            </div>
                          );
                        })}
                      </div>
                    </div>
                  )}

                  {websiteTab==="ram"&&(()=>{
                    return (
                      <div>
                        <div style={{ background:"#080818",border:"1px solid #1a1740",borderRadius:10,padding:14,marginBottom:14 }}>
                          <div style={{ display:"flex",justifyContent:"space-between",fontSize:11,marginBottom:8 }}>
                            <span style={{ color:"#6366f1",fontWeight:"bold" }}>Current: {(RAM_TIERS.find(r=>r.id===siteRam)||RAM_TIERS[0]).label}</span>
                            <span style={{ color:totalListed>=listingCap?"#ef4444":"#38385a" }}>{totalListed}/{listingCap} slots used</span>
                          </div>
                          <div style={{ background:"#1a1740",borderRadius:4,height:8,overflow:"hidden" }}>
                            <div style={{ width:`${Math.min(100,(totalListed/listingCap)*100)}%`,height:"100%",background:totalListed>=listingCap?"#ef4444":"linear-gradient(90deg,#6366f1,#a855f7)",transition:"width .3s" }} />
                          </div>
                        </div>
                        <div style={{ display:"flex",flexDirection:"column",gap:8 }}>
                          {RAM_TIERS.map(ram=>{
                            const isCurrent=siteRam===ram.id;
                            const owned=RAM_TIERS.findIndex(r=>r.id===siteRam)>=RAM_TIERS.findIndex(r=>r.id===ram.id);
                            return (
                              <div key={ram.id} style={{ background:isCurrent?"#0d0820":owned?"#070f07":"#0c0c1a",border:`2px solid ${isCurrent?"#6366f1":owned?"#166534":"#1a1740"}`,borderRadius:10,padding:12,display:"flex",alignItems:"center",gap:12 }}>
                                <div style={{ flex:1 }}>
                                  <div style={{ display:"flex",gap:8,alignItems:"center",marginBottom:4 }}>
                                    <span style={{ fontSize:12,fontWeight:"bold",color:isCurrent?"#a5b4fc":owned?"#22c55e":"#e2e8f0" }}>{ram.label}</span>
                                    <span style={{ fontSize:10,color:"#6366f1" }}>{ram.slots} listing slots</span>
                                    {isCurrent&&<span style={{ fontSize:8,background:"#1e1b4b",color:"#a5b4fc",borderRadius:4,padding:"1px 6px" }}>CURRENT</span>}
                                  </div>
                                </div>
                                <button className="b" onClick={()=>{ if(!owned&&!isCurrent&&cash>=ram.cost){ setCash(c=>c-ram.cost); setSiteRam(ram.id); addLog(`💾 RAM upgraded to ${ram.label}`); showNotif(`RAM upgraded to ${ram.label}!`,"success"); }}} disabled={owned||isCurrent} style={{ padding:"6px 14px",border:"none",borderRadius:7,fontFamily:"monospace",fontSize:10,fontWeight:"bold",cursor:owned||isCurrent?"default":"pointer",background:isCurrent?"#1e1b4b":owned?"#1a3a1a":cash>=ram.cost?"linear-gradient(135deg,#6366f1,#4f46e5)":"#1a1740",color:isCurrent?"#a5b4fc":owned?"#22c55e":cash>=ram.cost?"white":"#38385a",whiteSpace:"nowrap" }}>
                                  {isCurrent?"INSTALLED":owned?"✓ OWNED":ram.cost===0?"FREE":cash>=ram.cost?formatMoney(ram.cost):`NEED ${formatMoney(ram.cost-cash)} MORE`}
                                </button>
                              </div>
                            );
                          })}
                        </div>
                      </div>
                    );
                  })()}

                  {websiteTab==="preview"&&(
                    <div>
                      <WebsitePreview theme={siteTheme} features={siteFeatures} siteName={siteName} inventory={listedItems} itemPrices={itemPrices} priceMult={priceMult} />
                    </div>
                  )}
                </div>
              )}
            </div>
          )}

          {/* ══ SIDE HUSTLE ══ */}
          {tab==="hustle"&&(()=>{
            const SCAMS = [
              {
                id:"random", name:"Random Cold Call", emoji:"📞",
                successRate:"5–8%", payout:"$1–2", minRate:0.05, maxRate:0.08, minPay:1, maxPay:2, heatGain:1,
                desc:"Dial a random number. Claim they won a prize. Most hang up.",
                steps:[
                  { you_win:["Hi, this is David from National Rewards — you've been selected for a $500 cash prize!","Good afternoon! Your number was drawn in our monthly sweepstakes — congratulations!","Hello! You've qualified for a special government relief fund. I'm calling to help you claim it."], you_lose:["Hi, this is David from National Rewards — you've been selected for a $500 cash prize!","Good afternoon! Your number was drawn in our monthly sweepstakes — congratulations!","Hello! You've qualified for a special government relief fund. I'm calling to help you claim it."], them_win:"Oh my goodness, really?! I never win anything!", them_lose:"I'm not interested. Please remove me from your list." },
                  { you_win:["All I need is a small $2 processing fee on your card to release the prize.","We just need to verify your identity — a $2 deposit, fully refunded with your prize.","The only thing holding it up is a tiny $2 admin fee. Standard procedure."], you_lose:["I completely understand your hesitation — but this is 100% legitimate, I promise.","We get that reaction a lot honestly, but thousands have already claimed. You'd be turning down $500!","No pressure at all — I can hold your prize for 24 hours if you'd like to verify us first."], them_win:"Okay... I guess $2 isn't much. Let me get my wallet.", them_lose:"I knew it. This is a scam. I'm hanging up." },
                  { you_win:["Yes, completely legitimate — you can verify us at NationalRewards dot com!","Absolutely registered. Your prize will arrive within 5 business days.","I understand the hesitation — thousands of people have already claimed this."], you_lose:["Please don't hang up — let me give you our verification number so you can confirm this is real.","I understand completely. Can I at least give you a callback number so you can verify us?","I'm sorry to have bothered you. Just know you're leaving $500 on the table."], them_win:"Alright, alright. I've entered the card. When do I get the money?", them_lose:"I'm calling the police. Don't call this number again." },
                ],
                win_end:"💰 They fell for it! Card charged.", lose_end:"❌ They didn't buy it. Hung up.",
              },
              {
                id:"google", name:"Fake Google Support", emoji:"🔧",
                successRate:"8–10%", payout:"$2–4", minRate:0.08, maxRate:0.10, minPay:2, maxPay:4, heatGain:2.5,
                desc:"'Your account has been hacked. We need to verify your identity.' Classic.",
                steps:[
                  { you_win:["Hello, this is Google Security. We've detected suspicious login attempts on your account.","Hi, I'm calling from the Google Account Safety team. Your account has been compromised.","Good day — Google's system flagged your account for unusual activity. I'm here to help."], you_lose:["Hello, this is Google Security. We've detected suspicious login attempts on your account.","Hi, I'm calling from the Google Account Safety team. Your account has been compromised.","Good day — Google's system flagged your account for unusual activity. I'm here to help."], them_win:"Oh no! What kind of activity? Should I be worried?", them_lose:"Google doesn't cold call people. Who is this really?" },
                  { you_win:["To secure your account, I need to verify your identity with a $3 refundable security hold.","We'll lock the hackers out immediately — just a $3 verification charge to confirm it's you.","Standard procedure: a $3 temporary hold on your card, fully reversed within 24 hours."], you_lose:["I assure you, this is standard Google security protocol for compromised accounts.","I completely understand your skepticism — here's my employee badge number: GS-4471-B.","I can transfer you to my supervisor if you'd like further confirmation of who we are."], them_win:"Okay okay, I just want my account safe. What do I do?", them_lose:"My nephew works at Google. I'm going to call him right now." },
                  { you_win:["Perfect. Once confirmed, your account will be fully secured. The hold releases automatically.","Great — you'll receive a confirmation from security@google-accounts-verify.com shortly.","Excellent. Your account is being restored. The refund processes in 1–3 days."], you_lose:["Please don't do that yet — your account could be wiped while we're on hold.","By all means, but the hackers are active right now and every second counts.","Of course — but while you do that, your saved passwords are exposed. Just so you know."], them_win:"Alright, I've done it. Is everything safe now?", them_lose:"I looked it up. This is a scam. I'm reporting this number." },
                ],
                win_end:"💰 They believed you! Hung up before they Googled it.", lose_end:"❌ They knew. Hung up.",
              },
            ];

            const startCall = (scam) => {
              if(hustleCooldown>0||activeCall) return;
              const success=Math.random()<(scam.minRate+Math.random()*(scam.maxRate-scam.minRate));
              const pay=success?Math.round((scam.minPay+Math.random()*(scam.maxPay-scam.minPay))*100)/100:0;
              setHustleAttempts(a=>a+1);
              setActiveCall({scam,step:0,success,pay,chosen:[]});
            };

            const chooseDialogue = (idx) => {
              if(!activeCall) return;
              const call=activeCall;
              const newChosen=[...call.chosen,idx];
              if(call.step+1>=call.scam.steps.length){
                setActiveCall(null);
                if(call.success){
                  setCash(c=>c+call.pay);
                  setTotalHustleEarned(t=>t+call.pay);
                  setHustleSuccesses(s=>s+1);
                  setHeat(h=>Math.min(100,h+call.scam.heatGain));
                  setHustleResult({success:true,msg:call.scam.win_end,pay:call.pay});
                  addLog(`📞 ${call.scam.name} worked — +${formatMoney(call.pay)}`);
                  awardTrophy("first_hustle");
                  if(hustleSuccesses+1>=10) awardTrophy("hustle_10");
                  if(hustleSuccesses+1>=50) awardTrophy("hustle_50");
                  setHustleCooldown(20);
                } else {
                  setHustleResult({success:false,msg:call.scam.lose_end,pay:0});
                  setHustleCooldown(14);
                }
              } else {
                setActiveCall({...call,step:call.step+1,chosen:newChosen});
              }
            };

            return (
              <div>
                <div style={{ display:"grid",gridTemplateColumns:"repeat(4,1fr)",gap:10,marginBottom:14 }}>
                  {[{l:"Attempts",v:hustleAttempts,c:"#6366f1"},{l:"Successes",v:hustleSuccesses,c:"#22c55e"},{l:"Total Earned",v:formatMoney(totalHustleEarned),c:"#f59e0b"},{l:"Cooldown",v:hustleCooldown>0?`${hustleCooldown}s`:"Ready",c:hustleCooldown>0?"#ef4444":"#22c55e"}].map(s=>(
                    <div key={s.l} style={{ background:"#0c0c1a",border:"1px solid #1a1740",borderRadius:10,padding:10,textAlign:"center" }}>
                      <div style={{ fontSize:14,fontWeight:"bold",color:s.c }}>{s.v}</div>
                      <div style={{ fontSize:8,color:"#38385a",marginTop:2 }}>{s.l}</div>
                    </div>
                  ))}
                </div>

                {activeCall&&(
                  <div style={{ background:"#080820",border:"2px solid #3b2080",borderRadius:12,padding:16,marginBottom:14 }}>
                    <div style={{ display:"flex",justifyContent:"space-between",marginBottom:10 }}>
                      <span style={{ fontSize:13,fontWeight:"bold",color:"#a855f7" }}>{activeCall.scam.emoji} {activeCall.scam.name}</span>
                      <span style={{ fontSize:9,color:activeCall.success?"#22c55e":"#ef4444" }}>{activeCall.success?"They're buying it...":"They're suspicious..."}</span>
                    </div>
                    <div style={{ display:"flex",flexDirection:"column",gap:10,marginBottom:12 }}>
                      {activeCall.chosen.map((chosenIdx,i)=>{
                        const stepData=activeCall.scam.steps[i];
                        const yourLine=(activeCall.success?stepData.you_win:stepData.you_lose)[chosenIdx];
                        return (
                          <div key={i}>
                            <div style={{ display:"flex",gap:8,alignItems:"flex-start",justifyContent:"flex-end",marginBottom:6 }}>
                              <div style={{ background:"#1d1260",borderRadius:"12px 12px 2px 12px",padding:"8px 12px",maxWidth:"80%",fontSize:10,color:"#c4b5fd" }}>{yourLine}</div>
                              <span style={{ fontSize:16 }}>🕵️</span>
                            </div>
                            <div style={{ display:"flex",gap:8,alignItems:"flex-start" }}>
                              <span style={{ fontSize:16 }}>👤</span>
                              <div style={{ background:activeCall.success?"#071407":"#140707",borderRadius:"12px 12px 12px 2px",padding:"8px 12px",maxWidth:"80%",fontSize:10,color:activeCall.success?"#86efac":"#fca5a5" }}>{activeCall.success?stepData.them_win:stepData.them_lose}</div>
                            </div>
                          </div>
                        );
                      })}
                    </div>
                    <div style={{ background:"#0d0d22",border:"1px solid #2d2060",borderRadius:8,padding:12 }}>
                      <div style={{ fontSize:9,color:"#6060a0",marginBottom:10,letterSpacing:1 }}>STEP {activeCall.step+1}/{activeCall.scam.steps.length} — CHOOSE YOUR LINE:</div>
                      <div style={{ display:"flex",flexDirection:"column",gap:8 }}>
                        {(activeCall.success?activeCall.scam.steps[activeCall.step].you_win:activeCall.scam.steps[activeCall.step].you_lose).map((line,idx)=>(
                          <button key={idx} className="b" onClick={()=>chooseDialogue(idx)} style={{ background:"#1a1740",border:"1px solid #2d2060",borderRadius:8,padding:"8px 12px",color:"#c4b5fd",fontFamily:"monospace",fontSize:10,cursor:"pointer",textAlign:"left",lineHeight:1.4 }}>{line}</button>
                        ))}
                      </div>
                    </div>
                  </div>
                )}

                {hustleResult&&!activeCall&&(
                  <div style={{ background:hustleResult.success?"#071407":"#140707",border:`1px solid ${hustleResult.success?"#166534":"#7f1d1d"}`,borderRadius:10,padding:14,marginBottom:14,fontSize:11,color:hustleResult.success?"#86efac":"#fca5a5" }}>
                    {hustleResult.msg}{hustleResult.success&&<span style={{ color:"#22c55e",fontWeight:"bold" }}> +{formatMoney(hustleResult.pay)}</span>}
                  </div>
                )}

                <div style={{ display:"grid",gridTemplateColumns:"1fr 1fr",gap:12 }}>
                  {SCAMS.map(scam=>(
                    <div key={scam.id} style={{ background:"#0c0c1a",border:"1px solid #1a1740",borderRadius:12,padding:14 }}>
                      <div style={{ fontSize:28,marginBottom:6 }}>{scam.emoji}</div>
                      <div style={{ fontSize:13,fontWeight:"bold",color:"#e2e8f0",marginBottom:4 }}>{scam.name}</div>
                      <div style={{ fontSize:9,color:"#38385a",marginBottom:10,lineHeight:1.5 }}>{scam.desc}</div>
                      <div style={{ display:"flex",gap:8,fontSize:9,marginBottom:12,flexWrap:"wrap" }}>
                        <span style={{ color:"#22c55e" }}>✓ {scam.successRate}</span>
                        <span style={{ color:"#f59e0b" }}>💰 {scam.payout}</span>
                        <span style={{ color:"#ef4444" }}>🌡️ +{scam.heatGain}</span>
                      </div>
                      <button className="b" onClick={()=>startCall(scam)} disabled={hustleCooldown>0||!!activeCall} style={{ width:"100%",padding:9,border:"none",borderRadius:8,fontFamily:"monospace",fontSize:11,fontWeight:"bold",cursor:hustleCooldown>0||!!activeCall?"not-allowed":"pointer",background:hustleCooldown>0||!!activeCall?"#1a1740":"linear-gradient(135deg,#7c3aed,#4f46e5)",color:hustleCooldown>0||!!activeCall?"#38385a":"white" }}>
                        {activeCall?"IN PROGRESS":hustleCooldown>0?`COOLDOWN ${hustleCooldown}s`:"📞 DIAL"}
                      </button>
                    </div>
                  ))}
                </div>

                <div style={{ background:"#080810",border:"1px solid #1a1740",borderRadius:10,padding:14,marginTop:14 }}>
                  <div style={{ fontSize:9,color:"#252538",lineHeight:1.9 }}>
                    <div>📊 Success rates improve with practice — pick lines carefully</div>
                    <div>🌡️ Every scam attempt raises heat, successful or not</div>
                    <div>⏱️ Cooldown: 20s on success, 14s on fail</div>
                  </div>
                </div>
              </div>
            );
          })()}

          {/* ══ BASES ══ */}
          {tab==="bases"&&(()=>{
            const curIdx=BASES.findIndex(b=>b.id===currentBase);
            const base=BASES[curIdx];
            const curTotal=Object.values(inventory).reduce((s,v)=>s+v,0);
            return (
              <div>
                <div style={{ fontSize:10,color:"#38385a",marginBottom:4 }}>BASE OF OPERATIONS — LIMITS INVENTORY & AFFECTS HEAT DECAY + PASSIVE INCOME</div>
                <div style={{ background:"#080820",border:"2px solid #3b2080",borderRadius:12,padding:16,marginBottom:16,display:"flex",gap:16,alignItems:"center" }}>
                  <div style={{ fontSize:48 }}>{base.emoji}</div>
                  <div style={{ flex:1 }}>
                    <div style={{ fontSize:14,fontWeight:"bold",color:"#a855f7",marginBottom:2 }}>{base.name}</div>
                    <div style={{ fontSize:10,color:"#6060a0",marginBottom:8 }}>{base.flavor}</div>
                    <div style={{ display:"flex",gap:16,flexWrap:"wrap",fontSize:10 }}>
                      <span style={{ color:"#a855f7" }}>📦 {curTotal}/{base.cap}</span>
                      <span style={{ color:"#3b82f6" }}>❄️ -{base.heatDecay}/s</span>
                      <span style={{ color:"#22c55e" }}>💰 +${base.passiveIncome}/min</span>
                    </div>
                    <div style={{ marginTop:8 }}>
                      <div style={{ height:6,background:"#1a1740",borderRadius:3,overflow:"hidden" }}>
                        <div style={{ height:"100%",width:`${Math.min(100,(curTotal/base.cap)*100)}%`,background:curTotal>=base.cap?"#ef4444":"linear-gradient(90deg,#6366f1,#a855f7)",transition:"width .3s",borderRadius:3 }} />
                      </div>
                      <div style={{ fontSize:8,color:curTotal>=base.cap?"#ef4444":"#38385a",marginTop:2 }}>{curTotal>=base.cap?"⚠️ FULL":`${base.cap-curTotal} slots free`}</div>
                    </div>
                  </div>
                </div>
                <div style={{ display:"grid",gridTemplateColumns:"repeat(auto-fill,minmax(260px,1fr))",gap:12 }}>
                  {BASES.map((b,i)=>{
                    const isOwned=i<=curIdx; const isCurrent=b.id===currentBase;
                    const canBuy=i===curIdx+1&&b.levelReq<=level; const locked=b.levelReq>level;
                    return (
                      <div key={b.id} style={{ background:isCurrent?"#0a0520":isOwned?"#070f07":"#0c0c1a",border:`2px solid ${isCurrent?"#a855f7":isOwned?"#166534":locked?"#111120":"#1a1740"}`,borderRadius:12,padding:14,opacity:locked&&!isCurrent?0.45:1 }}>
                        <div style={{ display:"flex",justifyContent:"space-between",alignItems:"flex-start",marginBottom:8 }}>
                          <div style={{ fontSize:36 }}>{b.emoji}</div>
                          {isCurrent&&<div style={{ background:"#3b2080",color:"#a855f7",borderRadius:6,padding:"2px 8px",fontSize:9,fontWeight:"bold" }}>CURRENT</div>}
                          {isOwned&&!isCurrent&&<div style={{ background:"#1a3a1a",color:"#22c55e",borderRadius:6,padding:"2px 8px",fontSize:9 }}>✓</div>}
                          {locked&&<div style={{ background:"#1a1020",color:"#555570",borderRadius:6,padding:"2px 8px",fontSize:9 }}>LVL {b.levelReq}</div>}
                        </div>
                        <div style={{ fontSize:13,fontWeight:"bold",color:isCurrent?"#a855f7":isOwned?"#22c55e":"#e2e8f0",marginBottom:3 }}>{b.name}</div>
                        <div style={{ fontSize:9,color:"#38385a",marginBottom:10,lineHeight:1.5 }}>{b.desc}</div>
                        <div style={{ display:"grid",gridTemplateColumns:"1fr 1fr 1fr",gap:4,marginBottom:12 }}>
                          <div style={{ background:"#1a1740",borderRadius:6,padding:"5px 4px",textAlign:"center" }}>
                            <div style={{ fontSize:11,fontWeight:"bold",color:"#a855f7" }}>{b.cap.toLocaleString()}</div>
                            <div style={{ fontSize:7,color:"#38385a" }}>SLOTS</div>
                          </div>
                          <div style={{ background:"#1a1740",borderRadius:6,padding:"5px 4px",textAlign:"center" }}>
                            <div style={{ fontSize:11,fontWeight:"bold",color:"#3b82f6" }}>-{b.heatDecay}/s</div>
                            <div style={{ fontSize:7,color:"#38385a" }}>HEAT</div>
                          </div>
                          <div style={{ background:"#1a1740",borderRadius:6,padding:"5px 4px",textAlign:"center" }}>
                            <div style={{ fontSize:11,fontWeight:"bold",color:"#22c55e" }}>+${b.passiveIncome}</div>
                            <div style={{ fontSize:7,color:"#38385a" }}>/min</div>
                          </div>
                        </div>
                        <button className="b" onClick={()=>buyBase(b)} disabled={isCurrent||!canBuy} style={{ width:"100%",padding:8,border:"none",borderRadius:8,fontFamily:"monospace",fontSize:11,fontWeight:"bold",cursor:isCurrent||!canBuy?"not-allowed":"pointer",background:isCurrent?"#2a1060":canBuy&&cash>=b.cost?"linear-gradient(135deg,#7c3aed,#4f46e5)":canBuy?"#1a1740":"#101018",color:isCurrent?"#a855f7":canBuy&&cash>=b.cost?"white":canBuy?"#38385a":"#252538" }}>
                          {isCurrent?"📍 HOME BASE":isOwned&&!isCurrent?"✓ PREVIOUS":locked?`🔒 Lvl ${b.levelReq}`:i>curIdx+1?"🔒 Unlock prev":cash>=b.cost?`MOVE IN — ${formatMoney(b.cost)}`:`NEED ${formatMoney(b.cost-cash)} MORE`}
                        </button>
                      </div>
                    );
                  })}
                </div>
              </div>
            );
          })()}

          {/* ══ SUPPLIERS ══ */}
          {tab==="suppliers"&&(
            <div>
              <div style={{ fontSize:10,color:"#38385a",marginBottom:4 }}>SUPPLIERS — UNLOCK BULK DISCOUNTS ON ALL PURCHASES</div>
              <div style={{ fontSize:9,color:"#252538",marginBottom:14 }}>Requires trust + level • One active at a time • Discount applies to every buy</div>
              {activeSupplier&&(()=>{ const sup=SUPPLIERS.find(s=>s.id===activeSupplier); return sup?(
                <div style={{ background:"#060f06",border:"2px solid #166534",borderRadius:12,padding:14,marginBottom:16,display:"flex",gap:14,alignItems:"center" }}>
                  <div style={{ fontSize:40 }}>{sup.emoji}</div>
                  <div>
                    <div style={{ fontSize:13,fontWeight:"bold",color:"#22c55e" }}>{sup.name} — ACTIVE</div>
                    <div style={{ fontSize:10,color:"#38385a",marginTop:2 }}>{sup.flavor}</div>
                    <div style={{ fontSize:12,color:"#22c55e",fontWeight:"bold",marginTop:6 }}>🏷️ {Math.round(sup.discount*100)}% off all purchases</div>
                  </div>
                </div>
              ):null; })()}
              <div style={{ display:"grid",gridTemplateColumns:"repeat(auto-fill,minmax(260px,1fr))",gap:12 }}>
                {SUPPLIERS.map(sup=>{
                  const isActive=activeSupplier===sup.id; const trustOk=websiteScore>=sup.trustReq; const levelOk=level>=sup.levelReq; const unlocked=trustOk&&levelOk;
                  return (
                    <div key={sup.id} style={{ background:isActive?"#060f06":"#0c0c1a",border:`2px solid ${isActive?"#22c55e":unlocked?"#1a3a1a":"#1a1740"}`,borderRadius:12,padding:14,opacity:unlocked||isActive?1:0.5 }}>
                      <div style={{ display:"flex",justifyContent:"space-between",alignItems:"flex-start",marginBottom:8 }}>
                        <div style={{ fontSize:36 }}>{sup.emoji}</div>
                        <div style={{ fontSize:22,fontWeight:"bold",color:"#22c55e" }}>-{Math.round(sup.discount*100)}%</div>
                      </div>
                      <div style={{ fontSize:13,fontWeight:"bold",color:isActive?"#22c55e":"#e2e8f0",marginBottom:3 }}>{sup.name}</div>
                      <div style={{ fontSize:9,color:"#38385a",marginBottom:10,lineHeight:1.5 }}>{sup.desc}</div>
                      <div style={{ fontSize:9,color:"#252538",fontStyle:"italic",marginBottom:12 }}>"{sup.flavor}"</div>
                      <div style={{ display:"flex",gap:8,marginBottom:12 }}>
                        <div style={{ background:"#1a1740",borderRadius:6,padding:"4px 8px",fontSize:9,color:trustOk?"#22c55e":"#ef4444" }}>{trustOk?"✓":"✗"} Trust {sup.trustReq}</div>
                        <div style={{ background:"#1a1740",borderRadius:6,padding:"4px 8px",fontSize:9,color:levelOk?"#22c55e":"#ef4444" }}>{levelOk?"✓":"✗"} Level {sup.levelReq}</div>
                      </div>
                      <button className="b" onClick={()=>buySupplier(sup)} disabled={isActive||!unlocked} style={{ width:"100%",padding:8,border:"none",borderRadius:8,fontFamily:"monospace",fontSize:11,fontWeight:"bold",cursor:isActive||!unlocked?"not-allowed":"pointer",background:isActive?"#1a3a1a":unlocked?"linear-gradient(135deg,#14532d,#166534)":"#101018",color:isActive?"#22c55e":unlocked?"white":"#252538" }}>
                        {isActive?"✅ CURRENT":!trustOk?`🔒 Need ${sup.trustReq} trust`:!levelOk?`🔒 Need lvl ${sup.levelReq}`:"🤝 LOCK IN DEAL"}
                      </button>
                    </div>
                  );
                })}
              </div>
            </div>
          )}

          {/* ══ TEAM ══ */}
          {tab==="team"&&(()=>{
            const roles=[{role:"buyer",label:"📦 Auto Buyer",desc:"Buys stock automatically."},{role:"pricer",label:"💹 Auto Pricer",desc:"Sets optimal prices."},{role:"lister",label:"🏷️ Auto Lister",desc:"Lists inventory to site."}];
            const totalSalary=hiredTeam.reduce((s,mid)=>s+(TEAM.find(m=>m.id===mid)?.salary||0),0);
            const hasFullTeam=["buyer","pricer","lister"].every(role=>hiredTeam.some(id=>TEAM.find(m=>m.id===id)?.role===role));
            return (
              <div>
                <div style={{ fontSize:10,color:"#38385a",marginBottom:4 }}>TEAM — HIRE SPECIALISTS TO AUTOMATE YOUR OPERATION</div>
                <div style={{ fontSize:9,color:"#252538",marginBottom:6 }}>Need 1 buyer + 1 pricer + 1 lister to activate automation • Salary paid per minute</div>
                {!hasFullTeam&&hiredTeam.length>0&&<div style={{ background:"#1a0808",border:"1px solid #7f1d1d",borderRadius:8,padding:"8px 12px",marginBottom:10,fontSize:10,color:"#f87171" }}>⚠️ Incomplete team — hire one from each section to activate</div>}
                {hasFullTeam&&<div style={{ background:"#061206",border:"1px solid #166534",borderRadius:8,padding:"6px 12px",marginBottom:10,fontSize:10,color:"#22c55e",display:"flex",justifyContent:"space-between" }}><span>✅ Full team active</span><span style={{fontWeight:"bold"}}>~{formatMoney(salesLastMin)}/min from sales</span></div>}
                {totalSalary>0&&<div style={{ background:"#0a0a18",border:"1px solid #1a1740",borderRadius:8,padding:"6px 12px",marginBottom:14,fontSize:10,color:"#f59e0b" }}>💼 Total salary: <b>${totalSalary}/min</b></div>}
                {roles.map(({role,label,desc})=>{
                  const members=TEAM.filter(m=>m.role===role).sort((a,b)=>a.tier-b.tier);
                  const activeMember=members.filter(m=>hiredTeam.includes(m.id)).sort((a,b)=>b.tier-a.tier)[0];
                  return (
                    <div key={role} style={{ marginBottom:20 }}>
                      <div style={{ fontSize:12,fontWeight:"bold",color:"#a855f7",marginBottom:4 }}>{label}</div>
                      <div style={{ fontSize:9,color:"#38385a",marginBottom:10 }}>{desc}</div>
                      {activeMember&&<div style={{ background:"#060f06",border:"1px solid #166534",borderRadius:8,padding:"6px 12px",marginBottom:10,fontSize:10,color:"#22c55e" }}>
                        ✅ Active: {activeMember.emoji} {activeMember.name} — ${activeMember.salary}/min
                        {activeMember.role!=="pricer"&&<span style={{color:"#38385a"}}> • ⏱ {teamTimers[activeMember.id]||0}s</span>}
                      </div>}
                      <div style={{ display:"grid",gridTemplateColumns:"repeat(3,1fr)",gap:10 }}>
                        {members.map(m=>{
                          const isHired=hiredTeam.includes(m.id); const canBuy=level>=m.levelReq&&cash>=m.cost;
                          return (
                            <div key={m.id} style={{ background:isHired?"#070f07":"#0c0c1a",border:`1px solid ${isHired?"#166534":"#1a1740"}`,borderRadius:10,padding:12 }}>
                              <div style={{ fontSize:24,marginBottom:4 }}>{m.emoji}</div>
                              <div style={{ fontSize:11,fontWeight:"bold",color:isHired?"#22c55e":"#e2e8f0",marginBottom:3 }}>{m.name}</div>
                              <div style={{ fontSize:9,color:"#38385a",marginBottom:8,lineHeight:1.4 }}>{m.desc}</div>
                              <div style={{ display:"flex",gap:6,flexWrap:"wrap",marginBottom:10,fontSize:8 }}>
                                <span style={{color:"#ef4444"}}>Lvl {m.levelReq}</span>
                                <span style={{color:"#f59e0b"}}>${m.salary}/min</span>
                                {m.intervalSec&&<span style={{color:"#3b82f6"}}>every {m.intervalSec}s</span>}
                              </div>
                              <button className="b" onClick={()=>hireTeamMember(m)} disabled={isHired||!canBuy} style={{ width:"100%",padding:7,border:"none",borderRadius:7,fontFamily:"monospace",fontSize:10,fontWeight:"bold",cursor:isHired||!canBuy?"not-allowed":"pointer",background:isHired?"#1a3a1a":canBuy?"linear-gradient(135deg,#14532d,#166534)":"#1a1740",color:isHired?"#22c55e":canBuy?"white":"#38385a" }}>
                                {isHired?"✅ HIRED":level<m.levelReq?`🔒 Lvl ${m.levelReq}`:cash<m.cost?`NEED ${formatMoney(m.cost-cash)} MORE`:formatMoney(m.cost)}
                              </button>
                            </div>
                          );
                        })}
                      </div>
                    </div>
                  );
                })}
              </div>
            );
          })()}

          {/* ══ WORKERS ══ */}
          {tab==="workers"&&(
            <div>
              <div style={{ fontSize:10,color:"#38385a",marginBottom:4 }}>CREW — PASSIVE INCOME & HEAT REDUCTION</div>
              <div style={{ fontSize:9,color:"#252538",marginBottom:14 }}>Each worker adds passive income per minute and reduces heat passively</div>
              <div style={{ display:"grid",gridTemplateColumns:"repeat(auto-fill,minmax(200px,1fr))",gap:12 }}>
                {WORKERS.map(w=>{
                  const hired=workers.includes(w.id);
                  return (
                    <div key={w.id} style={{ background:hired?"#070f07":"#0c0c1a",border:`1px solid ${hired?"#166534":"#1a1740"}`,borderRadius:10,padding:12 }}>
                      <div style={{ display:"flex",justifyContent:"space-between",alignItems:"flex-start",marginBottom:6 }}>
                        <div style={{ fontSize:32 }}>{w.emoji}</div>
                        {hired&&<div style={{ background:"#1a3a1a",color:"#22c55e",borderRadius:6,padding:"2px 8px",fontSize:9 }}>HIRED</div>}
                      </div>
                      <div style={{ fontSize:12,fontWeight:"bold",color:hired?"#22c55e":"#e2e8f0",marginBottom:3 }}>{w.name}</div>
                      <div style={{ fontSize:9,color:"#38385a",marginBottom:8 }}>{w.desc}</div>
                      <div style={{ display:"flex",gap:14,fontSize:9,marginBottom:12 }}>
                        <span style={{ color:"#22c55e" }}>💰 +${w.passiveIncome}/min</span>
                        <span style={{ color:"#3b82f6" }}>❄️ -{w.heatReduction}/s</span>
                      </div>
                      <button className="b" onClick={()=>hireWorker(w)} disabled={hired||cash<w.cost} style={{ width:"100%",padding:8,border:"none",borderRadius:6,fontFamily:"monospace",fontSize:11,fontWeight:"bold",cursor:hired||cash<w.cost?"not-allowed":"pointer",background:hired?"#1a3a1a":cash>=w.cost?"linear-gradient(135deg,#7c3aed,#4f46e5)":"#1a1740",color:hired?"#22c55e":cash>=w.cost?"white":"#38385a" }}>
                        {hired?"✅ ON PAYROLL":cash>=w.cost?"HIRE":`NEED ${formatMoney(w.cost-cash)} MORE`}
                      </button>
                    </div>
                  );
                })}
              </div>
            </div>
          )}

          {/* ══ TROPHIES ══ */}
          {tab==="trophies"&&(
            <div>
              <div style={{ fontSize:10,color:"#38385a",marginBottom:10 }}>TROPHY CABINET • {trophies.length}/{TROPHIES.length} UNLOCKED</div>
              <div style={{ background:"#0c0c1a",border:"1px solid #1a1740",borderRadius:10,padding:12,marginBottom:14 }}>
                <div style={{ height:7,background:"#1a1740",borderRadius:4,overflow:"hidden" }}>
                  <div style={{ height:"100%",background:"linear-gradient(90deg,#f59e0b,#a855f7)",width:`${(trophies.length/TROPHIES.length)*100}%`,transition:"width .5s" }} />
                </div>
                <div style={{ fontSize:9,color:"#38385a",textAlign:"center",marginTop:5 }}>{trophies.length}/{TROPHIES.length} Achieved</div>
              </div>
              <div style={{ display:"grid",gridTemplateColumns:"repeat(auto-fill,minmax(195px,1fr))",gap:10 }}>
                {TROPHIES.map(t=>{
                  const u=trophies.includes(t.id);
                  return (
                    <div key={t.id} style={{ background:u?"#100e00":"#080810",border:`1px solid ${u?"#d97706":"#1a1740"}`,borderRadius:10,padding:12,opacity:u?1:.3,filter:u?"none":"grayscale(1)" }}>
                      <div style={{ fontSize:26 }}>{t.emoji}</div>
                      <div style={{ fontSize:11,fontWeight:"bold",color:u?"#f59e0b":"#38385a",marginTop:3 }}>{t.name}</div>
                      <div style={{ fontSize:9,color:"#38385a",marginTop:2 }}>{t.desc}</div>
                      {u&&<div style={{ fontSize:8,color:"#d97706",marginTop:4 }}>✓ ACHIEVED</div>}
                    </div>
                  );
                })}
              </div>
            </div>
          )}

          {/* ══ BITCOIN ══ */}
          {tab==="bitcoin"&&(()=>{
            const price     = btcHistory[btcHistory.length-1]||30000;
            const prevPrice = btcHistory[btcHistory.length-2]||price;
            const isGreen   = price>=prevPrice;
            const change    = price-prevPrice;
            const changePct = prevPrice>0?((change/prevPrice)*100).toFixed(2):"0.00";
            const btcValue  = btcOwned*price;
            const profit    = btcValue-btcInvested;
            const btcUnlocked = level>=15;
            const W=500,H=160,PAD=10;
            const vals=btcHistory.slice(-50);
            const minV=Math.min(...vals)*0.97;
            const maxV=Math.max(...vals)*1.03;
            const range=maxV-minV||1;
            const pts=vals.map((v,i)=>{
              const x=PAD+(i/(vals.length-1||1))*(W-PAD*2);
              const y=PAD+(1-(v-minV)/range)*(H-PAD*2);
              return `${x},${y}`;
            }).join(" ");
            const segs=vals.slice(1).map((v,i)=>({
              x1:PAD+(i/(vals.length-1||1))*(W-PAD*2),
              y1:PAD+(1-(vals[i]-minV)/range)*(H-PAD*2),
              x2:PAD+((i+1)/(vals.length-1||1))*(W-PAD*2),
              y2:PAD+(1-(v-minV)/range)*(H-PAD*2),
              up:v>=vals[i],
            }));
            const buyBtc=()=>{
              if(!btcUnlocked){showNotif("Unlock at level 15!","danger");return;}
              if(cash<btcBuyAmt){showNotif("Not enough cash!","danger");return;}
              const btcGot=btcBuyAmt/price;
              setCash(c=>c-btcBuyAmt); setBtcOwned(b=>b+btcGot); setBtcInvested(i=>i+btcBuyAmt);
              addLog(`₿ Bought ${btcGot.toFixed(6)} BTC @ ${formatMoney(price)}`);
            };
            const sellBtc=()=>{
              if(btcOwned<=0){showNotif("No BTC to sell!","danger");return;}
              const earned=btcOwned*price;
              setCash(c=>c+earned);
              addLog(`₿ Sold ${btcOwned.toFixed(6)} BTC → ${formatMoney(earned)} ${profit>=0?"🟢 +"+formatMoney(profit):"🔴 "+formatMoney(profit)}`);
              setBtcOwned(0); setBtcInvested(0);
            };
            return (
              <div>
                <div style={{ fontSize:10,color:"#38385a",marginBottom:4 }}>BITCOIN MARKET — BUY LOW (RED) • SELL HIGH (GREEN)</div>
                <div style={{ fontSize:9,color:"#252538",marginBottom:14 }}>Price updates every 5s • Rare spikes can 3× your money{!btcUnlocked&&" • 🔒 Trading unlocks at Level 15"}</div>
                <div style={{ display:"flex",gap:16,alignItems:"center",marginBottom:14,flexWrap:"wrap" }}>
                  <div style={{ background:"#080818",border:`2px solid ${isGreen?"#22c55e":"#ef4444"}`,borderRadius:12,padding:"10px 20px" }}>
                    <div style={{ fontSize:9,color:"#38385a",marginBottom:2 }}>BTC PRICE</div>
                    <div style={{ fontSize:22,fontWeight:"bold",color:isGreen?"#22c55e":"#ef4444",fontFamily:"monospace" }}>{formatMoney(price)}</div>
                    <div style={{ fontSize:10,color:isGreen?"#22c55e":"#ef4444" }}>{isGreen?"▲":"▼"} {isGreen?"+":""}{changePct}%</div>
                  </div>
                  {btcOwned>0&&(
                    <div style={{ background:"#080818",border:`1px solid ${profit>=0?"#22c55e":"#ef4444"}`,borderRadius:12,padding:"10px 20px" }}>
                      <div style={{ fontSize:9,color:"#38385a",marginBottom:2 }}>YOUR HOLDINGS</div>
                      <div style={{ fontSize:14,fontWeight:"bold",color:"#f59e0b" }}>{btcOwned.toFixed(6)} BTC</div>
                      <div style={{ fontSize:11,color:"#e2e8f0" }}>Value: {formatMoney(btcValue)}</div>
                      <div style={{ fontSize:10,color:profit>=0?"#22c55e":"#ef4444",fontWeight:"bold" }}>{profit>=0?"🟢 +":""}{formatMoney(profit)}</div>
                    </div>
                  )}
                </div>
                <div style={{ background:"#050510",border:"1px solid #1a1740",borderRadius:12,padding:12,marginBottom:16,overflow:"hidden" }}>
                  <div style={{ fontSize:9,color:"#38385a",marginBottom:6,display:"flex",justifyContent:"space-between" }}>
                    <span>₿ BTC/USD — Last 50 ticks</span>
                    <span style={{ color:isGreen?"#22c55e":"#ef4444",fontWeight:"bold" }}>{isGreen?"🟢 BULL":"🔴 BEAR"}</span>
                  </div>
                  <svg viewBox={`0 0 ${W} ${H}`} style={{ width:"100%",height:H,display:"block" }}>
                    {[0.25,0.5,0.75].map(f=>(
                      <line key={f} x1={PAD} y1={PAD+(f*(H-PAD*2))} x2={W-PAD} y2={PAD+(f*(H-PAD*2))} stroke="#1a1740" strokeWidth="1" strokeDasharray="4,4"/>
                    ))}
                    <defs>
                      <linearGradient id="btcGrad" x1="0" y1="0" x2="0" y2="1">
                        <stop offset="0%" stopColor={isGreen?"#22c55e":"#ef4444"} stopOpacity="0.3"/>
                        <stop offset="100%" stopColor={isGreen?"#22c55e":"#ef4444"} stopOpacity="0"/>
                      </linearGradient>
                    </defs>
                    {vals.length>1&&<polygon points={`${PAD},${H-PAD} ${pts} ${W-PAD},${H-PAD}`} fill="url(#btcGrad)"/>}
                    {segs.map((s,i)=>(
                      <line key={i} x1={s.x1} y1={s.y1} x2={s.x2} y2={s.y2} stroke={s.up?"#22c55e":"#ef4444"} strokeWidth="2" strokeLinecap="round"/>
                    ))}
                    {vals.length>0&&(
                      <circle cx={W-PAD} cy={PAD+(1-(vals[vals.length-1]-minV)/range)*(H-PAD*2)} r="4" fill={isGreen?"#22c55e":"#ef4444"} stroke="#fff" strokeWidth="1.5"/>
                    )}
                    <text x={W-PAD+2} y={PAD+(1-(vals[vals.length-1]-minV)/range)*(H-PAD*2)+4} fill={isGreen?"#22c55e":"#ef4444"} fontSize="8">{formatMoney(price)}</text>
                  </svg>
                </div>
                <div style={{ display:"grid",gridTemplateColumns:"1fr 1fr",gap:12 }}>
                  <div style={{ background:"#050510",border:"1px solid #1a2040",borderRadius:12,padding:14 }}>
                    <div style={{ fontSize:11,fontWeight:"bold",color:"#3b82f6",marginBottom:10 }}>📥 BUY BTC</div>
                    <div style={{ fontSize:9,color:"#38385a",marginBottom:8 }}>Best when price is falling 🔴</div>
                    <div style={{ display:"flex",gap:6,marginBottom:8,flexWrap:"wrap" }}>
                      {[50,100,500,1000,5000].map(amt=>(
                        <button key={amt} className="b" onClick={()=>setBtcBuyAmt(amt)} style={{ padding:"3px 8px",border:`1px solid ${btcBuyAmt===amt?"#3b82f6":"#1a1740"}`,borderRadius:5,background:btcBuyAmt===amt?"#1d3a80":"#0c0c1a",color:btcBuyAmt===amt?"#93c5fd":"#38385a",fontSize:9,fontFamily:"monospace",cursor:"pointer" }}>${amt}</button>
                      ))}
                    </div>
                    <div style={{ fontSize:9,color:"#38385a",marginBottom:8 }}>Gets you ~{(btcBuyAmt/price).toFixed(6)} BTC</div>
                    <button className="b" onClick={buyBtc} disabled={cash<btcBuyAmt||!btcUnlocked} style={{ width:"100%",padding:10,border:"none",borderRadius:8,fontFamily:"monospace",fontSize:11,fontWeight:"bold",cursor:cash<btcBuyAmt||!btcUnlocked?"not-allowed":"pointer",background:btcUnlocked&&cash>=btcBuyAmt?"linear-gradient(135deg,#1d3a80,#3b82f6)":"#1a1740",color:btcUnlocked&&cash>=btcBuyAmt?"white":"#38385a" }}>{btcUnlocked?`BUY ${formatMoney(btcBuyAmt)} WORTH`:"🔒 Unlocks at Lvl 15"}</button>
                  </div>
                  <div style={{ background:"#050510",border:"1px solid #1a2810",borderRadius:12,padding:14 }}>
                    <div style={{ fontSize:11,fontWeight:"bold",color:"#22c55e",marginBottom:10 }}>📤 SELL BTC</div>
                    <div style={{ fontSize:9,color:"#38385a",marginBottom:8 }}>Best when price is rising 🟢</div>
                    {btcOwned>0?(
                      <>
                        <div style={{ fontSize:10,color:"#f59e0b",marginBottom:4 }}>Holding: {btcOwned.toFixed(6)} BTC</div>
                        <div style={{ fontSize:10,color:"#e2e8f0",marginBottom:4 }}>Worth: {formatMoney(btcValue)}</div>
                        <div style={{ fontSize:10,fontWeight:"bold",color:profit>=0?"#22c55e":"#ef4444",marginBottom:8 }}>P&L: {profit>=0?"+":""}{formatMoney(profit)}</div>
                        <button className="b" onClick={sellBtc} style={{ width:"100%",padding:10,border:"none",borderRadius:8,fontFamily:"monospace",fontSize:11,fontWeight:"bold",cursor:"pointer",background:"linear-gradient(135deg,#14532d,#22c55e)",color:"white" }}>SELL ALL → {formatMoney(btcValue)}</button>
                      </>
                    ):(
                      <div style={{ fontSize:10,color:"#252538",marginTop:20,textAlign:"center" }}>No BTC held.<br/>Buy some first.</div>
                    )}
                  </div>
                </div>
              </div>
            );
          })()}


          {/* ══ DRUG WARS ══ */}
          {tab==="drugwars"&&(()=>{
            const MAX_RESPECT = 1000;
            const RESPECT_REWARDS = [
              { r:50,   label:"Street Rep",         emoji:"🤝", desc:"Suppliers give 3% discount",          id:"street_rep" },
              { r:100,  label:"Known Hustler",       emoji:"🧢", desc:"Heat decays 5% faster",               id:"known_hustler" },
              { r:200,  label:"Local Legend",        emoji:"🏘️", desc:"Items sell 5% more often",            id:"local_legend" },
              { r:300,  label:"Crew Respect",        emoji:"💪", desc:"Workers cost 8% less",                id:"crew_respect" },
              { r:400,  label:"Block Boss",          emoji:"🔫", desc:"10% extra cash per sale",             id:"block_boss" },
              { r:500,  label:"City Connect",        emoji:"🌆", desc:"Unlock Shadow supplier early",        id:"city_connect" },
              { r:600,  label:"Cartel Junior",       emoji:"💀", desc:"15% supplier discount stacked",       id:"cartel_jr" },
              { r:750,  label:"Untouchable",         emoji:"🛡️", desc:"Heat never exceeds 80%",             id:"untouchable" },
              { r:900,  label:"The Ghost",           emoji:"👻", desc:"25% extra cash every sale",           id:"the_ghost" },
              { r:1000, label:"DRUG LORD",           emoji:"👑", desc:"All rewards active. Max prestige.",   id:"drug_lord" },
            ];

            const nextReward = RESPECT_REWARDS.find(r=>r.r>respect);
            const earnedRewards = RESPECT_REWARDS.filter(r=>r.r<=respect);
            const race = dwRace;

            // ── STEP DEFINITIONS ──
            // step 0: GRAB — click the item that flashes (3 flashes in random positions, 3s each)
            // step 1: WRAP  — rapid-click to fill a bar (need 20 clicks within 8s)
            // step 2: SEAL  — stop a bouncing needle in the green zone (timing)

            const startRace = () => {
              // AI difficulty: every 100 respect shaves time. Base is beatable, max (1000) is tight but fair.
              // tier 0 (0-99):   slow rookie      grab 3.8–5.0s, wrap 5.5–7.0s, seal 4.0–5.5s  total ~13-17s
              // tier 10(900-999):fast veteran      grab 2.2–2.8s, wrap 2.8–3.8s, seal 2.4–3.2s  total ~7.4-9.8s
              const tier = Math.min(10, Math.floor(respect/100));
              const diff = tier / 10; // 0.0 to 1.0
              const rng = () => Math.random();
              const aiStep0 = Math.round((3800 - diff*1600) + rng()*(1200 - diff*800)); // 3.8–5.0s → 2.2–3.0s
              const aiStep1 = Math.round((5500 - diff*2700) + rng()*(1500 - diff*700)); // 5.5–7.0s → 2.8–4.1s
              const aiStep2 = Math.round((4000 - diff*1600) + rng()*(1500 - diff*700)); // 4.0–5.5s → 2.4–3.3s
              setDwRace({
                step: 0,
                phase: "grab", // grab | wrap | seal | done
                result: null,
                startTs: Date.now(),
                stepStartTs: Date.now(),
                playerStepMs: [],
                aiStepMs: [aiStep0, aiStep1, aiStep2],
                // step 0 - grab
                flashPos: { x: 20+Math.floor(Math.random()*60), y: 20+Math.floor(Math.random()*60) },
                flashesLeft: 3,
                flashHit: false,
                grabClicks: 0,
                // step 1 - wrap
                wrapProgress: 0,
                wrapTarget: 20,
                // step 2 - seal
                needlePos: 0,
                needleDir: 1,
                sealAttempts: 0,
                sealHits: 0,
                aiNeedlePos: 0,
                aiNeedleDir: 1,
                aiNeedleSpeed: 2.2 + Math.min(10, Math.floor(respect/100)) * 0.28,
              });
            };

            // ── STEP 0: GRAB ──
            const handleGrab = () => {
              if (!race || race.phase !== "grab") return;
              const newClicks = race.grabClicks + 1;
              if (newClicks >= race.flashesLeft) {
                // Player done with grab — move to wrap immediately, AI catches up independently
                setDwRace(r=>({...r,
                  phase:"wrap", step:1,
                  stepStartTs:Date.now(),
                  wrapProgress:0, wrapTarget:20,
                  grabClicks:0,
                }));
              } else {
                setDwRace(r=>({...r,
                  grabClicks:newClicks,
                  flashHit:true,
                  flashPos:{ x:10+Math.floor(Math.random()*80), y:10+Math.floor(Math.random()*70) },
                }));
                setTimeout(()=>setDwRace(r=>r?({...r,flashHit:false}):r), 200);
              }
            };

            // ── STEP 1: WRAP ──
            const handleWrap = () => {
              if (!race || race.phase !== "wrap") return;
              const newProg = Math.min(race.wrapTarget, race.wrapProgress + 1);
              if (newProg >= race.wrapTarget) {
                // Player done with wrap — move to seal immediately
                setDwRace(r=>({...r,
                  phase:"seal", step:2,
                  stepStartTs:Date.now(),
                  needlePos:0, needleDir:1, sealAttempts:0, sealHits:0, aiNeedlePos:0, aiNeedleDir:1,
                }));
              } else {
                setDwRace(r=>({...r, wrapProgress:newProg}));
              }
            };

            // ── STEP 2: SEAL ──
            const handleSeal = () => {
              if (!race || race.phase !== "seal") return;
              const elapsed = Date.now() - race.stepStartTs;
              const pos = needleLive;
              const hit = pos >= 35 && pos <= 65;
              if (hit) {
                const newHits = (race.sealHits||0) + 1;
                if (newHits >= 5) {
                  // all 5 hits done — compare total race time (startTs to now) vs ai total
                  const playerTotal = Date.now() - race.startTs;
                  const aiTotal = race.aiStepMs.reduce((a,b)=>a+b,0);
                  const won = playerTotal < aiTotal;
                  setDwRace(r=>({...r, phase:"done", result:won?"win":"loss", playerTotal, sealHits:5}));
                  if (won) {
                    const gained = Math.min(5, 1 + Math.floor(dwStreak/3));
                    setRespect(v=>{ const nv=Math.min(MAX_RESPECT,v+gained); if(nv>=100) awardTrophy("dw_respect_100"); if(nv>=500) awardTrophy("dw_respect_500"); if(nv>=1000) awardTrophy("dw_respect_1000"); return nv; });
                    setDwWins(v=>v+1);
                    setDwStreak(v=>v+1);
                    if (!dwBestTime || playerTotal < dwBestTime) setDwBestTime(playerTotal);
                    addLog(`🥊 Race won in ${(playerTotal/1000).toFixed(1)}s! +${gained} Respect`);
                  awardTrophy("dw_first_win");
                  if (dwWins+1>=10) awardTrophy("dw_10_wins");
                  if (dwWins+1>=50) awardTrophy("dw_50_wins");
                  if (dwStreak+1>=5) awardTrophy("dw_streak_5");
                  if (dwStreak+1>=10) awardTrophy("dw_streak_10");
                    showNotif(`+${gained} Respect!${dwStreak>2?" 🔥 Streak!":""}`, "success");
                  } else {
                    setDwLosses(v=>v+1);
                    setDwStreak(0);
                    addLog(`🥊 Lost race — AI: ${(aiTotal/1000).toFixed(1)}s, You: ${(playerTotal/1000).toFixed(1)}s`);
                    showNotif("AI beat you!", "danger");
                  }
                } else {
                  setDwRace(r=>({...r, sealHits:newHits}));
                }
              } else {
                // miss — just count it, no direction flip (that caused teleport feel)
                setDwRace(r=>({...r, sealAttempts:(r.sealAttempts||0)+1}));
              }
            };

            // needlePos is stored in race state and updated by the useEffect tick at ~60fps
            const needleLive = (race && race.phase==="seal") ? (race.needlePos || 0) : 0;

            return (
              <div>
                {/* Header */}
                <div style={{ display:"flex",justifyContent:"space-between",alignItems:"flex-start",marginBottom:12,flexWrap:"wrap",gap:10 }}>
                  <div>
                    <div style={{ fontSize:14,fontWeight:"bold",color:"#ef4444",marginBottom:2 }}>🥊 DRUG WARS</div>
                    <div style={{ fontSize:9,color:"#38385a" }}>Package knockoffs faster than the AI. Each race = 3 real challenges. Win = Respect.</div>
                  </div>
                  <div style={{ display:"flex",gap:8 }}>
                    <div style={{ background:"#0c0c1a",border:"1px solid #78350f",borderRadius:8,padding:"6px 12px",textAlign:"center" }}>
                      <div style={{ fontSize:16,fontWeight:"bold",color:"#f59e0b" }}>{respect}</div>
                      <div style={{ fontSize:7,color:"#78350f" }}>RESPECT</div>
                    </div>
                    <div style={{ background:"#0c0c1a",border:"1px solid #1a1740",borderRadius:8,padding:"6px 12px",textAlign:"center" }}>
                      <div style={{ fontSize:14,fontWeight:"bold",color:"#22c55e" }}>{dwWins}W</div>
                      <div style={{ fontSize:14,fontWeight:"bold",color:"#ef4444" }}>{dwLosses}L</div>
                    </div>
                    {dwStreak>=3&&<div style={{ background:"#1a0a00",border:"1px solid #f59e0b",borderRadius:8,padding:"6px 12px",textAlign:"center" }}>
                      <div style={{ fontSize:16,fontWeight:"bold",color:"#f59e0b" }}>🔥{dwStreak}</div>
                      <div style={{ fontSize:7,color:"#78350f" }}>STREAK</div>
                    </div>}
                  </div>
                </div>

                {/* Respect bar */}
                <div style={{ background:"#0c0c1a",border:"1px solid #1a1740",borderRadius:10,padding:"10px 12px",marginBottom:12 }}>
                  <div style={{ display:"flex",justifyContent:"space-between",fontSize:9,color:"#38385a",marginBottom:5 }}>
                    <span>{respect} / {MAX_RESPECT} respect {nextReward?`— next: ${nextReward.emoji} ${nextReward.label} @ ${nextReward.r}`:""}</span>
                    {dwBestTime&&<span>🏆 best {(dwBestTime/1000).toFixed(1)}s</span>}
                  </div>
                  <div style={{ height:6,background:"#1a1740",borderRadius:3,overflow:"hidden" }}>
                    <div style={{ height:"100%",width:`${(respect/MAX_RESPECT)*100}%`,background:"linear-gradient(90deg,#ef4444,#f59e0b,#eab308)",borderRadius:3,transition:"width .4s" }} />
                  </div>
                </div>

                {/* Race area */}
                {!race?(
                  <div style={{ background:"#080818",border:"1px solid #1a1740",borderRadius:12,padding:"28px 20px",textAlign:"center",marginBottom:14 }}>
                    <div style={{ fontSize:36,marginBottom:10 }}>📦🪙📫</div>
                    <div style={{ fontSize:13,fontWeight:"bold",color:"#e2e8f0",marginBottom:6 }}>PACKAGING RACE</div>
                    <div style={{ background:"#0c0c1a",borderRadius:8,padding:"10px 16px",display:"inline-block",marginBottom:16,textAlign:"left" }}>
                      <div style={{ fontSize:9,color:"#38385a",marginBottom:4 }}>3 CHALLENGES:</div>
                      <div style={{ fontSize:9,color:"#6060a0",lineHeight:1.8 }}>
                        📦 <b style={{color:"#e2e8f0"}}>GRAB</b> — click the item 3 times as it jumps around<br/>
                        🪙 <b style={{color:"#e2e8f0"}}>WRAP</b> — mash the button 20 times to fill the foil bar<br/>
                        📫 <b style={{color:"#e2e8f0"}}>SEAL</b> — stop the needle in the green zone to finish
                      </div>
                    </div>
                    <br/>
                    <button className="b" onClick={startRace} style={{ background:"linear-gradient(135deg,#991b1b,#ef4444)",color:"white",border:"none",borderRadius:10,padding:"12px 36px",fontFamily:"monospace",fontSize:14,fontWeight:"bold",cursor:"pointer",letterSpacing:1 }}>
                      🥊 START RACE
                    </button>
                  </div>
                ):(
                  <div style={{ background:"#080818",border:`2px solid ${race.result==="win"?"#22c55e":race.result==="loss"?"#ef4444":"#3b1a1a"}`,borderRadius:12,padding:16,marginBottom:14 }}>

                    {/* Step tracker */}
                    <div style={{ display:"flex",marginBottom:14 }}>
                      {["📦 GRAB","🪙 WRAP","📫 SEAL"].map((label,i)=>(
                        <div key={i} style={{ flex:1,textAlign:"center" }}>
                          <div style={{ fontSize:9,color:race.step>i?"#22c55e":race.step===i?"#f59e0b":"#252538",fontWeight:race.step===i?"bold":"normal",marginBottom:3 }}>{label}</div>
                          <div style={{ height:3,background:race.step>i?"#22c55e":race.step===i?"#f59e0b":"#1a1740",borderRadius:2 }} />
                        </div>
                      ))}
                    </div>

                    {race.result?(
                      /* ── RESULT SCREEN ── */
                      <div style={{ textAlign:"center",padding:"16px 0" }}>
                        <div style={{ fontSize:44,marginBottom:8 }}>{race.result==="win"?"🏆":"💀"}</div>
                        <div style={{ fontSize:18,fontWeight:"bold",color:race.result==="win"?"#22c55e":"#ef4444",marginBottom:6 }}>
                          {race.result==="win"?"YOU WIN!":"AI WINS!"}
                        </div>
                        <div style={{ fontSize:9,color:"#38385a",marginBottom:12 }}>
                          Your: {(race.playerTotal/1000).toFixed(2)}s &nbsp;·&nbsp; AI: {(race.aiStepMs.reduce((a,b)=>a+b,0)/1000).toFixed(2)}s
                        </div>
                        {race.result==="win"&&<div style={{ fontSize:9,color:"#22c55e",marginBottom:12 }}>
                          🔥 You beat the AI by {((race.aiStepMs.reduce((a,b)=>a+b,0) - race.playerTotal)/1000).toFixed(2)}s
                        </div>}
                        {race.result==="loss"&&<div style={{ fontSize:9,color:"#ef4444",marginBottom:12 }}>
                          AI beat you by {((race.playerTotal - race.aiStepMs.reduce((a,b)=>a+b,0))/1000).toFixed(2)}s
                        </div>}
                        <button className="b" onClick={startRace} style={{ background:"linear-gradient(135deg,#991b1b,#ef4444)",color:"white",border:"none",borderRadius:10,padding:"10px 28px",fontFamily:"monospace",fontSize:12,fontWeight:"bold",cursor:"pointer" }}>
                          🔄 Race Again
                        </button>
                      </div>

                    ):race.phase==="grab"?(
                      /* ── STEP 0: GRAB ── */
                      <div>
                        <div style={{ fontSize:10,color:"#f59e0b",fontWeight:"bold",marginBottom:6,textAlign:"center" }}>📦 GRAB THE ITEM — click it {3-race.grabClicks} more time{3-race.grabClicks!==1?"s":""}</div>
                        <div style={{ display:"grid",gridTemplateColumns:"1fr 1fr",gap:8,marginBottom:8 }}>
                          {/* Player arena */}
                          <div>
                            <div style={{ fontSize:8,color:"#3b82f6",marginBottom:4,textAlign:"center",fontWeight:"bold" }}>👤 YOU</div>
                            <div style={{ position:"relative",height:130,background:"#050518",borderRadius:10,overflow:"hidden",border:"1px solid #1d3a6e" }}>
                              <button className="b" onClick={handleGrab}
                                style={{ position:"absolute",left:`${race.flashPos.x}%`,top:`${race.flashPos.y}%`,transform:"translate(-50%,-50%)",
                                  background:race.flashHit?"#22c55e":"linear-gradient(135deg,#1d4ed8,#7c3aed)",
                                  border:"none",borderRadius:50,width:46,height:46,fontSize:22,cursor:"pointer",
                                  boxShadow:race.flashHit?"0 0 18px #22c55e":"0 0 10px #3b82f688",
                                  transition:"background .12s,box-shadow .12s" }}>📦</button>
                            </div>
                            <div style={{ display:"flex",gap:4,justifyContent:"center",marginTop:5 }}>
                              {[0,1,2].map(i=>(<div key={i} style={{ width:11,height:11,borderRadius:"50%",background:i<race.grabClicks?"#22c55e":"#1a1740",border:"1px solid #38385a" }} />))}
                            </div>
                          </div>
                          {/* AI arena */}
                          <div>
                            <div style={{ fontSize:8,color:"#ef4444",marginBottom:4,textAlign:"center",fontWeight:"bold" }}>🤖 AI (tier {Math.min(10,Math.floor(respect/100))})</div>
                            <div style={{ position:"relative",height:130,background:"#180508",borderRadius:10,overflow:"hidden",border:"1px solid #6e1d1d" }}>
                              {(()=>{
                                const aiTotal = Date.now() - race.startTs;
                                const aiGrabElapsed = Math.min(aiTotal, race.aiStepMs[0]);
                                const aiGrabsDone = Math.min(3, Math.floor(aiGrabElapsed / (race.aiStepMs[0]/3)));
                                const aiDone = aiTotal >= race.aiStepMs[0];
                                const aiPct = aiGrabElapsed / race.aiStepMs[0];
                                const aiX = 20+Math.floor((Math.sin(aiGrabElapsed/600)*0.5+0.5)*60);
                                const aiY = 15+Math.floor((Math.cos(aiGrabElapsed/500)*0.5+0.5)*55);
                                return (<>
                                  <div style={{ position:"absolute",fontSize:22,left:`${aiX}%`,top:`${aiY}%`,transform:"translate(-50%,-50%)",opacity:aiDone?0.3:1,filter:aiDone?"grayscale(1)":"none",transition:"left .3s,top .3s" }}>📦</div>
                                  <div style={{ position:"absolute",bottom:6,left:0,right:0,textAlign:"center",fontSize:8,color:aiDone?"#22c55e":"#ef4444" }}>
                                    {aiDone?"✓ done":aiGrabsDone>0?`grabbed ${aiGrabsDone}/3`:"searching..."}
                                  </div>
                                  <div style={{ position:"absolute",bottom:0,left:0,height:3,width:`${aiPct*100}%`,background:"linear-gradient(90deg,#ef4444,#f59e0b)",transition:"width .2s" }} />
                                </>);
                              })()}
                            </div>
                            <div style={{ display:"flex",gap:4,justifyContent:"center",marginTop:5 }}>
                              {(()=>{ const aiTotal=Date.now()-race.startTs; const done=Math.min(3,Math.floor(Math.min(aiTotal,race.aiStepMs[0])/(race.aiStepMs[0]/3))); return [0,1,2].map(i=>(<div key={i} style={{ width:11,height:11,borderRadius:"50%",background:i<done?"#ef4444":"#1a1740",border:"1px solid #38385a" }} />)); })()}
                            </div>
                          </div>
                        </div>
                      </div>

                    ):race.phase==="wrap"?(
                      /* ── STEP 1: WRAP ── */
                      <div style={{ textAlign:"center" }}>
                        <div style={{ fontSize:10,color:"#f59e0b",fontWeight:"bold",marginBottom:10 }}>🪙 WRAP IN FOIL — mash the button!</div>
                        <div style={{ display:"grid",gridTemplateColumns:"1fr 1fr",gap:10,marginBottom:12 }}>
                          <div>
                            <div style={{ fontSize:8,color:"#3b82f6",marginBottom:5,fontWeight:"bold" }}>👤 YOU</div>
                            <div style={{ background:"#050518",border:"1px solid #1d3a6e",borderRadius:8,height:26,overflow:"hidden",position:"relative" }}>
                              <div style={{ height:"100%",width:`${(race.wrapProgress/race.wrapTarget)*100}%`,background:"linear-gradient(90deg,#1d4ed8,#6366f1)",transition:"width .05s" }} />
                              <div style={{ position:"absolute",inset:0,display:"flex",alignItems:"center",justifyContent:"center",fontSize:9,color:"#e2e8f0",fontWeight:"bold" }}>{race.wrapProgress}/{race.wrapTarget}</div>
                            </div>
                          </div>
                          <div>
                            <div style={{ fontSize:8,color:"#ef4444",marginBottom:5,fontWeight:"bold" }}>🤖 AI (tier {Math.min(10,Math.floor(respect/100))})</div>
                            <div style={{ background:"#180508",border:"1px solid #6e1d1d",borderRadius:8,height:26,overflow:"hidden",position:"relative" }}>
                              {(()=>{
                                const aiTotal = Date.now() - race.startTs;
                                const aiWrapElapsed = Math.max(0, Math.min(aiTotal - race.aiStepMs[0], race.aiStepMs[1]));
                                const aiStillGrabbing = aiTotal < race.aiStepMs[0];
                                const aiPct = aiStillGrabbing ? 0 : aiWrapElapsed / race.aiStepMs[1];
                                const aiWraps = Math.floor(aiPct * race.wrapTarget);
                                return (<>
                                  <div style={{ height:"100%",width:`${aiPct*100}%`,background:"linear-gradient(90deg,#991b1b,#ef4444)",transition:"width .1s" }} />
                                  <div style={{ position:"absolute",inset:0,display:"flex",alignItems:"center",justifyContent:"center",fontSize:9,color:"#fca5a5",fontWeight:"bold" }}>
                                    {aiStillGrabbing ? "grabbing..." : `${aiWraps}/${race.wrapTarget}`}
                                  </div>
                                </>);
                              })()}
                            </div>
                          </div>
                        </div>
                        <button className="b" onClick={handleWrap}
                          style={{ background:"linear-gradient(135deg,#1d4ed8,#6366f1)",color:"white",border:"none",borderRadius:12,padding:"16px 44px",fontFamily:"monospace",fontSize:15,fontWeight:"bold",cursor:"pointer",userSelect:"none",WebkitUserSelect:"none",letterSpacing:1 }}>
                          🪙 WRAP!
                        </button>
                      </div>

                    ):race.phase==="seal"?(
                      /* ── STEP 2: SEAL ── */
                      <div style={{ textAlign:"center" }}>
                        <div style={{ fontSize:10,color:"#f59e0b",fontWeight:"bold",marginBottom:8 }}>📫 HIT THE GREEN ZONE 5 TIMES TO SEAL IT!</div>
                        <div style={{ display:"grid",gridTemplateColumns:"1fr 1fr",gap:10,marginBottom:8 }}>
                          {/* Player needle */}
                          <div>
                            <div style={{ fontSize:8,color:"#3b82f6",marginBottom:4,fontWeight:"bold" }}>👤 YOU</div>
                            <div style={{ position:"relative",height:40,background:"#050518",border:"1px solid #1d3a6e",borderRadius:8,overflow:"hidden",marginBottom:5 }}>
                              <div style={{ position:"absolute",left:0,top:0,width:"35%",height:"100%",background:"#ef444418" }} />
                              <div style={{ position:"absolute",right:0,top:0,width:"35%",height:"100%",background:"#ef444418" }} />
                              <div style={{ position:"absolute",left:"35%",top:0,width:"30%",height:"100%",background:"#22c55e25",borderLeft:"1px solid #22c55e88",borderRight:"1px solid #22c55e88" }} />
                              <div style={{ position:"absolute",top:0,bottom:0,width:4,background:needleLive>=35&&needleLive<=65?"#22c55e":"#e2e8f0",borderRadius:2,left:`${needleLive}%`,transform:"translateX(-50%)",transition:"left 16ms linear",boxShadow:`0 0 8px ${needleLive>=35&&needleLive<=65?"#22c55e":"white"}` }} />
                              <div style={{ position:"absolute",top:3,left:"35%",width:"30%",textAlign:"center",fontSize:7,color:"#22c55e",fontWeight:"bold" }}>ZONE</div>
                            </div>
                            <div style={{ display:"flex",gap:4,justifyContent:"center" }}>
                              {[0,1,2,3,4].map(i=>(<div key={i} style={{ width:14,height:14,borderRadius:"50%",background:i<(race.sealHits||0)?"#22c55e":"#1a1740",border:`2px solid ${i<(race.sealHits||0)?"#22c55e":"#38385a"}`,transition:"background .12s" }} />))}
                            </div>
                          </div>
                          {/* AI needle */}
                          <div>
                            <div style={{ fontSize:8,color:"#ef4444",marginBottom:4,fontWeight:"bold" }}>🤖 AI (tier {Math.min(10,Math.floor(respect/100))})</div>
                            {(()=>{
                              const aiTotal2 = Date.now() - race.startTs;
                              const aiSealStart2 = race.aiStepMs[0] + race.aiStepMs[1];
                              const aiStillBusy = aiTotal2 < aiSealStart2;
                              const aiNeedle = race.aiNeedlePos || 0;
                              const aiSealElapsed = Math.max(0, Math.min(aiTotal2 - aiSealStart2, race.aiStepMs[2]));
                              const aiHits = aiStillBusy ? 0 : Math.min(5, Math.floor(aiSealElapsed/(race.aiStepMs[2]/5)));
                              return (
                                <div>
                                  <div style={{ position:"relative",height:40,background:"#180508",border:"1px solid #6e1d1d",borderRadius:8,overflow:"hidden",marginBottom:5 }}>
                                    <div style={{ position:"absolute",left:0,top:0,width:"35%",height:"100%",background:"#ef444418" }} />
                                    <div style={{ position:"absolute",right:0,top:0,width:"35%",height:"100%",background:"#ef444418" }} />
                                    <div style={{ position:"absolute",left:"35%",top:0,width:"30%",height:"100%",background:"#22c55e25",borderLeft:"1px solid #22c55e88",borderRight:"1px solid #22c55e88" }} />
                                    <div style={{ position:"absolute",top:0,bottom:0,width:4,background:aiNeedle>=35&&aiNeedle<=65?"#ef4444":"#888",borderRadius:2,left:`${aiNeedle}%`,transform:"translateX(-50%)",transition:"left 16ms linear",boxShadow:`0 0 6px ${aiNeedle>=35&&aiNeedle<=65?"#ef4444":"#555"}` }} />
                                    <div style={{ position:"absolute",top:3,left:"35%",width:"30%",textAlign:"center",fontSize:7,color:"#22c55e",fontWeight:"bold" }}>ZONE</div>
                                    {aiStillBusy&&<div style={{ position:"absolute",inset:0,background:"#180508cc",display:"flex",alignItems:"center",justifyContent:"center",fontSize:8,color:"#f59e0b" }}>⏳ still wrapping...</div>}
                                  </div>
                                  <div style={{ display:"flex",gap:4,justifyContent:"center" }}>
                                    {[0,1,2,3,4].map(i=>(<div key={i} style={{ width:14,height:14,borderRadius:"50%",background:i<aiHits?"#ef4444":"#1a1740",border:`2px solid ${i<aiHits?"#ef4444":"#38385a"}`,transition:"background .12s" }} />))}
                                  </div>
                                </div>
                              );
                            })()}
                          </div>
                        </div>
                        {race.sealAttempts>0&&<div style={{ fontSize:9,color:"#ef4444",marginBottom:6 }}>Miss ×{race.sealAttempts}{race.sealAttempts<3?" — needle sped up!":" — max speed!"}</div>}
                        <button className="b" onClick={handleSeal}
                          style={{ background:needleLive>=35&&needleLive<=65?"linear-gradient(135deg,#14532d,#22c55e)":"linear-gradient(135deg,#1a1740,#252538)",color:needleLive>=35&&needleLive<=65?"white":"#38385a",border:"none",borderRadius:12,padding:"16px 44px",fontFamily:"monospace",fontSize:15,fontWeight:"bold",cursor:"pointer",userSelect:"none",WebkitUserSelect:"none",letterSpacing:1,transition:"background .1s" }}>
                          📫 SEAL IT! ({race.sealHits||0}/5)
                        </button>
                      </div>
                    ):null}
                  </div>
                )}

                {/* Rewards */}
                <div>
                  <div style={{ fontSize:9,color:"#38385a",marginBottom:8,letterSpacing:1 }}>RESPECT REWARDS — earn up to {MAX_RESPECT} respect</div>
                  <div style={{ display:"grid",gridTemplateColumns:"repeat(auto-fill,minmax(190px,1fr))",gap:8 }}>
                    {RESPECT_REWARDS.map(r=>{
                      const earned=respect>=r.r;
                      return (
                        <div key={r.id} style={{ background:earned?"#040f04":"#080818",border:`1px solid ${earned?"#166534":"#1a1740"}`,borderRadius:10,padding:"10px 12px",opacity:earned?1:0.6 }}>
                          <div style={{ display:"flex",justifyContent:"space-between",marginBottom:3 }}>
                            <span style={{ fontSize:16 }}>{r.emoji}</span>
                            <span style={{ fontSize:9,color:earned?"#22c55e":"#38385a",fontWeight:"bold" }}>{r.r} rsp</span>
                          </div>
                          <div style={{ fontSize:10,fontWeight:"bold",color:earned?"#e2e8f0":"#38385a" }}>{r.label}</div>
                          <div style={{ fontSize:8,color:earned?"#6b7280":"#252538",marginTop:2 }}>{r.desc}</div>
                        </div>
                      );
                    })}
                  </div>
                </div>
              </div>
            );
          })()}


          {/* ══ STATS ══ */}
          {tab==="stats"&&(
            <div>
              <div style={{ display:"grid",gridTemplateColumns:"repeat(auto-fill,minmax(160px,1fr))",gap:10,marginBottom:16 }}>
                {[
                  {l:"Cash",v:formatMoney(cash),c:"#22c55e",i:"💰"},
                  {l:"Total Earned",v:formatMoney(totalEarned),c:"#f59e0b",i:"📈"},
                  {l:"Items Sold",v:totalSold,c:"#3b82f6",i:"📦"},
                  {l:"Level",v:level,c:"#a855f7",i:"⬆️"},
                  {l:"Crew",v:`${workers.length}/${WORKERS.length}`,c:"#ec4899",i:"👥"},
                  {l:"Inventory",v:totalInventory,c:"#14b8a6",i:"🏭"},
                  {l:"Heat",v:`${heat.toFixed(0)}%`,c:heatColor(heat),i:"🌡️"},
                  {l:"Trophies",v:`${trophies.length}/${TROPHIES.length}`,c:"#d97706",i:"🏆"},
                  {l:"Site Score",v:`${websiteScore}/100`,c:"#6366f1",i:"🌐"},
                  {l:"Visitors",v:totalVisitors.toLocaleString(),c:"#0ea5e9",i:"👁️"},
                  {l:"Price Mult",v:`×${priceMult.toFixed(2)}`,c:"#f59e0b",i:"💲"},
                  {l:"Active Ads",v:`${activeAds.length}/${ADS.length}`,c:"#ec4899",i:"📣"},
                ].map(s=>(
                  <div key={s.l} style={{ background:"#0c0c1a",border:"1px solid #1a1740",borderRadius:10,padding:12,textAlign:"center" }}>
                    <div style={{ fontSize:20 }}>{s.i}</div>
                    <div style={{ fontSize:16,fontWeight:"bold",color:s.c,margin:"3px 0" }}>{s.v}</div>
                    <div style={{ fontSize:9,color:"#38385a" }}>{s.l}</div>
                  </div>
                ))}
              </div>
              <div style={{ background:"#0c0c1a",border:"1px solid #1a1740",borderRadius:10,padding:14 }}>
                <div style={{ fontSize:10,color:"#38385a",marginBottom:10 }}>CURRENT INVENTORY</div>
                {ITEMS.filter(i=>(inventory[i.id]||0)>0).length===0
                  ? <div style={{ color:"#252538",fontSize:11 }}>Nothing in stock.</div>
                  : ITEMS.filter(i=>(inventory[i.id]||0)>0).map(item=>(
                    <div key={item.id} style={{ display:"flex",justifyContent:"space-between",padding:"5px 0",borderBottom:"1px solid #1a1740",fontSize:11 }}>
                      <span>{item.emoji} {item.name}</span>
                      <span style={{ color:"#a855f7",fontWeight:"bold" }}>×{inventory[item.id]}</span>
                    </div>
                  ))
                }
              </div>
            </div>
          )}

        </div>

        {/* ── LOG ── */}
        <div style={{ width:210,borderLeft:"1px solid #1a1740",background:"#040410",overflowY:"auto",padding:10 }}>
          <div style={{ fontSize:8,color:"#252538",letterSpacing:2,marginBottom:8,fontWeight:"bold" }}>📟 ACTIVITY LOG</div>
          {log.map((e,i)=>(
            <div key={i} style={{ fontSize:9,color:i===0?"#5a5a8a":"#252538",borderBottom:"1px solid #07070e",padding:"4px 0",lineHeight:1.5 }}>{e}</div>
          ))}
        </div>
      </div>
    </div>
  );
}