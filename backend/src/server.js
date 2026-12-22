
import 'dotenv/config';
import express from 'express';
import path from 'node:path';
import { fileURLToPath } from 'node:url';
import { NODE_ENV, PORT } from './config/env.js';
import healthRoutes from './routes/health.routes.js';
import { connectDB } from './config/db.js';

import dns from 'node:dns';

dns.setServers(['8.8.8.8', '1.1.1.1']);

const app = express();

app.use(express.json());
app.use(express.urlencoded({ extended: true }));

app.use(healthRoutes);

if (NODE_ENV === 'production') {
    const currentDirectory = path.dirname(fileURLToPath(import.meta.url));
    const frontendDistPath = path.resolve(currentDirectory, '../../frontend/dist');
    const indexHtmlPath = path.join(frontendDistPath, 'index.html');

    app.use(express.static(frontendDistPath));
    app.get('/{*splat}', (req, res) => res.sendFile(indexHtmlPath));
} else {
    app.get('/', (req, res) => {
        res.status(200).json({ msg: 'success from api' });
    });
}

const startServer = async () => {
    try {
        await connectDB();

        app.listen(PORT, () => {
            console.log(`Server is running on port ${PORT}`);
        });
    } catch (error) {
        console.error('Failed to start server:', error.message);
        process.exit(1);
    }
};

startServer();
