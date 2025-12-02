// server.js - Queue Manager Backend (Render Ready)
const express = require('express');
const cors = require('cors');
const app = express();

const PORT = process.env.PORT || 3000;

app.use(cors());
app.use(express.json());

let currentServing = 10;
let lastQueueNumber = 25;
const AVERAGE_SERVICE_TIME_MINUTES = 3;

// GET /api/status – Used by the mobile app
app.get('/api/status', (req, res) => {
  const position = lastQueueNumber - currentServing;
  const estimatedWaitTime = position > 0 ? position * AVERAGE_SERVICE_TIME_MINUTES : 0;

  res.json({
    current_serving: currentServing,
    total_in_queue: position > 0 ? position : 0,
    estimated_wait_minutes: estimatedWaitTime,
    timestamp: new Date().toISOString(),
  });
});

// POST /api/register – For kiosks/users
app.post('/api/register', (req, res) => {
  lastQueueNumber++;
  res.json({
    success: true,
    queue_number: lastQueueNumber,
    message: 'Successfully registered to the queue.',
  });
});

// POST /api/next – For admin
app.post('/api/next', (req, res) => {
  currentServing++;
  res.json({
    message: `Now serving queue number ${currentServing}`,
    current_serving: currentServing,
  });
});

// ✅ Listen on 0.0.0.0 for Render
app.listen(PORT, '0.0.0.0', () => {
  console.log(`✅ Queue Server RUNNING at http://0.0.0.0:${PORT}`);
});
