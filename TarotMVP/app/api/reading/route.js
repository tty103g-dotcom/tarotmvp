import { NextResponse } from 'next/server';
import OpenAI from 'openai';

export async function POST(req) {
    try {
        const { question, cards } = await req.json();

        const apiKey = process.env.OPENAI_API_KEY;

        // Use Mock Data if no API Key is present
        if (!apiKey) {
            console.log("No OpenAI Key found. Using Mock Data.");

            // Simulate network delay
            await new Promise(resolve => setTimeout(resolve, 2000));

            const mockPositions = [
                "Current Energy",
                "The Challenge",
                "Future Outcome"
            ];

            return NextResponse.json({
                positions: mockPositions,
                reading: `(MOCK READING - No Standard Output Key Found)\n\nCard 1 (${cards[0].name}, ${cards[0].orientation}) in the position of "${mockPositions[0]}" suggests that you are currently in a state of reflection. \n\nCard 2 (${cards[1].name}, ${cards[1].orientation}) representing "${mockPositions[1]}" indicates that you may face some minor obstacles, but they are surmountable. \n\nCard 3 (${cards[2].name}, ${cards[2].orientation}) as "${mockPositions[2]}" shows a bright path forward if you trust your intuition. \n\nRemember, this is for entertainment purposes only.`
            });
        }

        // Real AI Logic
        const openai = new OpenAI({ apiKey });

        const cardDescriptions = cards.map((c, i) => `Card ${i + 1}: ${c.name} (${c.orientation})`).join(', ');

        const systemPrompt = `You are expert tarot reader. 
    Task 1: Assign 3 meaningful positions for the 3 cards based on the user's question. 
    Task 2: Give a deep, positive reading (approx 300 words). 
    
    Output Format (JSON):
    {
      "positions": ["Position 1 Name", "Position 2 Name", "Position 3 Name"],
      "reading": "The full reading text..."
    }`;

        const userPrompt = `Question: "${question}".\nUser drew: ${cardDescriptions}.`;

        const completion = await openai.chat.completions.create({
            model: "gpt-4o-mini",
            messages: [
                { role: "system", content: systemPrompt },
                { role: "user", content: userPrompt }
            ],
            response_format: { type: "json_object" }
        });

        const content = JSON.parse(completion.choices[0].message.content);

        return NextResponse.json({
            positions: content.positions,
            reading: content.reading
        });

    } catch (error) {
        console.error("API Error:", error);
        return NextResponse.json({ error: "Failed to generate reading" }, { status: 500 });
    }
}
