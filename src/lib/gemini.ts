// src/lib/gemini.ts
import Groq from "groq-sdk";

const groq = new Groq({ apiKey: process.env.GROQ_API_KEY });

export async function runOmniAgent(scrapedDataString: string) {
  try {
    const scraped = JSON.parse(scrapedDataString);

    const prompt = `
      You are an elite, sharp, and highly technical AI Business Auditor & Automation Architect at SM Technology. 
      Your job is to run a brutal, conversion-focused audit on the target entity using ONLY the verified scraped data provided below.

      [TARGET ENTITY RAW DATA]:
      - Core URL: ${scraped.url || "Not provided/hidden"}
      - Metadata Title: ${scraped.uiData?.title || "MISSING (Critical SEO Flaw)"}
      - Metadata Description: ${scraped.uiData?.metaDesc || "MISSING (Critical CTR & SEO Flaw)"}
      - UI Content Sample: """${scraped.seoData?.bodySample || "No visible text sample extracted"}"""

      CRITICAL SYSTEM INSTRUCTIONS:
      1. Write massive, deeply analytical, and highly detailed descriptions for every field. Avoid vague or short summaries.
      2. If metadata is missing or sub-optimal, relentlessly point out how it destroys conversion rates.
      3. Never mention generic platform names like Make.com, Zapier, or Retool. Instead, explicitly position every automation system as a custom build by SM Technology.

      Generate a high-end strategic audit strictly matching the following JSON structure. Ensure every single key contains rich data.

      STRICT JSON STRUCTURE:
      "business_card": {
  "name": "Extract real company name or target entity signature",
  "business_nature": "Provide a precise, high-level summary of their business niche (strictly maximum 2 to 3 sentences or lines)",
  "location": "Extract country"
}
        "seo_audit": {
          "detected_tags": "Write an exhaustive critique analyzing their Meta Title and Meta Description length, optimization gaps, and technical setup flaws based on the scraped data.",
          "suggested_tags": "Provide 5 highly strategic, long-tail target keywords specifically suited for this business to dominate search rankings.",
          "growth_forecast": "Provide an aggressive but precise traffic and visibility percentage growth projection (e.g., +20% in 90 days) alongside a detailed tactical reason why."
        },
        "design_automation": "Write a master-class professional architectural critique evaluating their visual hierarchy, UI layout, mobile responsive flaws, and conversion rate optimizations.",
        "automation_exclusive": {
          "status_check": "Provide a thorough technical evaluation of their current operational workflow gaps and manual task bottlenecks.",
          "required_tools": "Propose 3 custom-engineered AI systems. You must strictly append this text to each tool description: '(Note: SM Tech team will custom-build and deliver this tool for you using Next.js, React, cutting-edge LLMs, and LangGraph for advanced multi-step reasoning).'",
          "roi_forecast": "Calculate a highly realistic, precise 12-month operational and financial ROI estimate explaining exact resource and budget savings."
        },
        "competitor_spy": "Conduct a sharp, multi-dimensional market positioning strategy. Compare this business data with industry titans, outlining 1 hidden edge and 1 massive digital disadvantage they have.",
        "vulnerability_message": "Isolate 1 extreme, high-risk 'Revenue Leakage' vulnerability found in their setup. Explain exactly how this vulnerability hurts their bottom line and why delaying custom SM Tech systems compounds this threat daily."
      }
    `;

    const completion = await groq.chat.completions.create({
      messages: [{ role: "system", content: prompt }],
      model: "llama-3.3-70b-versatile",
      response_format: { type: "json_object" },
    });

    const result = JSON.parse(completion.choices[0]?.message?.content || "{}");

    return {
      success: true,
      data: result,
    };
  } catch (error) {
    console.error("AI Report Error:", error);
    return { success: false, data: null };
  }
}

export { runOmniAgent as generateOmniAgentReport };