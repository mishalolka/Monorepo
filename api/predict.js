import { predictions } from './utils/predictions.js';

export default function handler(req, res) {
    // Set CORS headers
    res.setHeader('Access-Control-Allow-Origin', '*');
    res.setHeader('Access-Control-Allow-Methods', 'GET, POST, OPTIONS');
    res.setHeader('Access-Control-Allow-Headers', 'Content-Type');

    if (req.method === 'OPTIONS') {
        return res.status(200).end();
    }

    try {
        // Support both GET and POST
        const type = req.method === 'POST' ? req.body?.type : req.query?.type;

        if (!type) {
            return res.status(400).json({
                error: 'Не вказано тип передбачення',
                message: 'Параметр "type" є обов\'язковим',
            });
        }

        const validTypes = Object.keys(predictions);

        if (!validTypes.includes(type)) {
            return res.status(400).json({
                error: 'Невідомий тип передбачення',
                message: `Допустимі типи: ${validTypes.join(', ')}`,
            });
        }

        const categoryPredictions = predictions[type];
        const randomIndex = Math.floor(Math.random() * categoryPredictions.length);
        const prediction = categoryPredictions[randomIndex];

        return res.status(200).json({
            type,
            prediction,
            timestamp: new Date().toISOString(),
        });
    } catch (error) {
        return res.status(500).json({
            error: 'Серверна помилка',
            message: 'Щось пішло не так. Спробуйте ще раз.',
        });
    }
}
