import { zodiacSigns } from '../data/zodiac';

export default function HoroscopeResult({ horoscope, signId, date, onRetry }) {
    const sign = zodiacSigns.find((s) => s.id === signId);

    const formattedDate = new Date(date).toLocaleDateString('uk-UA', {
        day: 'numeric',
        month: 'long',
        year: 'numeric',
    });

    return (
        <div className="result-card max-w-lg mx-auto">
            {/* Sign Header */}
            <div className="flex flex-col items-center gap-2 mb-6">
                <span className="text-5xl mb-1 drop-shadow-lg">{sign?.icon || '♈'}</span>
                <h2
                    className="text-2xl font-bold text-white/95"
                    style={{ fontFamily: "'Playfair Display', serif" }}
                >
                    {sign?.name || 'Гороскоп'}
                </h2>
                <span className="text-xs text-white/35 uppercase tracking-widest">
                    {formattedDate}
                </span>
            </div>

            {/* Decorative Divider */}
            <div className="flex items-center gap-3 mb-6">
                <div className="h-px flex-1 bg-gradient-to-r from-transparent via-purple-500/30 to-transparent" />
                <span className="text-white/30 text-xs">☽ ✦ ☾</span>
                <div className="h-px flex-1 bg-gradient-to-r from-transparent via-purple-500/30 to-transparent" />
            </div>

            {/* Horoscope Text */}
            <p
                className="text-lg md:text-xl leading-relaxed text-white/85 text-center mb-8 px-2"
                style={{ fontFamily: "'Playfair Display', serif" }}
            >
                {horoscope}
            </p>

            {/* Element Badge */}
            <div className="flex justify-center mb-6">
                <span className="text-xs text-white/30 bg-white/5 px-4 py-1.5 rounded-full border border-white/10">
                    Стихія: {sign?.element} · {sign?.dates}
                </span>
            </div>

            {/* Decorative Divider */}
            <div className="flex items-center gap-3 mb-8">
                <div className="h-px flex-1 bg-gradient-to-r from-transparent via-pink-500/20 to-transparent" />
                <span className="text-white/20 text-xs">⟡</span>
                <div className="h-px flex-1 bg-gradient-to-r from-transparent via-pink-500/20 to-transparent" />
            </div>

            {/* Retry Button */}
            <div className="flex justify-center">
                <button
                    id="horoscope-retry-button"
                    className="retry-button"
                    onClick={onRetry}
                >
                    <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
                        <polyline points="1 4 1 10 7 10" />
                        <path d="M3.51 15a9 9 0 1 0 2.13-9.36L1 10" />
                    </svg>
                    <span>Обрати інший знак</span>
                </button>
            </div>
        </div>
    );
}
