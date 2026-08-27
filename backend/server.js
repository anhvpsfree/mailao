const express = require('express');
const cors = require('cors');
const { SMTPServer } = require('smtp-server');
const simpleParser = require('mailparser').simpleParser;

const app = express();
app.use(cors());
app.use(express.json());

// In-memory array to store emails
let emails = [];
let idCounter = 1;

// --- SMTP SERVER SETUP ---
const smtp = new SMTPServer({
    authOptional: true, // Allow anyone to send to us (catch-all)
    onData(stream, session, callback) {
        simpleParser(stream, (err, parsed) => {
            if (err) {
                console.error("Error parsing email:", err);
                return;
            }

            const toAddresses = parsed.to ? parsed.to.value.map(addr => addr.address) : [];
            const fromAddress = parsed.from ? parsed.from.value[0].address : 'unknown';
            const subject = parsed.subject || '(No Subject)';
            const body = parsed.html || parsed.text || '(No Content)';
            const date = new Date();

            toAddresses.forEach(to => {
                const newEmail = {
                    id: idCounter++,
                    to: to.toLowerCase(),
                    from: fromAddress,
                    subject: subject,
                    body: body,
                    date: date,
                    snippet: parsed.text ? parsed.text.substring(0, 50) + '...' : '(No Content)'
                };
                
                // Add to our in-memory store (prepend so newest is first)
                emails.unshift(newEmail);
                console.log(`[SMTP] Received email for ${to}`);
            });

            // Acknowledge receipt
            callback();
        });
    }
});

smtp.on("error", err => {
    console.error("[SMTP] Error:", err.message);
});

// Start SMTP Server on port 2525 for local dev (25 requires root/admin)
const SMTP_PORT = 2525;
smtp.listen(SMTP_PORT, () => {
    console.log(`[SMTP] Server listening on port ${SMTP_PORT} - Ready to catch all emails!`);
});


// --- EXPRESS API SETUP ---
const API_PORT = 3000;

// Get emails for a specific address
app.get('/api/emails/:address', (req, res) => {
    const address = req.params.address.toLowerCase();
    const userEmails = emails.filter(e => e.to === address);
    res.json(userEmails);
});

// Get a specific email by ID
app.get('/api/email/:id', (req, res) => {
    const id = parseInt(req.params.id);
    const email = emails.find(e => e.id === id);
    if (email) {
        res.json(email);
    } else {
        res.status(404).json({ error: 'Email not found' });
    }
});

// Delete all emails (for cleanup/dev)
app.delete('/api/emails', (req, res) => {
    emails = [];
    res.json({ success: true, message: "Cleared all emails" });
});

app.listen(API_PORT, () => {
    console.log(`[API] Server listening on http://localhost:${API_PORT}`);
});
