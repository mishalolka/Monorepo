import { useState, useCallback } from 'react';
import Background from './components/Background';
import CategoryCard from './components/CategoryCard';
import ZodiacCard from './components/ZodiacCard';
import CrystalBallLoader from './components/CrystalBallLoader';
import ResultCard from './components/ResultCard';
import HoroscopeResult from './components/HoroscopeResult';
import { categories } from './data/categories';
import { zodiacSigns } from './data/zodiac';

const LOADING_DURATION = 2800;

export default function App() {
  const [activeTab, setActiveTab] = useState('fortune');
  // 'select' | 'loading' | 'result'
  const [screen, setScreen] = useState('select');
  const [selectedType, setSelectedType] = useState(null);
  const [selectedSign, setSelectedSign] = useState(null);
  const [prediction, setPrediction] = useState('');
  const [horoscope, setHoroscope] = useState(null);
  const [error, setError] = useState(null);

  const handleTabChange = useCallback((tab) => {
    if (screen !== 'select') return;
    setActiveTab(tab);
    setSelectedType(null);
    setSelectedSign(null);
    setError(null);
  }, [screen]);

  const handleSelectCategory = useCallback((id) => {
    setSelectedType(id);
    setError(null);
  }, []);

  const handleSelectSign = useCallback((id) => {
    setSelectedSign(id);
    setError(null);
  }, []);

  /* ── Fortune Prediction ── */
  const handlePredict = useCallback(async () => {
    if (!selectedType) return;
    setScreen('loading');
    setError(null);
    const startTime = Date.now();

    try {
      const res = await fetch(`/api/predict?type=${selectedType}`);
      const data = await res.json();
      if (!res.ok) throw new Error(data.message || 'Помилка');

      const remaining = Math.max(0, LOADING_DURATION - (Date.now() - startTime));
      setTimeout(() => {
        setPrediction(data.prediction);
        setScreen('result');
      }, remaining);
    } catch (err) {
      const remaining = Math.max(0, LOADING_DURATION - (Date.now() - startTime));
      setTimeout(() => {
        setError(err.message || 'Щось пішло не так');
        setScreen('select');
      }, remaining);
    }
  }, [selectedType]);

  /* ── Horoscope ── */
  const handleHoroscope = useCallback(async () => {
    if (!selectedSign) return;
    setScreen('loading');
    setError(null);
    const startTime = Date.now();

    try {
      const res = await fetch(`/api/horoscope?sign=${selectedSign}`);
      const data = await res.json();
      if (!res.ok) throw new Error(data.message || 'Помилка');

      const remaining = Math.max(0, LOADING_DURATION - (Date.now() - startTime));
      setTimeout(() => {
        setHoroscope(data);
        setScreen('result');
      }, remaining);
    } catch (err) {
      const remaining = Math.max(0, LOADING_DURATION - (Date.now() - startTime));
      setTimeout(() => {
        setError(err.message || 'Щось пішло не так');
        setScreen('select');
      }, remaining);
    }
  }, [selectedSign]);

  const handleRetry = useCallback(() => {
    setScreen('select');
    setSelectedType(null);
    setSelectedSign(null);
    setPrediction('');
    setHoroscope(null);
    setError(null);
  }, []);

  return (
    <div className="relative min-h-dvh flex flex-col">
      <Background />

      {/* Floating decorations */}
      <div className="floating-decoration">✦</div>
      <div className="floating-decoration">☽</div>
      <div className="floating-decoration">⟡</div>

      <main className="relative z-10 flex-1 flex flex-col items-center justify-center px-4 py-8 md:py-12">

        {/* ═══════ SELECT SCREEN ═══════ */}
        {screen === 'select' && (
          <div className="w-full max-w-3xl mx-auto animate-fade-in">

            {/* Header */}
            <div className="text-center mb-8 md:mb-10">
              <div
                className="text-5xl md:text-6xl mb-4 animate-fade-in-up"
                style={{ animationDelay: '0.1s', animationFillMode: 'both' }}
              >
                🔮
              </div>
              <h1
                className="text-3xl md:text-5xl font-extrabold mb-3 bg-gradient-to-r from-purple-300 via-pink-300 to-cyan-300 bg-clip-text text-transparent animate-fade-in-up"
                style={{ fontFamily: "'Playfair Display', serif", animationDelay: '0.15s', animationFillMode: 'both' }}
              >
                Передбачення Долі
              </h1>
              <p
                className="text-sm md:text-base text-white/35 max-w-md mx-auto animate-fade-in-up"
                style={{ animationDelay: '0.25s', animationFillMode: 'both' }}
              >
                Обери розділ та дізнайся, що готують зірки саме для тебе
              </p>
            </div>

            {/* Tab Navigation */}
            <div
              className="flex justify-center mb-8 md:mb-10 animate-fade-in-up"
              style={{ animationDelay: '0.3s', animationFillMode: 'both' }}
            >
              <div className="tab-nav">
                <button
                  id="tab-fortune"
                  className={`tab-btn ${activeTab === 'fortune' ? 'active' : ''}`}
                  onClick={() => handleTabChange('fortune')}
                >
                  <span className="tab-icon">✨</span>Передбачення
                </button>
                <button
                  id="tab-horoscope"
                  className={`tab-btn ${activeTab === 'horoscope' ? 'active' : ''}`}
                  onClick={() => handleTabChange('horoscope')}
                >
                  <span className="tab-icon">☽</span>Гороскоп
                </button>
              </div>
            </div>

            {/* ── FORTUNE TAB ── */}
            {activeTab === 'fortune' && (
              <div className="animate-slide-down" key="fortune-tab">
                {/* Category Grid */}
                <div className="grid grid-cols-1 sm:grid-cols-2 gap-5 mb-10">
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

                {/* Error */}
                {error && (
                  <div className="text-center mb-5 animate-fade-in">
                    <p className="text-red-400/80 text-sm bg-red-500/10 rounded-lg px-4 py-2.5 inline-block border border-red-500/20">
                      ⚠ {error}
                    </p>
                  </div>
                )}

                {/* CTA Button */}
                <div className="flex justify-center animate-fade-in-up" style={{ animationDelay: '0.4s', animationFillMode: 'both' }}>
                  <button
                    id="predict-button"
                    className="cta-button"
                    disabled={!selectedType}
                    onClick={handlePredict}
                  >
                    <span>{selectedType ? '🌟 Дізнатися долю' : 'Обери категорію'}</span>
                  </button>
                </div>
              </div>
            )}

            {/* ── HOROSCOPE TAB ── */}
            {activeTab === 'horoscope' && (
              <div className="animate-slide-down" key="horoscope-tab">
                {/* Hint */}
                <p className="text-center text-xs text-white/25 mb-6 animate-fade-in">
                  Не знаєте свій знак? Зверніть увагу на дати під кожним символом
                </p>

                {/* Zodiac Grid — 4 columns on desktop, 3 on mobile */}
                <div className="grid grid-cols-3 sm:grid-cols-4 gap-3 sm:gap-4 mb-10">
                  {zodiacSigns.map((sign, i) => (
                    <div key={sign.id} className={`stagger-${i + 1} animate-slide-up`}>
                      <ZodiacCard
                        sign={sign}
                        isSelected={selectedSign === sign.id}
                        onSelect={handleSelectSign}
                      />
                    </div>
                  ))}
                </div>

                {/* Error */}
                {error && (
                  <div className="text-center mb-5 animate-fade-in">
                    <p className="text-red-400/80 text-sm bg-red-500/10 rounded-lg px-4 py-2.5 inline-block border border-red-500/20">
                      ⚠ {error}
                    </p>
                  </div>
                )}

                {/* CTA Button */}
                <div className="flex justify-center animate-fade-in-up" style={{ animationDelay: '0.5s', animationFillMode: 'both' }}>
                  <button
                    id="horoscope-button"
                    className="cta-button"
                    disabled={!selectedSign}
                    onClick={handleHoroscope}
                  >
                    <span>{selectedSign ? '☽ Дізнатися гороскоп' : 'Обери свій знак'}</span>
                  </button>
                </div>
              </div>
            )}

            {/* Anonymous Notice */}
            <p
              className="text-center text-xs text-white/15 mt-8 animate-fade-in"
              style={{ animationDelay: '0.6s', animationFillMode: 'both' }}
            >
              🔒 Повна анонімність — жодних даних не зберігається
            </p>
          </div>
        )}

        {/* ═══════ LOADING SCREEN ═══════ */}
        {screen === 'loading' && (
          <div className="flex-1 flex items-center justify-center animate-fade-in">
            <CrystalBallLoader />
          </div>
        )}

        {/* ═══════ RESULT SCREEN ═══════ */}
        {screen === 'result' && (
          <div className="w-full max-w-2xl mx-auto animate-fade-in">
            <div className="text-center mb-8">
              <p className="text-sm text-white/25 uppercase tracking-widest font-medium">
                {activeTab === 'fortune' ? 'Зірки промовили' : 'Ваш гороскоп на сьогодні'}
              </p>
            </div>

            {activeTab === 'fortune' ? (
              <ResultCard
                prediction={prediction}
                type={selectedType}
                onRetry={handleRetry}
              />
            ) : (
              <HoroscopeResult
                horoscope={horoscope?.horoscope}
                signId={selectedSign}
                date={horoscope?.date}
                onRetry={handleRetry}
              />
            )}
          </div>
        )}
      </main>

      {/* Footer */}
      <footer className="relative z-10 text-center py-5 text-xs text-white/10">
        <p>✦ Анонімні Передбачення Долі ✦</p>
      </footer>
    </div>
  );
}
