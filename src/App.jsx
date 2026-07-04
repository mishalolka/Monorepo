import { useState, useCallback } from 'react';
import Background from './components/Background';
import CategoryCard from './components/CategoryCard';
import CrystalBallLoader from './components/CrystalBallLoader';
import ResultCard from './components/ResultCard';
import { categories } from './data/categories';

const LOADING_DURATION = 2800; // ms — ефект "реального розрахунку"

export default function App() {
  // 'select' | 'loading' | 'result'
  const [screen, setScreen] = useState('select');
  const [selectedType, setSelectedType] = useState(null);
  const [prediction, setPrediction] = useState('');
  const [error, setError] = useState(null);

  const handleSelectCategory = useCallback((id) => {
    setSelectedType(id);
    setError(null);
  }, []);

  const handlePredict = useCallback(async () => {
    if (!selectedType) return;

    setScreen('loading');
    setError(null);

    const startTime = Date.now();

    try {
      const response = await fetch(`/api/predict?type=${selectedType}`);
      const data = await response.json();

      if (!response.ok) {
        throw new Error(data.message || 'Помилка отримання передбачення');
      }

      // Ensure minimum loading animation time
      const elapsed = Date.now() - startTime;
      const remaining = Math.max(0, LOADING_DURATION - elapsed);

      setTimeout(() => {
        setPrediction(data.prediction);
        setScreen('result');
      }, remaining);
    } catch (err) {
      const elapsed = Date.now() - startTime;
      const remaining = Math.max(0, LOADING_DURATION - elapsed);

      setTimeout(() => {
        setError(err.message || 'Щось пішло не так');
        setScreen('select');
      }, remaining);
    }
  }, [selectedType]);

  const handleRetry = useCallback(() => {
    setScreen('select');
    setSelectedType(null);
    setPrediction('');
    setError(null);
  }, []);

  return (
    <div className="relative min-h-dvh flex flex-col">
      <Background />

      {/* Content */}
      <main className="relative z-10 flex-1 flex flex-col items-center justify-center px-4 py-8 md:py-12">

        {/* ===== SELECT SCREEN ===== */}
        {screen === 'select' && (
          <div className="w-full max-w-2xl mx-auto animate-fade-in">
            {/* Header */}
            <div className="text-center mb-10 md:mb-14">
              <div className="text-5xl md:text-6xl mb-4 animate-fade-in-up" style={{ animationDelay: '0.1s', animationFillMode: 'both' }}>
                🔮
              </div>
              <h1
                className="text-3xl md:text-5xl font-extrabold mb-3 bg-gradient-to-r from-purple-300 via-pink-300 to-cyan-300 bg-clip-text text-transparent animate-fade-in-up"
                style={{ fontFamily: "'Playfair Display', serif", animationDelay: '0.2s', animationFillMode: 'both' }}
              >
                Передбачення Долі
              </h1>
              <p
                className="text-base md:text-lg text-white/40 max-w-md mx-auto animate-fade-in-up"
                style={{ animationDelay: '0.3s', animationFillMode: 'both' }}
              >
                Обери категорію та дізнайся, що готують зірки саме для тебе
              </p>
            </div>

            {/* Category Grid */}
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-4 mb-10">
              {categories.map((cat, i) => (
                <div key={cat.id} className={`stagger-${i + 1} animate-slide-up`}>
                  <CategoryCard
                    category={cat}
                    isSelected={selectedType === cat.id}
                    onSelect={handleSelectCategory}
                  />
                </div>
              ))}
            </div>

            {/* Error Message */}
            {error && (
              <div className="text-center mb-4 animate-fade-in">
                <p className="text-red-400/80 text-sm bg-red-500/10 rounded-lg px-4 py-2 inline-block border border-red-500/20">
                  ⚠ {error}
                </p>
              </div>
            )}

            {/* CTA Button */}
            <div className="flex justify-center animate-fade-in-up" style={{ animationDelay: '0.5s', animationFillMode: 'both' }}>
              <button
                id="predict-button"
                className="cta-button"
                disabled={!selectedType}
                onClick={handlePredict}
              >
                <span>
                  {selectedType ? '🌟 Дізнатися долю' : 'Обери категорію'}
                </span>
              </button>
            </div>

            {/* Anonymous Notice */}
            <p className="text-center text-xs text-white/20 mt-6 animate-fade-in" style={{ animationDelay: '0.7s', animationFillMode: 'both' }}>
              🔒 Повна анонімність — жодних даних не зберігається
            </p>
          </div>
        )}

        {/* ===== LOADING SCREEN ===== */}
        {screen === 'loading' && (
          <div className="flex-1 flex items-center justify-center animate-fade-in">
            <CrystalBallLoader />
          </div>
        )}

        {/* ===== RESULT SCREEN ===== */}
        {screen === 'result' && (
          <div className="w-full max-w-2xl mx-auto animate-fade-in">
            <div className="text-center mb-8">
              <p className="text-sm text-white/30 uppercase tracking-widest font-medium">
                Зірки промовили
              </p>
            </div>
            <ResultCard
              prediction={prediction}
              type={selectedType}
              onRetry={handleRetry}
            />
          </div>
        )}
      </main>

      {/* Footer */}
      <footer className="relative z-10 text-center py-4 text-xs text-white/15">
        <p>✦ Анонімні Передбачення Долі ✦</p>
      </footer>
    </div>
  );
}
