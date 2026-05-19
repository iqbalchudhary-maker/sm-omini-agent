import { NextResponse } from "next/server";
import axios from "axios";
import * as cheerio from "cheerio";
import { prisma } from "@/lib/prisma";
import { generateOmniAgentReport } from "@/lib/gemini";

export const maxDuration = 300;
export const dynamic = "force-dynamic";

export async function POST(req: Request) {
  try {
    const { url } = await req.json();

    if (!url) {
      return NextResponse.json({ error: "URL is required" }, { status: 400 });
    }

    console.log("🚀 SM-OmniAgent: Scanning Target ->", url);

    // 📦 1. SCRAPING DATA (Improved)
    let uiData = { title: "", metaDesc: "" };
    let seoData = { bodySample: "" };

    try {
      const res = await axios.get(url, {
        timeout: 15000,
        headers: { "User-Agent": "SM-OmniAgent/2.0 (Expert AI Auditor)" },
      });

      const $ = cheerio.load(res.data);
      uiData = {
        title: $("title").text().trim() || "No Title Detected",
        metaDesc: $('meta[name="description"]').attr("content") || "No Description Found",
      };

      $("script,style,nav,footer,iframe,noscript").remove(); // Clean junk
      seoData.bodySample = $("body").text().replace(/\s+/g, " ").trim().slice(0, 2500);
      
    } catch (err) {
      console.warn("⚠️ Scraping limited for:", url);
      uiData.title = new URL(url).hostname;
    }

    // 🤖 2. AI INTELLIGENCE CALL
    const aiResponse = await generateOmniAgentReport(
      JSON.stringify({ url, uiData, seoData })
    );

    if (!aiResponse?.success || !aiResponse.data) {
      throw new Error("AI Reasoning Engine failed to generate data");
    }

    const reportData = aiResponse.data;

    // 💾 3. DATABASE PERSISTENCE (With Safety Guard)
    let savedEntry = null;
    try {
      // Prisma call ko separate try-catch mein rakha hai
      // Taake agar DB connect na bhi ho, report user ko mil jaye
      savedEntry = await prisma.audit.create({
        data: {
          url,
          niche: reportData?.business_card?.business_nature || "General Enterprise",
          report: reportData, // Store the full object
          status: "completed",
        },
      });
    } catch (dbError) {
      console.error("❌ Database Save Failed (Neon Connection Issue):", dbError);
      // We don't throw error here so the user still gets the report
    }

    // 🚀 4. FINAL RESPONSE (Structure matches your Frontend)
    // Agar database save hua to 'savedEntry' bhejein, warna direct model data
    const finalData = savedEntry ? savedEntry : { report: reportData, status: "completed", url };
    
    return NextResponse.json(finalData);

  } catch (error: any) {
    console.error("❌ SM-OmniAgent Fatal Error:", error);
    return NextResponse.json(
      {
        error: "Intelligence Analysis Interrupted",
        message: error.message || "Unknown anomaly detected",
        whatsapp: "https://wa.me/923010637955",
      },
      { status: 500 }
    );
  }
}