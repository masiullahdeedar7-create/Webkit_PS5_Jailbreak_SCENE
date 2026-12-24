let soundOn = true;
let seconds = 0;

function beep(freq = 620, duration = 0.045) {
  if (!soundOn) return;
  try {
    const ctx = new (window.AudioContext || window.webkitAudioContext)();
    const osc = ctx.createOscillator();
    const gain = ctx.createGain();
    osc.frequency.value = freq;
    gain.gain.setValueAtTime(0.08, ctx.currentTime);
    gain.gain.exponentialRampToValueAtTime(0.001, ctx.currentTime + duration);
    osc.connect(gain);
    gain.connect(ctx.destination);
    osc.start();
    osc.stop(ctx.currentTime + duration);
  } catch (e) {}
}

function toggleSound() {
  soundOn = !soundOn;
  document.getElementById('sound-btn').innerText = soundOn ? "SFX: ON" : "SFX: OFF";
  if (soundOn) beep(800, 0.06);
}

setInterval(() => {
  seconds++;
  const m = String(Math.floor(seconds / 60)).padStart(2, '0');
  const s = String(seconds % 60).padStart(2, '0');
  document.getElementById('timer-pill').innerText = "Safe Uptime: " + m + ":" + s;
}, 1000);

const fwMatch = navigator.userAgent.match(/PlayStation 5\/([0-9.]+)/);
document.getElementById('fw-badge').innerText = fwMatch ? ("PS5 FW " + fwMatch[1] + " • SAFE") : "PC Preview";

function openTab(id, btn) {
  beep(580);
  ['tab-webkit', 'tab-loader', 'tab-tracker', 'tab-debug'].forEach(t => {
    document.getElementById(t).classList.add('hidden');
  });
  document.getElementById(id).classList.remove('hidden');
  document.querySelectorAll('.nav-btn').forEach(b => b.classList.remove('active'));
  btn.classList.add('active');
}

function logMsg(text) {
  beep(640);
  document.getElementById('console-log').innerText = "[Jailbreak SCENE] " + text;
}

function launchCustomUrl() {
  beep(750, 0.07);
  let url = document.getElementById('custom-url').value.trim();
  if (!url) return;
  if (!url.startsWith('http://') && !url.startsWith('https://')) {
    url = 'https://' + url;
  }
  logMsg("Opening URL: " + url);
  window.location.href = url;
}

function toggleOpt(btn) {
  beep(660);
  const span = btn.children[1];
  if (span.innerText === 'Off') span.innerText = 'On';
  else if (span.innerText === 'On') span.innerText = 'Off';
  logMsg("Debug UI: " + btn.children[0].innerText + " -> " + span.innerText);
}

function triggerWebkit() {
  beep(880, 0.09);
  logMsg("Injecting Galberik 2.0 Userland ROP chain (src/main.js)...");
  const s = document.createElement('script');
  s.src = "src/main.js";
  document.body.appendChild(s);
}