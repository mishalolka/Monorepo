export default function CategoryCard({ category, isSelected, onSelect }) {
    return (
        <div
            id={`category-${category.id}`}
            className={`category-card animate-fade-in-up ${isSelected ? 'selected' : ''}`}
            onClick={() => onSelect(category.id)}
            role="button"
            tabIndex={0}
            onKeyDown={(e) => {
                if (e.key === 'Enter' || e.key === ' ') {
                    e.preventDefault();
                    onSelect(category.id);
                }
            }}
        >
            <div className="flex items-start justify-between">
                <div>
                    <span className="card-icon">{category.icon}</span>
                    <h3 className="text-lg font-bold text-white/95 mt-1 mb-1.5" style={{ fontFamily: "'Playfair Display', serif" }}>
                        {category.title}
                    </h3>
                    <p className="text-sm text-white/50 leading-relaxed">
                        {category.description}
                    </p>
                </div>
                <div className={`selection-dot mt-1 flex-shrink-0 ${isSelected ? 'active' : ''}`} />
            </div>
        </div>
    );
}
