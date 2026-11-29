import express from 'express';
import cors from 'cors';
import { generateMystery } from './mysteryData.js';

const app = express();
const PORT = process.env.PORT || 3001;

app.use(cors());
app.use(express.json());

let currentMystery = generateMystery("medium");

let gameState = {
  countdownSeconds: currentMystery.meta.initialCountdownSeconds,
  discoveredClues: [],
  unlockedSites: ['search.net', 'news.net', 'forum.net', 'mail.net', 'maps.net', 'drive.net'],
  mailLoggedIn: false,
  mapNodeUnlocked: false,
  driveUnlocked: false,
  openedFiles: [],
  hypothesisSubmitted: null,
  isVictory: false,
  lastUpdated: new Date().toISOString()
};

const apiRouter = express.Router();

// Health check endpoint for Vercel / uptime monitoring
apiRouter.get('/health', (req, res) => {
  res.json({
    ok: true,
    service: 'the-last-internet-api',
    runtime: process.env.VERCEL ? 'vercel-serverless' : 'node-local',
    timestamp: new Date().toISOString()
  });
});

// GET current dynamic state & seed
apiRouter.get('/state', (req, res) => {
  res.json({
    success: true,
    state: gameState,
    meta: currentMystery.meta,
    difficulty: currentMystery.difficulty.id
  });
});

// POST change difficulty / re-generate procedural mystery
apiRouter.post('/set-difficulty', (req, res) => {
  const { difficulty } = req.body || {};
  currentMystery = generateMystery(difficulty || "medium");
  gameState = {
    countdownSeconds: currentMystery.meta.initialCountdownSeconds,
    discoveredClues: [],
    unlockedSites: ['search.net', 'news.net', 'forum.net', 'mail.net', 'maps.net', 'drive.net'],
    mailLoggedIn: false,
    mapNodeUnlocked: false,
    driveUnlocked: false,
    openedFiles: [],
    hypothesisSubmitted: null,
    isVictory: false,
    lastUpdated: new Date().toISOString()
  };
  res.json({
    success: true,
    message: `Mystery regenerated at ${currentMystery.difficulty.label} difficulty.`,
    mystery: currentMystery,
    state: gameState
  });
});

// POST save/sync progress
apiRouter.post('/progress', (req, res) => {
  const incoming = req.body || {};
  gameState = {
    ...gameState,
    ...incoming,
    lastUpdated: new Date().toISOString()
  };
  res.json({ success: true, state: gameState });
});

// POST verify dynamic clue
apiRouter.post('/verify-clue', (req, res) => {
  const { type, payload, seed, difficulty } = req.body || {};
  const activeMystery = seed ? generateMystery(difficulty || "medium", seed) : currentMystery;

  if (type === 'mail-login') {
    const { email, password } = payload || {};
    const cleanEmail = (email || '')
      .trim()
      .replace(/^["'`]+|["'`]+$/g, '')
      .replace(/^(?:email|user|username|address)\s*[:=]\s*/i, '')
      .trim()
      .toLowerCase();
    const cleanPass = (password || '')
      .trim()
      .replace(/^["'`]+|["'`]+$/g, '')
      .replace(/^(?:password|pass|cipher|mnemonic)\s*[:=]\s*/i, '')
      .trim()
      .toLowerCase();
    const validEmail = cleanEmail === activeMystery.targetEmail.toLowerCase();
    const validPass = cleanPass === activeMystery.targetPassword.toLowerCase();

    if (validEmail && validPass) {
      gameState.mailLoggedIn = true;
      activeMystery.webmail.cluesEarnedOnLogin.forEach(clue => {
        if (!gameState.discoveredClues.find(c => c.id === clue.id)) {
          gameState.discoveredClues.push(clue);
        }
      });
      return res.json({
        success: true,
        message: "Credentials accepted. Access granted to corporate webmail.",
        clues: activeMystery.webmail.cluesEarnedOnLogin
      });
    } else {
      return res.status(401).json({
        success: false,
        message: `Authentication failure. Inspect ${activeMystery.engineer.name}'s archived keynote & forum leak.`
      });
    }
  }

  if (type === 'maps-coords') {
    const { coords } = payload || {};
    const nums = (coords || '').replace(/[°]/g, '').match(/-?\d+(?:\.\d+)?/g);
    const normalizedCoords = nums && nums.length === 2 ? `${nums[0]},${nums[1]}` : (coords || '');
    const cleanInput = normalizedCoords.replace(/\s+/g, '').toLowerCase();
    const targetClean = activeMystery.vault.coords.replace(/\s+/g, '').toLowerCase();

    if (cleanInput.includes(targetClean)) {
      gameState.mapNodeUnlocked = true;
      const clue = activeMystery.mapData.clueEarnedOnDiscover;
      if (!gameState.discoveredClues.find(c => c.id === clue.id)) {
        gameState.discoveredClues.push(clue);
      }
      return res.json({
        success: true,
        node: activeMystery.mapData.nodes.find(n => n.id === 'vault-node'),
        clue: clue,
        message: `Satellite lock acquired: ${activeMystery.vault.name} telemetry synchronized.`
      });
    } else {
      return res.status(404).json({
        success: false,
        message: "No active carrier wave or relay found at these coordinates."
      });
    }
  }

  if (type === 'drive-unlock') {
    const { passphrase } = payload || {};
    const cleanPass = (passphrase || '')
      .trim()
      .replace(/^["'`]+|["'`]+$/g, '')
      .replace(/^(?:drive\s+)?(?:master\s+)?(?:passphrase|password|key)\s*[:=]\s*/i, '')
      .trim()
      .replace(/\s+/g, '-')
      .toUpperCase();

    if (cleanPass === activeMystery.passphrase) {
      gameState.driveUnlocked = true;
      return res.json({
        success: true,
        message: "Decryption key accepted. Cold Storage unlocked."
      });
    } else {
      return res.status(403).json({
        success: false,
        message: "Invalid decryption passphrase. Reference architect's urgent sent mail."
      });
    }
  }

  if (type === 'submit-hypothesis') {
    const { hypothesisId } = payload || {};
    const chosen = activeMystery.hypotheses.find(h => h.id === hypothesisId);

    if (!chosen) {
      return res.status(400).json({ success: false, message: "Invalid hypothesis selection." });
    }

    gameState.hypothesisSubmitted = hypothesisId;
    if (chosen.correct) {
      gameState.isVictory = true;
      return res.json({
        success: true,
        isVictory: true,
        feedback: chosen.feedback
      });
    } else {
      return res.json({
        success: false,
        isVictory: false,
        feedback: chosen.feedback
      });
    }
  }

  return res.status(400).json({ success: false, message: "Unknown verification type." });
});

// POST reset state
apiRouter.post('/reset', (req, res) => {
  currentMystery = generateMystery("medium");
  gameState = {
    countdownSeconds: currentMystery.meta.initialCountdownSeconds,
    discoveredClues: [],
    unlockedSites: ['search.net', 'news.net', 'forum.net', 'mail.net', 'maps.net', 'drive.net'],
    mailLoggedIn: false,
    mapNodeUnlocked: false,
    driveUnlocked: false,
    openedFiles: [],
    hypothesisSubmitted: null,
    isVictory: false,
    lastUpdated: new Date().toISOString()
  };
  res.json({ success: true, state: gameState, message: "System state has been reset with a newly seeded mystery." });
});

// Mount under /api (standard) and / (fallback if platform strips /api prefix)
app.use('/api', apiRouter);
app.use('/', apiRouter);

// Start standalone HTTP server when running locally (skip on Vercel serverless)
if (!process.env.VERCEL) {
  app.listen(PORT, () => {
    console.log(`[THE LAST INTERNET API] Server running on http://localhost:${PORT}`);
  });
}

export default app;
