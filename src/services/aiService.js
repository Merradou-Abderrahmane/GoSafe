// aiService - Service for AI API calls (supports OpenAI-compatible, Gemini, OpenCode Zen)
// Handles safety tip generation and route briefing generation

const PROVIDER = import.meta.env.VITE_AI_PROVIDER || 'gemini';
const API_KEY = import.meta.env.VITE_AI_API_KEY;

const GEMINI_URL = 'https://generativelanguage.googleapis.com/v1beta/models/gemini-2.0-flash:generateContent';
const OPENAI_URL = 'https://opencode.ai/api/v1/chat/completions';

const CATEGORY_TIPS = {
  harassment: 'Restez vigilante et évitez cette zone. Appelez la police si nécessaire.',
  poor_lighting: 'Cette zone est mal éclairée. Utilisez une lampe torche et restez sur les routes principales.',
  unsafe_area: 'Zone dangereuse signalée. Évitez de passer seul, privilégiez les chemins fréquentés.',
  suspicious_person: 'Personne suspecte rapportée. Changez de trottoir et restez vigilante.'
};

function getFallbackMessage() {
  return 'Restez vigilante et faites confiance à vos instincts. En cas d\'urgence, contactez les autorités.';
}

async function callGemini(prompt) {
  if (!API_KEY) {
    return getFallbackMessage();
  }

  try {
    const url = `${GEMINI_URL}?key=${API_KEY}`;
    const response = await fetch(url, {
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify({
        contents: [{ parts: [{ text: prompt }] }],
        generationConfig: { maxOutputTokens: 150, temperature: 0.7 }
      })
    });

    if (!response.ok) throw new Error('Gemini API error');
    const data = await response.json();
    return data.candidates?.[0]?.content?.parts?.[0]?.text || getFallbackMessage();
  } catch (err) {
    console.error('Gemini API error:', err);
    return getFallbackMessage();
  }
}

async function callOpenAI(prompt) {
  if (!API_KEY) {
    return getFallbackMessage();
  }

  try {
    const response = await fetch(OPENAI_URL, {
      method: 'POST',
      headers: {
        'Content-Type': 'application/json',
        'Authorization': `Bearer ${API_KEY}`
      },
      body: JSON.stringify({
        model: 'opencode',
        messages: [{ role: 'user', content: prompt }],
        max_tokens: 150,
        temperature: 0.7
      })
    });

    if (!response.ok) throw new Error('OpenAI API error');
    const data = await response.json();
    return data.choices?.[0]?.message?.content || getFallbackMessage();
  } catch (err) {
    console.error('OpenAI API error:', err);
    return getFallbackMessage();
  }
}

async function callAI(prompt) {
  if (!API_KEY) {
    return getFallbackMessage();
  }

  if (PROVIDER === 'gemini') {
    return callGemini(prompt);
  }
  return callOpenAI(prompt);
}

export async function generateSafetyTip(report) {
  const baseTip = CATEGORY_TIPS[report.category] || 'Restez vigilante.';
  const prompt = `Tu es un assistant de sécurité pour femmes à Agadir, Maroc. 
Donne un conseil court et pratique en français (2-3 phrases) pour cette situation.
Catégorie: ${report.category}
Moment: ${report.timeOfDay}
Description: ${report.description}
Conseil simple et actionnable:`;

  const aiTip = await callAI(prompt);
  return `${baseTip} ${aiTip}`;
}

export async function generateRouteBriefing(routeData) {
  const { start, end, distance, safetyScore } = routeData;
  
  const safetyAdvice = safetyScore >= 80 
    ? 'Itinéraire plutôt sûr.'
    : safetyScore >= 50 
    ? 'Itinéraire avec quelques précautions à prendre.'
    : 'Itinéraire à risque. Considérez une alternative.';

  const prompt = `Tu es un assistant de sécurité pour femmes à Agadir, Maroc.
Génère un briefing court (2-3 phrases) en français avec une petite phrase en darija (arabe marocain) pour cet itinéraire.
Départ: ${start.address || 'Position actuelle'}
Arrivée: ${end.address || 'Destination'}
Distance: ${distance}
Score de sécurité: ${safetyScore}%
${safetyAdvice}
Inclus une phrase en darija comme "Khalini ndirék wahdék" à la fin.
Réponds uniquement en français avec une phrase darija à la fin.`;

  return await callAI(prompt);
}
