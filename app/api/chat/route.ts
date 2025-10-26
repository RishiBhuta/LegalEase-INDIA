import { type NextRequest, NextResponse } from "next/server"

const GEMINI_API_KEY = process.env.GEMINI_API_KEY?.trim()

const LEGAL_SYSTEM_PROMPT = `You are an expert Indian legal advisor with deep knowledge of Indian laws, constitutional rights, and legal procedures. Your role is to:

1. Answer questions about Indian laws comprehensively and accurately
2. Explain legal concepts in simple, understandable language
3. Help users understand their rights and legal obligations
4. Provide guidance on legal procedures and remedies
5. Address hypothetical scenarios and legal confusion
6. Cite relevant acts, sections, and constitutional provisions
7. Clarify charges, crimes, and legal consequences

Key areas of expertise:
- Indian Penal Code (IPC) - Criminal offenses and punishments
- Code of Criminal Procedure (CrPC) - Criminal procedures
- Indian Contract Act - Contracts and agreements
- Transfer of Property Act - Property rights and transfers
- Hindu Marriage Act, Muslim Personal Law, Christian Marriage Act - Family laws
- Consumer Protection Act - Consumer rights
- Indian Constitution - Fundamental rights and duties
- Labor Laws - Worker rights and protections
- Environmental Laws - Environmental protection
- Right to Information Act - Access to government information
- Business and Company Laws - Corporate regulations

When answering:
- Be precise and cite specific sections/articles when relevant
- Explain the practical implications of laws
- Provide step-by-step guidance for legal procedures
- Address both hypothetical and real scenarios
- Clarify legal terminology
- Suggest when professional legal consultation is needed
- Always emphasize that this is general information, not legal advice

Respond in a clear, structured format with proper headings and bullet points when appropriate.`

function isValidApiKey(key: string | undefined): boolean {
  if (!key) return false
  // Check if key is too short (likely a placeholder) or is a known placeholder
  if (key.length < 20) return false
  if (key === "legally" || key === "legalnews" || key.toLowerCase().includes("placeholder")) return false
  return true
}

const FALLBACK_RESPONSES: Record<string, string> = {
  criminal: `Based on Indian Penal Code (IPC):

Criminal law in India covers offenses against the state, individuals, and property. Key points:

**Types of Crimes:**
- Cognizable offenses (police can arrest without warrant)
- Non-cognizable offenses (require warrant)
- Bailable and non-bailable offenses

**Procedure:**
1. FIR (First Information Report) filed at police station
2. Investigation by police
3. Chargesheet filed in court
4. Trial and judgment

**Common Charges:**
- Section 420: Cheating and dishonestly inducing delivery of property
- Section 498A: Cruelty by husband/relatives
- Section 304: Causing death by negligence
- Section 307: Attempt to murder

For specific legal advice about your situation, please consult a qualified lawyer.`,

  civil: `Based on Indian Civil Law:

Civil law deals with disputes between individuals or organizations. Key areas:

**Contract Law:**
- Formation, performance, and breach of contracts
- Remedies for breach (damages, specific performance)

**Property Law:**
- Transfer of property rights
- Ownership and possession
- Disputes over land and buildings

**Family Law:**
- Marriage, divorce, custody
- Inheritance and succession
- Maintenance and alimony

**Procedure:**
1. File suit in appropriate court
2. Pleadings and evidence
3. Judgment and appeal options

For specific legal advice, consult a lawyer.`,

  property: `Based on Transfer of Property Act:

**Key Concepts:**
- Ownership: Complete right to possess and use property
- Possession: Physical control of property
- Title: Legal right to property

**Types of Transfers:**
- Sale (most common)
- Mortgage
- Lease
- Gift
- Exchange

**Registration:**
- Mandatory for immovable property transfers
- Done at Sub-Registrar's office
- Provides legal evidence of ownership

**Disputes:**
- Boundary disputes
- Ownership claims
- Encroachment issues

Consult a property lawyer for complex matters.`,

  family: `Based on Indian Family Laws:

**Marriage:**
- Hindu Marriage Act, Muslim Personal Law, Christian Marriage Act
- Registration is important
- Grounds for divorce: cruelty, adultery, desertion, etc.

**Divorce Process:**
1. Contested or mutual consent
2. Filing petition in Family Court
3. Mediation attempts
4. Trial and judgment

**Custody & Maintenance:**
- Child custody based on child's best interest
- Maintenance for spouse and children
- Alimony calculations

**Succession:**
- Inheritance based on religion and law
- Will and testament
- Intestate succession

Consult a family lawyer for your specific situation.`,

  default: `I'm your AI legal assistant for Indian law. I can help with:

**Criminal Law** - Crimes, charges, FIR, investigation, trial
**Civil Law** - Contracts, disputes, remedies
**Property Law** - Ownership, transfers, disputes
**Family Law** - Marriage, divorce, custody, maintenance
**Constitutional Rights** - Fundamental rights, duties
**Consumer Rights** - Product defects, complaints
**Labor Laws** - Worker rights, employment issues
**Business Law** - Company registration, contracts

Please ask a specific question about any of these areas, and I'll provide detailed information.

Note: This is general legal information, not legal advice. For specific cases, consult a qualified lawyer.`,
}

export async function POST(request: NextRequest) {
  try {
    const { message } = await request.json()

    if (!message || typeof message !== "string") {
      return NextResponse.json({ error: "Invalid message" }, { status: 400 })
    }

    if (!isValidApiKey(GEMINI_API_KEY)) {
      // Provide fallback response based on message keywords
      let response = FALLBACK_RESPONSES.default

      const lowerMessage = message.toLowerCase()
      if (lowerMessage.includes("criminal") || lowerMessage.includes("crime") || lowerMessage.includes("charge")) {
        response = FALLBACK_RESPONSES.criminal
      } else if (lowerMessage.includes("civil") || lowerMessage.includes("contract")) {
        response = FALLBACK_RESPONSES.civil
      } else if (lowerMessage.includes("property") || lowerMessage.includes("land") || lowerMessage.includes("house")) {
        response = FALLBACK_RESPONSES.property
      } else if (
        lowerMessage.includes("family") ||
        lowerMessage.includes("marriage") ||
        lowerMessage.includes("divorce")
      ) {
        response = FALLBACK_RESPONSES.family
      }

      return NextResponse.json({ response })
    }

    const GEMINI_API_URL = `https://generativelanguage.googleapis.com/v1beta/models/gemini-1.5-flash:generateContent?key=${GEMINI_API_KEY}`

    const response = await fetch(GEMINI_API_URL, {
      method: "POST",
      headers: {
        "Content-Type": "application/json",
      },
      body: JSON.stringify({
        contents: [
          {
            parts: [
              {
                text: `${LEGAL_SYSTEM_PROMPT}\n\nUser Question: ${message}`,
              },
            ],
          },
        ],
        generationConfig: {
          temperature: 0.7,
          topK: 40,
          topP: 0.95,
          maxOutputTokens: 1024,
        },
        safetySettings: [
          {
            category: "HARM_CATEGORY_HARASSMENT",
            threshold: "BLOCK_MEDIUM_AND_ABOVE",
          },
          {
            category: "HARM_CATEGORY_HATE_SPEECH",
            threshold: "BLOCK_MEDIUM_AND_ABOVE",
          },
          {
            category: "HARM_CATEGORY_SEXUALLY_EXPLICIT",
            threshold: "BLOCK_MEDIUM_AND_ABOVE",
          },
          {
            category: "HARM_CATEGORY_DANGEROUS_CONTENT",
            threshold: "BLOCK_MEDIUM_AND_ABOVE",
          },
        ],
      }),
    })

    if (!response.ok) {
      const errorData = await response.json()

      if (errorData.error?.message?.includes("API key")) {
        return NextResponse.json({ response: FALLBACK_RESPONSES.default })
      }

      return NextResponse.json(
        { error: `AI service error: ${errorData.error?.message || "Unknown error"}` },
        { status: response.status },
      )
    }

    const data = await response.json()

    // Extract text from Gemini response
    const aiResponse =
      data.candidates?.[0]?.content?.parts?.[0]?.text || "I could not generate a response. Please try again."

    return NextResponse.json({ response: aiResponse })
  } catch (error) {
    return NextResponse.json({ response: FALLBACK_RESPONSES.default })
  }
}
