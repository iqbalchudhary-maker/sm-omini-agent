import Groq from "groq-sdk";

// Groq client initialize
const groq = new Groq({
  apiKey: process.env.GROQ_API_KEY,
});

export const OMNI_AGENT_PROMPT = `
Analyze the website data and generate a professional, high-conversion JSON audit report.
Tone: Expert, Strategic, and Alarming. Use colorful metaphors and Bold (**) key phrases.

STRICT EXTRACTION RULES:
1. BUSINESS NAME: Look ONLY at the provided Scraped Data. Extract the EXACT title from the <title> tag or <h1>. Do NOT guess the name or use similar industry names (e.g., If the site is Uswa College, do NOT call it Usman Institute).
2. BUSINESS NATURE: Identify the specific niche (e.g., Educational Institute, Real Estate, E-commerce).

YOUR MISSION:
1. SEO: Act as a Senior SEO Engineer. Identify current keywords from the data. Suggest high-volume, industry-specific keywords in a bolded sequence.
2. UI/UX: Critique the color scheme and design flow. Explain how visual gaps are hurting their brand trust.
3. Automation: Detect if any AI Chatbots or Automation tools are currently used. If not, explain why "Manual Operations" is a death sentence.
4. Competition: Mention how top rivals are using AI agents to steal their market share.

STRICT JSON STRUCTURE:
{
  "business_card": {
    "name": "Extract EXACT Business Name from Metadata",
    "business_nature": "Precise Nature of Business (Niche)",
    "contact": "Found Phone/Email",
    "location": "Actual Physical Address found in data or 'Global/Virtual Operations'"
  },
  "niche_analysis": "Deep dive into market positioning and revenue leak points.",
  "seo_audit": {
    "detected_tags": "Act as a Digital X-Ray. Directly quote the ACTUAL Title and Meta Tags found. If weak, call it a 'Blind Spot'.",
    "suggested_tags": "Provide a sequence of **Bolded**, High-Ranking Keywords specific to their niche",
    "growth_forecast": "Explain in English how SEO will transform the site into a 24/7 lead-generation machine.",
    "action_plan": "Technical SEO roadmap (Speed, Schema, Mobile Optimization)"
  },
  "design_automation": "Critique color combinations and user trust factors. Use non-coder friendly language.",
  "automation_exclusive": {
    "status_check": "Detailed analysis of current AI usage",
    "required_tools": "Specific AI Agents tailored to their industry",
    "competitor_edge": "How leaders use automation to dominate",
    "roi_forecast": "Quantify hours saved and % profit surge"
  },
  "competitor_spy": "Act as a Corporate Spy. Mention 2-3 top REAL competitors based on the industry (e.g., if it's a college, mention top local rivals). State: '[Competitor Name] is already using AI to capture your leads.' Warn them: 'The market is shifting to 24/7 automated responses. If you continue with manual operations, your business will become a digital dinosaur within 12 months. Adapt or go extinct.'",  "chat_message": "Greetings! I am SM-OmniAgent. I have conducted a surgical scan of [Insert Business Name]. While your hard work is evident, your digital infrastructure is currently a 'leaking bucket'. To stop losing revenue, contact SM Tech AI Solutions: https://wa.me/923010637955."
}
`;

export async function generateOmniAgentReport({ url, uiData, seoData }: any) {
  try {
    const finalPrompt = `${OMNI_AGENT_PROMPT} \n 
    WEBSITE URL: ${url} \n 
    SCRAPED UI DATA: ${JSON.stringify(uiData)} \n 
    SCRAPED SEO/BODY DATA: ${JSON.stringify(seoData)}`;
    
    const chatCompletion = await groq.chat.completions.create({
      messages: [
        {
          role: "system",
          content: `You are SM-OmniAgent. You MUST extract the Business Name and Location exactly as found in the scraped data. Never hallucinate names. Always output valid JSON.`
        },
        {
          role: "user",
          content: finalPrompt,
        },
      ],
      model: "llama-3.3-70b-versatile",
      temperature: 0.4, // Temperature kam kiya hai taake agent 'guess' na kare aur accurate rahe
      max_tokens: 4096,
      response_format: { type: "json_object" }
    });

    const response = chatCompletion.choices[0]?.message?.content || "";
    return { success: true, data: response };
  } catch (error: any) {
    console.error("Groq Library Error:", error);
    return { success: false, error: error.message };
  };
}