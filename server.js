const express = require('express');
const cors = require('cors');

const app = express();
// Render automatically provides a dynamic port via process.env.PORT
const PORT = process.env.PORT || 5000;

// ==========================================
// 🔒 SECURITY & CROSS-ORIGIN CONFIGURATION
// ==========================================
// Allows your Vercel frontend domain to securely fetch data from this API
app.use(cors({
    origin: '*', // Allows testing across both local systems and Vercel domains
    methods: ['GET', 'POST'],
    allowedHeaders: ['Content-Type']
}));

// Built-in middleware to automatically parse incoming JSON payloads
app.use(express.json());

// ==========================================
// 🌐 REST API ENDPOINTS
// ==========================================

// 1. App Health Check Endpoint (Essential for Render deployment monitoring)
app.get('/api/status', (req, res) => {
    res.status(200).json({ 
        status: "online",
        message: "George's Data Science Portfolio API is running smoothly on Render.",
        timestamp: new Date()
    });
});

// 2. Lead Intake Contact Form POST Endpoint
app.post('/api/contact', (req, res) => {
    const { name, email, message } = req.body;

    // Strict server-side data validation check
    if (!name || !email || !message) {
        return res.status(400).json({ 
            success: false, 
            message: "Validation failed. Name, email, and message fields are completely required." 
        });
    }

    // Capture and cleanly print payload structures inside Render logging consoles
    console.log(`====================================`);
    console.log(`📩 NEW CONTACT FORM SUBMISSION RECEIVED:`);
    console.log(`From: ${name} (${email})`);
    console.log(`Message: ${message}`);
    console.log(`====================================`);

    // Respond back to Vercel frontend with validation payload flags
    res.status(200).json({ 
        success: true, 
        message: "Data securely processed and logged by the cloud node cluster." 
    });
});

// Fire up the express networking instance
app.listen(PORT, () => {
    console.log(`🚀 API Engine online. Listening on host port: ${PORT}`);
});