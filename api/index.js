// Vercel serverless entry point
// All /api/* requests are routed here by vercel.json rewrites
const app = require('../backend/server');
module.exports = app;
