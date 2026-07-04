import { useState, useEffect } from 'react';

export default function CrystalBallLoader() {
    const [progress, setProgress] = useState(0);
    const messages = [
        'Зірки вишиковуються...',
        'Читаю знаки долі...',
        'Розшифровую послання...',
        'Майже готово...',
    ];
    const [messageIndex, setMessageIndex] = useState(0);

    useEffect(() => {
        const progressInterval = setInterval(() => {
            setProgress((prev) => {
                if (prev >= 95) return prev;
                return prev + Math.random() * 8 + 2;
            });
        }, 200);

        const messageInterval = setInterval(() => {
            setMessageIndex((prev) => (prev + 1) % messages.length);
        }, 800);

        return () => {
            clearInterval(progressInterval);
            clearInterval(messageInterval);
        };
    }, []);

    return (
        <div className="crystal-ball-container">
            {/* Crystal Ball */}
            <div className="relative">
                <div className="crystal-ball" />
                <div className="particle-ring">
                    <div className="particle" />
                    <div className="particle" />
                    <div className="particle" />
                    <div className="particle" />
                    <div className="particle" />
                    <div className="particle" />
                    <div className="particle" />
                    <div className="particle" />
                </div>
            </div>

            {/* Status Text */}
            <div className="text-center animate-fade-in">
                <p
                    className="text-xl font-semibold text-white/90 mb-2"
                    style={{ fontFamily: "'Playfair Display', serif" }}
                >
                    {messages[messageIndex]}
                </p>
                <p className="text-sm text-white/40">Доля відкривається лише терплячим</p>
            </div>

            {/* Progress Bar */}
            <div className="progress-track">
                <div
                    className="progress-fill"
                    style={{ width: `${Math.min(progress, 95)}%` }}
                />
            </div>
        </div>
    );
}
