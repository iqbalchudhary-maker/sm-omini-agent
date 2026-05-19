import { NextResponse } from 'next/server';

// Har nested string field ko dynamically loop karne aur translate karne ka automatic system
async function translateObject(obj: any, targetLang: string): Promise<any> {
  if (!obj) return obj;

  if (typeof obj === 'string') {
    // Agar text khali hai ya code syntax indicator hai to translate na karein
    if (!obj.trim() || obj.trim().startsWith('//')) return obj;

    try {
      // FREE / OPEN-SOURCE WEB TRANSLATION ROUTING PIPELINE
      // Yeh direct Google Translate ke free interface core ko use karta hai bina kisi paid cloud token ke
      const res = await fetch(
        `https://translate.googleapis.com/translate_a/single?client=gtx&sl=auto&tl=${targetLang}&dt=t&q=${encodeURIComponent(obj)}`
      );
      
      if (!res.ok) return obj; // Fallback to original text if fetch fails
      
      const data = await res.json();
      if (data && data[0]) {
        // Pura translated sentence target structure ke sath mix karein
        return data[0].map((x: any) => x[0]).join('');
      }
      return obj;
    } catch (e) {
      console.error("String block translation minor error:", e);
      return obj;
    }
  }

  // Agar array hai to uske andar ke items ko handle karein
  if (Array.isArray(obj)) {
    return Promise.all(obj.map(item => translateObject(item, targetLang)));
  }

  // Agar standard nested JSON object hai to keys ko extract karein
  if (typeof obj === 'object') {
    const newObj: any = {};
    for (const key in obj) {
      if (Object.prototype.hasOwnProperty.call(obj, key)) {
        // Deep loop tracking
        newObj[key] = await translateObject(obj[key], targetLang);
      }
    }
    return newObj;
  }

  return obj;
}

export async function POST(request: Request) {
  try {
    const { report, targetLanguage } = await request.json();

    if (!report || !targetLanguage) {
      return NextResponse.json({ error: 'Missing report or target language' }, { status: 400 });
    }

    // Default return agar source language selected ho
    if (targetLanguage === 'en') {
      return NextResponse.json({ report });
    }

    // Deep clone raw object to shield pipeline
    const clonedReport = JSON.parse(JSON.stringify(report));

    // Dynamic translation trigger bina kisi if-else conditional limits ke
    const translatedReport = await translateObject(clonedReport, targetLanguage);

    return NextResponse.json({ report: translatedReport });
  } catch (error) {
    console.error('Global dynamic translation system error:', error);
    return NextResponse.json({ error: 'Internal system translation pipeline failed' }, { status: 500 });
  }
}