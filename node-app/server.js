require('dotenv').config();

const express = require('express');
const mysql = require('mysql2/promise');

const app = express();
app.use(express.json());

// HTTP Request Logging Middleware
app.use((req, res, next) => {
    const startTime = Date.now();

    res.on('finish', () => {
        const duration = Date.now() - startTime;

        console.log(
            `${new Date().toISOString()} ${req.method} ${req.originalUrl} ${res.statusCode} ${duration}ms`
        );
    });

    next();
});

const pool = mysql.createPool({
    host: process.env.DB_HOST,
    user: process.env.DB_USER,
    password: process.env.DB_PASSWORD,
    database: process.env.DB_NAME,
    port: Number(process.env.DB_PORT),
    waitForConnections: true,
    connectionLimit: 5
});

// Homepage
app.get('/', (req, res) => {
    res.send(`
        <h1>AWS Cloud & DevOps Project</h1>
        <h2>Node.js + RDS MySQL Integration</h2>
        <p>Application is running successfully!</p>
        <a href="/users">View Database Users</a>
    `);
});

// Health check
app.get('/health', async (req, res) => {
    try {
        await pool.query('SELECT 1');
        res.json({ status: 'Healthy', database: 'Connected' });
    } catch (error) {
        res.status(500).json({ status: 'Unhealthy', database: 'Disconnected' });
    }
});

// Fetch users from RDS
app.get('/users', async (req, res) => {
    try {
        const [rows] = await pool.query(
            'SELECT id, name, role, created_at FROM project_users'
        );
        res.json(rows);
    } catch (error) {
        console.error('Database query failed:', error.message);
        res.status(500).json({ error: 'Unable to fetch users' });
    }
});

// Custom 404 Handler
app.use((req, res) => {
    res.status(404).json({
        error: 'Route not found',
        message: 'The requested API endpoint does not exist',
        path: req.originalUrl
    });
});

// Start application after checking database
async function startServer() {
    try {
        await pool.query('SELECT 1');
        console.log('RDS MySQL connected successfully!');

        app.listen(process.env.PORT || 3000, '127.0.0.1', () => {
            console.log(`Application running on port ${process.env.PORT || 3000}`);
        });
    } catch (error) {
        console.error('RDS connection failed:', error.message);
        process.exit(1);
    }
}

startServer();
