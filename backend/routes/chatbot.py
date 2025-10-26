"""
AI Chatbot route for legal questions
Uses Google Gemini API or local model fallback
"""

from fastapi import APIRouter, HTTPException
from pydantic import BaseModel
from typing import Optional
import os
import json

router = APIRouter()

class ChatMessage(BaseModel):
    """Chat message model"""
    message: str
    context: Optional[str] = None

class ChatResponse(BaseModel):
    """Chat response model"""
    response: str
    source: str
    confidence: float

LEGAL_KNOWLEDGE_BASE = {
    "ipc": """The Indian Penal Code (IPC), 1860 is the main criminal law of India. It covers:
    - Offenses against persons (assault, murder, rape)
    - Offenses against property (theft, robbery, burglary)
    - Offenses against public order and tranquility
    - Offenses relating to elections
    - Offenses relating to public servants
    Key sections: 302 (murder), 304 (culpable homicide), 379 (theft), 420 (cheating)""",
    
    "constitution": """The Constitution of India is the supreme law of India, adopted on January 26, 1950.
    Key features:
    - Preamble: Secures justice, liberty, equality, and fraternity
    - Fundamental Rights (Articles 12-35): Right to equality, freedom, exploitation, religion, culture, education
    - Directive Principles of State Policy (Articles 36-51): Guide for state policy
    - Fundamental Duties (Articles 51A): Duties of citizens
    - Federal structure with separation of powers""",
    
    "property": """Property rights in India are governed by:
    - Transfer of Property Act, 1882: Governs transfer of immovable property
    - Indian Contract Act, 1872: Governs contracts related to property
    - Registration Act, 1908: Governs registration of documents
    - Land Acquisition Act, 2013: Governs acquisition of land by government
    Key concepts: Ownership, possession, transfer, lease, mortgage, easement""",
    
    "labor": """Labor laws in India include:
    - Industrial Disputes Act, 1947: Governs industrial relations
    - Factories Act, 1948: Regulates working conditions in factories
    - Minimum Wages Act, 1948: Ensures minimum wages
    - Payment of Gratuity Act, 1972: Governs gratuity payments
    - Code on Wages, 2019: Consolidates wage-related laws
    - Code on Social Security, 2020: Provides social security to workers""",
    
    "family": """Family law in India covers:
    - Hindu Marriage Act, 1955: Governs Hindu marriages
    - Muslim Personal Law: Governs Muslim marriages and succession
    - Christian Marriage Act, 1872: Governs Christian marriages
    - Succession Act, 1925: Governs succession of property
    - Maintenance and Welfare of Parents Act, 2007: Ensures maintenance of parents
    Key areas: Marriage, divorce, maintenance, guardianship, succession""",
    
    "criminal": """Criminal law in India is primarily governed by:
    - Indian Penal Code (IPC), 1860: Defines crimes and punishments
    - Code of Criminal Procedure (CrPC), 1973: Governs criminal procedure
    - Indian Evidence Act, 1872: Governs admissibility of evidence
    Key concepts: Crime, punishment, arrest, bail, trial, conviction, appeal""",
    
    "civil": """Civil law in India is governed by:
    - Indian Contract Act, 1872: Governs contracts and agreements
    - Code of Civil Procedure (CPC), 1908: Governs civil procedure
    - Indian Evidence Act, 1872: Governs evidence in civil cases
    - Specific Relief Act, 1963: Governs specific remedies
    Key areas: Contracts, torts, property, succession, family matters""",
    
    "rights": """Fundamental Rights in India (Part III of Constitution):
    - Right to Equality (Articles 14-18): Equality before law, non-discrimination
    - Right to Freedom (Articles 19-22): Freedom of speech, assembly, movement
    - Right against Exploitation (Articles 23-24): Prohibition of slavery, forced labor
    - Right to Freedom of Religion (Articles 25-28): Freedom to practice religion
    - Cultural and Educational Rights (Articles 29-30): Minority rights
    - Right to Constitutional Remedies (Articles 32-35): Right to approach courts""",
    
    "marriage": """Marriage laws in India:
    - Hindu Marriage Act, 1955: Governs Hindu marriages
    - Conditions for valid marriage: Monogamy, consent, age (18 for women, 21 for men)
    - Grounds for divorce: Adultery, cruelty, desertion, mental disorder, etc.
    - Maintenance: Spouse can claim maintenance during and after marriage
    - Custody: Children's custody decided based on best interests of child""",
    
    "divorce": """Divorce in India:
    - Contested divorce: Requires grounds like adultery, cruelty, desertion
    - Mutual consent divorce: Both parties agree, simpler process
    - Procedure: Petition filed in district court, waiting period of 6 months
    - Alimony: Spouse can claim maintenance
    - Custody: Children's custody decided by court
    - Property division: Governed by personal laws and court orders""",
    
    "inheritance": """Inheritance and succession in India:
    - Hindu Succession Act, 1956: Governs succession of Hindu property
    - Muslim Personal Law: Governs succession of Muslim property
    - Indian Succession Act, 1925: Governs succession of Christian and other property
    - Will: Can be made to dispose of property after death
    - Intestate succession: Property distributed according to law if no will
    - Succession certificate: Required to claim property of deceased""",
    
    "bail": """Bail in India:
    - Right to bail: Fundamental right in non-capital offenses
    - Bail conditions: Surety, personal bond, residence restrictions
    - Bail hearing: Conducted before magistrate or judge
    - Grounds for bail: Nature of offense, criminal history, flight risk
    - Bail cancellation: Can be cancelled if conditions violated
    - Anticipatory bail: Can be sought before arrest in certain cases""",
    
    "arrest": """Arrest in India:
    - Police powers: Police can arrest without warrant for cognizable offenses
    - Arrest procedure: Inform of grounds, right to inform family
    - Custody: Police custody limited to 24 hours initially
    - Bail: Right to bail in non-capital offenses
    - Habeas corpus: Can challenge illegal arrest
    - Arrest memo: Must be prepared and signed by witnesses""",
    
    "court": """Indian Court System:
    - Supreme Court: Highest court, constitutional and appellate jurisdiction
    - High Courts: State-level courts, appellate and original jurisdiction
    - District Courts: Trial courts for civil and criminal cases
    - Subordinate Courts: Lower courts for minor cases
    - Jurisdiction: Determined by subject matter, value, and location
    - Appeal: Can appeal to higher courts against lower court decisions""",
}

def get_ai_response(question: str) -> tuple[str, str, float]:
    """
    Get AI response using Google Gemini API or fallback to local knowledge base
    Returns: (response, source, confidence)
    """
    
    # Try to use Google Gemini API
    api_key = os.getenv("GOOGLE_GEMINI_API_KEY")
    if api_key:
        try:
            import google.generativeai as genai
            genai.configure(api_key=api_key)
            model = genai.GenerativeModel('gemini-pro')
            
            prompt = f"""You are a legal expert specializing in Indian law. 
            Answer the following question about Indian law in a clear, concise manner.
            Provide accurate legal information based on Indian laws and regulations.
            
            Question: {question}
            
            Please provide:
            1. A clear answer to the question
            2. Relevant legal provisions or acts
            3. Any important considerations or disclaimers"""
            
            response = model.generate_content(prompt)
            return response.text, "Google Gemini API", 0.95
        except Exception as e:
            print(f"Gemini API error: {e}")
    
    # Fallback to local knowledge base
    question_lower = question.lower()
    
    best_match = None
    best_score = 0
    
    for keyword, answer in LEGAL_KNOWLEDGE_BASE.items():
        # Check for exact keyword match
        if keyword in question_lower:
            score = 1.0
        else:
            # Check for partial matches
            words = question_lower.split()
            matching_words = sum(1 for word in words if word in keyword or keyword in word)
            score = matching_words / len(words) if words else 0
        
        if score > best_score:
            best_score = score
            best_match = answer
    
    if best_match:
        return best_match, "Local Knowledge Base", 0.7 + (best_score * 0.2)
    
    # Default response
    default_response = """I'm LegalEase AI, your legal assistant for Indian law. 
    I can help you with questions about:
    - Indian Penal Code (IPC) and criminal law
    - Constitution of India and fundamental rights
    - Property Rights and real estate law
    - Labor Laws and employment
    - Family Law and succession
    - Civil Law and contracts
    - Court procedures and bail
    - Inheritance and wills
    
    Please ask a specific legal question, and I'll provide accurate information based on Indian laws."""
    
    return default_response, "Local Knowledge Base", 0.5

@router.post("/ask", response_model=ChatResponse)
async def ask_legal_question(chat: ChatMessage):
    """
    Ask a legal question to the AI chatbot
    """
    if not chat.message or len(chat.message.strip()) == 0:
        raise HTTPException(status_code=400, detail="Message cannot be empty")
    
    try:
        response, source, confidence = get_ai_response(chat.message)
        return ChatResponse(
            response=response,
            source=source,
            confidence=confidence
        )
    except Exception as e:
        raise HTTPException(status_code=500, detail=f"Error processing request: {str(e)}")

@router.get("/topics")
async def get_legal_topics():
    """Get list of legal topics available"""
    return {
        "topics": list(LEGAL_KNOWLEDGE_BASE.keys()),
        "description": "Available legal topics for questions",
        "total": len(LEGAL_KNOWLEDGE_BASE)
    }
