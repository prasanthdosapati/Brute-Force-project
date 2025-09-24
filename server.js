const express = require('express');
const { execFile } = require('child_process');
const path = require('path');
const app = express();
const PORT = 3000;

app.use(express.static(__dirname)); // Serve static files (index.html, etc.)

app.get('/bruteforce', (req, res) => {
    const username = req.query.username;
    const website = req.query.website;
    if (!username || !website) {
        return res.status(400).send('Missing username or website');
    }
    const scriptPath = path.join(__dirname, 'bruteforce.py');
    execFile('python', [scriptPath, username, website], (error, stdout, stderr) => {
        if (error) {
            return res.status(500).send(stderr || error.message);
        }
        res.send(stdout);
    });
});

app.listen(PORT, () => {
    console.log(`Server running at http://localhost:${PORT}`);
});