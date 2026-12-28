// ZombieSaver: ข้อมูลเกม (ไอเท็ม สูตร ตัวละคร แผนที่ บทที่ 1)
const ITEM = { wood: 'ไม้', stone: 'หิน', iron: 'เหล็ก', cloth: 'ผ้า', part: 'อะไหล่', sulfur: 'กำมะถัน', herb: 'สมุนไพร', sample: 'ตัวอย่างเชื้อ', raww: 'น้ำดิบ', coal: 'ถ่าน', rawf: 'ของดิบ', bone: 'กระดูก',
  water: 'น้ำสะอาด', food: 'อาหารปรุงสุก', lunch: 'ข้าวกล่อง', key: 'กุญแจห้องครูใหญ่', bandage: 'ผ้าพันแผล', cure: 'ยาต้านเชื้อ', cracker: 'ประทัดล่อ', torch: 'คบไฟ', ammo: 'กระสุน', woodwall: 'กำแพงไม้', ironwall: 'กำแพงเหล็ก', spike: 'กับดักหนาม', etrap: 'กับดักไฟฟ้า', door: 'ประตูไม้', boat: 'เรือพาย',
  axe: 'ขวาน', pick: 'อีเต้อ', club: 'ไม้ตะปู', pistol: 'ปืนพก', shotgun: 'ปืนลูกซอง', rifle: 'ปืนไรเฟิล', armor: 'เสื้อเกราะ', fist: 'มือเปล่า' };
const TOOLS = ['axe', 'pick', 'club', 'pistol', 'shotgun', 'rifle', 'armor'];
// need: ผู้สอน, shop: ต้องมีโรงช่าง, lock: ยังไม่ถึงบท
const RECIPES = [
  { id: 'axe', c: { wood: 3, stone: 2 }, d: 'ตัดไม้เร็วขึ้น', t: 1 }, { id: 'pick', c: { wood: 2, iron: 2 }, d: 'ขุดแร่และงัดประตูสุสานหิน', t: 1 }, { id: 'club', c: { wood: 3, iron: 1 }, d: 'อาวุธระยะใกล้', t: 1 },
  { id: 'pistol', c: { iron: 5, part: 2 }, d: 'ปืนพื้นฐาน', t: 1 }, { id: 'ammo', n: 10, c: { iron: 1, sulfur: 1 }, d: 'กระสุน 10 นัด ใช้กับปืนทุกแบบ' },
  { id: 'shotgun', c: { iron: 8, part: 4, wood: 2 }, d: 'ยิงกระจายระยะใกล้', t: 1, need: 'kla', shop: 1 }, { id: 'rifle', c: { iron: 10, part: 6 }, d: 'ยิงไกลและแรง', t: 1, lock: 'พรานดำสอนในบทที่ 5', shop: 1 },
  { id: 'cracker', c: { sulfur: 1, cloth: 1 }, d: 'ล่อฝูงซอมบี้ไปทางอื่น' }, { id: 'bandage', c: { cloth: 2 }, d: 'เพิ่มเลือด 40' }, { id: 'cure', c: { herb: 5, sample: 1 }, d: 'รักษาคนถูกกัด', need: 'mint' },
  { id: 'water', c: { raww: 1, coal: 1 }, d: 'แก้กระหาย', cook: 1 }, { id: 'food', c: { rawf: 2, wood: 1 }, d: 'แก้หิว', cook: 1 }, { id: 'lunch', c: { rawf: 3, herb: 1 }, d: 'แก้หิว 60 และเดินเร็วขึ้น 1 นาที', cook: 1, need: 'thong', ch: 2, lk: 'ลุงทองสอนในบทที่ 2' },
  { id: 'torch', c: { wood: 1, cloth: 1 }, d: 'ให้แสงสว่าง 1 คืน' }, { id: 'armor', c: { cloth: 4, iron: 4 }, d: 'ลดความเสียหาย 35%', t: 1, shop: 1 },
  { id: 'woodwall', c: { wood: 4 }, d: 'กันซอมบี้', b: 1 }, { id: 'ironwall', c: { iron: 4, stone: 2 }, d: 'ทนกว่ากำแพงไม้', b: 1, ch: 2, lk: 'ผ่านบทที่ 1 ก่อน' }, { id: 'spike', c: { wood: 3, bone: 2 }, d: 'ทำร้ายซอมบี้ที่เดินผ่าน', b: 1 },
  { id: 'etrap', c: { part: 3, iron: 3 }, d: 'ช็อตและทำให้ช้าลง', b: 1, need: 'nam', ch: 3, lk: 'ครูน้ำสอนในบทที่ 3' }, { id: 'boat', c: { wood: 8, cloth: 2 }, d: 'จำเป็นสำหรับบทที่ 9', lock: 'เริ่มบทที่ 9' }];
const DOOR = { id: 'door', c: { wood: 4, iron: 1 }, d: 'คนผ่านได้ ซอมบี้ต้องพัง' };
const STRUCT = { woodwall: { hp: 120, solid: 1 }, ironwall: { hp: 320, solid: 1 }, door: { hp: 100, solid: 1 }, spike: { hp: 60, solid: 0 }, etrap: { hp: 90, solid: 0 } };
const ROOM = {
  bed: { n: 'ห้องนอน', c: [{ wood: 10, cloth: 4 }, { stone: 10, cloth: 4 }, { iron: 10, cloth: 6 }], d: l => `รับคนเพิ่ม ${2 + l} คน` },
  kitchen: { n: 'ครัว', c: [{ wood: 8, stone: 6 }, { stone: 12, wood: 4 }, { iron: 10, stone: 6 }], d: l => `ทำอาหารและน้ำได้ครั้งละ ${1 + l} ชุด` },
  clinic: { n: 'ห้องพยาบาล', c: [{ wood: 8, cloth: 6 }, { stone: 10, cloth: 6 }, { iron: 10, cloth: 8 }], d: l => `กักตัวคนถูกกัด และรักษาเรา ${20 + l * 20} เลือดทุกเช้า` },
  shop: { n: 'โรงช่าง', c: [{ wood: 10, iron: 6 }, { stone: 10, iron: 8 }, { iron: 16, part: 4 }], d: l => `คราฟลูกซองและเกราะ กระสุนได้ครั้งละ ${5 + l * 5} นัด` },
  farm: { n: 'แปลงผัก', c: [{ wood: 6, raww: 2 }, { stone: 8, raww: 3 }, { iron: 8, raww: 4 }], d: l => `ได้ของดิบ ${3 * l} ทุกเช้า` },
  tower: { n: 'หอยาม', c: [{ wood: 12, stone: 4 }, { stone: 14, wood: 4 }, { iron: 14, stone: 4 }], d: l => `คนเฝ้ายามยิงไกลและแรงขึ้น ${25 * l}%` } };
const RHP = [0, 160, 300, 500], RW = 4, RH = 3;
const CHAR = {
  ake: { n: 'ช่างเอก', j: 'ช่างซ่อม', a: 'คราฟและสร้างใช้ของน้อยลง 25%', w: 'ซ่อมกำแพงทุกเช้า และต่อเติมเร็วสองเท่า', hero: 1 },
  fah: { n: 'ฟ้า', j: 'หน่วยกู้ภัย', a: 'ยาและผ้าพันแผลได้ผลมากขึ้น 50%', w: 'หาผ้าทุกเช้า', hero: 1 },
  khem: { n: 'ลุงเข้ม', j: 'คนเฝ้าสุสาน', a: 'มองเห็นไกลในที่มืด', w: 'เตือนก่อนซอมบี้บุก', hero: 1 },
  sing: { n: 'สิงห์', j: 'คนงานเหมือง', a: 'เลือด 140 และขุดเร็วสองเท่า', w: 'หาหินและเหล็กทุกเช้า', hero: 1 },
  mint: { n: 'มิ้นท์', j: 'พยาบาล', a: 'ฟื้นเลือดช้า ๆ ตลอดเวลา', w: 'รักษาทุกคนตอนเช้า' },
  kla: { n: 'หมวดกล้า', j: 'ตำรวจ', a: 'ปืนพกแรงขึ้น 50%', w: 'ยิงป้องกันฐาน' },
  tham: { n: 'ธาม', j: 'ไม่ยอมบอก', a: '', w: 'หาสมุนไพรทุกเช้า', npc: 1 },
  jane: { n: 'เสียงจากวิทยุ', j: '' }, king: { n: 'ราชาโครงกระดูก', j: '' } };
const JOBS = [['routine', 'ใช้ชีวิตตามถนัด'], ['guard', 'เฝ้ายาม'], ['build', 'สร้างตามแบบแปลน'], ['repair', 'ซ่อมแซม'], ['s_wood', 'ไปหาไม้'], ['s_stone', 'ไปหาหินและเหล็ก'], ['s_food', 'ไปหาอาหารและน้ำ'], ['s_cloth', 'ไปหาผ้าและสมุนไพร'], ['s_part', 'ไปหาอะไหล่และกำมะถัน'], ['follow', 'ออกไปกับเรา']];
const SCAV = { s_wood: { wood: 18 }, s_stone: { stone: 10, iron: 6 }, s_food: { rawf: 8, raww: 6, coal: 4 }, s_cloth: { cloth: 8, herb: 4 }, s_part: { part: 4, sulfur: 6 } }, SPECIAL = { sing: 's_stone', fah: 's_cloth', mint: 's_cloth', ake: 's_part', kla: 's_part', khem: 's_wood', tham: 's_cloth', thong: 's_food', maew: 's_cloth', nam: 's_part', chai: 's_wood' };

/* ---------- เวลา (วินาที) ---------- */
const DAY = 210, NIGHT = 90, FULL = DAY + NIGHT;

/* ---------- แผนที่ ---------- */
// solid: 1 เตี้ย (กระสุนผ่าน) 2 สูง
const newMap = (id, w, h) => ({ id, w, h, kind: new Uint8Array(w * h), solid: new Uint8Array(w * h), objs: [], nodes: [], spots: {}, lights: [] });
const mset = (m, x, y, w, h, k) => { for (let j = y; j < y + h; j++) for (let i = x; i < x + w; i++) if (i >= 0 && j >= 0 && i < m.w && j < m.h) m.kind[j * m.w + i] = k; };
const msol = (m, x, y, w, h, v) => { for (let j = y; j < y + h; j++) for (let i = x; i < x + w; i++) if (i >= 0 && j >= 0 && i < m.w && j < m.h) m.solid[j * m.w + i] = v; };
const free = (m, x, y) => x > 0 && y > 0 && x < m.w - 1 && y < m.h - 1 && !m.solid[y * m.w + x] && !m.kind[y * m.w + x] && !m.taken?.has(y * m.w + x);
const NODE = { // hp จำนวนครั้ง, give
  tree: { hp: 4, give: { wood: 3 }, tool: 'axe', solid: 1, left: 'stump' }, dead: { hp: 3, give: { wood: 2 }, tool: 'axe', solid: 1, left: 'stump' }, rock: { hp: 3, give: { stone: 3 }, solid: 1, left: 'rubble' }, ore: { hp: 5, give: { stone: 2, iron: 2 }, tool: 'pick', solid: 1, left: 'rubble' },
  scrap: { hp: 3, give: { iron: 2 }, solid: 1, left: 'rubble' }, berry: { hp: 1, give: { rawf: 2 }, left: 'bush' }, herb: { hp: 1, give: { herb: 2 }, left: 'sprout' }, crate: { hp: 2, give: null, solid: 1, left: 'crate_o' }, ash: { hp: 1, give: { coal: 3 }, left: 'ash' }, grave: { hp: 4, give: { bone: 2, cloth: 1 }, solid: 1 }, search: { hp: 4, give: {} } };
const CRATE = [{ cloth: 2, part: 2 }, { sulfur: 3, part: 1 }, { cloth: 3, sulfur: 1 }, { part: 2, iron: 2 }];
const node = (m, t, x, y, v) => { const n = { t, x, y, i: m.nodes.length, spr: v || t, k: m.nodes.filter(q => q.t == t).length }; m.nodes.push(n); m.taken.add(y * m.w + x); if (NODE[t].solid) m.solid[y * m.w + x] = 1; return n; };
const scatter = (m, t, n, vs, ok) => { let k = 0, tr = 0; while (k < n && tr++ < 9000) { const x = ri(1, m.w - 2), y = ri(1, m.h - 2); if (!free(m, x, y) || (ok && !ok(x, y))) continue; if (NODE[t].solid && [[1, 0], [-1, 0], [0, 1], [0, -1], [1, 1], [-1, -1], [1, -1], [-1, 1]].some(d => m.solid[(y + d[1]) * m.w + x + d[0]])) continue; node(m, t, x, y, vs ? vs[k % vs.length] : 0); k++; } };
const deco = (m, s, x, y, w = 0, h = 0, v = 1) => { m.objs.push({ s, x: (x + (w || 1) / 2) * T, y: (y + (h || 1)) * T - (w ? 1 : 3) }); if (w) msol(m, x, y, w, h, v); m.taken.add(y * m.w + x); };
const MAPS = {};
// ตัดถนนทับ โดยไม่กระทบลำดับของป่าเดิมในเซฟเก่า
const carve = (m, x, y, w, h) => { mset(m, x, y, w, h, 1); for (const n of m.nodes) if (n.x >= x - 1 && n.x <= x + w && n.y >= y - 1 && n.y <= y + h) { n.cut = 1; m.solid[n.y * m.w + n.x] = 0; } m.nodes = m.nodes.filter(n => !n.cut); };
const buildMaps = () => {
  sr(2026); // ฐาน: สถานีวิทยุบนเนิน
  let m = MAPS.base = newMap('base', 46, 34); m.taken = new Set(); m.name = 'สถานีวิทยุบนเนิน';
  mset(m, 0, 18, 24, 2, 1); mset(m, 20, 16, 7, 5, 2); mset(m, 22, 15, 3, 1, 2); mset(m, 27, 18, 10, 2, 1);
  for (let j = 0; j < 5; j++) mset(m, 37 + (j == 0 || j == 4), 22 + j, 6 - 2 * (j == 0 || j == 4), 1, 3); for (let j = 22; j < 27; j++) for (let i = 36; i < 44; i++) if (m.kind[j * m.w + i] == 3) m.solid[j * m.w + i] = 1;
  deco(m, 'station', 20, 11, 7, 4, 2); m.core = { x: 20, y: 11, w: 7, h: 4 }; m.spots.station = { x: 23.5, y: 15.6 }; m.spots.board = { x: 28.5, y: 15.6 }; deco(m, 'board', 28, 14, 1, 1); m.spots.pond = { x: 37.5, y: 24 };
  deco(m, 'well', 30, 14, 2, 1); m.spots.well = { x: 31, y: 15.7 }; m.fire = { x: 23.5, y: 20 }; msol(m, 23, 19, 1, 1, 1); m.taken.add(19 * m.w + 23); m.lights.push([23.5 * T, 19.6 * T, 60], [21 * T, 14 * T, 34], [26 * T, 14 * T, 34]);
  for (const [x, y] of [[18, 16], [28, 21]]) { deco(m, 'lamp', x, y, 1, 1); m.lights.push([(x + .5) * T, y * T - 14, 46]); }
  m.exit = { x: 0, y: 17, w: 1, h: 4, to: 'grave', tx: 93, ty: 27 }; m.start = { x: 2.5, y: 19 }; m.sp = [[0, 19], [0, 18], [22, 33], [45, 16], [30, 33], [45, 8]];
  const edge = (x, y) => (x < 5 || y < 5 || x > 40 || y > 28) && !(y > 15 && y < 22 && x < 8); scatter(m, 'tree', 34, ['tree0', 'tree1', 'pine0', 'tree3', 'pine1', 'tree4'], edge); scatter(m, 'rock', 11, 0, edge); scatter(m, 'ore', 7, 0, edge); scatter(m, 'scrap', 3, 0, edge); scatter(m, 'berry', 7, 0, edge); scatter(m, 'herb', 5, 0, edge); scatter(m, 'crate', 2, 0, edge);
  carve(m, 37, 18, 9, 2); carve(m, 22, 21, 2, 13); m.pal = 'base'; buildIn('base'); };
const buildGrave = () => { let m;
  sr(1313); m = MAPS.grave = newMap('grave', 96, 64); m.taken = new Set(); m.name = 'สุสานหมอกลง';
  mset(m, 2, 26, 94, 2, 1); mset(m, 31, 16, 3, 47, 2); mset(m, 28, 25, 9, 4, 2); mset(m, 46, 12, 2, 14, 1); mset(m, 12, 28, 2, 10, 1); mset(m, 66, 18, 3, 9, 2); mset(m, 77, 28, 2, 10, 1); mset(m, 34, 46, 22, 2, 1); mset(m, 55, 46, 2, 7, 1);
  const pond = (x, y, w) => { for (let j = 0; j < 5; j++) mset(m, x + (j % 4 == 0), y + j, w - 2 * (j % 4 == 0), 1, 3); }; pond(6, 6, 8); pond(83, 46, 9); for (let i = 0; i < m.w * m.h; i++) if (m.kind[i] == 3) m.solid[i] = 1; m.spots.pond = { x: 10, y: 11.6 }; m.spots.pond2 = { x: 87, y: 51.6 };
  deco(m, 'church', 28, 12, 9, 4, 2); msol(m, 29, 8, 7, 4, 2); deco(m, 'crypt', 45, 9, 5, 3, 2); deco(m, 'shed', 11, 35, 4, 2, 2); deco(m, 'booth', 36, 57, 3, 2, 2); deco(m, 'hall', 63, 14, 8, 4, 2); deco(m, 'uhouse', 75, 35, 5, 3, 2); deco(m, 'ctent', 53, 50, 5, 3, 2);
  Object.assign(m.spots, { church: { x: 32.5, y: 16.8 }, crypt: { x: 47.5, y: 12.8 }, shed: { x: 13, y: 37.8 }, booth: { x: 37.5, y: 59.8 }, hall: { x: 67, y: 18.8 }, uhouse: { x: 77.6, y: 38.8 }, tent: { x: 55.5, y: 53.8 } });
  for (let x = 17; x < 94; x++) if (x < 30 || x > 34) { m.objs.push({ s: 'ifence', x: (x + .5) * T, y: 62.6 * T }); msol(m, x, 62, 1, 1, 1); m.taken.add(62 * m.w + x); }
  for (const [x, y] of [[28, 24], [36, 24], [28, 30], [36, 30], [44, 14], [57, 24], [20, 24], [64, 20], [70, 20], [80, 40], [29, 47], [51, 49], [84, 24], [35, 55]]) { deco(m, 'lamp', x, y, 1, 1); if (y != 14) m.lights.push([(x + .5) * T, y * T - 14, 42]); }
  m.lights.push([32.5 * T, 16 * T, 40], [67 * T, 17 * T, 50]);
  // แถวหลุมศพ
  let gk = 0; for (const [x0, y0, nx, ny] of [[17, 14, 4, 4], [39, 18, 3, 2], [51, 14, 4, 4], [17, 31, 5, 4], [40, 31, 7, 4], [64, 32, 4, 4], [82, 12, 4, 4], [17, 48, 4, 4], [62, 50, 6, 3]]) for (let j = 0; j < ny; j++) for (let i = 0; i < nx; i++) { const x = x0 + i * 3, y = y0 + j * 3; if (x < m.w - 2 && free(m, x, y) && free(m, x, y + 1)) { const n = node(m, 'grave', x, y, 'grave' + (gk * 7 % 3)); m.taken.add((y + 1) * m.w + x); n.k = gk++; } }
  for (const [x, y] of [[88, 29], [48, 55]]) { deco(m, 'wreck', x, y, 3, 2, 1); m.nodes.push({ t: 'search', x, y, w: 3, h: 2, i: 900 + m.nodes.length, spr: '', l: 'ค้นรถบริษัท', loot: x > 60 ? { iron: 4, part: 3 } : { part: 3, sulfur: 3, ammo: 6 } }); }
  scatter(m, 'dead', 20, 0); scatter(m, 'tree', 26, ['pine0', 'pine1', 'tree2', 'tree4'], (x, y) => x < 14 || x > 88 || y < 7 || y > 40); scatter(m, 'tree', 6, ['tree2', 'pine0'], (x, y) => x > 3 && x < 13 && y > 19 && y < 33); scatter(m, 'tree', 14, ['tree2', 'tree4', 'pine1']); scatter(m, 'rock', 22); scatter(m, 'rock', 3, 0, (x, y) => x > 5 && x < 14 && y > 21 && y < 32); scatter(m, 'ore', 12); scatter(m, 'scrap', 18); scatter(m, 'scrap', 2, 0, (x, y) => x > 6 && x < 22 && y > 20 && y < 34); scatter(m, 'berry', 14); scatter(m, 'herb', 15); scatter(m, 'crate', 14); scatter(m, 'ash', 8);
  m.exit = { x: 95, y: 25, w: 1, h: 4, to: 'base', tx: 2.5, ty: 19 }; m.start = { x: 5.5, y: 27 }; m.sp = [[2, 26]]; m.fog = 1; m.pal = 'grave';
  buildIn('grave');
};

/* ---------- ในอาคาร ----------
   fur: [ภาพ, x, y, กว้าง(ช่อง), ลึก, ป้าย, ของที่ได้, {note|clue|hide}] ถ้าไม่มีป้ายคือของตกแต่ง */
const INSIDE = {
  station: { n: 'ในสถานีวิทยุ', par: 'base', at: [23.5, 15.6], w: 15, h: 11, door: 6, style: 'wood', wins: [3, 12], rug: [5, 5, 5, 3, '#a83c4c'], z: 0, lights: [[7.5, 4, 70], [2, 6, 44], [13, 6, 44]], fur: [['radio', 6, 3, 3, 1], ['shelf', 2, 3, 2, 1, 'ค้นชั้นหนังสือ', { cloth: 2, herb: 1 }, { clue: 'c0' }], ['bed', 11, 3, 2, 2], ['cab', 13, 3, 1, 1, 'ค้นตู้เอกสาร', { part: 2 }], ['table', 2, 7, 2, 1, 'ค้นโต๊ะ', { food: 1, water: 1 }], ['box', 12, 8, 1, 1, 'ค้นกล่อง', { iron: 2, wood: 4 }]] },
  church: { n: 'ในโบสถ์', par: 'grave', at: [32.5, 16.8], w: 18, h: 15, door: 8, style: 'stone', wins: [3, 6, 12, 15], rug: [8, 5, 2, 9, '#a83c5c'], z: 4, lights: [[7.5, 4, 60], [10.5, 4, 60], [2.5, 6, 50], [15.5, 6, 50]], fur: [['altar', 7.5, 3, 3, 1, 'ค้นแท่นบูชา', { cloth: 2 }, { note: 'n2' }], ['shelf', 2, 3, 2, 1, 'ค้นชั้นหนังสือ', { herb: 3 }], ['chest', 14, 3, 2, 1, 'เปิดหีบเครื่องแต่งกาย', { cloth: 5 }, { clue: 'c1' }], ['candle', 5, 4, 1, 1], ['candle', 12, 4, 1, 1], ['ward', 15, 6, 2, 1, 0, 0, { hide: 1 }], ['pew', 3, 7, 3, 1], ['pew', 11, 7, 3, 1], ['pew', 3, 9, 3, 1], ['pew', 11, 9, 3, 1, 'ค้นใต้ม้านั่ง', { rawf: 3, coal: 2 }], ['pew', 3, 11, 3, 1, 'ค้นใต้ม้านั่ง', { sulfur: 3 }], ['pew', 11, 11, 3, 1], ['box', 2, 6, 1, 1, 'ค้นกล่องบริจาค', { part: 2, iron: 2 }]] },
  crypt: { n: 'ใต้สุสานหิน', par: 'grave', at: [47.5, 12.8], w: 17, h: 13, door: 7, style: 'lab', wins: [], z: 5, lights: [[4, 4, 60], [12, 4, 60], [8, 8, 40]], fur: [['freezer', 2, 3, 2, 1, 'เปิดตู้แช่', { cure: 1, herb: 3 }], ['cab', 5, 3, 1, 1, 'ค้นแฟ้มบริษัท', { part: 2 }, { note: 'n3' }], ['cab', 6, 3, 1, 1, 'ค้นแฟ้มสัญญา', 0, { clue: 'c5' }], ['desk', 9, 3, 2, 1, 'ค้นโต๊ะทดลอง', { sulfur: 4, coal: 3 }], ['freezer', 13, 3, 2, 1, 'เปิดตู้แช่', { sample: 1 }], ['coffin', 2, 7, 2, 1], ['coffin', 2, 9, 2, 1, 'เปิดโลง', { bone: 5, cloth: 2 }], ['coffin', 13, 7, 2, 1, 'เปิดโลง', { iron: 5 }], ['ward', 13, 10, 2, 1, 0, 0, { hide: 1 }]] },
  shed: { n: 'กระท่อมคนสวน', par: 'grave', at: [13, 37.8], w: 12, h: 10, door: 5, style: 'wood', wins: [3], z: 1, lights: [[6, 4, 56]], fur: [['rack', 2, 3, 2, 1, 'ค้นชั้นเครื่องมือ', { iron: 4, wood: 5 }], ['desk', 6, 3, 2, 1, 'ค้นโต๊ะ', { coal: 2 }, { note: 'n1' }], ['ward', 9, 3, 2, 1, 0, 0, { hide: 1 }], ['box', 2, 7, 1, 1, 'ค้นกล่อง', { part: 2, cloth: 2 }], ['box', 10, 7, 1, 1, 'ค้นถุงปุ๋ย', { sulfur: 4 }]] },
  booth: { n: 'ป้อมยาม', par: 'grave', at: [37.5, 59.8], w: 10, h: 9, door: 4, style: 'wood', wins: [3, 7], z: 0, lights: [[5, 4, 56]], fur: [['desk', 2, 3, 2, 1, 'ค้นโต๊ะยาม', { ammo: 8 }, { clue: 'c6' }], ['cab', 5, 3, 1, 1, 'ค้นตู้', { part: 3 }], ['ward', 7, 3, 2, 1, 0, 0, { hide: 1 }], ['box', 8, 6, 1, 1, 'ค้นกล่องข้าว', { food: 2, water: 2 }]] },
  hall: { n: 'ศาลาสวดศพ', par: 'grave', at: [67, 18.8], w: 18, h: 12, door: 8, style: 'hall', wins: [], rug: [7, 5, 4, 5, '#7c3c8c'], z: 4, lights: [[9, 4, 66], [3, 5, 44], [15, 5, 44]], fur: [['coffin', 8, 3, 2, 1, 'เปิดโลงตั้งสวด', { bone: 3 }, { boo: 1 }], ['wreath', 6, 3, 1, 1], ['wreath', 11, 3, 1, 1], ['candle', 7, 4, 1, 1], ['candle', 10, 4, 1, 1], ['desk', 2, 3, 2, 1, 'ค้นสมุดเซ็นชื่อแขก', { cloth: 2 }, { clue: 'c2' }], ['shelf', 14, 3, 2, 1, 'ค้นชั้นของถวาย', { food: 2, water: 2, herb: 2 }], ['ward', 15, 6, 2, 1, 0, 0, { hide: 1 }], ['table', 2, 7, 2, 1, 'ค้นโต๊ะน้ำชา', { raww: 4, coal: 3 }], ['box', 15, 9, 1, 1, 'ค้นกล่องเงินทำบุญ', { iron: 3, part: 2 }]] },
  uhouse: { n: 'บ้านสัปเหร่อ', par: 'grave', at: [77.6, 38.8], w: 16, h: 11, door: 6, style: 'wood', wins: [4, 11], rug: [5, 5, 4, 3, '#4c7a68'], z: 3, lights: [[3, 4, 56], [11, 4, 50]], fur: [['stove', 2, 3, 2, 1, 'ค้นเตา', { coal: 4, rawf: 3 }], ['shelf', 5, 3, 2, 1, 'ค้นชั้นของแห้ง', { food: 2, rawf: 2 }], ['desk', 8, 3, 2, 1, 'ค้นบัญชีรายรับ', { part: 1 }, { clue: 'c3' }], ['bed', 11, 3, 2, 2, 'ค้นใต้เตียง', { ammo: 10 }], ['ward', 13, 3, 2, 1, 0, 0, { hide: 1 }], ['box', 2, 7, 1, 1, 'ค้นกล่อง', { wood: 6, iron: 3 }], ['table', 11, 7, 2, 1, 'ค้นโต๊ะ', { cloth: 3 }]] },
  tent: { n: 'เต็นท์ของบริษัท', par: 'grave', at: [55.5, 53.8], w: 14, h: 10, door: 6, style: 'lab', wins: [], z: 4, lights: [[3, 4, 56], [10, 4, 56]], fur: [['desk', 2, 3, 2, 1, 'ค้นรายงานอาการ', { herb: 2 }, { clue: 'c4' }], ['cab', 5, 3, 1, 1, 'ค้นตู้', { sulfur: 3, part: 2 }], ['freezer', 8, 3, 2, 1, 'เปิดตู้แช่', { herb: 4, bandage: 2 }], ['ward', 11, 3, 2, 1, 0, 0, { hide: 1 }], ['box', 2, 6, 1, 1, 'ค้นกล่องพัสดุ', { iron: 5 }], ['box', 12, 7, 1, 1, 'ค้นกล่องพัสดุ', { part: 3, cloth: 2 }]] } };
const buildIn = par => { for (const id in INSIDE) { const d = INSIDE[id]; if (d.par != par) continue; const m = MAPS[id] = newMap(id, d.w, d.h); Object.assign(m, { id, inside: 1, par: d.par, name: d.n, style: d.style, door: d.door, wins: d.wins, rug: d.rug, at: { x: d.at[0], y: d.at[1] }, nz: d.z }); m.taken = new Set(); if (d.pal) m.pal = d.pal; mset(m, 0, 0, d.w, d.h, 9); msol(m, 0, 0, d.w, 3, 2); msol(m, 0, 0, 1, d.h, 2); msol(m, d.w - 1, 0, 1, d.h, 2); msol(m, 0, d.h - 1, d.w, 1, 2); msol(m, d.door, d.h - 1, 2, 1, 0);
  for (const [s, x, y, w, h, l, loot, ex = {}] of d.fur) { if (s == 'flame') { node(m, 'flame', x, y); m.lights.push([(x + .5) * T, y * T, 30, 1]); continue; } if (s == 'valve') m.spots.valve = { x: x + w / 2, y: y + h + .4 }; msol(m, Math.floor(x), y, Math.ceil(x % 1 + w), h, 1); if (ex.hide) { m.spots.hide = { x: x + w / 2, y: y + h + .4 }; } if (s == 'radio') m.spots.radio = { x: x + w / 2, y: y + h + .4 }; if (l) m.nodes.push({ t: 'search', x, y, w, h, i: m.nodes.length, spr: 'f_' + s, l, loot: loot || {}, ...ex }); else m.objs.push({ s: 'f_' + s, x: (x + w / 2) * T, y: (y + h) * T }); }
  m.lights.push(...d.lights.map(l => [l[0] * T, l[1] * T, l[2]])); m.exit = { x: d.door, y: d.h - 1, w: 2, h: 1, to: d.par, tx: d.at[0], ty: d.at[1] + .3 }; m.in = { x: d.door + 1, y: d.h - 1.5 }; m.sp = [[d.door, d.h - 2]]; if (d.pal) dressField(m); } };

/* ---------- เบาะแส: ผู้ทดลองหมายเลข 7 คือใคร ---------- */
const CLUES = [
  { id: 'c1', w: 'โบสถ์', t: 'หีบเครื่องลิเก', x: 'ในหีบมีชุดกษัตริย์สำรองอีกชุด ปักชื่อคณะ "ทองสง่าศิลป์" แต่ช่องวางมงกุฎว่างเปล่า' },
  { id: 'c2', w: 'ศาลาสวดศพ', t: 'สมุดเซ็นชื่อแขก', x: 'งานศพหมายเลข 7 มีแขก 11 คน ทุกคนเขียนเหมือนกันว่า "ม่านยังไม่ปิดนะพ่อ พวกเราจะเล่นต่อ"' },
  { id: 'c3', w: 'บ้านสัปเหร่อ', t: 'บัญชีรายรับ', x: 'บริษัทจ่ายค่าฝังศพละสามเท่า มีหมายเหตุว่า "หมายเลข 7 ขอให้ฝังทั้งชุดและมงกุฎ ผู้อำนวยการอนุญาต เพราะถ่ายรูปแล้วดูดี"' },
  { id: 'c4', w: 'เต็นท์บริษัท', t: 'รายงานอาการหมายเลข 7', x: 'ไม่ตอบสนองต่อแสงและความเจ็บปวด แต่ทุกครั้งที่มีคนท่องบทลิเก เขาจะหยุดนิ่งและพนมมือ' },
  { id: 'c5', w: 'สุสานหิน', t: 'สัญญาทดลอง', x: 'ชื่ออาชีพ: พระเอกลิเก เหตุผลที่เข้าร่วม: ใช้หนี้ให้คณะ ลายเซ็นผู้รับรองถูกขีดฆ่า เหลืออ่านออกแค่ตัว ธ' },
  { id: 'c6', w: 'ป้อมยาม', t: 'สมุดเวรยาม', x: 'ตีสอง ได้ยินเสียงร้องลิเกจากหลุมแถวสาม ร้องวนอยู่ท่อนเดียวว่า "สิ้นแสงไฟ สิ้นเสียงกลอง ขอคืนมงกุฎทองแด่คนดู"' }];
const CLUE0 = 'ผังเมืองเก่าติดอยู่หลังชั้นหนังสือ มีดินสอวงสุสานไว้และเขียนว่า "อาคารทุกหลังมีคนของบริษัทเคยใช้ ค้นให้ครบ"';

/* ---------- บันทึกลับบทที่ 1 ---------- */
const NOTES = [
  { id: 'n1', at: 'shed', t: 'สมุดจดของคนขุดหลุม', x: 'เดือนนี้ฝังไปสิบสองราย ไม่มีญาติมาสักคน คนส่งศพใส่สูทจ่ายเงินสดและสั่งว่า "ขุดให้ลึกกว่าปกติ"\n\nผมถามว่าทำไม เขาตอบว่า "เผื่อไว้"' },
  { id: 'n2', at: 'church', t: 'จดหมายในโบสถ์', x: 'ถึงคณะลิเกของพ่อ\n\nพ่อเซ็นสัญญาทดลองยากับบริษัทแล้ว เงินก้อนนี้พอใช้หนี้ค่าเวทีและค่าเครื่องแต่งตัวให้ทุกคน พ่อขออย่างเดียว ถ้าพ่อไม่กลับมา ให้ฝังพ่อในชุดกษัตริย์\n\nจาก พระเอกตลอดกาลของพวกเอ็ง' },
  { id: 'n3', at: 'crypt', t: 'แฟ้มบริษัท หน้า 1', x: 'ผู้ทดลองหมายเลข 1 ถึง 12 เสียชีวิตทั้งหมด\nแต่ตัวอย่างเนื้อเยื่อยังแบ่งตัวหลังฝัง 40 วัน\n\nข้อเสนอของทีมวิจัย: หยุดโครงการทันที\nคำสั่งผู้อำนวยการ: ไม่อนุมัติ' },
  { id: 'n4', at: 'grave', t: 'โปสเตอร์ลิเกเก่า', x: '"ศึกชิงบัลลังก์เมืองทอง" คืนนี้สามทุ่ม\nนำแสดงโดยพระเอกเสียงทอง ผู้ไม่เคยลืมบทแม้แต่คำเดียว\n\nด้านหลังมีลายมือเขียนว่า: ถึงตายก็ไม่ลืม' }];
