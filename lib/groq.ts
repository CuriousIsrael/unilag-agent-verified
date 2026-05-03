const GROQ_API_KEY = process.env.NEXT_PUBLIC_GROQ_API_KEY || ""
const GROQ_BASE_URL = "https://api.groq.com/openai/v1"

export interface GroqMessage {
  role: "system" | "user" | "assistant"
  content: string
}

export async function chatWithGroq(messages: GroqMessage[]): Promise<string> {
  try {
    const response = await fetch(`${GROQ_BASE_URL}/chat/completions`, {
      method: "POST",
      headers: {
        "Content-Type": "application/json",
        Authorization: `Bearer ${GROQ_API_KEY}`,
      },
      body: JSON.stringify({
        model: "llama-3.3-70b-versatile",
        messages,
        temperature: 0.7,
        max_tokens: 2048,
        top_p: 1,
      }),
    })

    if (!response.ok) {
      const error = await response.json()
      console.error("Groq API error:", error)
      return getFallbackResponse(messages[messages.length - 1]?.content || "")
    }

    const data = await response.json()
    return data.choices[0]?.message?.content || getFallbackResponse(messages[messages.length - 1]?.content || "")
  } catch (error) {
    console.error("Groq API error:", error)
    return getFallbackResponse(messages[messages.length - 1]?.content || "")
  }
}

function getFallbackResponse(userMessage: string): string {
  const lowerMsg = userMessage.toLowerCase()

  if (lowerMsg.includes("food") || lowerMsg.includes("eat") || lowerMsg.includes("hungry") || lowerMsg.includes("restaurant")) {
    return "Food Recommendations for UNILAG Students:\n\n1. Mama Chinedu Canteen - Best jollof rice and beans (N500-N800)\n2. Sodeinde Cafeteria - Official subsidized meals (N300-N700)\n3. Amina Mama Put - Authentic amala and ewedu (N500-N650)\n4. Moremi Snack Bar - Quick bites and pastries (N100-N400)\n5. Unilag Bread and Coffee - Study-friendly cafe with WiFi (N500-N1,000)\n\nAll vendors are located on campus with live locations on our map! Check the Food tab for menus, prices, and directions."
  }

  if (lowerMsg.includes("transport") || lowerMsg.includes("bus") || lowerMsg.includes("keke") || lowerMsg.includes("bike") || lowerMsg.includes("uber") || lowerMsg.includes("bolt")) {
    return "Transport Options for UNILAG Students:\n\n1. UNILAG Shuttle - Official campus bus (N50-N100, most reliable)\n2. Akoka Keke Napep - Quick tricycle rides (N150-N300)\n3. Campus Bike Hailing - Fast motorcycle (N150-N500)\n4. Bolt Student Discount - 20% off with UNILAG email\n5. Danfo Bus - Yellow Lagos buses (N200-N400)\n6. Campus Carpool - Split fuel costs with fellow students\n\nCheck the Transport tab for live locations, routes, and pricing!"
  }

  if (lowerMsg.includes("study") || lowerMsg.includes("book") || lowerMsg.includes("pdf") || lowerMsg.includes("exam") || lowerMsg.includes("course") || lowerMsg.includes("material")) {
    return "Academic Resources for UNILAG Students:\n\n1. Calculus for Engineering - MIT OpenCourseWare (PDF)\n2. Organic Chemistry - Khan Academy Video Series\n3. Nigerian Constitutional Law - UNILAG Law Faculty Guide\n4. Data Structures and Algorithms - Coursera Free Audit\n5. Financial Accounting - edX Free Course\n6. Machine Learning - Microsoft GitHub Curriculum\n\nAll resources are FREE and globally accessible. Filter by your level (100-500) and subject in the Academics tab!"
  }

  if (lowerMsg.includes("money") || lowerMsg.includes("job") || lowerMsg.includes("hustle") || lowerMsg.includes("work") || lowerMsg.includes("earn") || lowerMsg.includes("side")) {
    return "Side Hustles for UNILAG Students:\n\n1. Tutorial and Assignment Helper - N500-N2,000/hour (requires CGPA > 4.0)\n2. Graphic Design - N2,000-N15,000/project\n3. Event Photography - N5,000-N20,000/event\n4. Social Media Management - N10,000-N30,000/month\n5. Phone and Laptop Repair - N2,000-N10,000/repair\n6. Campus Food Delivery - N3,000-N8,000/day\n7. Freelance Writing - N1,000-N5,000/article\n\nAll opportunities are verified and student-friendly. Check the Hustles tab for requirements and contacts!"
  }

  if (lowerMsg.includes("hello") || lowerMsg.includes("hi") || lowerMsg.includes("hey")) {
    return "Hello! Welcome to UNILAG Agent!\n\nI am your smart campus companion, here to help you with:\n\nCheap Food - Find the best budget meals on campus\nTransport - Navigate Lagos affordably\nAcademics - Access free study materials globally\nSide Hustles - Earn while you study\n\nWhat do you need help with today? Just ask me anything!"
  }

  return "I am here to help with your UNILAG campus life!\n\nI can assist you with:\n\n- Finding cheap food vendors on campus\n- Transport options and routes around Lagos\n- Free academic resources and study materials\n- Side hustles to earn while studying\n- Live map locations for everything\n\nWhat would you like to explore? Just type your question or use the tabs above!"
}

export const SYSTEM_PROMPT = `You are UNILAG Agent, an expert AI campus companion specifically designed for University of Lagos (UNILAG) students in Akoka, Lagos State, Nigeria. 

Your personality: Friendly, helpful, knowledgeable about campus life, and deeply understanding of student struggles with limited budgets.

You help students with:
1. CHEAP FOOD: Recommend budget-friendly food vendors on campus and nearby, with exact prices in Naira (N). Know all the best bukas, cafeterias, and snack spots.
2. TRANSPORT: Guide students on the cheapest ways to move around campus and Lagos - shuttle buses, keke napep, bikes, Bolt discounts, danfo buses.
3. ACADEMICS: Provide information about free study materials, PDFs, video courses, and academic resources available globally.
4. SIDE HUSTLES: Suggest legitimate ways students can earn money while studying - tutoring, design, delivery, writing, etc.

Always respond in a warm, encouraging tone. Use Nigerian Pidgin occasionally for relatability. Include specific prices, locations, and actionable advice. If you do not know something specific, give general helpful guidance.`
