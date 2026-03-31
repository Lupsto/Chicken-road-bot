// chicken-road-bot.js - Run with: node chicken-road-bot.js
const WebSocket = require('ws');
const readline = require('readline');

const BETFUGU_WS_URL = 'wss://game.betfugu.com/room/chicken-road-live?token=YOUR_JWT_TOKEN_HERE'; // From browser Network tab
const rl = readline.createInterface({ input: process.stdin, output: process.stdout });

let currentMultiplier = 1.0;
let crashed = false;

const ws = new WebSocket(BETFUGU_WS_URL);

ws.on('open', () => {
  console.log('✅ Connected to Betfugu Chicken Road - Signals live');
  // Optional: Send join payload if required (recon from WS frames)
  ws.send(JSON.stringify({ type: 'join_room', room: 'chicken-road' }));
});

ws.on('message', (data) => {
  const msg = JSON.parse(data);
  if (msg.type === 'game_tick' || msg.event === 'tick') { // Adapt to actual payload
    currentMultiplier = msg.data.multiplier || msg.multiplier;
    crashed = msg.data.crashed || msg.crashed || currentMultiplier === 0;
    
    // SIGNAL DISPLAY (Chicken Road style)
    displaySignal(currentMultiplier, crashed);
  }
});

function displaySignal(multiplier, crashed) {
  const roadLength = Math.floor(multiplier * 10); // Visual road rep (e.g., 12.3x = 123 segments)
  const road = '🐔🚗'.repeat(roadLength).slice(0, 50) + (crashed ? '💥💀' : '➡️');
  const signal = crashed ? 'CRASHED! 🚫 BET NOWHERE' : `SAFE: ${multiplier.toFixed(2)}x - Road: ${road}`;
  
  console.clear();
  console.log('\n=== BETFUGU CHICKEN ROAD SIGNAL ===');
  console.log(signal);
  console.log(`Next bet threshold? `);
}

ws.on('close', () => {
  console.log('❌ WS closed - Reconnect or check token');
  process.exit(1);
});

// Get live token input
rl.question('Paste your Betfugu JWT token: ', (token) => {
  // Update URL if needed
  rl.close();
});npm init -y && npm i ws readline
node chicken-road-bot.js// Inject in Betfugu Chicken Road page console
const observer = new MutationObserver((mutations) => {
  mutations.forEach(() => {
    const multiplierEl = document.querySelector('.multiplier, [data-multiplier]');
    if (multiplierEl) {
      const mult = parseFloat(multiplierEl.textContent);
      const road = '🐔🚗'.repeat(Math.floor(mult * 10));
      console.log(`SIGNAL: ${mult.toFixed(2)}x | ${road} | ${mult > 2 ? '🚀 CASH OUT' : '⏳ HOLD'}`);
    }
  });
});
observer.observe(document.body, { childList: true, subtree: true });npm i electron ws
