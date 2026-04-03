// opencodeApi - Service for Opencode AI API calls
// Handles safety tip generation and route briefing generation

const API_KEY = import.meta.env.VITE_OPENCODE_API_KEY;
const API_URL = 'https://opencode.ai/api/v1/chat/completions';

const CATEGORY_TIPS = {
  harassment: 'Restez vigilante et évitez cette zone. Appelez la police si nécessaire.',
  poor_lighting: 'Cette zone est mal éclairée. Utilisez une lampe torche et restez sur les routes principales.',
  unsafe_area: 'Zone dangereuse signalée. Évitez de passer seul, privilégiez les chemins fréquentés.',
  suspicious_person: 'Personne suspecte rapportée. Changez de trottoir et restez vigilante.'
};

async function callOpencode(prompt) {
  if (!API_KEY) {
    return 'Conseil: Restez vigilante et trust vos instincts. En cas de danger, appelez le 19 ou le 110.';
  }

  try {
    const response = await fetch(API_URL, {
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

    if (!response.ok) {
      throw new Error('API call failed');
    }

    const data = await response.json();
    return data.choices?.[0]?.message?.content || getFallbackMessage();
  } catch (err) {
    console.error('Opencode API error:', err);
    return getFallbackMessage();
  }
}

function getFallbackMessage() {
  return 'Restez vigilante et faites confiance à vos instincts. En cas d\'urgence, contactez les autorités.';
}

export async function generateSafetyTip(report) {
  const baseTip = CATEGORY_TIPS[report.category] || 'Restez vigilante.';
  const prompt = `Tu es un assistant de sécurité pour femmes à Agadir, Maroc. 
Donne un conseil court et pratique en français (2-3 phrases) pour cette situation:
Catégorie: ${report.category}
Moment: ${report.timeOfDay}
Description: ${report.description}

Consey simple et actionnable:`;

  const aiTip = await callOpencode(prompt);
  return `${baseTip} ${aiTip}`;
}

export async function generateRouteBriefing(routeData) {
  const { start, end, distance, duration, safetyScore } = routeData;
  
  const safetyAdvice = safetyScore >= 80 
    ? 'Itinéraire plutôt sûr.'
    : safetyScore >= 50 
    ? 'Itinéraire avec quelques precautions à prendre.'
    : 'Itinéraire à risque. Consider alternative.';

  const prompt = `Tu es un assistant de sécurité pour femmes à Agadir, Maroc.
Génère un briefing court (2-3 phrases) en français avec une petite phrase en darija (arabe marocain) pour cet itinéraire:
Départ: ${start.address || 'Position actuelle'}
Arrivée: ${end.address || 'Destination'}
Distance: ${distance}
Score de sécurité: ${safetyScore}%

${safetyAdvice}
Inclus une phrase en darija comme "Khalini ndirék轨迹 wachakhss". 
Réponds uniquement en français avec une phrase darija à la fin.`;

  return await callOpencode(prompt);
}
