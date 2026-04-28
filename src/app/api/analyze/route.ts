import { NextResponse } from 'next/server';
import axios from 'axios';
import * as cheerio from 'cheerio';
import { prisma } from '@/lib/prisma';
import { generateOmniAgentReport } from '@/lib/gemini';

// 5 minutes timeout (Vercel Pro ke liye best hai)
export const maxDuration = 300; 
export const dynamic = 'force-dynamic';

// Helper function to add delay between retries
const delay = (ms: number) => new Promise(res => setTimeout(res, ms));

export async function POST(req: Request) {
  try {
    const { url } = await req.json();
    if (!url) return NextResponse.json({ error: "URL is required" }, { status: 400 });

    console.log(`🚀 AI Agent starting analysis for: ${url}`);

    let uiData = { title: "N/A", metaDesc: "N/A" };
    let seoData = { bodySample: "" };

    // --- 1. ENHANCED SCRAPING LOGIC ---
    try {
      const response = await axios.get(url, { 
        timeout: 20000, // 20 seconds for scraping
        headers: { 
          'User-Agent': 'Mozilla/5.0 (Windows NT 10.0; Win64; x64) AppleWebKit/537.36 (KHTML, like Gecko) Chrome/120.0.0.0 Safari/537.36',
          'Accept': 'text/html,application/xhtml+xml,application/xml;q=0.9,image/avif,image/webp,*/*;q=0.8',
          'Accept-Language': 'en-US,en;q=0.5',
          'Referer': 'https://www.google.com/'
        }
      });

      const $ = cheerio.load(response.data);
      
      uiData = {
        title: $('title').text().trim() || "No Title Found",
        metaDesc: $('meta[name="description"]').attr('content')?.trim() || "No Description Found"
      };

      // Sirf relevant text uthayein, scripts aur styles ko nikal kar
      $('script, style, nav, footer').remove();
      const cleanText = $('body').text().replace(/\s+/g, ' ').trim();
      seoData = { bodySample: cleanText.slice(0, 2000) }; // Limit barha di hai 2000 tak

      console.log("✅ Scraping successful");
    } catch (e: any) {
      console.warn(`⚠️ Scraping failed: ${e.message}. Continuing with limited data.`);
      // Agar scraping bilkul fail ho jaye to URL se title nikalne ki koshish karein
      uiData.title = url.split('/')[2] || "Unknown Site";
    }

    // --- 2. AI ANALYSIS CALL ---
    const aiResponse = await generateOmniAgentReport({ url, uiData, seoData });

    if (!aiResponse.success) {
      throw new Error(aiResponse.error || "AI Generation failed");
    }

    const responseText = aiResponse.data || ""; 

    // --- 3. ROBUST JSON PARSING ---
    let parsedReport;
    try {
      // AI aksar markdown ke baghair bhi text bhej sakta hai, uska hal:
      const jsonMatch = responseText.match(/\{[\s\S]*\}/);
      const cleanJson = jsonMatch ? jsonMatch[0] : responseText;
      parsedReport = JSON.parse(cleanJson);
    } catch (e) {
      console.error("❌ JSON Parse Error. AI Response was:", responseText);
      parsedReport = {
        business_card: { name: uiData.title, industry: "General Business" },
        chat_message: responseText,
        status: "partial_analysis"
      };
    }

    // --- 4. SAVE TO DATABASE ---
    const savedAudit = await prisma.audit.create({
      data: {
        url,
        niche: parsedReport.business_card?.industry || "Business Analysis",
        report: parsedReport,
        status: "completed"
      }
    });

    return NextResponse.json(savedAudit);

  } catch (error: any) {
    console.error("🔴 Critical Route Error:", error);

    return NextResponse.json({
      error: "Technical glitch in analysis.",
      message: error.message || "Something went wrong",
      whatsapp: "https://wa.me/923010637955",
      contact_text: "Contact SM Tech for Manual Audit"
    }, { status: 500 });
  }
}