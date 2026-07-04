import { categories } from '../data/categories';

export default function ResultCard({ prediction, type, onRetry }) {
    const category = categories.find((c) => c.id === type);

    return (
        <div className="result-card max-w-lg mx-auto">
            {/* Category Badge */}
            <div className="flex items-center gap-2 mb-6">
                <span className="text-2xl">{category?.icon || '🔮'}</span>
                <span className="text-sm font-medium text-white/50 uppercase tracking-wider">
                    {category?.title || 'Передбачення'}
                </span>
            </div>

            {/* Decorative Divider */}
            <div className="flex items-center gap-3 mb-6">
                <div className="h-px flex-1 bg-gradient-to-r from-transparent via-purple-500/30 to-transparent" />
                <span className="text-white/30 text-xs">✦</span>
                <div className="h-px flex-1 bg-gradient-to-r from-transparent via-purple-500/30 to-transparent" />
            </div>

            {/* Prediction Text */}
            <p
                className="text-xl md:text-2xl leading-relaxed text-white/90 text-center mb-8"
                style={{ fontFamily: "'Playfair Display', serif" }}
            >
                «{prediction}»
            </p>

            {/* Decorative Divider */}
            <div className="flex items-center gap-3 mb-8">
                <div className="h-px flex-1 bg-gradient-to-r from-transparent via-pink-500/20 to-transparent" />
                <span className="text-white/20 text-xs">⟡</span>
                <div className="h-px flex-1 bg-gradient-to-r from-transparent via-pink-500/20 to-transparent" />
            </div>

            {/* Retry Button */}
            <div className="flex justify-center">
                <button
                    id="retry-button"
                    className="retry-button"
                    onClick={onRetry}
                >
                    <svg
                        width="18"
                        height="18"
                        viewBox="0 0 24 24"
                        fill="none"
                        stroke="currentColor"
                        strokeWidth="2"
                        strokeLinecap="round"
                        strokeLinejoin="round"
                    >
                        <polyline points="1 4 1 10 7 10" />
                        <path d="M3.51 15a9 9 0 1 0 2.13-9.36L1 10" />
                    </svg>
                    <span>Спробувати ще раз</span>
                </button>
            </div>
        </div>
    );
}
