/* Veltor: entrenamiento de calistenia, lastre y gimnasio. Offline-first, sin dependencias. */
{
const KEY = 'veltor.v1';
const $ = (s, r = document) => r.querySelector(s);
const E = s => String(s ?? '').replace(/[&<>"']/g, c => ({'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;',"'":'&#39;'}[c]));
const uid = () => Date.now().toString(36) + Math.random().toString(36).slice(2, 7);
const TYPES = {reps: 'Peso corporal', weighted: 'Lastrado', weight: 'Gimnasio', time: 'Tiempo'};
const KINDS = {normal: 'Series', superset: 'Superserie', ladder: 'Escalera', interval: 'Intervalos'};
const LET = 'ABCDEFGH';
const PROGS = {
  hspu: 'Flexiones a pino (HSPU)', planche: 'Planche', fl: 'Front lever', pull: 'Dominadas', mu: 'Muscle-up',
  push: 'Flexiones', dip: 'Fondos', legs: 'Pierna a una pierna', core: 'L-sit y core'
};
/* [id, nombre, tipo, grupo, descanso, progresión, paso]. Los ids existentes solo reciben progresión y paso. */
const PROG_EX = [
  ['pike', 'Flexiones en pica', 'reps', 'Hombro', 90, 'hspu', 1],
  ['epike', 'Flexiones en pica con pies elevados', 'reps', 'Hombro', 90, 'hspu', 2],
  ['wallhs', 'Pino contra la pared', 'time', 'Hombro / equilibrio', 90, 'hspu', 3],
  ['hspuneg', 'Negativas de flexión a pino', 'reps', 'Hombro', 120, 'hspu', 4],
  ['hspuwall', 'Flexiones a pino en pared', 'reps', 'Hombro', 150, 'hspu', 5],
  ['hspudef', 'Flexiones a pino con déficit', 'reps', 'Hombro', 150, 'hspu', 6],
  ['freehs', 'Pino libre', 'time', 'Equilibrio', 90, 'hspu', 7],
  ['freehspu', 'Flexiones a pino libres', 'reps', 'Hombro', 180, 'hspu', 8],
  ['plean', 'Planche lean', 'time', 'Hombro / core', 90, 'planche', 1],
  ['ppp', 'Pseudo planche push-ups', 'reps', 'Pecho / hombro', 90, 'planche', 2],
  ['tuckpl', 'Tuck planche', 'time', 'Hombro / core', 120, 'planche', 3],
  ['advtuckpl', 'Advanced tuck planche', 'time', 'Hombro / core', 150, 'planche', 4],
  ['strpl', 'Straddle planche', 'time', 'Hombro / core', 180, 'planche', 5],
  ['fullpl', 'Planche completa', 'time', 'Hombro / core', 180, 'planche', 6],
  ['scap', 'Retracciones escapulares en barra', 'reps', 'Espalda', 60, 'fl', 1],
  ['tuckfl', 'Tuck front lever', 'time', 'Espalda / core', 120, 'fl', 2],
  ['advfl', 'Advanced tuck front lever', 'time', 'Espalda / core', 120, 'fl', 3],
  ['flneg', 'Negativas de front lever', 'reps', 'Espalda / core', 150, 'fl', 4],
  ['onelegfl', 'Front lever a una pierna', 'time', 'Espalda / core', 150, 'fl', 5],
  ['strfl', 'Straddle front lever', 'time', 'Espalda / core', 180, 'fl', 6],
  ['fullfl', 'Front lever completo', 'time', 'Espalda / core', 180, 'fl', 7],
  ['hang', null, null, null, null, 'pull', 1],
  ['austr', 'Remo australiano', 'reps', 'Espalda', 90, 'pull', 2],
  ['pullneg', 'Dominadas negativas', 'reps', 'Espalda', 120, 'pull', 3],
  ['pullband', 'Dominadas con banda', 'reps', 'Espalda', 90, 'pull', 4],
  ['pullup', null, null, null, null, 'pull', 5],
  ['wpullup', null, null, null, null, 'pull', 6],
  ['archerpull', 'Dominadas arquero', 'reps', 'Espalda', 150, 'pull', 7],
  ['oapneg', 'Negativas de dominada a una mano', 'reps', 'Espalda', 180, 'pull', 8],
  ['explpull', 'Dominadas explosivas al pecho', 'reps', 'Espalda', 120, 'mu', 1],
  ['mutrans', 'Transición de muscle-up en barra baja', 'reps', 'Espalda / pecho', 90, 'mu', 2],
  ['muneg', 'Negativas de muscle-up', 'reps', 'Espalda / pecho', 150, 'mu', 3],
  ['mu', 'Muscle-up en barra', 'reps', 'Espalda / pecho', 180, 'mu', 4],
  ['inclpush', 'Flexiones inclinadas', 'reps', 'Pecho', 60, 'push', 1],
  ['pushup', null, null, null, null, 'push', 2],
  ['diampush', 'Flexiones diamante', 'reps', 'Pecho / tríceps', 75, 'push', 3],
  ['archerpush', 'Flexiones arquero', 'reps', 'Pecho', 90, 'push', 4],
  ['oaneg', 'Negativas de flexión a una mano', 'reps', 'Pecho', 120, 'push', 5],
  ['oapush', 'Flexiones a una mano', 'reps', 'Pecho', 150, 'push', 6],
  ['benchdip', 'Fondos en banco', 'reps', 'Tríceps', 60, 'dip', 1],
  ['dipneg', 'Fondos negativos', 'reps', 'Pecho / tríceps', 90, 'dip', 2],
  ['dip', null, null, null, null, 'dip', 3],
  ['wdip', null, null, null, null, 'dip', 4],
  ['ringdip', 'Fondos en anillas', 'reps', 'Pecho / tríceps', 120, 'dip', 5],
  ['assistsq', 'Sentadilla a una pierna asistida', 'reps', 'Piernas', 60, 'legs', 1],
  ['bulg', 'Sentadilla búlgara', 'reps', 'Piernas', 90, 'legs', 2],
  ['boxpistol', 'Pistol a un cajón', 'reps', 'Piernas', 90, 'legs', 3],
  ['pistol', null, null, null, null, 'legs', 4],
  ['shrimp', 'Shrimp squat', 'reps', 'Piernas', 90, 'legs', 5],
  ['hollow', null, null, null, null, 'core', 1],
  ['tucklsit', 'Tuck L-sit', 'time', 'Core', 60, 'core', 2],
  ['lsit', null, null, null, null, 'core', 3],
  ['toes', 'Toes to bar', 'reps', 'Core', 90, 'core', 4],
  ['dfneg', 'Negativas de dragon flag', 'reps', 'Core', 120, 'core', 5],
  ['dflag', 'Dragon flag', 'reps', 'Core', 120, 'core', 6]
];
const SEED_VER = 3;
/* Gimnasio: [id, nombre, grupo, descanso] (todos se registran como kg + reps) */
const GYM_EX = [
  ['inclbench', 'Press inclinado con barra', 'Pecho', 150], ['dbbench', 'Press de banca con mancuernas', 'Pecho', 120],
  ['dbincl', 'Press inclinado con mancuernas', 'Pecho', 120], ['declbench', 'Press declinado con barra', 'Pecho', 120],
  ['dbfly', 'Aperturas con mancuernas', 'Pecho', 90], ['cablecross', 'Cruce de poleas', 'Pecho', 75],
  ['pecdeck', 'Contractora (pec deck)', 'Pecho', 75], ['machpress', 'Press de pecho en máquina', 'Pecho', 90],
  ['bbrow', 'Remo con barra', 'Espalda', 120], ['pendlay', 'Remo Pendlay', 'Espalda', 120],
  ['cablerow', 'Remo en polea baja', 'Espalda', 90], ['tbarrow', 'Remo en T', 'Espalda', 120],
  ['machrow', 'Remo en máquina', 'Espalda', 90], ['closelat', 'Jalón agarre estrecho (polea)', 'Espalda', 90],
  ['cablepullover', 'Pullover en polea alta', 'Espalda', 75], ['dbpullover', 'Pullover con mancuerna', 'Espalda / pecho', 75],
  ['hyperext', 'Hiperextensiones con disco', 'Lumbar', 75], ['rackpull', 'Rack pull', 'Espalda', 150],
  ['bbshrug', 'Encogimientos con barra', 'Trapecio', 75], ['dbshrug', 'Encogimientos con mancuernas', 'Trapecio', 75],
  ['dbohp', 'Press de hombro con mancuernas', 'Hombro', 120], ['arnold', 'Press Arnold', 'Hombro', 90],
  ['machohp', 'Press de hombro en máquina', 'Hombro', 90], ['pushpress', 'Push press', 'Hombro', 150],
  ['latraise', 'Elevaciones laterales con mancuernas', 'Hombro', 60], ['cablelat', 'Elevación lateral en polea', 'Hombro', 60],
  ['frontraise', 'Elevaciones frontales', 'Hombro', 60], ['revfly', 'Pájaros con mancuernas', 'Hombro posterior', 60],
  ['revpec', 'Pec deck invertido', 'Hombro posterior', 60], ['uprow', 'Remo al mentón', 'Hombro / trapecio', 75],
  ['bbcurl', 'Curl con barra', 'Bíceps', 75], ['ezcurl', 'Curl con barra Z', 'Bíceps', 75],
  ['dbcurl', 'Curl con mancuernas', 'Bíceps', 60], ['hammer', 'Curl martillo', 'Bíceps / antebrazo', 60],
  ['preacher', 'Curl predicador (Scott)', 'Bíceps', 60], ['cablecurl', 'Curl en polea', 'Bíceps', 60],
  ['inclcurl', 'Curl inclinado con mancuernas', 'Bíceps', 60], ['conccurl', 'Curl concentrado', 'Bíceps', 60],
  ['skull', 'Press francés con barra Z', 'Tríceps', 75], ['pushdown', 'Extensión de tríceps en polea (cuerda)', 'Tríceps', 60],
  ['ohext', 'Extensión de tríceps sobre la cabeza con mancuerna', 'Tríceps', 60], ['cgbench', 'Press de banca agarre cerrado', 'Tríceps / pecho', 120],
  ['kickback', 'Patada de tríceps con mancuerna', 'Tríceps', 60], ['machdip', 'Fondos en máquina', 'Tríceps', 75],
  ['wristcurl', 'Curl de muñeca con barra', 'Antebrazo', 45], ['revcurl', 'Curl inverso con barra', 'Antebrazo', 60],
  ['frontsq', 'Sentadilla frontal', 'Piernas', 180], ['hacksq', 'Sentadilla hack (máquina)', 'Piernas', 150],
  ['goblet', 'Sentadilla goblet', 'Piernas', 90], ['smithsq', 'Sentadilla en multipower', 'Piernas', 150],
  ['rdl', 'Peso muerto rumano', 'Isquios / glúteo', 150], ['sumodl', 'Peso muerto sumo', 'Cadena posterior', 180],
  ['dbrdl', 'Peso muerto rumano con mancuernas', 'Isquios / glúteo', 120], ['goodmorning', 'Buenos días con barra', 'Isquios / lumbar', 120],
  ['legext', 'Extensión de cuádriceps', 'Cuádriceps', 75], ['lyingcurl', 'Curl femoral tumbado', 'Isquios', 75],
  ['seatedcurl', 'Curl femoral sentado', 'Isquios', 75], ['dblunge', 'Zancadas con mancuernas', 'Piernas', 90],
  ['bblunge', 'Zancadas con barra', 'Piernas', 120], ['dbbulg', 'Búlgara con mancuernas', 'Piernas', 90],
  ['stepup', 'Step-up con mancuernas', 'Piernas', 90], ['hipthrust', 'Hip thrust con barra', 'Glúteo', 120],
  ['glutekick', 'Patada de glúteo en polea', 'Glúteo', 60], ['abductor', 'Abductores en máquina', 'Glúteo', 60],
  ['adductor', 'Aductores en máquina', 'Aductores', 60], ['calfstand', 'Elevación de gemelos de pie', 'Gemelos', 60],
  ['calfseat', 'Elevación de gemelos sentado', 'Gemelos', 60], ['calfpress', 'Gemelos en prensa', 'Gemelos', 60],
  ['cablecrunch', 'Crunch en polea alta', 'Core', 60], ['woodchop', 'Leñador en polea', 'Core', 60],
  ['pallof', 'Pallof press', 'Core', 45], ['machcrunch', 'Crunch en máquina', 'Core', 60],
  ['powerclean', 'Cargada de potencia (power clean)', 'Cuerpo completo', 150], ['thruster', 'Thruster con barra', 'Cuerpo completo', 120],
  ['kbswing', 'Swing con kettlebell', 'Cuerpo completo', 75], ['landmine', 'Press landmine', 'Hombro / pecho', 90]
];
const GYM_ROUTINES = [
  {id: 'r6', name: 'Gimnasio: torso', blocks: [
    {kind: 'normal', exIds: ['bench'], sets: 4, t: {kg: 60, reps: 6}},
    {kind: 'normal', exIds: ['bbrow'], sets: 4, t: {kg: 50, reps: 8}},
    {kind: 'superset', exIds: ['dbohp', 'latpull'], sets: 3, t: {dbohp: {kg: 16, reps: 10}, latpull: {kg: 45, reps: 10}}},
    {kind: 'superset', exIds: ['ezcurl', 'pushdown'], sets: 3, t: {ezcurl: {kg: 25, reps: 10}, pushdown: {kg: 20, reps: 12}}},
    {kind: 'normal', exIds: ['latraise'], sets: 3, t: {kg: 8, reps: 15}}]},
  {id: 'r7', name: 'Gimnasio: pierna', blocks: [
    {kind: 'normal', exIds: ['squat'], sets: 4, t: {kg: 80, reps: 5}},
    {kind: 'normal', exIds: ['rdl'], sets: 3, t: {kg: 70, reps: 8}},
    {kind: 'normal', exIds: ['hipthrust'], sets: 3, t: {kg: 80, reps: 10}},
    {kind: 'superset', exIds: ['legext', 'lyingcurl'], sets: 3, t: {legext: {kg: 40, reps: 12}, lyingcurl: {kg: 30, reps: 12}}},
    {kind: 'normal', exIds: ['calfstand'], sets: 4, t: {kg: 60, reps: 12}}]}
];
function applyGym(exs) {
  for (const [id, name, group, rest] of GYM_EX) if (!exs.some(x => x.id === id)) exs.push({id, name, type: 'weight', group, rest, custom: false});
  return exs;
}
const addRoutines = (routines, list) => list.forEach(r => { if (!routines.some(x => x.id === r.id)) routines.push(JSON.parse(JSON.stringify(r))); });
const SKILL_ROUTINE = {id: 'r5', name: 'Habilidades: pino y front lever', blocks: [
  {kind: 'normal', exIds: ['wallhs'], sets: 3, t: {sec: 30}},
  {kind: 'normal', exIds: ['pike'], sets: 3, t: {reps: 8}},
  {kind: 'normal', exIds: ['hspuneg'], sets: 3, t: {reps: 3}},
  {kind: 'normal', exIds: ['tuckfl'], sets: 4, t: {sec: 10}},
  {kind: 'superset', exIds: ['pullneg', 'dipneg'], sets: 3, t: {reps: 5}}]};
function applyProgs(exs) {
  for (const [id, name, type, group, rest, prog, lvl] of PROG_EX) {
    const cur = exs.find(x => x.id === id);
    if (cur) { if (!cur.prog) { cur.prog = prog; cur.lvl = lvl; } }
    else if (name) exs.push({id, name, type, group, rest, custom: false, prog, lvl});
  }
  return exs;
}
function migrate(st) {
  if ((st.seedVer || 1) >= SEED_VER) return;
  applyProgs(st.exercises); applyGym(st.exercises);
  addRoutines(st.routines, [SKILL_ROUTINE, ...GYM_ROUTINES]);
  st.seedVer = SEED_VER;
}
const stepsOf = prog => S.exercises.filter(x => x.prog === prog && !x.archived).sort((a, b) => num(a.lvl) - num(b.lvl));
function stepInfo(ex) {
  if (!ex.prog || !PROGS[ex.prog]) return null;
  const st = stepsOf(ex.prog), i = st.findIndex(x => x.id === ex.id);
  return i < 0 ? null : {name: PROGS[ex.prog], i, n: st.length, prev: st[i - 1], next: st[i + 1]};
}
const IC = {
  sw: '<svg class="ic" viewBox="0 0 24 24"><circle cx="12" cy="13" r="8"/><path d="M12 9v4l2.5 2M9 2h6"/></svg>',
  chk: '<svg class="ic" viewBox="0 0 24 24"><path d="M5 12.5l4.5 4.5L19 7.5"/></svg>'
};

/* ---------- almacenamiento: localStorage + copia en IndexedDB ---------- */
const idb = (() => {
  let p;
  const db = () => p || (p = new Promise((res, rej) => {
    const r = indexedDB.open('veltor', 1);
    r.onupgradeneeded = () => r.result.createObjectStore('kv');
    r.onsuccess = () => res(r.result); r.onerror = () => rej(r.error);
  }));
  return {
    get: k => db().then(d => new Promise(res => { const q = d.transaction('kv').objectStore('kv').get(k); q.onsuccess = () => res(q.result); q.onerror = () => res(null); })).catch(() => null),
    set: (k, v) => db().then(d => d.transaction('kv', 'readwrite').objectStore('kv').put(v, k)).catch(() => {})
  };
})();
let S, warned = false, saveT;
function save() {
  const txt = JSON.stringify(S);
  try { localStorage.setItem(KEY, txt); } catch (e) { if (!warned) { warned = true; toast('Este navegador no permite guardar: exporta tus datos en Ajustes'); } }
  idb.set(KEY, txt);
}
const saveSoon = () => { clearTimeout(saveT); saveT = setTimeout(save, 300); };
function loadLocal() { try { const t = localStorage.getItem(KEY); return t ? JSON.parse(t) : null; } catch (e) { return null; } }

/* ---------- datos de ejemplo ---------- */
function atDay(d, h) { const x = new Date(); x.setDate(x.getDate() + d); x.setHours(h, 0, 0, 0); return +x; }
function seed(withHistory = true) {
  const ex = (id, name, type, group, rest) => ({id, name, type, group, rest, custom: false});
  const exercises = [
    ex('pullup', 'Dominadas', 'reps', 'Espalda', 120),
    ex('pushup', 'Flexiones', 'reps', 'Pecho', 60),
    ex('dip', 'Fondos en paralelas', 'reps', 'Pecho / tríceps', 90),
    ex('pistol', 'Sentadilla pistol', 'reps', 'Piernas', 90),
    ex('burpee', 'Burpees', 'reps', 'Cuerpo completo', 60),
    ex('wpullup', 'Dominadas lastradas', 'weighted', 'Espalda', 180),
    ex('wdip', 'Fondos lastrados', 'weighted', 'Pecho / tríceps', 150),
    ex('wpushup', 'Flexiones con chaleco', 'weighted', 'Pecho', 90),
    ex('squat', 'Sentadilla con barra', 'weight', 'Piernas', 180),
    ex('bench', 'Press de banca', 'weight', 'Pecho', 150),
    ex('deadlift', 'Peso muerto', 'weight', 'Cadena posterior', 180),
    ex('ohp', 'Press militar', 'weight', 'Hombro', 120),
    ex('dbrow', 'Remo con mancuerna', 'weight', 'Espalda', 90),
    ex('latpull', 'Jalón al pecho (polea)', 'weight', 'Espalda', 90),
    ex('facepull', 'Face pull (polea)', 'weight', 'Hombro posterior', 60),
    ex('legpress', 'Prensa de piernas (máquina)', 'weight', 'Piernas', 120),
    ex('plank', 'Plancha', 'time', 'Core', 60),
    ex('lsit', 'L-sit', 'time', 'Core', 90),
    ex('hang', 'Dead hang', 'time', 'Agarre', 90),
    ex('hollow', 'Hollow body hold', 'time', 'Core', 60)
  ];
  const routines = [
    {id: 'r1', name: 'Calistenia base', blocks: [
      {kind: 'normal', exIds: ['pullup'], sets: 3, t: {reps: 8}},
      {kind: 'superset', exIds: ['pushup', 'dip'], sets: 3, t: {reps: 12}},
      {kind: 'normal', exIds: ['pistol'], sets: 3, t: {reps: 5}},
      {kind: 'normal', exIds: ['plank'], sets: 2, t: {sec: 60}}]},
    {id: 'r2', name: 'Lastre: tirón y empuje', blocks: [
      {kind: 'normal', exIds: ['wpullup'], sets: 4, t: {kg: 10, reps: 5}},
      {kind: 'normal', exIds: ['wdip'], sets: 4, t: {kg: 15, reps: 6}},
      {kind: 'ladder', exIds: ['pullup'], ladder: {from: 1, to: 5, step: 1}},
      {kind: 'normal', exIds: ['lsit'], sets: 3, t: {sec: 20}}]},
    {id: 'r3', name: 'Gimnasio + calistenia', blocks: [
      {kind: 'normal', exIds: ['squat'], sets: 4, t: {kg: 80, reps: 5}},
      {kind: 'normal', exIds: ['bench'], sets: 3, t: {kg: 60, reps: 8}},
      {kind: 'superset', exIds: ['latpull', 'facepull'], sets: 3, t: {latpull: {kg: 45, reps: 10}, facepull: {kg: 15, reps: 15}}},
      {kind: 'normal', exIds: ['hang'], sets: 2, t: {sec: 45}}]},
    {id: 'r4', name: 'Intervalos de burpees', blocks: [
      {kind: 'interval', exIds: ['burpee'], interval: {work: 20, rest: 10, rounds: 8}},
      {kind: 'normal', exIds: ['hollow'], sets: 3, t: {sec: 30}}]},
    ...[SKILL_ROUTINE, ...GYM_ROUTINES].map(r => JSON.parse(JSON.stringify(r)))
  ];
  applyProgs(exercises); applyGym(exercises);
  const st = {v: 1, seedVer: SEED_VER, tab: 'train', settings: {bw: 75, rest: 90, sound: true, vib: true, autoRest: true}, exercises, routines, sessions: [], active: null, rest: null};
  if (withHistory) st.sessions = seedHistory(st);
  return st;
}
function seedHistory(st) {
  const base = {pullup: {reps: 7}, pushup: {reps: 12}, dip: {reps: 10}, pistol: {reps: 4}, wpullup: {kg: 7.5, reps: 5}, wdip: {kg: 12.5, reps: 6},
    squat: {kg: 75, reps: 5}, bench: {kg: 55, reps: 8}, latpull: {kg: 42.5, reps: 10}, facepull: {kg: 12.5, reps: 15}, plank: {sec: 50}, lsit: {sec: 12}, hang: {sec: 35}};
  const type = id => st.exercises.find(x => x.id === id).type;
  const count = {}, out = [];
  const days = [-27, -24, -21, -17, -14, -11, -7, -4, -2], order = ['r2', 'r3', 'r1'];
  days.forEach((d, i) => {
    const r = st.routines.find(x => x.id === order[i % 3]);
    const t0 = atDay(d, 18); let clk = t0;
    const s = {id: uid(), name: r.name, routineId: r.id, start: t0, end: t0 + (48 + (i % 3) * 7) * 60000, bw: 75, sample: true, blocks: []};
    r.blocks.forEach(tb => {
      if (tb.kind === 'interval') return;
      const b = {id: uid(), kind: tb.kind, exIds: [...tb.exIds], cfg: cfgOf(tb), sets: []};
      const mk = (id, v) => b.sets.push({id: uid(), exId: id, kg: v.kg ?? '', reps: v.reps ?? '', sec: v.sec ?? '', done: true, ts: clk += 110000});
      if (tb.kind === 'ladder') {
        for (let k = tb.ladder.from; k <= tb.ladder.to; k += tb.ladder.step) tb.exIds.forEach(id => mk(id, {reps: k}));
      } else {
        for (let k = 0; k < tb.sets; k++) tb.exIds.forEach(id => {
          const c = count[id] || 0, bs = base[id] || {reps: 8}, ty = type(id);
          mk(id, {
            kg: bs.kg != null ? bs.kg + c * 2.5 : '',
            reps: bs.reps != null ? Math.max(1, bs.reps + (ty === 'reps' ? c : 0) - (k >= 2 ? 1 : 0)) : '',
            sec: bs.sec != null ? bs.sec + c * 5 - (k >= 1 ? 5 : 0) : ''
          });
        });
      }
      tb.exIds.forEach(id => { if (tb.kind !== 'ladder') count[id] = (count[id] || 0) + 1; });
      s.blocks.push(b);
    });
    out.push(s);
  });
  const best = {};
  out.forEach(s => s.blocks.forEach(b => b.sets.forEach(x => {
    const ex = st.exercises.find(e => e.id === x.exId), m = metric(ex, x, s.bw);
    if (best[x.exId] != null && m > best[x.exId] + 1e-9) x.pr = true;
    best[x.exId] = Math.max(best[x.exId] ?? 0, m);
  })));
  return out;
}

/* ---------- utilidades ---------- */
const exById = id => S.exercises.find(x => x.id === id) || {id, name: 'Ejercicio eliminado', type: 'reps', rest: 0};
const nm = id => exById(id).name;
const num = v => v === '' || v == null || isNaN(+v) ? 0 : +v;
const kf = n => (Math.round(num(n) * 100) / 100).toString().replace('.', ',');
const clock = s => { s = Math.max(0, Math.round(s)); return Math.floor(s / 60) + ':' + String(s % 60).padStart(2, '0'); };
const swFmt = ms => { const t = Math.floor(ms / 100); return Math.floor(t / 600) + ':' + String(Math.floor(t / 10) % 60).padStart(2, '0') + ',' + (t % 10); };
const durTxt = ms => { const m = Math.round(ms / 60000); return m < 60 ? m + ' min' : Math.floor(m / 60) + ' h ' + String(m % 60).padStart(2, '0'); };
const restTxt = s => s >= 60 ? (s % 60 ? clock(s) : s / 60 + ' min') : s + ' s';
const dateTxt = t => new Date(t).toLocaleDateString('es', {weekday: 'short', day: 'numeric', month: 'short'});
const shortDate = t => new Date(t).toLocaleDateString('es', {day: 'numeric', month: 'short'});
function relDate(t) {
  const a = new Date(); a.setHours(0, 0, 0, 0);
  const b = new Date(t); b.setHours(0, 0, 0, 0);
  const d = Math.round((a - b) / 864e5);
  return d <= 0 ? 'hoy' : d === 1 ? 'ayer' : 'hace ' + d + ' días';
}
function weekStart(t) { const d = new Date(t); d.setHours(0, 0, 0, 0); d.setDate(d.getDate() - ((d.getDay() + 6) % 7)); return +d; }
const e1rm = (w, r) => !w || !r ? 0 : r === 1 ? w : w * (1 + r / 30);
function metric(ex, s, bw) {
  if (ex.type === 'weight') return e1rm(num(s.kg), num(s.reps));
  if (ex.type === 'weighted') return e1rm(num(bw) + num(s.kg), num(s.reps)) || num(s.reps);
  if (ex.type === 'time') return num(s.sec);
  return num(s.reps);
}
function fmtSet(ex, s) {
  if (ex.type === 'weight') return `<b>${kf(s.kg)}</b>×${num(s.reps)}`;
  if (ex.type === 'weighted') return `<b>+${kf(s.kg)}</b>×${num(s.reps)}`;
  if (ex.type === 'time') return `<b>${num(s.sec)}</b> s` + (num(s.kg) ? ` +${kf(s.kg)}` : '');
  return `<b>${num(s.reps)}</b>` + (num(s.sec) ? ` <span class="mut">(${num(s.sec)} s)</span>` : '');
}
const sorted = () => [...S.sessions].sort((a, b) => a.start - b.start);
function doneSets(exId, withActive = true) {
  const out = [], list = withActive && S.active ? [...S.sessions, S.active] : S.sessions;
  list.forEach(s => s.blocks.forEach(b => b.sets.forEach(x => { if (x.done && x.exId === exId) out.push({s: x, bw: s.bw, t: s.start, sid: s.id}); })));
  return out;
}
function lastFor(exId, kinds) {
  const ss = sorted().reverse();
  for (const s of ss) {
    const sets = s.blocks.filter(b => !kinds || kinds.includes(b.kind)).flatMap(b => b.sets.filter(x => x.done && x.exId === exId));
    if (sets.length) return {t: s.start, sets, bw: s.bw};
  }
  return null;
}
function lastLine(exId) {
  const ex = exById(exId), L = lastFor(exId);
  if (!L) return 'Sin registros previos';
  const unit = ex.type === 'weight' || ex.type === 'weighted' ? ' kg' : '';
  return `Última vez (${relDate(L.t)}): ${L.sets.slice(0, 8).map(x => fmtSet(ex, x)).join(' · ')}${unit}`;
}

/* ---------- sesiones ---------- */
function cfgOf(tb) { return {sets: tb.sets || 3, ladder: tb.ladder || null, interval: tb.interval || null, t: tb.t || {}}; }
function buildBlock(tb) {
  const b = {id: uid(), kind: tb.kind, exIds: [...tb.exIds], cfg: cfgOf(tb), sets: []};
  const last = {};
  tb.exIds.forEach(id => last[id] = lastFor(id, tb.kind === 'ladder' ? null : tb.kind === 'interval' ? ['interval'] : ['normal', 'superset']));
  const pre = (id, i) => {
    const L = last[id];
    if (L && L.sets.length) { const p = L.sets[Math.min(i, L.sets.length - 1)]; return {kg: p.kg, reps: p.reps, sec: p.sec}; }
    const t = b.cfg.t[id] || b.cfg.t;
    return {kg: t.kg ?? '', reps: t.reps ?? '', sec: t.sec ?? ''};
  };
  const row = (id, v) => b.sets.push({id: uid(), exId: id, kg: v.kg ?? '', reps: v.reps ?? '', sec: v.sec ?? '', done: false});
  if (tb.kind === 'ladder') {
    const {from, to, step} = tb.ladder, st = Math.max(1, Math.abs(step) || 1);
    const up = to >= from;
    for (let r = from; up ? r <= to : r >= to; r += up ? st : -st) tb.exIds.forEach(id => row(id, {kg: pre(id, 0).kg, reps: r}));
  } else if (tb.kind === 'interval') {
    for (let r = 0; r < tb.interval.rounds; r++) tb.exIds.forEach(id => row(id, {sec: tb.interval.work, reps: ''}));
  } else {
    for (let r = 0; r < (tb.sets || 3); r++) tb.exIds.forEach(id => row(id, pre(id, r)));
  }
  return b;
}
function startSession(r) {
  if (S.active) { S.tab = 'train'; render(false); toast('Ya tienes una sesión en curso'); return; }
  S.active = {id: uid(), name: r ? r.name : 'Sesión libre', routineId: r ? r.id : null, start: Date.now(), bw: num(S.settings.bw), blocks: r ? r.blocks.map(buildBlock) : []};
  S.tab = 'train'; save(); render(false);
  if (!r) openBlockEditor(tbs => { S.active.blocks.push(...tbs.map(buildBlock)); save(); render(); }, 'Añadir ejercicios');
}
function findRow(id) {
  if (!S.active) return null;
  for (const b of S.active.blocks) for (const r of b.sets) if (r.id === id) return [b, r];
  return null;
}
const blk = id => S.active && S.active.blocks.find(b => b.id === id);
function checkPR(r) {
  const ex = exById(r.exId), m = metric(ex, r, S.active.bw);
  const prev = doneSets(r.exId).filter(p => p.s.id !== r.id);
  if (!prev.length || !m) return false;
  return m > Math.max(...prev.map(p => metric(ex, p.s, p.bw))) + 1e-9;
}
function toggleDone(b, r, fromTimer) {
  r.done = !r.done;
  if (r.done) {
    const ex = exById(r.exId);
    r.ts = Date.now(); r.pr = checkPR(r);
    if (r.pr) { toast('Nuevo récord en ' + ex.name, true); vib([60, 40, 60]); }
    const per = b.exIds.length, idx = b.sets.indexOf(r);
    const endOfRound = idx % per === per - 1;
    if (S.settings.autoRest && b.kind !== 'interval' && endOfRound && !fromTimer) startRest(num(ex.rest) || num(S.settings.rest) || 90);
    else if (b.kind === 'superset' && !endOfRound) toast('Ahora: ' + nm(b.sets[idx + 1].exId));
  } else r.pr = false;
  save(); render();
}

/* ---------- sonido y vibración ---------- */
let ac;
function unlock() {
  if (!ac) { try { ac = new (window.AudioContext || window.webkitAudioContext)(); } catch (e) {} }
  if (ac && ac.state === 'suspended') ac.resume().catch(() => {});
}
function beep(f = 880, d = .15, t0 = 0) {
  if (!S.settings.sound || !ac) return;
  try {
    const o = ac.createOscillator(), g = ac.createGain(), t = ac.currentTime + t0;
    o.type = 'square'; o.frequency.value = f;
    g.gain.setValueAtTime(.0001, t); g.gain.exponentialRampToValueAtTime(.25, t + .01); g.gain.exponentialRampToValueAtTime(.0001, t + d);
    o.connect(g).connect(ac.destination); o.start(t); o.stop(t + d + .03);
  } catch (e) {}
}
const vib = p => { if (S.settings.vib && navigator.vibrate) try { navigator.vibrate(p); } catch (e) {} };
function alarm() { beep(880, .15, 0); beep(880, .15, .25); beep(1320, .4, .5); vib([250, 120, 250, 120, 450]); }

/* ---------- temporizador de descanso ---------- */
let restBeep = null;
function startRest(sec) { S.rest = {end: Date.now() + sec * 1000, total: sec}; restBeep = null; save(); tick(); }
function restTick() {
  const bar = $('#restbar'), r = S.rest;
  if (!r) { bar.hidden = true; return; }
  const left = (r.end - Date.now()) / 1000;
  if (left <= 0) {
    S.rest = null; save(); bar.hidden = true;
    if (left > -30) { alarm(); toast('¡A por la siguiente serie!'); }
    return;
  }
  bar.hidden = false;
  const s = Math.ceil(left);
  $('#restT').textContent = clock(s);
  $('#restFill').style.width = Math.min(100, left / r.total * 100) + '%';
  if (s <= 3 && s !== restBeep) { restBeep = s; beep(660, .08); }
}

/* ---------- cronómetro y contador de repeticiones ---------- */
let SW = null;
const ov = $('#ov');
function swOpen(rowId) {
  let title = 'Cronómetro', target = null;
  const f = rowId && findRow(rowId);
  if (f) { const ex = exById(f[1].exId); title = ex.name; if (ex.type === 'time' && num(f[1].sec)) target = num(f[1].sec); }
  SW = {rowId: f ? rowId : null, start: 0, acc: 0, run: false, reps: 0, target, hit: false};
  ov.innerHTML = `<div class="ovtop"><b>${E(title)}</b><button class="btn ghost sm" data-act="swclose">Cerrar</button></div>
    <div class="big" id="swT">0:00,0</div>
    <p class="mut" style="text-align:center;margin:0">${target ? 'Objetivo ' + target + ' s: sonará al llegar' : 'Mide la serie, un aguante o el tiempo de ejecución'}</p>
    <button class="tap" data-act="swrep"><b id="swR">0</b><span>Toca aquí en cada repetición</span></button>
    <div class="ovb"><button class="btn" data-act="swreset">Reiniciar</button><button class="btn acc" data-act="swgo" id="swGo">Iniciar</button></div>
    ${SW.rowId ? '<button class="btn ghost" data-act="swsave" id="swSave" hidden>Guardar en la serie</button>' : ''}`;
  ov.hidden = false;
}
const swEl = () => SW.acc + (SW.run ? Date.now() - SW.start : 0);
function swTick() {
  if (!SW || ov.hidden) return;
  const el = swEl();
  $('#swT').textContent = swFmt(el);
  if (SW.target && !SW.hit && el >= SW.target * 1000) { SW.hit = true; alarm(); }
}
function swSave() {
  const f = findRow(SW.rowId); const el = swEl(), reps = SW.reps;
  swClose();
  if (!f) return;
  const [b, r] = f;
  r.sec = Math.max(1, Math.round(el / 1000));
  if (reps > 0 && exById(r.exId).type !== 'time') r.reps = reps;
  if (!r.done) toggleDone(b, r); else { save(); render(); }
}
function swClose() { SW = null; ov.hidden = true; ov.innerHTML = ''; }

/* ---------- intervalos ---------- */
let IV = null;
function ivStart(b) {
  const c = b.cfg.interval, ph = [{k: 'prep', d: 5, r: 0}];
  for (let r = 0; r < c.rounds; r++) { ph.push({k: 'work', d: c.work, r}); if (r < c.rounds - 1 && c.rest > 0) ph.push({k: 'rest', d: c.rest, r}); }
  IV = {b: b.id, ph, i: 0, end: Date.now() + 5000, paused: null, last: null, rounds: c.rounds};
  ov.innerHTML = `<div class="ovtop"><b>${E(b.exIds.map(nm).join(' + '))}</b><button class="btn ghost sm" data-act="ivstop">Terminar</button></div>
    <div class="ph prep" id="ivPh">Prepárate</div><div class="big" id="ivT">5</div>
    <p class="mut" style="text-align:center;margin:0" id="ivR"></p><div class="ivbar"><i id="ivBar" style="width:0"></i></div>
    <div class="grow"></div>
    <div class="ovb"><button class="btn" data-act="ivskip">Saltar fase</button><button class="btn acc" data-act="ivpause" id="ivP">Pausa</button></div>`;
  ov.hidden = false; ivTick();
}
function ivMark(round) {
  const b = blk(IV.b); if (!b) return;
  const per = b.exIds.length;
  b.sets.slice(round * per, round * per + per).forEach(r => { if (!r.done) { r.done = true; r.ts = Date.now(); r.sec = b.cfg.interval.work; } });
  save();
}
function ivTick() {
  if (!IV || IV.paused != null) return;
  let left = (IV.end - Date.now()) / 1000;
  if (left <= 0) {
    const p = IV.ph[IV.i];
    if (p.k === 'work') ivMark(p.r);
    IV.i++;
    if (IV.i >= IV.ph.length) { alarm(); IV = null; swClose(); render(); toast('Intervalos completados'); return; }
    const n = IV.ph[IV.i]; IV.end = Date.now() + n.d * 1000; left = n.d;
    beep(n.k === 'work' ? 1320 : 520, .35); vib(n.k === 'work' ? [350] : [120, 80, 120]);
  }
  const p = IV.ph[IV.i], s = Math.ceil(left);
  if (s <= 3 && s !== IV.last) { IV.last = s; beep(880, .08); }
  const ph = $('#ivPh'); if (!ph) return;
  ph.className = 'ph ' + p.k; ph.textContent = p.k === 'work' ? '¡Trabajo!' : p.k === 'rest' ? 'Descanso' : 'Prepárate';
  $('#ivT').textContent = s;
  $('#ivR').textContent = p.k === 'prep' ? IV.rounds + ' rondas' : 'Ronda ' + (p.r + 1) + ' de ' + IV.rounds;
  $('#ivBar').style.width = (IV.i / (IV.ph.length - 1) * 100) + '%';
}

function tick() {
  restTick(); swTick(); ivTick();
  const el = $('#elapsed'); if (el && S.active) el.textContent = clock((Date.now() - S.active.start) / 1000);
}

/* ---------- interfaz ---------- */
const UI = {prog: 'chart', chartEx: null, metric: null, libQ: '', libType: 'all'};
let toastT;
function toast(msg, pr) { const t = $('#toast'); t.textContent = msg; t.className = 'show' + (pr ? ' pr' : ''); clearTimeout(toastT); toastT = setTimeout(() => t.className = '', 2400); }
let sheetBack = null;
function openSheet(html) { $('#sheetBody').innerHTML = html; $('#sheet').hidden = false; }
function closeSheet() { $('#sheet').hidden = true; $('#sheetBody').innerHTML = ''; sheetBack = null; }
let CF = null;
function confirmSheet(msg, ok, fn) {
  CF = fn; sheetBack = null;
  openSheet(`<div class="sh-h"><h2>${E(msg)}</h2></div><div class="row2"><button class="btn ghost" style="flex:1" data-act="close">Cancelar</button><button class="btn acc" style="flex:1" data-act="cfok">${E(ok)}</button></div>`);
}

function render(keep = true) {
  const y = scrollY;
  const views = {train: vTrain, routines: vRoutines, library: vLibrary, progress: vProgress, settings: vSettings};
  $('#view').innerHTML = (views[S.tab] || vTrain)();
  document.querySelectorAll('#nav button').forEach(b => b.classList.toggle('on', b.dataset.tab === S.tab));
  if (S.tab === 'progress' && UI.prog === 'chart') mountChart();
  scrollTo(0, keep ? y : 0);
  tick();
}

/* --- Entrenar --- */
function routineSummary(r) {
  return r.blocks.map(b => b.kind === 'superset' ? b.exIds.map(nm).join(' + ') : b.exIds.map(nm).join(' + ') + (b.kind !== 'normal' ? ' (' + KINDS[b.kind].toLowerCase() + ')' : '')).map(E).join(' · ');
}
function vTrain() {
  if (S.active) return vSession();
  const ws = weekStart(Date.now()), wk = S.sessions.filter(s => s.start >= ws).length;
  const last = sorted().pop();
  return `<section class="hero">
    <svg class="plates" viewBox="0 0 200 200" aria-hidden="true"><circle cx="110" cy="96" r="86" fill="#4c8dff"/><circle cx="110" cy="96" r="62" fill="none" stroke="#0d0f11" stroke-opacity=".35" stroke-width="4"/><circle cx="84" cy="112" r="70" fill="#ff4b2b"/><circle cx="84" cy="112" r="50" fill="none" stroke="#160604" stroke-opacity=".35" stroke-width="4"/><circle cx="84" cy="112" r="15" fill="#0d0f11"/><circle cx="84" cy="112" r="15" fill="none" stroke="#f4f3ef" stroke-opacity=".5" stroke-width="2"/></svg>
    <h1>Listo para entrenar</h1>
    <p class="mut">${wk} ${wk === 1 ? 'sesión' : 'sesiones'} esta semana</p>
    <button class="btn acc xl" data-act="startfree">Empezar sesión libre</button>
  </section>
  <h2 class="sec">Rutinas</h2>
  <div class="list">${S.routines.map(r => `<div class="card"><div class="grow"><b>${E(r.name)}</b><span class="mut">${routineSummary(r)}</span></div><button class="btn acc" data-act="start" data-id="${E(r.id)}">Empezar</button></div>`).join('') || '<p class="empty">Crea tu primera rutina en la pestaña Rutinas.</p>'}</div>
  <h2 class="sec">Herramientas rápidas</h2>
  <div class="tools">
    <button class="tool" data-act="sw"><b>${IC.sw}Cronómetro</b><span>Tiempo, aguantes isométricos y contador de repeticiones</span></button>
    <div class="tool"><b>Temporizador de descanso</b><div class="chips">${[60, 90, 120, 180].map(s => `<button class="chip" data-act="rest" data-s="${s}">${restTxt(s)}</button>`).join('')}</div></div>
  </div>
  ${last ? `<h2 class="sec">Última sesión</h2>${vHistCard(last)}` : ''}`;
}
function vSession() {
  const s = S.active;
  return `<div class="sesshead"><div class="grow"><h1>${E(s.name)}</h1><span class="elapsed" id="elapsed"></span>${s.bw ? `<span class="mut"> · peso corporal ${kf(s.bw)} kg</span>` : ''}</div><button class="btn acc" data-act="finish">Terminar</button></div>
  ${s.blocks.map(vBlock).join('') || '<p class="empty" style="margin-top:14px">Añade un ejercicio para empezar.</p>'}
  <button class="btn wide" data-act="addblock">+ Añadir ejercicio o bloque</button>
  <button class="btn wide danger" data-act="discard">Descartar sesión</button>`;
}
function vBlock(b) {
  const per = b.exIds.length, iv = b.cfg.interval;
  const head = `<div class="bhead"><span class="tag k-${b.kind}">${KINDS[b.kind]}</span>${b.kind === 'interval' ? `<span class="mut">${iv.work} s trabajo · ${iv.rest} s descanso · ${iv.rounds} rondas</span>` : ''}<span class="grow"></span><button class="icon-btn" data-act="bmenu" data-b="${b.id}" aria-label="Opciones del bloque">⋯</button></div>`;
  const heads = b.exIds.map((id, i) => `<div class="exh"><h3>${per > 1 ? `<i>${LET[i]}</i>` : ''}${E(nm(id))}</h3><p class="last">${lastLine(id)}</p>${vStep(b, id)}${techBtn(exById(id))}</div>`).join('');
  const rows = b.sets.map((r, i) => {
    const round = Math.floor(i / per);
    const lbl = per > 1 ? LET[i % per] + (round + 1) : b.kind === 'interval' ? 'R' + (round + 1) : String(round + 1);
    return vRow(r, exById(r.exId), lbl, per > 1 && i % per === per - 1, b.kind);
  }).join('');
  const foot = b.kind === 'interval'
    ? `<div class="bfoot"><button class="btn acc" data-act="ivstart" data-b="${b.id}">Iniciar intervalos</button></div>`
    : `<div class="bfoot"><button class="btn ghost sm" data-act="addset" data-b="${b.id}">+ ${per > 1 ? 'Ronda' : b.kind === 'ladder' ? 'Peldaño' : 'Serie'}</button></div>`;
  return `<article class="block">${head}${heads}<div class="rows">${rows}</div>${foot}</article>`;
}
function vStep(b, id) {
  const si = stepInfo(exById(id)); if (!si) return '';
  return `<div class="step"><span class="mut">${E(si.name)}: paso ${si.i + 1} de ${si.n}${si.next ? ' · siguiente: ' + E(si.next.name) : ' · último paso'}</span>
    <span class="mini">${si.prev ? `<button data-act="swapx" data-b="${b.id}" data-from="${E(id)}" data-to="${E(si.prev.id)}" aria-label="Paso más fácil: ${E(si.prev.name)}">← Más fácil</button>` : ''}${si.next ? `<button data-act="swapx" data-b="${b.id}" data-from="${E(id)}" data-to="${E(si.next.id)}" aria-label="Paso más difícil: ${E(si.next.name)}">Más difícil →</button>` : ''}</span></div>`;
}
/* --- Videos de técnica: enlace propio (YouTube se ve dentro de la app) o búsqueda en YouTube --- */
function ytId(u) {
  const m = String(u || '').match(/(?:youtube\.com\/(?:watch\?(?:.*&)?v=|shorts\/|embed\/|live\/)|youtu\.be\/)([\w-]{11})/);
  return m ? m[1] : null;
}
const techUrl = ex => ex.video || 'https://www.youtube.com/results?search_query=' + encodeURIComponent(ex.name + ' técnica ejecución');
const techBtn = (ex, cls = 'vbtn') => `<a class="${cls}" href="${E(techUrl(ex))}" target="_blank" rel="noopener" data-act="video" data-id="${E(ex.id)}">▶ ${ex.video ? 'Ver video' : 'Ver técnica'}</a>`;
function openVideo(ex) {
  const id = ytId(ex.video);
  openSheet(`<div class="sh-h"><h2>${E(ex.name)}</h2><button class="icon-btn" data-act="close" aria-label="Cerrar">✕</button></div>
    <div class="vid"><iframe src="https://www.youtube-nocookie.com/embed/${id}?rel=0&playsinline=1" title="${E(ex.name)}" allow="encrypted-media; picture-in-picture; fullscreen" allowfullscreen></iframe></div>
    <a class="btn wide" href="${E(ex.video)}" target="_blank" rel="noopener">Abrir en YouTube</a>`);
}
function totalTxt(r) { return `Total ${kf(num(S.active.bw) + num(r.kg))} kg (corporal + lastre)`; }
function vRow(r, ex, lbl, rend, kind) {
  const f = (k, unit) => `<label class="f"><input type="number" inputmode="decimal" step="any" min="0" data-f="${k}" data-id="${r.id}" value="${r[k] === '' || r[k] == null ? '' : E(r[k])}" aria-label="${unit}"><em>${unit}</em></label>`;
  let fs = ex.type === 'weight' ? f('kg', 'kg') + f('reps', 'reps')
    : ex.type === 'weighted' ? f('kg', '+kg') + f('reps', 'reps')
    : ex.type === 'time' ? f('sec', 's')
    : f('reps', 'reps');
  if (kind === 'interval' && ex.type !== 'time') fs = f('reps', 'reps');
  let extra = '';
  if (ex.type === 'weighted' && num(S.active.bw)) extra = `<small class="tot" data-tot="${r.id}">${totalTxt(r)}</small>`;
  if (ex.type !== 'time' && num(r.sec)) extra += `<small class="tot">Tiempo ${num(r.sec)} s</small>`;
  return `<div class="row${r.done ? ' done' : ''}${rend ? ' rend' : ''}"><span class="lbl">${E(lbl)}${r.pr ? '<b class="prb">PR</b>' : ''}</span><div class="fs">${fs}${extra}</div><button class="sw" data-act="sw" data-id="${r.id}" aria-label="Cronómetro para esta serie">${IC.sw}</button><button class="chk" data-act="done" data-id="${r.id}" aria-label="Marcar serie hecha">${IC.chk}</button></div>`;
}

/* --- Editor de bloques (series, superserie, escalera, intervalos) --- */
let BD = null;
const HINTS = {
  normal: 'Elige uno o varios ejercicios: cada uno será su propio bloque de series.',
  superset: 'Elige 2 o más ejercicios que se alternan; el descanso empieza al terminar cada ronda.',
  ladder: 'Repeticiones que suben (o bajan) en cada peldaño, por ejemplo 1-2-3-4-5.',
  interval: 'Trabajo y descanso por tiempo, con avisos sonoros y registro automático de rondas.'
};
function openBlockEditor(onDone, title, back) {
  BD = {kind: 'normal', exIds: [], sets: 3, ladder: {from: 1, to: 5, step: 1}, interval: {work: 20, rest: 10, rounds: 8}, q: '', onDone};
  openSheet(`<div class="sh-h"><h2>${E(title)}</h2><button class="icon-btn" data-act="close" aria-label="Cerrar">✕</button></div>
    <div class="seg" id="bdKind">${Object.entries(KINDS).map(([k, l]) => `<button data-act="bdkind" data-k="${k}">${l}</button>`).join('')}</div>
    <p class="hint" id="bdHint"></p><div id="bdCfg"></div>
    <input class="search" id="bdQ" type="search" placeholder="Buscar ejercicio" autocomplete="off" style="margin-top:10px">
    <div class="pick" id="bdList"></div>
    <button class="btn acc wide" data-act="bdok" id="bdOk">Añadir</button>`);
  sheetBack = back || null;
  bdKind();
}
function bdKind() {
  document.querySelectorAll('#bdKind button').forEach(b => b.classList.toggle('on', b.dataset.k === BD.kind));
  $('#bdHint').textContent = HINTS[BD.kind];
  const n = (k, l, v) => `<label class="fld"><span>${l}</span><input type="number" inputmode="numeric" min="0" data-bd="${k}" value="${v}"></label>`;
  $('#bdCfg').innerHTML = BD.kind === 'ladder' ? `<div class="cfg">${n('ladder.from', 'Desde', BD.ladder.from)}${n('ladder.to', 'Hasta', BD.ladder.to)}${n('ladder.step', 'Paso', BD.ladder.step)}</div>`
    : BD.kind === 'interval' ? `<div class="cfg">${n('interval.work', 'Trabajo (s)', BD.interval.work)}${n('interval.rest', 'Descanso (s)', BD.interval.rest)}${n('interval.rounds', 'Rondas', BD.interval.rounds)}</div>`
    : `<div class="cfg">${n('sets', BD.kind === 'superset' ? 'Rondas' : 'Series', BD.sets)}</div>`;
  bdList();
}
function bdList() {
  const q = BD.q.trim().toLowerCase();
  const list = S.exercises.filter(x => !x.archived && (!q || (x.name + ' ' + (x.group || '')).toLowerCase().includes(q)));
  $('#bdList').innerHTML = list.map(x => { const i = BD.exIds.indexOf(x.id); return `<button class="pk${i >= 0 ? ' on' : ''}" data-act="bdpick" data-id="${E(x.id)}"><span class="n">${i >= 0 ? i + 1 : ''}</span><span class="grow">${E(x.name)}<small>${TYPES[x.type]}${x.prog && PROGS[x.prog] ? ' · ' + E(PROGS[x.prog]) + ' ' + num(x.lvl) : x.group ? ' · ' + E(x.group) : ''}</small></span></button>`; }).join('') || '<p class="mut">Ningún ejercicio coincide. Créalo en la pestaña Ejercicios.</p>';
  const ok = BD.kind === 'superset' ? BD.exIds.length >= 2 : BD.exIds.length >= 1;
  const btn = $('#bdOk'); btn.disabled = !ok;
  btn.textContent = ok ? `Añadir ${BD.kind === 'normal' && BD.exIds.length > 1 ? BD.exIds.length + ' ejercicios' : KINDS[BD.kind].toLowerCase()}` : BD.kind === 'superset' ? 'Elige al menos 2 ejercicios' : 'Elige un ejercicio';
}
function bdBlocks() {
  const clampN = (v, min, d) => Math.max(min, Math.round(num(v)) || d);
  const sets = clampN(BD.sets, 1, 3);
  const ladder = {from: clampN(BD.ladder.from, 1, 1), to: clampN(BD.ladder.to, 1, 5), step: clampN(BD.ladder.step, 1, 1)};
  const interval = {work: clampN(BD.interval.work, 1, 20), rest: Math.max(0, Math.round(num(BD.interval.rest))), rounds: clampN(BD.interval.rounds, 1, 8)};
  if (BD.kind === 'normal') return BD.exIds.map(id => ({kind: 'normal', exIds: [id], sets}));
  return [{kind: BD.kind, exIds: [...BD.exIds], sets, ladder: BD.kind === 'ladder' ? ladder : undefined, interval: BD.kind === 'interval' ? interval : undefined}];
}

/* --- Rutinas --- */
function cfgTxt(b) {
  if (b.kind === 'ladder') return `${b.ladder.from} → ${b.ladder.to} reps, paso ${b.ladder.step}`;
  if (b.kind === 'interval') return `${b.interval.work} s / ${b.interval.rest} s × ${b.interval.rounds}`;
  return `${b.sets} ${b.kind === 'superset' ? 'rondas' : 'series'}`;
}
function vRoutines() {
  return `<div class="sesshead"><h1>Rutinas</h1><button class="btn acc" data-act="rnew">+ Nueva</button></div>
  <div class="list" style="margin-top:14px">${S.routines.map(r => `<div class="card"><div class="grow"><b>${E(r.name)}</b><span class="mut">${r.blocks.length} bloques · ${routineSummary(r)}</span></div><div class="mini" style="flex-direction:column"><button class="btn acc sm" data-act="start" data-id="${E(r.id)}">Empezar</button><button class="btn ghost sm" data-act="redit" data-id="${E(r.id)}">Editar</button></div></div>`).join('') || '<p class="empty">Todavía no hay rutinas.</p>'}</div>
  <p class="note">Mezcla libremente calistenia, lastre y gimnasio en una misma rutina, con series normales, superseries, escaleras o intervalos.</p>`;
}
let RD = null;
function openRoutine(id) {
  const r = S.routines.find(x => x.id === id);
  RD = r ? JSON.parse(JSON.stringify(r)) : {id: uid(), name: '', blocks: [], isNew: true};
  rdRender();
}
function rdRender() {
  openSheet(`<div class="sh-h"><h2>${RD.isNew ? 'Nueva rutina' : 'Editar rutina'}</h2><button class="icon-btn" data-act="close" aria-label="Cerrar">✕</button></div>
    <label class="fld"><span>Nombre</span><input id="rdName" value="${E(RD.name)}" placeholder="Ej. Empuje lastrado" autocomplete="off"></label>
    <div class="list">${RD.blocks.map((b, i) => `<div class="card"><div class="grow"><span class="tag k-${b.kind}">${KINDS[b.kind]}</span><b style="margin-top:6px">${b.exIds.map(nm).map(E).join(' + ')}</b><span class="mut">${cfgTxt(b)}</span></div>
      <div class="mini">${b.kind === 'normal' || b.kind === 'superset' ? `<button data-act="rdsets" data-i="${i}" data-d="-1" aria-label="Menos series">−</button><button data-act="rdsets" data-i="${i}" data-d="1" aria-label="Más series">+</button>` : ''}<button data-act="rdmove" data-i="${i}" data-d="-1" aria-label="Subir">↑</button><button data-act="rdmove" data-i="${i}" data-d="1" aria-label="Bajar">↓</button><button data-act="rddel" data-i="${i}" aria-label="Quitar">✕</button></div></div>`).join('') || '<p class="empty">Sin ejercicios todavía.</p>'}</div>
    <button class="btn wide" data-act="rdadd">+ Añadir bloque</button>
    <div class="row2">${RD.isNew ? '' : '<button class="btn danger" data-act="rdremove">Borrar</button>'}<button class="btn acc grow" data-act="rdsave">Guardar rutina</button></div>`);
  sheetBack = null;
}

/* --- Biblioteca --- */
function prSummary(id) {
  const ex = exById(id), d = doneSets(id, false);
  if (!d.length) return '';
  if (ex.type === 'weight') return 'Máx ' + kf(Math.max(...d.map(p => num(p.s.kg)))) + ' kg';
  if (ex.type === 'weighted') return 'Lastre máx +' + kf(Math.max(...d.map(p => num(p.s.kg)))) + ' kg';
  if (ex.type === 'time') return 'Mejor ' + Math.max(...d.map(p => num(p.s.sec))) + ' s';
  return 'Mejor ' + Math.max(...d.map(p => num(p.s.reps))) + ' reps';
}
function progView() {
  const q = UI.libQ.trim().toLowerCase();
  return Object.entries(PROGS).map(([k, title]) => {
    let st = stepsOf(k); if (!st.length) return '';
    if (q && !title.toLowerCase().includes(q)) st = st.filter(x => x.name.toLowerCase().includes(q));
    if (!st.length) return '';
    const all = stepsOf(k), reached = all.filter(x => doneSets(x.id, false).length).pop();
    const ri = reached ? all.indexOf(reached) : -1, next = all[ri + 1];
    return `<section class="prog"><h3>${E(title)}</h3><p class="mut" style="margin:2px 0 8px">${reached ? `Tu nivel: <b>${E(reached.name)}</b>${next ? ' · siguiente: ' + E(next.name) : ' · ¡progresión completa!'}` : 'Empieza por el paso 1'}</p>
      <ol class="steps">${st.map(x => { const i = all.indexOf(x); return `<li><button class="stp${i <= ri ? ' got' : ''}${i === ri + 1 ? ' nxt' : ''}" data-act="exedit" data-id="${E(x.id)}"><span class="n">${i + 1}</span><span class="grow">${E(x.name)}<small>${TYPES[x.type]}${prSummary(x.id) ? ' · ' + prSummary(x.id) : ''}</small></span></button></li>`; }).join('')}</ol></section>`;
  }).join('') || '<p class="empty">Ninguna progresión coincide.</p>';
}
function libList() {
  if (UI.libType === 'prog') return progView();
  const q = UI.libQ.trim().toLowerCase();
  const list = S.exercises.filter(x => !x.archived && (UI.libType === 'all' || x.type === UI.libType) && (!q || (x.name + ' ' + (x.group || '')).toLowerCase().includes(q)));
  const card = x => `<button class="card" data-act="exedit" data-id="${E(x.id)}"><span class="grow"><b>${E(x.name)}</b><span class="mut">${x.prog && PROGS[x.prog] ? E(PROGS[x.prog]) + ', paso ' + num(x.lvl) : E(x.group || 'Sin grupo')}${prSummary(x.id) ? ' · ' + prSummary(x.id) : ''}</span></span><span class="badge">${TYPES[x.type]}</span></button>`;
  if (!list.length) return '<p class="empty">Ningún ejercicio coincide.</p>';
  if (UI.libType !== 'weight') return list.map(card).join('');
  const by = {};
  list.forEach(x => { const g = (x.group || 'Otros').split(' / ')[0]; (by[g] = by[g] || []).push(x); });
  const ORD = ['Pecho', 'Espalda', 'Hombro', 'Hombro posterior', 'Trapecio', 'Bíceps', 'Tríceps', 'Antebrazo', 'Piernas', 'Cuádriceps', 'Isquios', 'Glúteo', 'Aductores', 'Gemelos', 'Cadena posterior', 'Lumbar', 'Core', 'Cuerpo completo'], o = g => { const i = ORD.indexOf(g); return i < 0 ? 99 : i; };
  return Object.keys(by).sort((a, b) => o(a) - o(b) || a.localeCompare(b, 'es')).map(g => `<h3 class="grp">${E(g)} <span class="mut">${by[g].length}</span></h3>` + by[g].sort((a, b) => a.name.localeCompare(b.name, 'es')).map(card).join('')).join('');
}
function vLibrary() {
  return `<div class="sesshead"><h1>Ejercicios</h1><button class="btn acc" data-act="exnew">+ Nuevo</button></div>
  <div class="libtop" style="margin-top:14px"><input class="search" type="search" id="libQ" placeholder="Buscar por nombre o grupo" value="${E(UI.libQ)}" autocomplete="off"></div>
  <div class="chips">${[['all', 'Todos'], ['prog', 'Progresiones'], ...Object.entries(TYPES)].map(([k, l]) => `<button class="chip${UI.libType === k ? ' on' : ''}" data-act="libtype" data-k="${k}">${l}</button>`).join('')}</div>
  <div class="list" id="libList" style="margin-top:12px">${libList()}</div>`;
}
let ED = null;
function openEx(id) {
  const ex = id ? exById(id) : {id: uid(), name: '', type: 'reps', group: '', rest: '', custom: true, isNew: true};
  ED = {...ex};
  const desc = {reps: 'Solo repeticiones', weighted: 'Reps + kg añadidos', weight: 'Kg + reps', time: 'Segundos de aguante'};
  openSheet(`<div class="sh-h"><h2>${ED.isNew ? 'Nuevo ejercicio' : 'Editar ejercicio'}</h2><button class="icon-btn" data-act="close" aria-label="Cerrar">✕</button></div>
    <label class="fld"><span>Nombre</span><input id="edName" value="${E(ED.name)}" placeholder="Ej. Muscle-up" autocomplete="off"></label>
    <div class="fld"><span>Cómo se registra</span><div class="seg" id="edType" style="flex-wrap:wrap">${Object.entries(TYPES).map(([k, l]) => `<button class="${ED.type === k ? 'on' : ''}" data-act="edtype" data-k="${k}">${l}</button>`).join('')}</div><small class="mut" id="edDesc">${desc[ED.type]}</small></div>
    <div class="cfg" style="grid-template-columns:2fr 1fr"><label class="fld"><span>Progresión</span><select id="edProg"><option value="">Ninguna</option>${Object.entries(PROGS).map(([k, l]) => `<option value="${k}"${ED.prog === k ? ' selected' : ''}>${l}</option>`).join('')}</select></label>
    <label class="fld"><span>Paso nº</span><input id="edLvl" type="number" inputmode="decimal" step="any" min="0" value="${ED.lvl == null ? '' : E(ED.lvl)}" placeholder="1"></label></div>
    <p class="note" style="margin-top:0">El paso ordena el ejercicio dentro de la progresión (usa 2,5 para meterlo entre el 2 y el 3).</p>
    <label class="fld"><span>Grupo muscular</span><input id="edGroup" value="${E(ED.group || '')}" placeholder="Ej. Espalda" autocomplete="off"></label>
    <label class="fld"><span>Video de técnica (opcional)</span><input id="edVideo" type="url" inputmode="url" value="${E(ED.video || '')}" placeholder="Pega un enlace de YouTube, Instagram, TikTok…" autocomplete="off"></label>
    <p class="note" style="margin-top:-6px">Sin enlace, “Ver técnica” busca el ejercicio en YouTube. Los enlaces de YouTube se ven dentro de Veltor.</p>
    ${ED.isNew ? '' : techBtn(ED, 'btn wide')}
    <label class="fld"><span>Descanso tras cada serie (s)</span><input id="edRest" type="number" inputmode="numeric" min="0" value="${ED.rest === '' || ED.rest == null ? '' : E(ED.rest)}" placeholder="Por defecto: ${num(S.settings.rest)}"></label>
    <div class="row2">${ED.isNew ? '' : '<button class="btn danger" data-act="exdel">Borrar</button>'}<button class="btn acc grow" data-act="exsave">Guardar</button></div>`);
  ED.desc = desc;
}

/* --- Progreso --- */
const METRICS = {
  weight: [['e1rm', '1RM estimado', 'kg'], ['maxkg', 'Peso máximo', 'kg'], ['vol', 'Volumen', 'kg']],
  weighted: [['maxkg', 'Lastre máximo', 'kg'], ['e1rm', '1RM est. total', 'kg'], ['total', 'Reps totales', 'reps']],
  reps: [['best', 'Mejor serie', 'reps'], ['total', 'Reps totales', 'reps']],
  time: [['best', 'Mejor tiempo', 's'], ['total', 'Tiempo total', 's']]
};
function series(exId, m) {
  const ex = exById(exId), out = [];
  sorted().forEach(s => {
    const sets = s.blocks.flatMap(b => b.sets.filter(x => x.done && x.exId === exId));
    if (!sets.length) return;
    let v;
    if (m === 'e1rm') v = Math.max(...sets.map(x => ex.type === 'weighted' ? e1rm(num(s.bw) + num(x.kg), num(x.reps)) : e1rm(num(x.kg), num(x.reps))));
    else if (m === 'maxkg') v = Math.max(...sets.map(x => num(x.kg)));
    else if (m === 'vol') v = sets.reduce((a, x) => a + num(x.kg) * num(x.reps), 0);
    else if (m === 'best') v = Math.max(...sets.map(x => ex.type === 'time' ? num(x.sec) : num(x.reps)));
    else v = sets.reduce((a, x) => a + (ex.type === 'time' ? num(x.sec) : num(x.reps)), 0);
    out.push({t: s.start, v: Math.round(v * 10) / 10});
  });
  return out;
}
function vProgress() {
  const tabs = [['chart', 'Gráficas'], ['prs', 'Récords'], ['hist', 'Historial']];
  return `<h1>Progreso</h1><div class="seg" style="margin-top:10px">${tabs.map(([k, l]) => `<button class="${UI.prog === k ? 'on' : ''}" data-act="prog" data-k="${k}">${l}</button>`).join('')}</div>
  ${UI.prog === 'chart' ? vChart() : UI.prog === 'prs' ? vPRs() : vHist()}
  ${S.sessions.some(s => s.sample) ? '<p class="note">Incluye historial de ejemplo; bórralo en Ajustes cuando empieces a registrar el tuyo.</p>' : ''}`;
}
function vChart() {
  const withData = S.exercises.filter(x => doneSets(x.id, false).length);
  if (!withData.length) return '<p class="empty" style="margin-top:14px">Completa tu primera sesión para ver gráficas.</p>';
  if (!withData.find(x => x.id === UI.chartEx)) UI.chartEx = withData.sort((a, b) => doneSets(b.id, false).length - doneSets(a.id, false).length)[0].id;
  const ex = exById(UI.chartEx), ms = METRICS[ex.type];
  if (!ms.find(m => m[0] === UI.metric)) UI.metric = ms[0][0];
  const m = ms.find(x => x[0] === UI.metric), pts = series(ex.id, m[0]);
  const lastV = pts[pts.length - 1], bestV = Math.max(...pts.map(p => p.v)), diff = lastV.v - pts[0].v;
  const ws = weekStart(Date.now()), weeks = [...Array(8)].map((_, i) => { const a = ws - (7 - i) * 7 * 864e5, b = a + 7 * 864e5; return {a, n: S.sessions.filter(s => s.start >= a && s.start < b).length}; });
  const wmax = Math.max(1, ...weeks.map(w => w.n));
  return `<label class="fld" style="margin-top:14px"><span>Ejercicio</span><select id="chartEx">${S.exercises.filter(x => doneSets(x.id, false).length).sort((a, b) => a.name.localeCompare(b.name)).map(x => `<option value="${E(x.id)}"${x.id === ex.id ? ' selected' : ''}>${E(x.name)}</option>`).join('')}</select></label>
  <div class="chips">${ms.map(([k, l]) => `<button class="chip${k === m[0] ? ' on' : ''}" data-act="metric" data-k="${k}">${l}</button>`).join('')}</div>
  <div class="fig" id="chart" data-unit="${m[2]}"></div>
  <div class="stats"><div class="stat"><b>${kf(lastV.v)} ${m[2]}</b><span>Última</span></div><div class="stat"><b>${kf(bestV)} ${m[2]}</b><span>Mejor</span></div><div class="stat"><b>${diff >= 0 ? '+' : '−'}${kf(Math.abs(diff))}</b><span>Desde la primera</span></div></div>
  <h2 class="sec">Sesiones por semana</h2>
  <div class="bars">${weeks.map(w => `<div class="bar"><span>${shortDate(w.a)}</span><i style="width:${w.n / wmax * 100}%"></i><b>${w.n}</b></div>`).join('')}</div>`;
}
let chartRO = null;
function mountChart() {
  const box = $('#chart'); if (!box) return;
  const pts = series(UI.chartEx, UI.metric), unit = box.dataset.unit;
  const draw = () => {
    const W = box.clientWidth, H = box.clientHeight; if (!W) return;
    const pl = 44, pr = 18, pt = 22, pb = 30;
    let lo = Math.min(...pts.map(p => p.v)), hi = Math.max(...pts.map(p => p.v));
    if (hi === lo) { hi += 1; lo = Math.max(0, lo - 1); }
    const pad = (hi - lo) * .15; lo = Math.max(0, lo - pad); hi += pad;
    const t0 = pts[0].t, t1 = pts[pts.length - 1].t || t0 + 1;
    const X = t => pts.length === 1 ? (pl + W - pr) / 2 : pl + (t - t0) / ((t1 - t0) || 1) * (W - pl - pr);
    const Y = v => pt + (1 - (v - lo) / (hi - lo)) * (H - pt - pb);
    const ticks = [0, 1, 2, 3].map(i => lo + (hi - lo) * i / 3);
    const line = pts.map((p, i) => (i ? 'L' : 'M') + X(p.t).toFixed(1) + ' ' + Y(p.v).toFixed(1)).join('');
    const area = line + `L${X(t1).toFixed(1)} ${H - pb}L${X(t0).toFixed(1)} ${H - pb}Z`;
    const lp = pts[pts.length - 1], lx = X(lp.t), ly = Y(lp.v);
    box.innerHTML = `<svg viewBox="0 0 ${W} ${H}" role="img" aria-label="Evolución">
      <defs><linearGradient id="ga" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="#ff4b2b" stop-opacity=".35"/><stop offset="1" stop-color="#ff4b2b" stop-opacity="0"/></linearGradient></defs>
      ${ticks.map(v => `<line x1="${pl}" x2="${W - pr}" y1="${Y(v)}" y2="${Y(v)}" stroke="#2e343b"/><text x="${pl - 8}" y="${Y(v) + 4}" text-anchor="end" font-size="12" fill="#a0a8b0">${Math.round(v)}</text>`).join('')}
      ${pts.length > 1 ? `<path d="${area}" fill="url(#ga)"/><path d="${line}" fill="none" stroke="#ff4b2b" stroke-width="3" stroke-linejoin="round" stroke-linecap="round"/>` : ''}
      ${pts.map(p => `<circle cx="${X(p.t)}" cy="${Y(p.v)}" r="4.5" fill="#0d0f11" stroke="#ff4b2b" stroke-width="2.5"/>`).join('')}
      <text x="${Math.min(lx, W - pr)}" y="${Math.max(14, ly - 12)}" text-anchor="end" font-size="15" font-weight="700" fill="#f4f3ef">${kf(lp.v)} ${unit}</text>
      <text x="${pl}" y="${H - 8}" font-size="12" fill="#a0a8b0">${shortDate(t0)}</text>
      ${pts.length > 1 ? `<text x="${W - pr}" y="${H - 8}" text-anchor="end" font-size="12" fill="#a0a8b0">${shortDate(t1)}</text>` : ''}
    </svg>`;
  };
  if (chartRO) chartRO.disconnect();
  chartRO = new ResizeObserver(draw); chartRO.observe(box); draw();
}
function vPRs() {
  const exs = S.exercises.filter(x => doneSets(x.id, false).length);
  if (!exs.length) return '<p class="empty" style="margin-top:14px">Aquí aparecerán tus récords personales.</p>';
  return `<div class="list" style="margin-top:14px">${exs.map(ex => {
    const d = doneSets(ex.id, false), best = f => d.reduce((a, p) => f(p) > f(a) ? p : a, d[0]);
    const chip = (v, l, t) => `<span><b>${v}</b>${l}${t ? ` <small class="mut">${shortDate(t)}</small>` : ''}</span>`;
    let c = '';
    if (ex.type === 'weight') { const a = best(p => num(p.s.kg)), b = best(p => e1rm(num(p.s.kg), num(p.s.reps))), r = best(p => num(p.s.reps)); c = chip(kf(a.s.kg) + ' kg', '×' + num(a.s.reps), a.t) + chip(kf(e1rm(num(b.s.kg), num(b.s.reps))) + ' kg', '1RM est.', b.t) + chip(num(r.s.reps), 'reps máx.', r.t); }
    else if (ex.type === 'weighted') { const a = best(p => num(p.s.kg)), b = best(p => e1rm(num(p.bw) + num(p.s.kg), num(p.s.reps))); c = chip('+' + kf(a.s.kg) + ' kg', '×' + num(a.s.reps), a.t) + chip(kf(e1rm(num(b.bw) + num(b.s.kg), num(b.s.reps))) + ' kg', '1RM total est.', b.t); }
    else if (ex.type === 'time') { const a = best(p => num(p.s.sec)); c = chip(num(a.s.sec) + ' s', 'mejor aguante', a.t); }
    else { const a = best(p => num(p.s.reps)); const tot = {}; d.forEach(p => tot[p.sid] = (tot[p.sid] || 0) + num(p.s.reps)); c = chip(num(a.s.reps), 'reps en una serie', a.t) + chip(Math.max(...Object.values(tot)), 'reps en una sesión'); }
    return `<div class="card" style="display:block"><b>${E(ex.name)}</b><div class="prl">${c}</div></div>`;
  }).join('')}</div>`;
}
function vHistCard(s) {
  const done = s.blocks.flatMap(b => b.sets.filter(x => x.done)), prs = done.filter(x => x.pr).length;
  const by = {}; done.forEach(x => (by[x.exId] = by[x.exId] || []).push(x));
  return `<details class="hist"><summary><div class="grow"><b>${E(s.name)}</b><span class="mut">${dateTxt(s.start)} · ${durTxt(s.end - s.start)} · ${done.length} series${prs ? ` · ${prs} PR` : ''}</span></div></summary>
    <div class="hb">${Object.entries(by).map(([id, sets]) => { const ex = exById(id); return `<p><b>${E(ex.name)}</b><br><span class="mut">${sets.map(x => fmtSet(ex, x) + (x.pr ? ' <b class="prb">PR</b>' : '')).join(' · ')}${ex.type === 'weight' || ex.type === 'weighted' ? ' kg' : ''}</span></p>`; }).join('')}
    <button class="btn danger sm" data-act="histdel" data-id="${E(s.id)}">Borrar sesión</button></div></details>`;
}
function vHist() {
  const ss = sorted().reverse();
  return ss.length ? ss.map(vHistCard).join('') : '<p class="empty" style="margin-top:14px">Sin entrenamientos todavía.</p>';
}

/* --- Ajustes --- */
function vSettings() {
  const st = S.settings, tg = (k, l) => `<button class="tg${st[k] ? ' on' : ''}" data-act="tog" data-k="${k}"><span>${l}</span><i></i></button>`;
  return `<h1>Ajustes</h1>
  <div class="panel">
    <label class="fld"><span>Peso corporal (kg), para el total con lastre</span><input id="setBw" type="number" inputmode="decimal" step="any" min="0" value="${E(st.bw)}"></label>
    <label class="fld"><span>Descanso por defecto (s)</span><input id="setRest" type="number" inputmode="numeric" min="0" value="${E(st.rest)}"></label>
    <div class="chips">${[60, 90, 120, 180].map(s => `<button class="chip${num(st.rest) === s ? ' on' : ''}" data-act="restdef" data-s="${s}">${restTxt(s)}</button>`).join('')}</div>
    <p class="note">Cada ejercicio puede tener su propio descanso en la biblioteca.</p>
  </div>
  <div class="panel">${tg('autoRest', 'Iniciar descanso al marcar la serie')}${tg('sound', 'Aviso sonoro')}${tg('vib', 'Vibración')}</div>
  <h2 class="sec">Tus datos</h2>
  <div class="panel">
    <p class="note" id="persist">Todo se guarda en este dispositivo y funciona sin conexión.</p>
    <div class="row2" style="flex-wrap:wrap"><button class="btn grow" data-act="export">Copiar copia de seguridad</button><button class="btn grow" data-act="download">Descargar .json</button></div>
    <label class="fld"><span>Restaurar: pega aquí una copia</span><textarea id="impTxt" placeholder='{"v":1,...}'></textarea></label>
    <button class="btn wide" data-act="import">Restaurar copia</button>
    <div class="row2" style="flex-wrap:wrap">${S.sessions.some(s => s.sample) ? '<button class="btn danger grow" data-act="clearsample">Borrar historial de ejemplo</button>' : ''}<button class="btn danger grow" data-act="reset">Borrar todo</button></div>
  </div>
  <h2 class="sec">Instalar en el móvil</h2>
  <div class="panel"><p>Android (Chrome): menú ⋮ → <b>Instalar aplicación</b> o <b>Añadir a pantalla de inicio</b>.</p><p>iPhone (Safari): botón Compartir → <b>Añadir a pantalla de inicio</b>.</p><p class="note">Veltor ${E(String(S.v))} · sin nutrición ni calorías, solo entrenamiento.</p></div>`;
}

/* ---------- acciones ---------- */
const A = {
  tab: (t, d) => { S.tab = d.tab; save(); render(false); },
  startfree: () => startSession(null),
  start: (t, d) => startSession(S.routines.find(r => r.id === d.id)),
  done: (t, d) => { const f = findRow(d.id); if (f) toggleDone(f[0], f[1]); },
  sw: (t, d) => swOpen(d.id || null),
  swclose: () => swClose(),
  swrep: () => { if (!SW) return; SW.reps++; $('#swR').textContent = SW.reps; vib(15); beep(1200, .04); if (!SW.run) A.swgo(); },
  swreset: () => { SW.acc = 0; SW.run = false; SW.reps = 0; SW.hit = false; $('#swR').textContent = 0; $('#swGo').textContent = 'Iniciar'; const s = $('#swSave'); if (s) s.hidden = true; },
  swgo: () => {
    if (!SW) return;
    if (!SW.run) { SW.start = Date.now(); SW.run = true; $('#swGo').textContent = SW.rowId ? 'Parar y guardar' : 'Parar'; beep(1000, .1); }
    else { SW.acc += Date.now() - SW.start; SW.run = false; if (SW.rowId) return swSave(); $('#swGo').textContent = 'Continuar'; }
  },
  swsave: () => swSave(),
  rest: (t, d) => { const s = num(d.s); if (s) return startRest(s); if (S.rest) return toast('El descanso ya está en marcha'); startRest(num(S.settings.rest) || 90); },
  rminus: () => { if (S.rest) { S.rest.end -= 15000; save(); tick(); } },
  rplus: () => { if (S.rest) { S.rest.end += 15000; S.rest.total = Math.max(S.rest.total, (S.rest.end - Date.now()) / 1000); save(); tick(); } },
  rskip: () => { S.rest = null; save(); tick(); },
  addblock: () => openBlockEditor(tbs => { S.active.blocks.push(...tbs.map(buildBlock)); save(); render(); }, 'Añadir al entrenamiento'),
  addset: (t, d) => {
    const b = blk(d.b); if (!b) return;
    const per = b.exIds.length, lastR = b.sets.slice(-per);
    if (!lastR.length) { b.exIds.forEach(id => b.sets.push({id: uid(), exId: id, kg: '', reps: '', sec: '', done: false})); }
    else lastR.forEach(r => b.sets.push({id: uid(), exId: r.exId, kg: r.kg, reps: b.kind === 'ladder' ? num(r.reps) + (b.cfg.ladder ? b.cfg.ladder.step : 1) : r.reps, sec: r.sec, done: false}));
    save(); render();
  },
  bmenu: (t, d) => {
    const b = blk(d.b); if (!b) return;
    openSheet(`<div class="sh-h"><h2>${E(b.exIds.map(nm).join(' + '))}</h2><button class="icon-btn" data-act="close" aria-label="Cerrar">✕</button></div>
      <div class="list"><button class="btn" data-act="bmove" data-b="${b.id}" data-d="-1">Mover arriba</button><button class="btn" data-act="bmove" data-b="${b.id}" data-d="1">Mover abajo</button>
      <button class="btn" data-act="bpop" data-b="${b.id}">Quitar la última ${b.exIds.length > 1 ? 'ronda' : 'serie'}</button><button class="btn danger" data-act="bdel" data-b="${b.id}">Quitar bloque</button></div>`);
  },
  video: (t, d) => {
    if (navigator.onLine === false) { toast('Sin conexión: los videos necesitan internet'); return; }
    const ex = d.id === ED?.id && $('#edVideo') ? {...ED, video: $('#edVideo').value.trim() || undefined} : exById(d.id);
    if (ytId(ex.video)) { openVideo(ex); return; }
    return 'pass';
  },
  swapx: (t, d) => {
    const b = blk(d.b); if (!b) return;
    if (b.sets.some(x => x.done)) return toast('Ya hay series hechas aquí: añade un bloque nuevo con ' + nm(d.to));
    const per = b.exIds.length;
    const nb = buildBlock({kind: b.kind, exIds: b.exIds.map(x => x === d.from ? d.to : x), sets: Math.max(1, Math.round(b.sets.length / per)), ladder: b.cfg.ladder, interval: b.cfg.interval, t: {}});
    S.active.blocks = S.active.blocks.map(x => x.id === b.id ? nb : x);
    save(); render(); toast('Cambiado a ' + nm(d.to));
  },
  bmove: (t, d) => { const bs = S.active.blocks, i = bs.findIndex(b => b.id === d.b), j = i + num(d.d); if (j >= 0 && j < bs.length) [bs[i], bs[j]] = [bs[j], bs[i]]; closeSheet(); save(); render(); },
  bpop: (t, d) => { const b = blk(d.b); if (b) b.sets.splice(-b.exIds.length); closeSheet(); save(); render(); },
  bdel: (t, d) => { S.active.blocks = S.active.blocks.filter(b => b.id !== d.b); closeSheet(); save(); render(); },
  ivstart: (t, d) => { const b = blk(d.b); if (b) { S.rest = null; ivStart(b); } },
  ivpause: () => { if (!IV) return; if (IV.paused == null) { IV.paused = IV.end - Date.now(); $('#ivP').textContent = 'Seguir'; } else { IV.end = Date.now() + IV.paused; IV.paused = null; $('#ivP').textContent = 'Pausa'; } },
  ivskip: () => { if (IV) { if (IV.paused != null) A.ivpause(); IV.end = Date.now(); ivTick(); } },
  ivstop: () => { IV = null; swClose(); save(); render(); },
  finish: () => {
    const n = S.active.blocks.reduce((a, b) => a + b.sets.filter(x => x.done).length, 0);
    if (!n) return confirmSheet('No has marcado ninguna serie. ¿Descartar la sesión?', 'Descartar', () => { S.active = null; S.rest = null; save(); render(false); });
    confirmSheet(`¿Terminar la sesión con ${n} series?`, 'Terminar y guardar', () => {
      const s = S.active; s.end = Date.now();
      s.blocks = s.blocks.map(b => ({...b, sets: b.sets.filter(x => x.done)})).filter(b => b.sets.length);
      const prs = s.blocks.reduce((a, b) => a + b.sets.filter(x => x.pr).length, 0);
      S.sessions.push(s); S.active = null; S.rest = null; save(); render(false);
      toast(`Sesión guardada · ${n} series${prs ? ' · ' + prs + ' PR' : ''}`, prs > 0);
    });
  },
  discard: () => confirmSheet('¿Descartar esta sesión? No se guardará nada.', 'Descartar', () => { S.active = null; S.rest = null; save(); render(false); }),
  cfok: () => { const f = CF; CF = null; closeSheet(); if (f) f(); },
  close: () => { if (sheetBack) { const f = sheetBack; sheetBack = null; f(); } else closeSheet(); },
  bdkind: (t, d) => { BD.kind = d.k; bdKind(); },
  bdpick: (t, d) => { const i = BD.exIds.indexOf(d.id); if (i >= 0) BD.exIds.splice(i, 1); else BD.exIds.push(d.id); bdList(); },
  bdok: () => { const tbs = bdBlocks(), f = BD.onDone; sheetBack = null; closeSheet(); f(tbs); },
  rnew: () => openRoutine(null),
  redit: (t, d) => openRoutine(d.id),
  rdadd: () => openBlockEditor(tbs => { RD.blocks.push(...tbs); rdRender(); }, 'Añadir bloque', rdRender),
  rdsets: (t, d) => { const b = RD.blocks[num(d.i)]; b.sets = Math.max(1, (b.sets || 3) + num(d.d)); rdRender(); },
  rdmove: (t, d) => { const i = num(d.i), j = i + num(d.d); if (j >= 0 && j < RD.blocks.length) [RD.blocks[i], RD.blocks[j]] = [RD.blocks[j], RD.blocks[i]]; rdRender(); },
  rddel: (t, d) => { RD.blocks.splice(num(d.i), 1); rdRender(); },
  rdsave: () => {
    RD.name = RD.name.trim() || 'Rutina sin nombre';
    if (!RD.blocks.length) return toast('Añade al menos un bloque');
    const isNew = RD.isNew; delete RD.isNew;
    if (isNew) S.routines.push(RD); else S.routines = S.routines.map(r => r.id === RD.id ? RD : r);
    closeSheet(); save(); render(); toast('Rutina guardada');
  },
  rdremove: () => confirmSheet(`¿Borrar la rutina "${RD.name}"? Tu historial se mantiene.`, 'Borrar', () => { S.routines = S.routines.filter(r => r.id !== RD.id); save(); render(); }),
  libtype: (t, d) => { UI.libType = d.k; render(); },
  exnew: () => openEx(null),
  exedit: (t, d) => openEx(d.id),
  edtype: (t, d) => { ED.type = d.k; document.querySelectorAll('#edType button').forEach(b => b.classList.toggle('on', b.dataset.k === d.k)); $('#edDesc').textContent = ED.desc[d.k]; },
  exsave: () => {
    const name = $('#edName').value.trim(); if (!name) return toast('Ponle un nombre');
    const rest = $('#edRest').value;
    const ex = {id: ED.id, name, type: ED.type, group: $('#edGroup').value.trim(), rest: rest === '' ? '' : num(rest), custom: ED.custom !== false, video: /^https?:\/\//i.test($('#edVideo').value.trim()) ? $('#edVideo').value.trim() : undefined, prog: $('#edProg').value || undefined, lvl: $('#edProg').value ? (num($('#edLvl').value) || 99) : undefined};
    if (ED.isNew) S.exercises.push(ex); else S.exercises = S.exercises.map(x => x.id === ex.id ? {...x, ...ex} : x);
    closeSheet(); save(); render(); toast('Ejercicio guardado');
  },
  exdel: () => {
    const used = S.routines.filter(r => r.blocks.some(b => b.exIds.includes(ED.id))).map(r => r.name);
    if (used.length) return toast('Está en: ' + used.join(', ') + '. Quítalo primero de esas rutinas.');
    const id = ED.id;
    confirmSheet(`¿Borrar "${ED.name}"? Su historial se conserva.`, 'Borrar', () => { S.exercises = S.exercises.map(x => x.id === id ? {...x, archived: true} : x); save(); render(); });
  },
  prog: (t, d) => { UI.prog = d.k; render(); },
  metric: (t, d) => { UI.metric = d.k; render(); },
  histdel: (t, d) => confirmSheet('¿Borrar esta sesión del historial?', 'Borrar', () => { S.sessions = S.sessions.filter(s => s.id !== d.id); save(); render(); }),
  tog: (t, d) => { S.settings[d.k] = !S.settings[d.k]; save(); render(); },
  restdef: (t, d) => { S.settings.rest = num(d.s); save(); render(); },
  export: () => { const txt = JSON.stringify(S); navigator.clipboard.writeText(txt).then(() => toast('Copia copiada al portapapeles')).catch(() => { $('#impTxt').value = txt; $('#impTxt').select(); toast('Selecciona y copia el texto del recuadro'); }); },
  download: () => {
    try {
      const a = document.createElement('a'); a.href = URL.createObjectURL(new Blob([JSON.stringify(S)], {type: 'application/json'}));
      a.download = 'veltor-' + new Date().toLocaleDateString('sv') + '.json'; document.body.appendChild(a); a.click(); a.remove();
      toast('Descarga iniciada');
    } catch (e) { toast('No se pudo descargar aquí: usa “Copiar copia de seguridad”'); }
  },
  import: () => {
    try {
      const d = JSON.parse($('#impTxt').value);
      if (!Array.isArray(d.exercises) || !Array.isArray(d.sessions) || !Array.isArray(d.routines)) throw 0;
      confirmSheet('¿Reemplazar todos tus datos por esta copia?', 'Restaurar', () => { S = {...seed(false), seedVer: 1, ...d, settings: {...seed(false).settings, ...d.settings}}; migrate(S); save(); render(false); toast('Copia restaurada'); });
    } catch (e) { toast('Ese texto no es una copia válida de Veltor'); }
  },
  clearsample: () => confirmSheet('¿Borrar el historial de ejemplo?', 'Borrar', () => { S.sessions = S.sessions.filter(s => !s.sample); save(); render(); }),
  reset: () => confirmSheet('¿Borrar TODOS tus datos? No se puede deshacer.', 'Borrar todo', () => { S = seed(false); save(); render(false); })
};

document.addEventListener('pointerdown', unlock, {passive: true});
document.addEventListener('click', e => {
  const t = e.target.closest('[data-act]'); if (!t || !S) return;
  const f = A[t.dataset.act]; if (f && f(t, t.dataset, e) !== 'pass') e.preventDefault();
});
document.addEventListener('input', e => {
  const t = e.target; if (!S) return;
  if (t.dataset.f) {
    const f = findRow(t.dataset.id); if (!f) return;
    const r = f[1]; r[t.dataset.f] = t.value === '' ? '' : num(t.value);
    const tot = document.querySelector(`[data-tot="${r.id}"]`); if (tot) tot.textContent = totalTxt(r);
    return saveSoon();
  }
  if (t.dataset.bd) { const [a, b] = t.dataset.bd.split('.'); if (b) BD[a][b] = t.value; else BD[a] = t.value; return; }
  if (t.id === 'bdQ') { BD.q = t.value; bdList(); }
  else if (t.id === 'rdName') RD.name = t.value;
  else if (t.id === 'libQ') { UI.libQ = t.value; $('#libList').innerHTML = libList(); }
  else if (t.id === 'setBw') { S.settings.bw = t.value === '' ? '' : num(t.value); saveSoon(); }
  else if (t.id === 'setRest') { S.settings.rest = num(t.value); saveSoon(); }
});
document.addEventListener('change', e => { if (e.target.id === 'chartEx') { UI.chartEx = e.target.value; UI.metric = null; render(); } });
document.addEventListener('visibilitychange', () => { if (document.hidden && S) save(); else if (S) tick(); });

(async () => {
  S = loadLocal();
  if (!S) { const t = await idb.get(KEY); try { S = t ? JSON.parse(t) : null; } catch (e) { S = null; } }
  if (!S) S = seed(true);
  S.settings = {...seed(false).settings, ...S.settings};
  migrate(S);
  save(); render(false);
  setInterval(tick, 250);
  try { if (navigator.storage && navigator.storage.persist) navigator.storage.persist().then(ok => { const p = $('#persist'); if (p && ok) p.textContent += ' El navegador ha marcado el almacenamiento como persistente.'; }); } catch (e) {}
  if ('serviceWorker' in navigator && /^https?:$/.test(location.protocol)) navigator.serviceWorker.register('sw.js').catch(() => {});
})();
}
