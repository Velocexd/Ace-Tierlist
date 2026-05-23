// Shared data layer using localStorage
const DB = {
  get(key, def) {
    try { return JSON.parse(localStorage.getItem(key)) ?? def; } catch { return def; }
  },
  set(key, val) { localStorage.setItem(key, JSON.stringify(val)); },
};

const TIERS = ['HT1','LT1','HT2','LT2','HT3','LT3','HT4','LT4','HT5','LT5'];
const TIER_POINTS = { HT1:100,LT1:90,HT2:80,LT2:70,HT3:60,LT3:50,HT4:40,LT4:30,HT5:20,LT5:10 };
const TIER_COLORS = {
  HT1:'#FFD700',LT1:'#FFC107',
  HT2:'#FF6B35',LT2:'#FF8C42',
  HT3:'#9B59B6',LT3:'#A569BD',
  HT4:'#3498DB',LT4:'#5DADE2',
  HT5:'#27AE60',LT5:'#52BE80'
};

const MODES = [
  { id:'crystal', name:'Crystal', icon:'crystal' },
  { id:'uhc',     name:'UHC',     icon:'uhc' },
  { id:'diapot',  name:'DiaPot',  icon:'diapot' },
  { id:'nethpot', name:'NethPot', icon:'nethpot' },
  { id:'smp',     name:'SMP',     icon:'smp' },
  { id:'sword',   name:'Sword',   icon:'sword' },
  { id:'axe',     name:'Axe',     icon:'axe' },
  { id:'mace',    name:'Mace',    icon:'mace' },
];

function getPlayers() { return DB.get('ace_players', []); }
function savePlayers(p) { DB.set('ace_players', p); }
function getTesters() { return DB.get('ace_testers', []); }
function saveTesters(t) { DB.set('ace_testers', t); }
function getSettings() { return DB.get('ace_settings', { discordLink: 'https://discord.gg/acetiers', discordApplyChannel: 'https://discord.gg/acetiers' }); }
function saveSettings(s) { DB.set('ace_settings', s); }
function getAdmins() { return DB.get('ace_admins', [{ user: 'admin', pass: 'admin123', role: 'full' }]); }
function saveAdmins(a) { DB.set('ace_admins', a); }

function getSkinUrl(player) {
  if (player.skinUrl) return player.skinUrl;
  if (player.premium && player.ign) return `https://mc-heads.net/head/${player.ign}/64`;
  return `https://mc-heads.net/head/Steve/64`;
}

function calcPoints(player) {
  let pts = 0;
  MODES.forEach(m => { if (player.tiers?.[m.id]) pts += TIER_POINTS[player.tiers[m.id]] || 0; });
  return pts;
}
