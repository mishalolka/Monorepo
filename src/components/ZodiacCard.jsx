const elementColors = {
    'Вогонь': { border: 'rgba(239, 68, 68, 0.4)', bg: 'rgba(239, 68, 68, 0.08)', glow: 'rgba(239, 68, 68, 0.2)' },
    'Земля': { border: 'rgba(34, 197, 94, 0.4)', bg: 'rgba(34, 197, 94, 0.08)', glow: 'rgba(34, 197, 94, 0.2)' },
    'Повітря': { border: 'rgba(56, 189, 248, 0.4)', bg: 'rgba(56, 189, 248, 0.08)', glow: 'rgba(56, 189, 248, 0.2)' },
    'Вода': { border: 'rgba(99, 102, 241, 0.4)', bg: 'rgba(99, 102, 241, 0.08)', glow: 'rgba(99, 102, 241, 0.2)' },
};

export default function ZodiacCard({ sign, isSelected, onSelect }) {
    const colors = elementColors[sign.element] || elementColors['Вода'];

    return (
        <button
            id={`zodiac-${sign.id}`}
            className={`zodiac-card ${isSelected ? 'selected' : ''}`}
            onClick={() => onSelect(sign.id)}
            style={{
                '--z-border': isSelected ? colors.border : 'rgba(167, 139, 250, 0.12)',
                '--z-bg': isSelected ? colors.bg : 'transparent',
                '--z-glow': colors.glow,
            }}
        >
            <span className="zodiac-icon">{sign.icon}</span>
            <span className="zodiac-name">{sign.name}</span>
            <span className="zodiac-dates">{sign.dates}</span>
        </button>
    );
}
