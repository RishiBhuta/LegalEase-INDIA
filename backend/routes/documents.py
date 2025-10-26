"""
Legal documents and resources route
"""

from fastapi import APIRouter
from pydantic import BaseModel
from typing import List, Optional

router = APIRouter()

class Document(BaseModel):
    """Legal document model"""
    id: str
    title: str
    description: str
    category: str
    url: str
    file_type: str

class DocumentResponse(BaseModel):
    """Document response model"""
    documents: List[Document]
    total: int

# Comprehensive legal documents database
LEGAL_DOCUMENTS = [
    # Constitutional Law
    {
        "id": "constitution",
        "title": "Constitution of India",
        "description": "The supreme law of India adopted on January 26, 1950. Contains fundamental rights, directive principles, and structure of government.",
        "category": "Constitutional Law",
        "url": "https://www.india.gov.in/my-government/constitution-india",
        "file_type": "PDF"
    },
    {
        "id": "fundamental-rights",
        "title": "Fundamental Rights (Part III)",
        "description": "Articles 12-35 of the Constitution guaranteeing rights to equality, freedom, exploitation, religion, culture, and education.",
        "category": "Constitutional Law",
        "url": "https://www.india.gov.in/my-government/constitution-india",
        "file_type": "PDF"
    },
    
    # Criminal Law
    {
        "id": "ipc-1860",
        "title": "Indian Penal Code, 1860",
        "description": "The main criminal law of India covering all criminal offenses, punishments, and legal procedures for criminal matters.",
        "category": "Criminal Law",
        "url": "https://www.indiacode.nic.in/show-pdf?actid=AC_CEN_5_23_00037_186045_1",
        "file_type": "PDF"
    },
    {
        "id": "crpc-1973",
        "title": "Code of Criminal Procedure, 1973",
        "description": "Procedural law for criminal cases in India, governing investigation, arrest, bail, trial, and conviction procedures.",
        "category": "Criminal Law",
        "url": "https://www.indiacode.nic.in/show-pdf?actid=AC_CEN_5_23_00021_197345_1",
        "file_type": "PDF"
    },
    {
        "id": "evidence-act",
        "title": "Indian Evidence Act, 1872",
        "description": "Governs admissibility and presentation of evidence in criminal and civil cases in Indian courts.",
        "category": "Criminal Law",
        "url": "https://www.indiacode.nic.in/show-pdf?actid=AC_CEN_5_23_00011_187245_1",
        "file_type": "PDF"
    },
    
    # Civil Law
    {
        "id": "contract-act",
        "title": "Indian Contract Act, 1872",
        "description": "Governs contracts and agreements in India, defining offer, acceptance, consideration, and remedies for breach.",
        "category": "Civil Law",
        "url": "https://www.indiacode.nic.in/show-pdf?actid=AC_CEN_5_23_00009_187245_1",
        "file_type": "PDF"
    },
    {
        "id": "cpc-1908",
        "title": "Code of Civil Procedure, 1908",
        "description": "Governs civil procedure in Indian courts, including jurisdiction, filing suits, evidence, and judgment procedures.",
        "category": "Civil Law",
        "url": "https://www.indiacode.nic.in/show-pdf?actid=AC_CEN_5_23_00005_190845_1",
        "file_type": "PDF"
    },
    {
        "id": "specific-relief",
        "title": "Specific Relief Act, 1963",
        "description": "Governs specific remedies available in civil cases, including injunctions, specific performance, and rectification.",
        "category": "Civil Law",
        "url": "https://www.indiacode.nic.in/show-pdf?actid=AC_CEN_5_23_00052_196345_1",
        "file_type": "PDF"
    },
    
    # Property Law
    {
        "id": "property-act",
        "title": "Transfer of Property Act, 1882",
        "description": "Governs the transfer of immovable property in India, including sale, lease, mortgage, and easement.",
        "category": "Property Law",
        "url": "https://www.indiacode.nic.in/show-pdf?actid=AC_CEN_5_23_00016_188245_1",
        "file_type": "PDF"
    },
    {
        "id": "registration-act",
        "title": "Registration Act, 1908",
        "description": "Governs registration of documents related to immovable property, ensuring legal validity and authenticity.",
        "category": "Property Law",
        "url": "https://www.indiacode.nic.in/show-pdf?actid=AC_CEN_5_23_00006_190845_1",
        "file_type": "PDF"
    },
    {
        "id": "land-acquisition",
        "title": "Land Acquisition Act, 2013",
        "description": "Governs acquisition of land by government for public purposes, ensuring fair compensation and rehabilitation.",
        "category": "Property Law",
        "url": "https://www.indiacode.nic.in/show-pdf?actid=AC_CEN_5_23_00099_201345_1",
        "file_type": "PDF"
    },
    
    # Family Law
    {
        "id": "hindu-marriage",
        "title": "Hindu Marriage Act, 1955",
        "description": "Governs marriage, divorce, maintenance, and guardianship for Hindu, Buddhist, Sikh, and Jain communities.",
        "category": "Family Law",
        "url": "https://www.indiacode.nic.in/show-pdf?actid=AC_CEN_5_23_00025_195545_1",
        "file_type": "PDF"
    },
    {
        "id": "succession-act",
        "title": "Indian Succession Act, 1925",
        "description": "Governs succession and inheritance of property for Christians, Parsis, and other communities not covered by personal laws.",
        "category": "Family Law",
        "url": "https://www.indiacode.nic.in/show-pdf?actid=AC_CEN_5_23_00039_192545_1",
        "file_type": "PDF"
    },
    {
        "id": "hindu-succession",
        "title": "Hindu Succession Act, 1956",
        "description": "Governs succession and inheritance of property for Hindu, Buddhist, Sikh, and Jain communities.",
        "category": "Family Law",
        "url": "https://www.indiacode.nic.in/show-pdf?actid=AC_CEN_5_23_00030_195645_1",
        "file_type": "PDF"
    },
    {
        "id": "maintenance-parents",
        "title": "Maintenance and Welfare of Parents Act, 2007",
        "description": "Ensures maintenance and welfare of parents and senior citizens by their children and relatives.",
        "category": "Family Law",
        "url": "https://www.indiacode.nic.in/show-pdf?actid=AC_CEN_5_23_00061_200745_1",
        "file_type": "PDF"
    },
    
    # Labor Law
    {
        "id": "industrial-disputes",
        "title": "Industrial Disputes Act, 1947",
        "description": "Governs industrial relations, dispute resolution, and workers' rights in industrial establishments.",
        "category": "Labor Law",
        "url": "https://www.indiacode.nic.in/show-pdf?actid=AC_CEN_5_23_00017_194745_1",
        "file_type": "PDF"
    },
    {
        "id": "factories-act",
        "title": "Factories Act, 1948",
        "description": "Regulates working conditions, safety, health, and welfare of workers in factories.",
        "category": "Labor Law",
        "url": "https://www.indiacode.nic.in/show-pdf?actid=AC_CEN_5_23_00020_194845_1",
        "file_type": "PDF"
    },
    {
        "id": "minimum-wages",
        "title": "Minimum Wages Act, 1948",
        "description": "Ensures payment of minimum wages to workers in various industries and occupations.",
        "category": "Labor Law",
        "url": "https://www.indiacode.nic.in/show-pdf?actid=AC_CEN_5_23_00019_194845_1",
        "file_type": "PDF"
    },
    {
        "id": "gratuity-act",
        "title": "Payment of Gratuity Act, 1972",
        "description": "Governs payment of gratuity to workers on retirement, resignation, or termination of employment.",
        "category": "Labor Law",
        "url": "https://www.indiacode.nic.in/show-pdf?actid=AC_CEN_5_23_00034_197245_1",
        "file_type": "PDF"
    },
    {
        "id": "code-wages",
        "title": "Code on Wages, 2019",
        "description": "Consolidates four major wage-related laws into one unified framework for better worker protection.",
        "category": "Labor Law",
        "url": "https://www.indiacode.nic.in/show-pdf?actid=AC_CEN_5_23_00089_201945_1",
        "file_type": "PDF"
    },
    {
        "id": "code-social-security",
        "title": "Code on Social Security, 2020",
        "description": "Provides social security coverage to workers including health insurance, disability, and old age benefits.",
        "category": "Labor Law",
        "url": "https://www.indiacode.nic.in/show-pdf?actid=AC_CEN_5_23_00091_202045_1",
        "file_type": "PDF"
    },
    
    # Consumer Law
    {
        "id": "consumer-protection",
        "title": "Consumer Protection Act, 2019",
        "description": "Protects consumer rights and provides remedies for defective products and unfair trade practices.",
        "category": "Consumer Law",
        "url": "https://www.indiacode.nic.in/show-pdf?actid=AC_CEN_5_23_00088_201945_1",
        "file_type": "PDF"
    },
    
    # Tax Law
    {
        "id": "income-tax",
        "title": "Income Tax Act, 1961",
        "description": "Governs taxation of income in India, including assessment, collection, and penalties for non-compliance.",
        "category": "Tax Law",
        "url": "https://www.indiacode.nic.in/show-pdf?actid=AC_CEN_5_23_00043_196145_1",
        "file_type": "PDF"
    },
    {
        "id": "gst-act",
        "title": "Goods and Services Tax Act, 2017",
        "description": "Governs the Goods and Services Tax (GST) system in India, replacing multiple indirect taxes.",
        "category": "Tax Law",
        "url": "https://www.indiacode.nic.in/show-pdf?actid=AC_CEN_5_23_00084_201745_1",
        "file_type": "PDF"
    },
    
    # Intellectual Property
    {
        "id": "patents-act",
        "title": "Patents Act, 1970",
        "description": "Governs patent protection for inventions, including filing, examination, and enforcement of patent rights.",
        "category": "Intellectual Property",
        "url": "https://www.indiacode.nic.in/show-pdf?actid=AC_CEN_5_23_00057_197045_1",
        "file_type": "PDF"
    },
    {
        "id": "copyright-act",
        "title": "Copyright Act, 1957",
        "description": "Protects literary, dramatic, musical, and artistic works, including software and digital content.",
        "category": "Intellectual Property",
        "url": "https://www.indiacode.nic.in/show-pdf?actid=AC_CEN_5_23_00014_195745_1",
        "file_type": "PDF"
    },
    {
        "id": "trademarks-act",
        "title": "Trade Marks Act, 1999",
        "description": "Governs registration and protection of trademarks, service marks, and collective marks in India.",
        "category": "Intellectual Property",
        "url": "https://www.indiacode.nic.in/show-pdf?actid=AC_CEN_5_23_00049_199945_1",
        "file_type": "PDF"
    },
    
    # Environmental Law
    {
        "id": "environment-protection",
        "title": "Environment Protection Act, 1986",
        "description": "Provides framework for environmental protection, pollution control, and sustainable development.",
        "category": "Environmental Law",
        "url": "https://www.indiacode.nic.in/show-pdf?actid=AC_CEN_5_23_00053_198645_1",
        "file_type": "PDF"
    },
    {
        "id": "water-pollution",
        "title": "Water Pollution Control Act, 1974",
        "description": "Governs prevention and control of water pollution from industrial and other sources.",
        "category": "Environmental Law",
        "url": "https://www.indiacode.nic.in/show-pdf?actid=AC_CEN_5_23_00048_197445_1",
        "file_type": "PDF"
    },
    
    # Cyber Law
    {
        "id": "it-act",
        "title": "Information Technology Act, 2000",
        "description": "Governs electronic commerce, digital signatures, cybercrime, and data protection in India.",
        "category": "Cyber Law",
        "url": "https://www.indiacode.nic.in/show-pdf?actid=AC_CEN_5_23_00054_200045_1",
        "file_type": "PDF"
    },
]

@router.get("/all", response_model=DocumentResponse)
async def get_all_documents():
    """Get all legal documents"""
    return DocumentResponse(
        documents=[Document(**doc) for doc in LEGAL_DOCUMENTS],
        total=len(LEGAL_DOCUMENTS)
    )

@router.get("/category/{category}", response_model=DocumentResponse)
async def get_documents_by_category(category: str):
    """Get documents by category"""
    filtered = [doc for doc in LEGAL_DOCUMENTS if doc["category"].lower() == category.lower()]
    return DocumentResponse(
        documents=[Document(**doc) for doc in filtered],
        total=len(filtered)
    )

@router.get("/categories")
async def get_document_categories():
    """Get available document categories"""
    categories = sorted(list(set(doc["category"] for doc in LEGAL_DOCUMENTS)))
    return {"categories": categories}

@router.get("/search")
async def search_documents(query: str):
    """Search documents by title or description"""
    query_lower = query.lower()
    filtered = [
        doc for doc in LEGAL_DOCUMENTS
        if query_lower in doc["title"].lower() or 
           query_lower in doc["description"].lower()
    ]
    return DocumentResponse(
        documents=[Document(**doc) for doc in filtered],
        total=len(filtered)
    )
