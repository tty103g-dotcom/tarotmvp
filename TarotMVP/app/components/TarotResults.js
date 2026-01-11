"use client";

export default function TarotResults({ data, onReset }) {
    const { question, positions, cards, reading } = data;

    const copyLink = () => {
        navigator.clipboard.writeText(window.location.href);
        alert("Link copied to clipboard!");
    };

    return (
        <div className="results-container">
            <div className="question-display">
                <h2>&quot;{question}&quot;</h2>
            </div>

            <div className="cards-display">
                {cards.map((card, index) => (
                    <div key={index} className="tarot-card">
                        <div className="card-inner">
                            <div className="position-label">
                                {positions[index] || `Position ${index + 1}`}
                            </div>
                            <div>
                                {/* In a real app we'd have images here. Using placeholder for now */}
                                <div style={{ fontSize: '3rem' }}>🎴</div>
                                <div className="card-name">{card.name}</div>
                            </div>
                            <div className="card-orientation">{card.orientation}</div>
                        </div>
                    </div>
                ))}
            </div>

            <div className="reading-text">
                <h3>The Interpretation</h3>
                <p>{reading}</p>
            </div>

            <div className="adsense-placeholder">
                [AdSense Slot]
            </div>

            <div className="share-buttons">
                <button className="share-btn" onClick={copyLink}>Copy Link</button>
                <button className="share-btn" onClick={() => window.open(`https://twitter.com/intent/tweet?text=My Tarot Reading: ${question}`, '_blank')}>Share on X</button>
                <button className="share-btn" onClick={onReset}>New Reading</button>
            </div>
        </div>
    );
}
