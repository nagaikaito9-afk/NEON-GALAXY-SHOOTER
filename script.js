const ALL_SKILLS = [
    { id: 1, name: "バリア", desc: "1回無効化", cd: 600 }, { id: 2, name: "攻撃力2倍", desc: "10秒間", cd: 900, duration: 600 },
    { id: 3, name: "時間停止", desc: "5秒停止", cd: 1200, duration: 300 }, { id: 4, name: "回復", desc: "HP+1", cd: 1800 },
    { id: 5, name: "レーザー", desc: "3秒貫通", cd: 900, duration: 180 }, { id: 6, name: "速度UP", desc: "1.5倍(10秒)", cd: 600, duration: 600 },
    { id: 7, name: "連射", desc: "超連射(5秒)", cd: 900, duration: 300 }, { id: 8, name: "ボム", desc: "敵弾消去", cd: 600 },
    { id: 9, name: "マグネット", desc: "コイン回収", cd: 900, duration: 600 }, { id: 10, name: "無敵", desc: "3秒無敵", cd: 900, duration: 180 },
    { id: 11, name: "3WAY", desc: "3方向(10秒)", cd: 1200, duration: 600 }, { id: 12, name: "HP半減", desc: "全敵HP半減", cd: 1500 },
    { id: 13, name: "スロー", desc: "敵減速(10秒)", cd: 900, duration: 600 }, { id: 14, name: "ホーミング", desc: "追尾(5秒)", cd: 1200, duration: 300 },
    { id: 15, name: "シールド", desc: "体当たり(5秒)", cd: 900, duration: 300 }, { id: 16, name: "全回復", desc: "HP全快", cd: 3000 },
    { id: 17, name: "コイン2倍", desc: "クリア時2倍", cd: 1800 }, { id: 18, name: "巨大化", desc: "デカい(10秒)", cd: 1200, duration: 600 },
    { id: 19, name: "メテオ", desc: "全体ダメージ", cd: 1800 }, { id: 20, name: "覚醒", desc: "全MAX(10秒)", cd: 2400, duration: 600 }
];

const SHAPES = [ {id:1, name:'△ (初期)'}, {id:2, name:'□ スクエア'}, {id:3, name:'〇 サークル'}, {id:4, name:'⬠ ペンタゴン'}, {id:5, name:'⬡ ヘキサゴン'}, {id:6, name:'◇ ダイア'}, {id:7, name:'✈ ファイター'}, {id:8, name:'▼ ステルス'}, {id:9, name:'🚀 ロケット'}, {id:10, name:'⚔ スピア'}, {id:11, name:'🛡 シールド'}, {id:12, name:'🛸 ドローン'}, {id:13, name:'🗡 ブレード'}, {id:14, name:'🌟 スター'}, {id:15, name:'👑 LEGENDARY'} ];
const PATTERNS = [ {id:0, char:'無'}, {id:1, char:'★'}, {id:2, char:'♥'}, {id:3, char:'🌀'}, {id:4, char:'❌'}, {id:5, char:'⭕'}, {id:6, char:'▲'}, {id:7, char:'■'}, {id:8, char:'➕'}, {id:9, char:'●'}, {id:10, char:'◎'}, {id:11, char:'🎯'}, {id:12, char:'💀'}, {id:13, char:'👑'}, {id:14, char:'⚡'}, {id:15, char:'🔥'}, {id:16, char:'❄'}, {id:17, char:'🌙'}, {id:18, char:'☀'}, {id:19, char:'♦'}, {id:20, char:'♣'} ];

// ★初期化 (自動セーブ廃止)
let maxMain = 1, maxDungeon = 1, maxExtra = 0, maxExpert = 0, unlockedFinal = false, fCleared = false;
let coins = 0, lifeUpgrades = 0, atkUpgrades = 0;
let unSkins = ['solid|#0ff'], shopSkins = [], cSkin = 'solid|#0ff';
let unShapes = [1], cShape = 1, unPtns = [0], cPtn = 0;
let unSkills = [], eqSkills = [];
let volBGM = 0.3, volSE = 0.3, ctrlMode = 'auto';

const gachaColors = Array.from({length: 50}, (_, i) => `solid|hsl(${i * 360 / 50}, 100%, 50%)`);
const shopColors = Array.from({length: 20}, (_, i) => `grad|hsl(${i*360/20}, 100%, 50%)|hsl(${(i*360/20+60)%360}, 100%, 80%)`);

function cusAlert(msg) {
    const b = document.getElementById('custom-alert'); b.innerText = msg; b.style.display = 'block';
    setTimeout(() => { b.style.display = 'none'; }, 2500);
}

// セーブ・ロード
function generateSaveCode() {
    const d = { mM:maxMain, mD:maxDungeon, mEx:maxExtra, mExp:maxExpert, uF:unlockedFinal, fC:fCleared, c:coins, lU:lifeUpgrades, aU:atkUpgrades, sks:unSkins, sSks:shopSkins, cSk:cSkin, shps:unShapes, cShp:cShape, ptns:unPtns, cPtn:cPtn, uSk:unSkills, eSk:eqSkills, vB:volBGM, vS:volSE, cM:ctrlMode };
    const out = document.getElementById('save-code-out'); out.value = btoa(JSON.stringify(d)); out.select();
    try { document.execCommand('copy'); cusAlert("コードをコピーしました！"); } catch(e) { cusAlert("手動でコピーしてください"); }
}
function loadFromCode() {
    const code = document.getElementById('load-code-in').value.trim(); if(!code) return;
    try {
        const d = JSON.parse(atob(code));
        maxMain=d.mM||1; maxDungeon=d.mD||1; maxExtra=d.mEx||0; maxExpert=d.mExp||0; unlockedFinal=d.uF||false; fCleared=d.fC||false;
        coins=d.c||0; lifeUpgrades=d.lU||0; atkUpgrades=d.aU||0;
        unSkins=d.sks||['solid|#0ff']; shopSkins=d.sSks||[]; cSkin=d.cSk||'solid|#0ff';
        unShapes=d.shps||[1]; cShape=d.cShp||1; unPtns=d.ptns||[0]; cPtn=d.cPtn||0;
        unSkills=d.uSk||[]; eqSkills=d.eSk||[]; volBGM=d.vB??0.3; volSE=d.vS??0.3; ctrlMode=d.cM||'auto';
        applySettings(); updateTopInfo(); cusAlert("復元完了！"); changeScreen('screen-home');
    } catch(e) { cusAlert("無効なコードです"); }
}

function updateTopInfo() { document.getElementById('coin-val').innerText = coins; document.getElementById('top-info').style.display = 'block'; }

window.openSettings = function() {
    changeScreen('screen-settings');
    document.getElementById('vol-bgm').value = volBGM; document.getElementById('vol-se').value = volSE; document.getElementById('ctrl-mode').value = ctrlMode;
};
window.updateSettings = function() {
    volBGM = parseFloat(document.getElementById('vol-bgm').value); volSE = parseFloat(document.getElementById('vol-se').value); ctrlMode = document.getElementById('ctrl-mode').value; applySettings();
};

function changeScreen(screenId) {
    document.querySelectorAll('.screen').forEach(el => el.classList.remove('active'));
    if(screenId) document.getElementById(screenId).classList.add('active');
    document.getElementById('game-ui').style.display = (screenId === null) ? 'block' : 'none';
    const isMob = ctrlMode === 'mobile' || (ctrlMode === 'auto' && /Android|webOS|iPhone|iPad|iPod/i.test(navigator.userAgent));
    document.getElementById('mobile-controls').style.display = (screenId === null && isMob) ? 'block' : 'none';
    document.getElementById('top-info').style.display = (screenId !== 'screen-title' && screenId !== 'dialog-tutorial' && screenId !== null) ? 'block' : 'none';

    if (screenId && screenId !== 'screen-title' && screenId !== 'dialog-tutorial') bgm.play('home');
    else if (screenId === null) bgm.play('battle');
    else bgm.stop();
}

let audioCtx, masterSE, masterBGM;
function initAudio() { 
    if (!audioCtx) { audioCtx = new (window.AudioContext || window.webkitAudioContext)(); masterSE = audioCtx.createGain(); masterSE.connect(audioCtx.destination); masterBGM = audioCtx.createGain(); masterBGM.connect(audioCtx.destination); applySettings(); }
    if (audioCtx.state === 'suspended') audioCtx.resume(); 
}
function applySettings() { if(masterBGM) masterBGM.gain.value = volBGM; if(masterSE) masterSE.gain.value = volSE; }

// チュートリアル
function showTutorialConfirm() { initAudio(); changeScreen('dialog-tutorial'); }
function startTutorial() { startGame(0, 'tutorial'); }
function skipTutorial() { changeScreen('screen-home'); }

function playSFX(type) {
    if (!audioCtx) return; const osc = audioCtx.createOscillator(), gain = audioCtx.createGain(); osc.connect(gain); gain.connect(masterSE); const now = audioCtx.currentTime;
    if (type === 'shoot') { osc.type = 'square'; osc.frequency.setValueAtTime(880, now); osc.frequency.exponentialRampToValueAtTime(110, now + 0.1); gain.gain.setValueAtTime(0.05, now); gain.gain.exponentialRampToValueAtTime(0.01, now + 0.1); osc.start(now); osc.stop(now + 0.1); }
    else if (type === 'explosion') { osc.type = 'sawtooth'; osc.frequency.setValueAtTime(100, now); osc.frequency.exponentialRampToValueAtTime(10, now + 0.3); gain.gain.setValueAtTime(0.1, now); gain.gain.exponentialRampToValueAtTime(0.01, now + 0.3); osc.start(now); osc.stop(now + 0.3); }
    else if (type === 'hit') { osc.type = 'triangle'; osc.frequency.setValueAtTime(300, now); gain.gain.setValueAtTime(0.2, now); gain.gain.linearRampToValueAtTime(0.01, now + 0.1); osc.start(now); osc.stop(now + 0.1); }
    else if (type === 'coin') { osc.type = 'sine'; osc.frequency.setValueAtTime(1200, now); osc.frequency.setValueAtTime(1600, now + 0.05); gain.gain.setValueAtTime(0.1, now); gain.gain.linearRampToValueAtTime(0.01, now + 0.1); osc.start(now); osc.stop(now + 0.1); }
    else if (type === 'skill') { osc.type = 'sine'; osc.frequency.setValueAtTime(800, now); osc.frequency.linearRampToValueAtTime(1200, now + 0.2); gain.gain.setValueAtTime(0.2, now); gain.gain.linearRampToValueAtTime(0.01, now + 0.3); osc.start(now); osc.stop(now + 0.3); }
}

const bgm = {
    timer: null, step: 0, isPlaying: false, currentType: '',
    notesHome: [ [261.6, 0.3], [329.6, 0.3], [392.0, 0.3], [523.3, 0.6] ], notesBattle: [ [110.0, 0.15], [110.0, 0.15], [130.8, 0.15], [146.8, 0.15] ],
    play: function(type) { if(this.currentType === type && this.isPlaying) return; this.stop(); this.isPlaying = true; this.currentType = type; this.step = 0; this.tick(); },
    tick: function() { if(!this.isPlaying || !audioCtx) return; masterBGM.gain.value = volBGM; const nA = this.currentType === 'home' ? this.notesHome : this.notesBattle; const note = nA[this.step % nA.length]; const osc = audioCtx.createOscillator(), gain = audioCtx.createGain(); osc.type = this.currentType === 'home' ? 'sine' : 'sawtooth'; osc.frequency.value = note[0]; osc.connect(gain); gain.connect(masterBGM); const now = audioCtx.currentTime; gain.gain.setValueAtTime(0.05, now); gain.gain.exponentialRampToValueAtTime(0.001, now + note[1]); osc.start(now); osc.stop(now + note[1]); this.step++; this.timer = setTimeout(() => this.tick(), note[1] * 1000); },
    stop: function() { this.isPlaying = false; clearTimeout(this.timer); this.currentType = ''; }
};

function openShop() { changeScreen('screen-shop'); document.getElementById('shop-life-stock').innerText = (2 - lifeUpgrades); document.getElementById('shop-atk-stock').innerText = (3 - atkUpgrades); }
function buyUpgrade(type) {
    if(type === 'life') { if(lifeUpgrades >= 2) return cusAlert("最大強化済み！"); if(coins < 500) return cusAlert("コイン不足"); coins -= 500; lifeUpgrades++; playSFX('coin'); cusAlert("ライフ +1 !"); } 
    else { if(atkUpgrades >= 3) return cusAlert("最大強化済み！"); if(coins < 1000) return cusAlert("コイン不足"); coins -= 1000; atkUpgrades++; playSFX('coin'); cusAlert("攻撃力アップ!"); }
    updateTopInfo(); openShop();
}
function buyShopSkin() {
    const avail = shopColors.filter(c => !unSkins.includes(c));
    if(avail.length === 0) return cusAlert("コンプリート済！"); if(coins < 300) return cusAlert("コイン不足");
    coins -= 300; const n = avail[Math.floor(Math.random() * avail.length)]; shopSkins.push(n); unSkins.push(n); cSkin = n; updateTopInfo(); playSFX('shoot'); cusAlert("限定スキンGET!");
}

function rollGacha(type) {
    let cost = type==='color'?100: type==='shape'?300: type==='pattern'?200: 500;
    if(coins < cost) return cusAlert("コイン不足！"); coins -= cost; playSFX('hit'); updateTopInfo();
    
    let count = 0; const resEl = document.getElementById('gacha-result'); resEl.style.color = '#fff';
    const int = setInterval(() => {
        if(type==='color') { resEl.innerText = '🎨'; } else if(type==='shape') { resEl.innerText = '🔺'; } else if(type==='pattern') { resEl.innerText = '★'; } else { resEl.innerText = '✨'; }
        if(++count > 15) { 
            clearInterval(int); playSFX('shoot'); 
            if(type==='color') {
                const rc = gachaColors[Math.floor(Math.random() * gachaColors.length)];
                if(!unSkins.includes(rc)) unSkins.push(rc); cSkin = rc; resEl.innerHTML = `<span style="color:${rc.split('|')[1]}">色 GET!</span>`;
            } else if(type==='shape') {
                let id = (Math.random() < 0.001) ? 15 : Math.floor(Math.random() * 14) + 1;
                if(!unShapes.includes(id)) unShapes.push(id); cShape = id; resEl.innerHTML = `<span style="color:#f1c40f">${SHAPES.find(s=>s.id===id).name} GET!</span>`;
            } else if(type==='pattern') {
                let id = Math.floor(Math.random() * 20) + 1;
                if(!unPtns.includes(id)) unPtns.push(id); cPtn = id; resEl.innerHTML = `<span style="color:#e67e22">${PATTERNS.find(p=>p.id===id).char} GET!</span>`;
            } else {
                let rs; if (Math.random() < 1/5000) rs = ALL_SKILLS.find(s=>s.id===5); else { let oth = ALL_SKILLS.filter(s=>s.id!==5); rs = oth[Math.floor(Math.random()*oth.length)]; }
                if(!unSkills.includes(rs.id)) { unSkills.push(rs.id); resEl.innerHTML = `<span style="color:#1abc9c">${rs.name} GET!</span>`; } else { resEl.innerText = `${rs.name}(被り) +100C`; coins+=100; updateTopInfo();}
            }
        }
    }, 50);
}

function openEquip() {
    changeScreen('screen-equip');
    const clist = document.getElementById('color-list'); clist.innerHTML = '';
    unSkins.forEach(sk => {
        const b = document.createElement('div'); b.className = 'eq-box ' + (cSkin === sk ? 'eq-active' : '');
        b.style.background = sk.startsWith('solid') ? sk.split('|')[1] : `linear-gradient(135deg, ${sk.split('|')[1]}, ${sk.split('|')[2]})`;
        b.innerHTML = sk.startsWith('grad') ? '★' : ''; if(sk==='rainbow') { b.style.background = 'linear-gradient(90deg,red,orange,yellow,green,blue,indigo,violet)'; b.innerHTML='🌈'; }
        b.onclick = () => { cSkin = sk; openEquip(); playSFX('shoot'); }; clist.appendChild(b);
    });
    const shlist = document.getElementById('shape-list'); shlist.innerHTML = '';
    unShapes.forEach(id => {
        const b = document.createElement('div'); b.className = 'eq-box ' + (cShape === id ? 'eq-active' : '');
        b.innerText = SHAPES.find(s=>s.id===id).name.split(' ')[0];
        b.onclick = () => { cShape = id; openEquip(); playSFX('shoot'); }; shlist.appendChild(b);
    });
    const ptlist = document.getElementById('pattern-list'); ptlist.innerHTML = '';
    unPtns.forEach(id => {
        const b = document.createElement('div'); b.className = 'eq-box ' + (cPtn === id ? 'eq-active' : '');
        b.innerText = PATTERNS.find(p=>p.id===id).char;
        b.onclick = () => { cPtn = id; openEquip(); playSFX('shoot'); }; ptlist.appendChild(b);
    });
    const skList = document.getElementById('skill-list'); skList.innerHTML = '';
    ALL_SKILLS.forEach(sk => {
        if(!unSkills.includes(sk.id)) return;
        const div = document.createElement('div'); const isEq = eqSkills.includes(sk.id);
        div.className = 'skill-item ' + (isEq ? 'equipped' : ''); div.innerHTML = `<strong>${sk.name}</strong><br><span style="color:#aaa;">${sk.desc}</span>`;
        div.onclick = () => { if(isEq) eqSkills = eqSkills.filter(i => i !== sk.id); else if(eqSkills.length < 3) eqSkills.push(sk.id); else cusAlert("装備は3つまで！"); openEquip(); playSFX('shoot'); }; skList.appendChild(div);
    });
}

function openMap(type) {
    changeScreen('screen-map'); 
    let title = "🗺️ MAP";
    if (type === 'main') title = "🗺️ MAIN MAP";
    else if (type === 'dungeon') title = "💀 DUNGEON";
    else if (type === 'extra') title = "🌟 EXTRA MAP";
    else if (type === 'expert') title = "🔥 EXPERT MAP";
    document.getElementById('map-title').innerText = title;
    
    const grid = document.getElementById('map-grid'); grid.innerHTML = '';
    let mStage = type==='main'? maxMain: type==='dungeon'? maxDungeon: type==='extra'? maxExtra: maxExpert;
    let color = type==='main'? '#f0f': type==='dungeon'? '#9b59b6': type==='extra'? '#3498db': '#c0392b';
    for(let i=1; i<=50; i++) {
        const btn = document.createElement('button'); btn.className = 'stage-btn'; btn.innerText = `${i}`;
        if(i <= mStage) { btn.disabled = false; btn.style.backgroundColor = color; btn.onclick = () => startGame(i, type); } else { btn.disabled = true; btn.style.backgroundColor = '#333'; }
        grid.appendChild(btn);
    }

    // エクストラステージ等をマップの一番下に表示
    const exCont = document.getElementById('map-extra-container'); exCont.innerHTML = '';
    if(type === 'main' && maxExtra > 0) {
        exCont.innerHTML = `<button onclick="openMap('extra')" style="background: #3498db; flex:1; margin:0; padding:10px;">🌟 EXTRA MAP へ</button>`;
    } else if(type === 'dungeon' && maxExpert > 0) {
        exCont.innerHTML = `<button onclick="openMap('expert')" style="background: #c0392b; flex:1; margin:0; padding:10px;">🔥 EXPERT MAP へ</button>`;
    } else if(type === 'extra' && unlockedFinal) {
        exCont.innerHTML = `<button onclick="startGame(1, 'final')" style="background: #f1c40f; flex:1; margin:0; padding:10px;">👑 FINAL STAGE に挑む</button>`;
    }
}

let joyActive = false, jX = 0, jY = 0;
const zone = document.getElementById('joystick-zone'), knob = document.getElementById('joystick-knob');
zone.addEventListener('touchstart', e => { joyActive = true; handleJoyMove(e); }); zone.addEventListener('touchmove', handleJoyMove); zone.addEventListener('touchend', e => { joyActive = false; jX = 0; jY = 0; knob.style.transform = `translate(0px, 0px)`; });
function handleJoyMove(e) {
    if(!joyActive) return; e.preventDefault(); const rect = zone.getBoundingClientRect(); const t = e.touches[0];
    let dx = t.clientX - rect.left - 60, dy = t.clientY - rect.top - 60; const dist = Math.sqrt(dx*dx + dy*dy);
    if(dist > 60) { dx = dx * 60 / dist; dy = dy * 60 / dist; } knob.style.transform = `translate(${dx}px, ${dy}px)`; jX = dx / 60; jY = dy / 60;
}

const canvas = document.getElementById('gameCanvas'); const ctx = canvas.getContext('2d');
let player, bullets, enemies, particles, stars, boss, drops;
let score = 0, frameCount = 0, kills = 0, earnedCoins = 0, currentMode = 'main', stageConf = null;
let animId = null, isPlaying = false, isBossAppeared = false;
let buffs = { barrier: false, atkX: 1, timeStop: 0, laser: 0, speedX: 1, rapid: 0, coinX: 1, big: 0, autoAim: 0 };
let skillCooldowns = [0,0,0];

const keys = { ArrowUp: false, ArrowDown: false, ArrowLeft: false, ArrowRight: false, w: false, s: false, a: false, d: false, " ": false };
window.addEventListener('keydown', e => { if(keys.hasOwnProperty(e.key)) keys[e.key] = true; if(e.key===" ") e.preventDefault(); if(e.key==="1") useSkill(0); if(e.key==="2") useSkill(1); if(e.key==="3") useSkill(2); });
window.addEventListener('keyup', e => { if(keys.hasOwnProperty(e.key)) keys[e.key] = false; });

function returnToHome() { isPlaying = false; document.getElementById('tutorial-inst').style.display = 'none'; changeScreen('screen-home'); }

class Star { constructor() { this.x = Math.random()*canvas.width; this.y = Math.random()*canvas.height; this.speed = Math.random()*2+1; } update() { this.y += this.speed; if(this.y > canvas.height) { this.y = 0; this.x = Math.random()*canvas.width; } } draw() { ctx.fillStyle = 'rgba(255,255,255,0.6)'; ctx.fillRect(this.x, this.y, 2, 2); } }

class Player {
    constructor() { this.w = 30; this.h = 40; this.x = canvas.width/2 - this.w/2; this.y = canvas.height - 150; this.baseSpeed = (cShape === 15) ? 7.5 : 5; this.hp = 3 + lifeUpgrades; this.cooldown = 0; this.invincible = 0; }
    update() {
        if(currentMode === 'tutorial' && kills >= 3) return; // チュートリアル終了後動かなくする
        let spd = this.baseSpeed * buffs.speedX;
        if((keys.ArrowLeft || keys.a) && this.x > 0) this.x -= spd; if((keys.ArrowRight || keys.d) && this.x+this.w < canvas.width) this.x += spd;
        if((keys.ArrowUp || keys.w) && this.y > 0) this.y -= spd; if((keys.ArrowDown || keys.s) && this.y+this.h < canvas.height) this.y += spd;
        if(joyActive) { this.x += jX * spd; this.y += jY * spd; this.x = Math.max(0, Math.min(canvas.width - this.w, this.x)); this.y = Math.max(0, Math.min(canvas.height - this.h, this.y)); }

        if(this.cooldown > 0) this.cooldown--;
        const isMob = ctrlMode === 'mobile' || (ctrlMode === 'auto' && /Android|webOS|iPhone|iPad|iPod/i.test(navigator.userAgent));
        if((keys[" "] || isMob) && this.cooldown <= 0) {
            let dmg = 1 + atkUpgrades; dmg *= buffs.atkX; let cw = buffs.big > 0 ? 10 : 4; 
            if(buffs.laser > 0) { bullets.push(new Bullet(this.x + this.w/2 - 5, this.y-canvas.height, 0, 0, '#0ff', false, dmg*0.5, 10, canvas.height, true)); }
            else if(buffs.autoAim > 0) { bullets.push(new Bullet(this.x + this.w/2 - cw/2, this.y, 0, -12, '#0ff', false, dmg, cw)); bullets.push(new Bullet(this.x + this.w/2 - cw/2, this.y, -3, -11, '#0ff', false, dmg, cw)); bullets.push(new Bullet(this.x + this.w/2 - cw/2, this.y, 3, -11, '#0ff', false, dmg, cw)); }
            else { bullets.push(new Bullet(this.x + this.w/2 - cw/2, this.y, 0, -12, '#0ff', false, dmg, cw)); }
            playSFX('shoot'); this.cooldown = buffs.rapid > 0 ? 3 : 8;
        }
        if(this.invincible > 0) this.invincible--;
    }
    draw() {
        if(this.invincible > 0 && Math.floor(frameCount / 5) % 2 === 0) return;
        let w = this.w * (buffs.big > 0 ? 2 : 1), h = this.h * (buffs.big > 0 ? 2 : 1);
        let ox = buffs.big > 0 ? this.x - this.w/2 : this.x, oy = buffs.big > 0 ? this.y - this.h/2 : this.y;
        
        if(cSkin === 'rainbow') {
            const grad = ctx.createLinearGradient(ox, oy, ox+w, oy+h);
            const cols = ['red','orange','yellow','green','blue','indigo','violet'];
            cols.forEach((c, i) => grad.addColorStop(i/(cols.length-1), c)); ctx.fillStyle = grad;
        } else {
            const pts = cSkin.split('|');
            if(pts[0] === 'solid') { ctx.fillStyle = pts[1]; } else { const grad = ctx.createLinearGradient(ox, oy, ox+w, oy+h); grad.addColorStop(0, pts[1]); grad.addColorStop(1, pts[2]); ctx.fillStyle = grad; }
        }
        
        ctx.shadowBlur = 10; ctx.shadowColor = ctx.fillStyle; ctx.beginPath();
        if(cShape===2) { ctx.rect(ox, oy, w, h); } else if(cShape===3) { ctx.arc(ox+w/2, oy+h/2, w/2, 0, Math.PI*2); } else if(cShape===15) { ctx.moveTo(ox+w/2, oy-10); ctx.lineTo(ox+w+10, oy+h); ctx.lineTo(ox+w/2, oy+h-15); ctx.lineTo(ox-10, oy+h); } else { ctx.moveTo(ox+w/2, oy); ctx.lineTo(ox+w, oy+h); ctx.lineTo(ox, oy+h); }
        ctx.fill(); ctx.shadowBlur = 0;

        if(cPtn > 0) { ctx.fillStyle = '#fff'; ctx.font = `bold ${w*0.5}px sans-serif`; ctx.textAlign = 'center'; ctx.textBaseline = 'middle'; ctx.fillText(PATTERNS.find(p=>p.id===cPtn).char, ox+w/2, oy+h/2 + (cShape===1?h/4:0)); }
        if(buffs.barrier) { ctx.beginPath(); ctx.arc(ox+w/2, oy+h/2, w, 0, Math.PI*2); ctx.strokeStyle = '#0ff'; ctx.lineWidth = 2; ctx.stroke(); }
    }
    hit() {
        if(this.invincible > 0) return; 
        if(buffs.barrier) { buffs.barrier = false; this.invincible = 30; playSFX('explosion'); showStatus("BARRIER BROKEN!"); return; }
        this.hp--; playSFX('explosion'); document.getElementById('life-val').innerText = '♥'.repeat(this.hp);
        if(this.hp <= 0) endGame(false); else this.invincible = 60;
    }
}

class Bullet { constructor(x, y, sx, sy, color, isEnemy=false, dmg=1, w=4, h=15, pierce=false, bounce=false) { this.x=x; this.y=y; this.w=w; this.h=h; this.sx=sx; this.sy=sy; this.color=color; this.isEnemy=isEnemy; this.dmg=dmg; this.pierce=pierce; this.bounce=bounce; this.del=false; } update() { if(buffs.timeStop > 0 && this.isEnemy) return; this.x += this.sx; this.y += this.sy; if(this.bounce) { if(this.x <= 0 || this.x+this.w >= canvas.width) this.sx *= -1; } if(this.y < -this.h || this.y > canvas.height) this.del = true; } draw() { ctx.fillStyle = this.color; ctx.fillRect(this.x, this.y, this.w, this.h); } }

class Enemy {
    constructor(stage, mode) {
        this.w = 40; this.h = 25; this.x = Math.random()*(canvas.width-this.w); this.y = -this.h;
        this.type = mode === 'tutorial' ? 0 : Math.floor(Math.random() * Math.min(5, 1 + Math.floor(stage/5)));
        
        let spd = mode === 'tutorial' ? 0 : Math.random() * 2 + 1 + (stage*0.05); 
        if(mode==='dungeon') spd += 1; if(mode==='final') spd += 3; 
        
        let hpt = mode === 'tutorial' ? 1 : stageConf.enemyHpBase + (this.type === 2 ? 3 : 0); 
        if(mode==='dungeon') hpt += 2; if(mode==='expert') hpt *= 3; if(mode==='final') hpt *= 10; 

        this.speed = spd; this.hp = hpt; this.maxHp = this.hp;
        const colors = ['#fff', '#ff0', '#f00', '#0f0', '#f0f']; this.color = colors[this.type];
        this.time = Math.random() * 100; this.del = false; this.shootTimer = 100;
    }
    update() {
        if(buffs.timeStop > 0 || currentMode === 'tutorial') return; 
        this.time++; let spd = this.speed * (this.type === 2 ? 0.6 : 1); if(buffs.slow > 0) spd *= 0.5; this.y += spd;
        if(this.type === 1) this.x += Math.sin(this.time * 0.05) * 3; else if (this.type === 4) { this.x += Math.sin(this.time * 0.2) * 5; this.y += spd * 0.5; }
        if(this.type === 3 && --this.shootTimer <= 0) { bullets.push(new Bullet(this.x + this.w/2, this.y + this.h, 0, 5, '#f00', true)); this.shootTimer = 100; }
        if(this.y > canvas.height) this.del = true;
    }
    draw() { ctx.fillStyle=this.color; ctx.beginPath(); ctx.ellipse(this.x+this.w/2, this.y+this.h/2, this.w/2, this.h/3, 0, 0, Math.PI*2); ctx.fill(); ctx.fillStyle='#111'; ctx.beginPath(); ctx.arc(this.x+this.w/2, this.y+this.h/3, this.w/4, 0, Math.PI*2); ctx.fill(); if(this.maxHp > 1 && this.hp < this.maxHp) { ctx.fillStyle='#f00'; ctx.fillRect(this.x, this.y-5, this.w, 4); ctx.fillStyle='#0f0'; ctx.fillRect(this.x, this.y-5, this.w * (this.hp/this.maxHp), 4); } }
}

class Boss {
    constructor(hp, mode) {
        this.w = 120; this.h = 60; this.x = canvas.width/2 - this.w/2; this.y = -this.h;
        this.hp = hp; if(mode==='expert') this.hp *= 3; if(mode==='final') this.hp *= 10; this.maxHp = this.hp;
        this.speedX = (mode==='expert') ? 6 : (mode==='final') ? 8 : 2; this.del = false; this.state = 'move'; this.stateTimer = 100; this.mode = mode;
        document.getElementById('boss-hp-container').style.display = 'block'; this.updateHpBar();
    }
    update() {
        if(buffs.timeStop > 0) return; if(this.y < 50) { this.y += 2; return; }
        this.stateTimer--; 
        if(this.stateTimer <= 0) { const states = ['move', 'big_shot', 'bounce_shot', 'summon', 'bullet_hell']; this.state = states[Math.floor(Math.random() * states.length)]; this.stateTimer = this.mode === 'final' ? 80 : 150 + Math.random() * 100; }
        this.x += this.speedX; if(this.x <= 0 || this.x + this.w >= canvas.width) this.speedX *= -1;
        let rate = this.mode === 'final' ? 2 : 1; 
        if(this.state === 'move') { if(frameCount % Math.max(5, Math.floor(40/rate)) === 0) { bullets.push(new Bullet(this.x+this.w/4, this.y+this.h, 0, 6*rate, '#f00', true)); bullets.push(new Bullet(this.x+this.w*0.75, this.y+this.h, 0, 6*rate, '#f00', true)); playSFX('shoot'); } }
        else if(this.state === 'big_shot') { if(frameCount % Math.max(10, Math.floor(80/rate)) === 0) { bullets.push(new Bullet(this.x+this.w/2-10, this.y+this.h, 0, 4*rate, '#ff0', true, 2*rate, 20, 20)); playSFX('explosion'); } }
        else if(this.state === 'bounce_shot') { if(frameCount % Math.max(10, Math.floor(60/rate)) === 0) { bullets.push(new Bullet(this.x+this.w/2, this.y+this.h, 4*rate, 4*rate, '#f0f', true, 1, 10, 10, false, true)); bullets.push(new Bullet(this.x+this.w/2, this.y+this.h, -4*rate, 4*rate, '#f0f', true, 1, 10, 10, false, true)); playSFX('shoot'); } }
        else if(this.state === 'summon') { if(frameCount % Math.max(20, Math.floor(100/rate)) === 0) { let minion = new Enemy(stageConf.id, currentMode); minion.x = this.x + this.w/2; minion.y = this.y + this.h; enemies.push(minion); playSFX('hit'); } }
        else if(this.state === 'bullet_hell') { if(frameCount % 10 === 0) { for(let i=-2; i<=2; i++) { bullets.push(new Bullet(this.x+this.w/2, this.y+this.h, i*3, 5, '#0ff', true)); } playSFX('shoot'); } }
    }
    draw() { ctx.fillStyle = this.state==='big_shot'?'#e74c3c': this.state==='summon'?'#2ecc71': '#800080'; ctx.beginPath(); ctx.ellipse(this.x+this.w/2, this.y+this.h/2, this.w/2, this.h/3, 0, 0, Math.PI*2); ctx.fill(); ctx.fillStyle = '#0ff'; ctx.beginPath(); ctx.arc(this.x+this.w/2, this.y+this.h/3, this.w/4, 0, Math.PI*2); ctx.fill(); }
    hit(dmg=1) { this.hp-=dmg; playSFX('hit'); this.updateHpBar(); if(this.hp <= 0) { this.del = true; createExplosion(this.x+this.w/2, this.y+this.h/2, '#800080', 50); endGame(true); } }
    updateHpBar() { document.getElementById('boss-hp-fill').style.width = `${Math.max(0, (this.hp / this.maxHp) * 100)}%`; }
}

class Drop { constructor(x, y) { this.x = x; this.y = y; this.size = 6; this.del = false; } update() { if(buffs.magnet) { const dx = (player.x+player.w/2) - this.x, dy = (player.y+player.h/2) - this.y; const dist = Math.sqrt(dx*dx + dy*dy); this.x += (dx/dist)*8; this.y += (dy/dist)*8; } else { this.y += 3; } if(this.y > canvas.height) this.del = true; } draw() { ctx.fillStyle = '#ff0'; ctx.beginPath(); ctx.arc(this.x, this.y, this.size, 0, Math.PI*2); ctx.fill(); } }
class Particle { constructor(x, y, color) { this.x = x; this.y = y; this.size = Math.random()*3+2; this.sx = Math.random()*6-3; this.sy = Math.random()*6-3; this.color = color; this.life = 1.0; this.del = false; } update() { this.x+=this.sx; this.y+=this.sy; this.life-=0.03; if(this.life<=0) this.del=true; } draw() { ctx.fillStyle = this.color; ctx.globalAlpha = Math.max(0, this.life); ctx.beginPath(); ctx.arc(this.x, this.y, this.size, 0, Math.PI*2); ctx.fill(); ctx.globalAlpha = 1; } }

function checkHit(a, b) { return a.x < b.x+(b.w||b.size*2) && a.x+(a.w||a.size*2) > b.x && a.y < b.y+(b.h||b.size*2) && a.y+(a.h||a.size*2) > b.y; }
function createExplosion(x, y, color, amount=15) { playSFX('explosion'); for(let i=0; i<amount; i++) particles.push(new Particle(x, y, color)); }

function useSkill(slotIdx) {
    const sId = eqSkills[slotIdx]; if(!sId) return; if(skillCooldowns[slotIdx] > 0) return; 
    const sDef = ALL_SKILLS.find(s => s.id === sId); if(!sDef) return; skillCooldowns[slotIdx] = sDef.cd; playSFX('skill'); showStatus(sDef.name + " 発動！");
    switch(sId) {
        case 1: buffs.barrier = true; break; case 2: buffs.atkX = 2; setTimeout(()=>{buffs.atkX=1;}, sDef.duration*16); break; case 3: buffs.timeStop = sDef.duration; break; case 4: player.hp = Math.min(3+lifeUpgrades, player.hp+1); document.getElementById('life-val').innerText = '♥'.repeat(player.hp); break; case 5: buffs.laser = sDef.duration; break; case 6: buffs.speedX = 1.5; setTimeout(()=>{buffs.speedX=1;}, sDef.duration*16); break; case 7: buffs.rapid = sDef.duration; break; case 8: bullets = bullets.filter(b => !b.isEnemy); break; case 9: buffs.magnet = sDef.duration; setTimeout(()=>{buffs.magnet=0;}, sDef.duration*16); break; case 10: player.invincible = sDef.duration; break; case 11: buffs.autoAim = sDef.duration; break; case 12: enemies.forEach(e => e.hp = Math.ceil(e.hp/2)); if(boss){boss.hp=Math.ceil(boss.hp/2); boss.updateHpBar();} break; case 13: buffs.slow = sDef.duration; break; case 14: buffs.autoAim = sDef.duration; break; case 15: buffs.barrier = true; break; case 16: player.hp = 3+lifeUpgrades; document.getElementById('life-val').innerText = '♥'.repeat(player.hp); break; case 17: buffs.coinX = 2; break; case 18: buffs.big = sDef.duration; break; case 19: enemies.forEach(e => {e.hp-=10; if(e.hp<=0){e.del=true; createExplosion(e.x, e.y, e.color);}}); if(boss)boss.hit(10); break; case 20: buffs.atkX=3; buffs.speedX=2; buffs.rapid=sDef.duration; player.invincible=sDef.duration; setTimeout(()=>{buffs.atkX=1; buffs.speedX=1;}, sDef.duration*16); break;
    }
}
function showStatus(text) { const el = document.getElementById('status-effect'); el.innerText = text; el.style.opacity = 1; setTimeout(() => { el.style.opacity = 0; }, 1500); }
function updateSkillUI() {
    for(let i=0; i<3; i++) {
        const btn = document.getElementById(`sbtn-${i}`); const cdOverlay = document.getElementById(`scd-${i}`); const sId = eqSkills[i];
        if(!sId) { btn.style.display = 'none'; continue; } btn.style.display = 'flex'; const sDef = ALL_SKILLS.find(s=>s.id===sId); btn.innerText = sDef.name.substring(0,2); btn.appendChild(cdOverlay); 
        if(skillCooldowns[i] > 0) { skillCooldowns[i]--; cdOverlay.style.display = 'block'; cdOverlay.style.height = `${(skillCooldowns[i] / sDef.cd) * 100}%`; } else { cdOverlay.style.display = 'none'; }
    }
    if(buffs.timeStop > 0) buffs.timeStop--; if(buffs.laser > 0) buffs.laser--; if(buffs.rapid > 0) buffs.rapid--; if(buffs.slow > 0) buffs.slow--; if(buffs.big > 0) buffs.big--; if(buffs.autoAim > 0) buffs.autoAim--;
}

function startGame(stageId, mode) {
    if(animId) cancelAnimationFrame(animId); changeScreen(null); currentMode = mode;
    let diff = mode==='extra' ? 1.5 : mode==='final' ? 10 : 1;
    stageConf = { id: stageId, killsToBoss: mode==='tutorial'?3:(10 + Math.floor(stageId*1.5)), enemyHpBase: 1 + Math.floor(stageId/5)*diff, bossHp: (30 + (stageId*10))*diff, spawnRate: mode==='tutorial'?9999:Math.max(mode==='final'?5:10, 60 - Math.floor(stageId/2)) };
    
    player = new Player(); bullets = []; enemies = []; particles = []; boss = null; drops = [];
    score = 0; kills = 0; earnedCoins = 0; frameCount = 0; isPlaying = true; isBossAppeared = false;
    buffs = { barrier: false, atkX: 1, timeStop: 0, laser: 0, speedX: 1, rapid: 0, coinX: 1, big: 0, autoAim: 0 }; skillCooldowns = [0,0,0];
    document.getElementById('score-val').innerText = score; document.getElementById('life-val').innerText = '♥'.repeat(player.hp); document.getElementById('boss-hp-container').style.display = 'none';
    stars = []; for(let i=0; i<100; i++) stars.push(new Star());
    for(let i=0; i<3; i++) { const btn = document.getElementById(`sbtn-${i}`); const sId = eqSkills[i]; if(sId) btn.innerText = ALL_SKILLS.find(s=>s.id===sId).name.substring(0,2); btn.innerHTML += `<div class="skill-cooldown" id="scd-${i}"></div>`; }

    const tInst = document.getElementById('tutorial-inst');
    if(mode === 'tutorial') {
        let e1 = new Enemy(1, 'tutorial'); e1.x = 100; e1.y = 200; enemies.push(e1);
        let e2 = new Enemy(1, 'tutorial'); e2.x = 220; e2.y = 150; enemies.push(e2);
        let e3 = new Enemy(1, 'tutorial'); e3.x = 340; e3.y = 200; enemies.push(e3);
        
        const isMob = ctrlMode === 'mobile' || (ctrlMode === 'auto' && /Android|webOS|iPhone|iPad|iPod/i.test(navigator.userAgent));
        if(isMob) tInst.innerHTML = "【操作方法】<br>左下のパッドで移動<br>（射撃は自動）<br>的(敵)を3つ破壊してください";
        else tInst.innerHTML = "【操作方法】<br>矢印キー または W,A,S,D で移動<br>スペースキー で射撃<br>1, 2, 3 キー でスキル発動<br>的(敵)を3つ破壊してください";
        tInst.style.display = 'block';
    } else {
        tInst.style.display = 'none';
    }
    gameLoop();
}

function endGame(isClear) {
    document.getElementById('tutorial-inst').style.display = 'none';
    isPlaying = false; document.getElementById('boss-hp-container').style.display = 'none'; const resTitle = document.getElementById('result-title'); let bonus = 0;
    
    if(currentMode === 'tutorial') {
        cusAlert("チュートリアルクリア！"); return changeScreen('screen-home');
    }
    
    if(isClear) {
        if(currentMode === 'final') bonus = 10000;
        else if(currentMode === 'expert') bonus = stageConf.id * 50;
        else bonus = stageConf.id * (currentMode === 'dungeon' ? 30 : 10);
        
        resTitle.innerHTML = `<span style="color:#0f0;">CLEAR!</span>`;
        if(currentMode === 'main') {
            if(stageConf.id === maxMain && maxMain < 50) maxMain++;
            if(stageConf.id === 50 && maxExtra === 0) { maxExtra = 1; setTimeout(()=>cusAlert("エクストラステージ解放！\n限定スキン虹色GET!"), 1000); if(!unSkins.includes('rainbow')) unSkins.push('rainbow'); }
        } else if(currentMode === 'dungeon') {
            if(stageConf.id === maxDungeon && maxDungeon < 50) maxDungeon++;
            if(stageConf.id === 50 && maxExpert === 0) { maxExpert = 1; setTimeout(()=>cusAlert("エキスパートステージ解放！"), 1000); }
        } else if(currentMode === 'extra') {
            if(stageConf.id === maxExtra && maxExtra < 50) maxExtra++;
            if(stageConf.id === 50 && !unlockedFinal) { unlockedFinal = true; setTimeout(()=>cusAlert("ファイナルステージ解放！"), 1000); }
        } else if(currentMode === 'expert') {
            if(stageConf.id === maxExpert && maxExpert < 50) maxExpert++;
        } else if(currentMode === 'final') {
            if(!fCleared) { fCleared = true; setTimeout(()=>cusAlert("全クリおめでとう！！\nレジェンド形 GET!"), 1000); if(!unShapes.includes(15)) unShapes.push(15); }
        }
    } else { resTitle.innerHTML = `<span style="color:#f00;">GAME OVER</span>`; }
    
    earnedCoins *= buffs.coinX; coins += (earnedCoins + bonus); updateTopInfo(); 
    document.getElementById('result-coins').innerText = `敵ドロップ: ${earnedCoins} コイン`; document.getElementById('result-bonus').innerText = `クリア報酬: ${bonus} コイン`;
    setTimeout(() => { changeScreen('screen-result'); }, 1500);
}

function gameLoop() {
    if(!isPlaying) return; ctx.clearRect(0,0,canvas.width,canvas.height); frameCount++;
    stars.forEach(s => { s.update(); s.draw(); }); player.update(); player.draw(); updateSkillUI();

    if(currentMode !== 'tutorial' && !isBossAppeared && frameCount % stageConf.spawnRate === 0) enemies.push(new Enemy(stageConf.id, currentMode));
    if(currentMode !== 'tutorial' && !isBossAppeared && kills >= stageConf.killsToBoss) { isBossAppeared = true; enemies = []; boss = new Boss(stageConf.bossHp, currentMode); }

    if(currentMode === 'tutorial' && kills >= 3) { endGame(true); }

    if(boss) { boss.update(); boss.draw(); if(checkHit(player, boss)) player.hit(); }

    bullets.forEach(b => {
        b.update(); b.draw();
        if(b.isEnemy && checkHit(b, player)) { b.del = true; player.hit(); }
        if(!b.isEnemy && boss && checkHit(b, boss)) { if(!b.pierce) b.del = true; boss.hit(b.dmg); }
    });

    enemies.forEach(e => {
        e.update(); e.draw();
        if(checkHit(player, e)) { player.hit(); e.del = true; createExplosion(e.x+e.w/2, e.y+e.h/2, e.color); }
        bullets.forEach(b => {
            if(!b.isEnemy && !b.del && !e.del && checkHit(b, e)) {
                if(!b.pierce) b.del = true; e.hp-=b.dmg; playSFX('hit');
                if(e.hp <= 0) { e.del = true; kills++; score += 100; document.getElementById('score-val').innerText = score; createExplosion(e.x+e.w/2, e.y+e.h/2, e.color); if(currentMode !== 'tutorial' && Math.random() < (currentMode === 'dungeon' ? 0.6 : 0.2)) drops.push(new Drop(e.x+e.w/2, e.y+e.h/2)); }
            }
        });
    });

    drops.forEach(d => { d.update(); d.draw(); if(checkHit(player, {x: d.x-d.size, y: d.y-d.size, w: d.size*2, h: d.size*2})) { d.del = true; earnedCoins += 10; playSFX('coin'); } });
    particles.forEach(p => { p.update(); p.draw(); });

    bullets = bullets.filter(b => !b.del); enemies = enemies.filter(e => !e.del);
    particles = particles.filter(p => !p.del); drops = drops.filter(d => !d.del);
    animId = requestAnimationFrame(gameLoop);
}
ctx.fillStyle = '#000'; ctx.fillRect(0,0,canvas.width,canvas.height);