// /src/app/api/chat/route.ts

import { NextResponse } from "next/server";
import { runOmniAgent } from "@/lib/gemini";

export async function POST(req: Request) {
  try {
    const body = await req.json();
    
    // 1. Client side se direct scrapedData ka string ya object receive karein
    const { scrapedData } = body;

    if (!scrapedData) {
      return NextResponse.json(
        { success: false, error: "Scraped website data is required." },
        { status: 400 }
      );
    }

    // 2. Agar scrapedData pehle se object hai to usay stringify karke bhejein
    const dataString = typeof scrapedData === "string" 
      ? scrapedData 
      : JSON.stringify(scrapedData);

    // 3. runOmniAgent ko exact string format mein pass karein jaisa usay chahiye
    const result = await runOmniAgent(dataString);

    return NextResponse.json(result);

  } catch (error: any) {
    console.error("Route Error:", error);
    return NextResponse.json(
      { success: false, error: error.message || "Internal Server Error" },
      { status: 500 }
    );
  }
}