"use client";
import { useState } from 'react';
import TarotForm from './components/TarotForm';
import TarotResults from './components/TarotResults';

export default function Home() {
    const [step, setStep] = useState('form'); // 'form' | 'loading' | 'results'
    const [data, setData] = useState(null);
    const [error, setError] = useState('');

    const handleFormSubmit = async (formData) => {
        setStep('loading');
        setError('');

        try {
            const res = await fetch('/api/reading', {
                method: 'POST',
                headers: { 'Content-Type': 'application/json' },
                body: JSON.stringify(formData),
            });

            if (!res.ok) throw new Error('Failed to fetch reading');

            const result = await res.json();

            setData({
                ...formData,
                positions: result.positions,
                reading: result.reading
            });
            setStep('results');

        } catch (err) {
            console.error(err);
            setError('Something went wrong. Please try again.');
            setStep('form');
        }
    };

    const reset = () => {
        setStep('form');
        setData(null);
    };

    return (
        <main className="container">
            <h1>🔮 Mystic Tarot 🔮</h1>

            {step === 'form' && (
                <>
                    <p style={{ textAlign: 'center', marginBottom: '2rem' }}>
                        Focus on your question, select your cards, and let the AI reveal your path.
                    </p>
                    <TarotForm onSubmit={handleFormSubmit} />
                    {error && <p style={{ color: 'red', textAlign: 'center', marginTop: '1rem' }}>{error}</p>}

                    <div style={{ marginTop: '3rem', textAlign: 'center', fontSize: '0.9rem', opacity: 0.7 }}>
                        <p>Don't have an API Key? The app will run in MOCK mode for testing.</p>
                        <button
                            onClick={() => alert("1. Create a .env.local file in the root.\n2. Add OPENAI_API_KEY=sk-...\n3. Restart the server.")}
                            style={{ background: 'transparent', border: '1px solid var(--gold)', color: 'var(--gold)', padding: '5px 10px', borderRadius: '4px', cursor: 'pointer', marginTop: '10px' }}
                        >
                            How to add OpenAI Key
                        </button>
                    </div>
                </>
            )}

            {step === 'loading' && (
                <div style={{ textAlign: 'center', marginTop: '4rem' }}>
                    <div className="spinner"></div>
                    <p>Consulting the spirits...</p>
                </div>
            )}

            {step === 'results' && data && (
                <TarotResults data={data} onReset={reset} />
            )}
        </main>
    );
}
