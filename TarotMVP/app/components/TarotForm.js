"use client";
import { useState } from 'react';
import { tarotDeck } from '../utils/tarotDeck';

export default function TarotForm({ onSubmit }) {
    const [question, setQuestion] = useState('');
    const [cards, setCards] = useState([
        { name: '', orientation: 'Upright' },
        { name: '', orientation: 'Upright' },
        { name: '', orientation: 'Upright' }
    ]);

    // Autocomplete state
    const [suggestions, setSuggestions] = useState([[], [], []]);

    const handleCardNameChange = (index, value) => {
        const newCards = [...cards];
        newCards[index].name = value;
        setCards(newCards);

        // Filter suggestions
        if (value.length > 0) {
            const filtered = tarotDeck.filter(card =>
                card.toLowerCase().includes(value.toLowerCase())
            );
            const newSuggestions = [...suggestions];
            newSuggestions[index] = filtered;
            setSuggestions(newSuggestions);
        } else {
            const newSuggestions = [...suggestions];
            newSuggestions[index] = [];
            setSuggestions(newSuggestions);
        }
    };

    const selectSuggestion = (index, value) => {
        const newCards = [...cards];
        newCards[index].name = value;
        setCards(newCards);

        // Clear suggestions
        const newSuggestions = [...suggestions];
        newSuggestions[index] = [];
        setSuggestions(newSuggestions);
    };

    const handleOrientationChange = (index, value) => {
        const newCards = [...cards];
        newCards[index].orientation = value;
        setCards(newCards);
    };

    const handleSubmit = (e) => {
        e.preventDefault();
        if (!question.trim()) return alert("Please enter a question.");
        if (cards.some(c => !c.name)) return alert("Please select all 3 cards.");

        // Validate card names against deck
        const invalidCards = cards.filter(c => !tarotDeck.includes(c.name));
        if (invalidCards.length > 0) {
            return alert(`Invalid card name(s): ${invalidCards.map(c => c.name).join(', ')}. Please select from the list.`);
        }

        onSubmit({ question, cards });
    };

    return (
        <form className="tarot-form" onSubmit={handleSubmit}>
            <div className="question-area">
                <label htmlFor="question">Your Question or Topic</label>
                <textarea
                    id="question"
                    placeholder="e.g. Will I find love? Should I change careers?"
                    value={question}
                    onChange={(e) => setQuestion(e.target.value)}
                    required
                />
            </div>

            <div className="card-inputs">
                {cards.map((card, index) => (
                    <div key={index} className="card-input-group">
                        <label>Card {index + 1}</label>
                        <div style={{ position: 'relative' }}>
                            <input
                                type="text"
                                placeholder="Start typing card name..."
                                value={card.name}
                                onChange={(e) => handleCardNameChange(index, e.target.value)}
                                required
                            />
                            {suggestions[index].length > 0 && (
                                <ul style={{
                                    position: 'absolute',
                                    top: '100%',
                                    left: 0,
                                    right: 0,
                                    background: 'white',
                                    color: 'black',
                                    listStyle: 'none',
                                    padding: 0,
                                    margin: 0,
                                    zIndex: 10,
                                    maxHeight: '150px',
                                    overflowY: 'auto',
                                    border: '1px solid #ccc'
                                }}>
                                    {suggestions[index].map(s => (
                                        <li
                                            key={s}
                                            onClick={() => selectSuggestion(index, s)}
                                            style={{ padding: '5px 10px', cursor: 'pointer', borderBottom: '1px solid #eee' }}
                                            onMouseOver={(e) => e.target.style.background = '#f0f0f0'}
                                            onMouseOut={(e) => e.target.style.background = 'white'}
                                        >
                                            {s}
                                        </li>
                                    ))}
                                </ul>
                            )}
                        </div>

                        <select
                            value={card.orientation}
                            onChange={(e) => handleOrientationChange(index, e.target.value)}
                        >
                            <option value="Upright">Upright</option>
                            <option value="Reversed">Reversed</option>
                        </select>
                    </div>
                ))}
            </div>

            <button type="submit" className="generate-btn">
                Reveal My Fate
            </button>
        </form>
    );
}
