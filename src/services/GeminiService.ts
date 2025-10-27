export async function askGemini(prompt: string): Promise<string> {
  const apiKey = (process.env.GEMINI_API_KEY as string) || '';
  if (!apiKey) {
    console.warn('GEMINI_API_KEY is not configured. Returning placeholder response.');
    return 'No response (GEMINI_API_KEY missing)';
  }

  try {
    const res = await fetch(
      'https://generativelanguage.googleapis.com/v1beta/models/gemini-pro:generateContent',
      {
        method: 'POST',
        headers: {
          'Content-Type': 'application/json',
          'x-goog-api-key': apiKey,
        },
        body: JSON.stringify({ contents: [{ parts: [{ text: prompt }] }] }),
      }
    );

    if (!res.ok) {
      const text = await res.text();
      console.error('Gemini API error:', res.status, text);
      return `Gemini error ${res.status}`;
    }

    const data = await res.json();
    return data?.candidates?.[0]?.content?.parts?.[0]?.text ?? 'No response';
  } catch (err) {
    console.error('Gemini request failed:', err);
    return 'No response (network error)';
  }
}
