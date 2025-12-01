// server.js - Minimal Queue Backend
const express = require('express');
const cors = require('cors');
const app = express();
const PORT = 3000;
// NOTE: Use your computer's actual IP here for demonstration:
const YOUR_IP = '192.168.18.10'; 

app.use(cors()); // Para payagan ang koneksyon mula sa mobile app
app.use(express.json());

// --- IN-MEMORY QUEUE DATA ---
let currentServing = 10;
let lastQueueNumber = 25;

// API Status Route (GINAGAMIT NG mobile app)
app.get('/api/status', (req, res) => {
    res.json({
        current_serving: currentServing,
        total_in_queue: lastQueueNumber - currentServing,
        timestamp: new Date().toISOString()
    });
});

// API Registration Route (for simulating new tickets)
app.post('/api/register', (req, res) => {
    lastQueueNumber++;
    res.json({
        success: true,
        queue_number: lastQueueNumber,
        message: 'Successfully registered to the queue.'
    });
});

// Example route to advance the queue (for manual testing)
app.post('/api/next', (req, res) => {
    currentServing++;
    res.json({
        message: `Now serving queue number ${currentServing}`,
        current_serving: currentServing
    });
});


app.listen(PORT, YOUR_IP, () => {
    console.log(`✅ Queue Server RUNNING at http://${YOUR_IP}:${PORT}`);
    console.log(`   (Access status at http://${YOUR_IP}:${PORT}/api/status)`);
});