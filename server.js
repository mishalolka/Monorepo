import http from 'node:http';
import { predictions } from './api/utils/predictions.js';

const PORT = 3001;

const server = http.createServer((req, res) => {
    // CORS headers
    res.setHeader('Access-Control-Allow-Origin', '*');
    res.setHeader('Access-Control-Allow-Methods', 'GET, POST, OPTIONS');
    res.setHeader('Access-Control-Allow-Headers', 'Content-Type');

    if (req.method === 'OPTIONS') {
        res.writeHead(200);
        res.end();
        return;
    }

    const url = new URL(req.url, `http://localhost:${PORT}`);

    if (url.pathname === '/api/predict') {
        const type = url.searchParams.get('type');

        if (!type) {
            res.writeHead(400, { 'Content-Type': 'application/json' });
            res.end(JSON.stringify({
                error: 'Не вказано тип передбачення',
                message: 'Параметр "type" є обов\'язковим',
            }));
            return;
        }

        const validTypes = Object.keys(predictions);

        if (!validTypes.includes(type)) {
            res.writeHead(400, { 'Content-Type': 'application/json' });
            res.end(JSON.stringify({
                error: 'Невідомий тип передбачення',
                message: `Допустимі типи: ${validTypes.join(', ')}`,
            }));
            return;
        }

        const categoryPredictions = predictions[type];
        const randomIndex = Math.floor(Math.random() * categoryPredictions.length);
        const prediction = categoryPredictions[randomIndex];

        res.writeHead(200, { 'Content-Type': 'application/json' });
        res.end(JSON.stringify({
            type,
            prediction,
            timestamp: new Date().toISOString(),
        }));
        return;
    }

    res.writeHead(404, { 'Content-Type': 'application/json' });
    res.end(JSON.stringify({ error: 'Not found' }));
});

server.listen(PORT, () => {
    console.log(`🔮 API сервер запущено на http://localhost:${PORT}`);
});
