const express = require('express');
const cors = require('cors');

const app = express();
// Render dynamically assigns an environmental port on deployment
const PORT = process.env.PORT || 5000;

// ==========================================
// 🔒 SECURITY & CROSS-ORIGIN PRIVILEGES
// ==========================================
// Permissive CORS setup allows your live Vercel frontend to seamlessly communicate with this API
app.use(cors({
    origin: '*',
    methods: ['GET', 'POST'],
    allowedHeaders: ['Content-Type']
}));

// Parsers for parsing payload streams directly into clean JSON objects
app.use(express.json());

// ==========================================
// 🌐 SYSTEM REST ENDPOINTS
// ==========================================

// 1. Base Homepage Fallback Route (Replaces the "Cannot GET /" error view)
app.get('/', (req, res) => {
    res.status(200).send(`
        <div style="font-family: 'Inter', sans-serif; padding: 40px; background: #0f172a; color: #f8fafc; height: 100vh; display: flex; flex-direction: column; justify-content: center; align-items: center; text-align: center;">
            <h1 style="color: #38bdf8; margin-bottom: 10px;">🚀 George's Portfolio API Node</h1>
            <p style="color: #94a3b8; max-width: 500px; line-height: 1.6;">The microservice engine is online and routing traffic smoothly. Incoming form data requests are safely processed via telemetry endpoints.</p>
            <div style="margin-top: 20px; padding: 10px 20px; background: #1e293b; border-radius: 6px; border: 1px solid #334155;">
                <code style="color: #34d399;">Status: Operational</code>
            </div>
        </div>
    `);
});

// 2. Automated Health Status Route (Excellent for checking live connectivity)
app.get('/api/status', (req, res) => {
    res.status(200).json({ 
        status: "online",
        service: "George's Portfolio Backend Engine",
        uptime: process.uptime(),
        timestamp: new Date()
    });
});

// 3. Main Data Stream Intake endpoint (Captures Vercel form submissions)
app.post('/api/contact', (req, res) => {
    const { name, email, message } = req.body;

    // Server-side field level validation guards
    if (!name || !email || !message) {
        return res.status(400).json({ 
            success: false, 
            message: "Data extraction error: Name, email, and message properties are mandatory." 
        });
    }

    // Capture and print form inputs directly to your Render live console window
    console.log(`\n==================================================`);
    console.log(`📩 NEW CONTACT STREAM INTAKE:`);
    console.log(`👤 Name:    ${name}`);
    console.log(`📧 Email:   ${email}`);
    console.log(`💬 Message: ${message}`);
    console.log(`📅 Arrived: ${new Date().toISOString()}`);
    console.log(`==================================================\n`);

    // Instant successful response loop back to frontend UI
    res.status(200).json({ 
        success: true, 
        message: "Message processed successfully. Data logged inside server console metrics." 
    });
});

// Startup initialization trigger
app.listen(PORT, () => {
    console.log(`🚀 George's EASTC/BDTS/24/01067 Portfolio Backend is running smoothly on host port: ${PORT}`);
});