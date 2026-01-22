require('dotenv').config();
require('../../src/config/mongooseConfig');

const express = require('express');
const http = require('http'); // Import http module
const cors = require('cors');
const routes = require('../../src/routes'); // Import central route file

const app = express();
const server = http.createServer(app); // Create an HTTP server from the Express app

const allowedDomains = [
    'http://localhost:3000', // Client's domain with port
];

const corsOptions = {
    origin: "*",
    methods: ["GET", "POST", "PUT", "DELETE"],
    allowedHeaders: ["Content-Type", "Authorization"]
};

// Middleware for raw body parsing for Stripe webhook
app.use('/api/public/stripe/stripe-webhook', express.raw({ type: 'application/json' }));



// Enable CORS for all routes
app.use(cors(corsOptions));
app.use(express.static("sharing"));

// Middleware, error handling, etc...
const PORT = 8080;

app.use(express.json());

app.use('/api', express.static("sharing"));

// Health check endpoint
app.get('/status', (req, res) => {
    res.status(200).send('OK');
});

app.use(routes); // Use centralized route management

// Listen on the HTTP server
server.listen(PORT, () => {
    console.log(`Server  started on http://localhost:${PORT}`);
});
