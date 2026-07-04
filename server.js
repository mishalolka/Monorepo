import http from 'node:http';
import { predictions } from './api/utils/predictions.js';
import { horoscopes, zodiacSignNames } from './api/utils/horoscopes.js';

const PORT = 3001;

const server = http.createServer((req, res) => {
    res.setHeader('Access-Control-Allow-Origin', '*');
    res.setHeader('Access-Control-Allow-Methods', 'GET, POST, OPTIONS');
    res.setHeader('Access-Control-Allow-Headers', 'Content-Type');
    res.setHeader('Content-Type', 'application/json');

    if (req.method === 'OPTIONS') {
        res.writeHead(200);
        res.end();
        return;
    }

    const url = new URL(req.url, `http://localhost:${PORT}`);

    /* ── /api/predict ── */
    if (url.pathname === '/api/predict') {
        const type = url.searchParams.get('type');

        if (!type) {
            res.writeHead(400);
            res.end(JSON.stringify({ error: 'Не вказано тип', message: 'Параметр "type" є обов\'язковим' }));
            return;
        }

        const validTypes = Object.keys(predictions);
        if (!validTypes.includes(type)) {
            res.writeHead(400);
            res.end(JSON.stringify({ error: 'Невідомий тип', message: `Допустимі: ${validTypes.join(', ')}` }));
            return;
        }

        const arr = predictions[type];
        const prediction = arr[Math.floor(Math.random() * arr.length)];

        res.writeHead(200);
        res.end(JSON.stringify({ type, prediction, timestamp: new Date().toISOString() }));
        return;
    }

    /* ── /api/horoscope ── */
    if (url.pathname === '/api/horoscope') {
        const sign = url.searchParams.get('sign');

        if (!sign) {
            res.writeHead(400);
            res.end(JSON.stringify({ error: 'Не вказано знак', message: 'Параметр "sign" є обов\'язковим' }));
            return;
        }

        const validSigns = Object.keys(zodiacSignNames);
        if (!validSigns.includes(sign)) {
            res.writeHead(400);
            res.end(JSON.stringify({ error: 'Невідомий знак', message: `Допустимі: ${validSigns.join(', ')}` }));
            return;
        }

        const now = new Date();
        const dayOfYear = Math.floor((now - new Date(now.getFullYear(), 0, 0)) / 86400000);
        const signHash = sign.split('').reduce((acc, c) => acc + c.charCodeAt(0), 0);
        const index = (dayOfYear + signHash) % horoscopes.length;

        res.writeHead(200);
        res.end(JSON.stringify({
            sign,
            signName: zodiacSignNames[sign],
            horoscope: horoscopes[index],
            date: now.toISOString().split('T')[0],
        }));
        return;
    }

    res.writeHead(404);
    res.end(JSON.stringify({ error: 'Not found' }));
});

server.listen(PORT, () => {
    console.log(`🔮 API сервер запущено на http://localhost:${PORT}`);
});
