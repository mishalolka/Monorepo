import { horoscopes, zodiacSignNames } from './utils/horoscopes.js';

export default function handler(req, res) {
    res.setHeader('Access-Control-Allow-Origin', '*');
    res.setHeader('Access-Control-Allow-Methods', 'GET, POST, OPTIONS');
    res.setHeader('Access-Control-Allow-Headers', 'Content-Type');

    if (req.method === 'OPTIONS') {
        return res.status(200).end();
    }

    try {
        const sign = req.method === 'POST' ? req.body?.sign : req.query?.sign;

        if (!sign) {
            return res.status(400).json({
                error: 'Не вказано знак зодіаку',
                message: 'Параметр "sign" є обов\'язковим',
            });
        }

        const validSigns = Object.keys(zodiacSignNames);

        if (!validSigns.includes(sign)) {
            return res.status(400).json({
                error: 'Невідомий знак зодіаку',
                message: `Допустимі знаки: ${validSigns.join(', ')}`,
            });
        }

        // Date-seeded selection: same sign = same horoscope for the whole day
        const now = new Date();
        const dayOfYear = Math.floor(
            (now - new Date(now.getFullYear(), 0, 0)) / 86400000
        );
        const signHash = sign
            .split('')
            .reduce((acc, char) => acc + char.charCodeAt(0), 0);
        const index = (dayOfYear + signHash) % horoscopes.length;

        const horoscope = horoscopes[index];
        const signName = zodiacSignNames[sign];

        return res.status(200).json({
            sign,
            signName,
            horoscope,
            date: now.toISOString().split('T')[0],
        });
    } catch (error) {
        return res.status(500).json({
            error: 'Серверна помилка',
            message: 'Щось пішло не так. Спробуйте ще раз.',
        });
    }
}
