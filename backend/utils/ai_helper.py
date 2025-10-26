"""
AI helper utilities for legal question processing
"""

def extract_keywords(question: str) -> list:
    """Extract keywords from legal question"""
    keywords = []
    legal_terms = [
        "ipc", "constitution", "property", "labor", "family",
        "criminal", "civil", "contract", "marriage", "divorce",
        "theft", "assault", "murder", "rights", "law"
    ]
    
    question_lower = question.lower()
    for term in legal_terms:
        if term in question_lower:
            keywords.append(term)
    
    return keywords

def calculate_confidence(response_length: int, source: str) -> float:
    """Calculate confidence score for response"""
    base_confidence = 0.5
    
    if source == "Google Gemini API":
        base_confidence = 0.95
    elif source == "Local Knowledge Base":
        base_confidence = 0.7
    
    # Adjust based on response length
    if response_length > 200:
        base_confidence += 0.1
    
    return min(base_confidence, 1.0)
