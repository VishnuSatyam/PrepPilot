import 'dotenv/config';
import express from 'express';
import { PORT } from './src/config/env.js';

const app = express();

app.get("/", ((req, res) => {
    res.status(200).json({ msg: "success from api" });
}));

app.listen(PORT, () => console.log(`server is running on port ${PORT}`));
