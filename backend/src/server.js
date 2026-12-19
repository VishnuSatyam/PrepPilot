import 'dotenv/config';
import express from 'express';
import path from 'node:path';
import { fileURLToPath } from 'node:url';
import { NODE_ENV, PORT } from './config/env.js';
import healthRoutes from './routes/health.routes.js';

const app = express();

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

app.listen(PORT, () => console.log(`server is running on port ${PORT}`));
