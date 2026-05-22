import {
  Brain, Eye, MessageSquare, Cpu, Sparkles, Bot,
  BarChart3, Factory, HeartPulse, ShoppingCart, Building2,
  GraduationCap, Landmark,
} from "lucide-react";

import imgChatbot from "@/assets/ai/ai-chatbot.jpg";
import imgFacerecog from "@/assets/ai/ai-facerecog.jpg";
import imgMl from "@/assets/ai/ai-ml-prediction.jpg";
import imgNlp from "@/assets/ai/ai-nlp.jpg";
import imgPowerbi from "@/assets/ai/ai-powerbi.jpg";
import imgDeeplearning from "@/assets/ai/ai-deeplearning.jpg";
import imgGenai from "@/assets/ai/ai-genai.jpg";
import imgAgentic from "@/assets/ai/ai-agentic.jpg";
import imgVision from "@/assets/ai/ai-vision.jpg";
import imgFraud from "@/assets/ai/ai-fraud.jpg";
import imgFacefilters from "@/assets/ai/ai-facefilters.jpg";
import imgImageenhance from "@/assets/ai/ai-imageenhance.jpg";
import imgBgremover from "@/assets/ai/ai-bgremover.jpg";
import imgPhotorestore from "@/assets/ai/ai-photorestore.jpg";
import imgVideocaption from "@/assets/ai/ai-videocaption.jpg";
import imgObjecttrack from "@/assets/ai/ai-objecttrack.jpg";
import imgVirtualtryon from "@/assets/ai/ai-virtualtryon.jpg";
import imgMeetingnotes from "@/assets/ai/ai-meetingnotes.jpg";
import imgVoiceclone from "@/assets/ai/ai-voiceclone.jpg";
import imgVideogen from "@/assets/ai/ai-videogen.jpg";
import imgMarketing from "@/assets/ai/ai-marketing.jpg";
import imgPersonalagent from "@/assets/ai/ai-personalagent.jpg";
import imgLoan from "@/assets/ai/ai-loan.jpg";
import imgHouseprice from "@/assets/ai/ai-houseprice.jpg";
import imgVehicleprice from "@/assets/ai/ai-vehicleprice.jpg";
import imgResume from "@/assets/ai/ai-resume.jpg";
import imgRecommend from "@/assets/ai/ai-recommend.jpg";
import imgEmotion from "@/assets/ai/ai-emotion.jpg";
import imgVoiceassist from "@/assets/ai/ai-voiceassist.jpg";
import imgCodeassist from "@/assets/ai/ai-codeassist.jpg";
import imgMaintenance from "@/assets/ai/ai-maintenance.jpg";

export type AICategory =
  | "All"
  | "Machine Learning"
  | "Deep Learning"
  | "Computer Vision"
  | "NLP"
  | "Generative AI"
  | "Agentic AI"
  | "Power BI";

export const aiCategories: AICategory[] = [
  "All", "Machine Learning", "Deep Learning", "Computer Vision",
  "NLP", "Generative AI", "Agentic AI", "Power BI",
];

export const aiDomains = [
  { title: "Machine Learning", desc: "Predictive models & intelligent algorithms", icon: Brain },
  { title: "Deep Learning", desc: "Neural networks & advanced pattern recognition", icon: Cpu },
  { title: "Computer Vision", desc: "Image & video analysis systems", icon: Eye },
  { title: "Natural Language Processing", desc: "Text understanding & language models", icon: MessageSquare },
  { title: "Generative AI", desc: "Content creation & LLM-powered tools", icon: Sparkles },
  { title: "Agentic AI", desc: "Autonomous agents & multi-agent systems", icon: Bot },
  { title: "Power BI Analytics", desc: "Data visualization & business intelligence", icon: BarChart3 },
];

export interface AIProject {
  id: string;
  title: string;
  description: string;
  category: AICategory;
  tags: string[];
  image: string;
}

export const aiProjects: AIProject[] = [
  { id: "ai1", title: "AI Chatbot Solution", description: "Intelligent chatbot for customer support automation.", category: "NLP", tags: ["Python", "OpenAI", "LangChain"], image: imgChatbot },
  { id: "ai2", title: "Smart Attendance System", description: "Automated attendance using facial recognition.", category: "Computer Vision", tags: ["OpenCV", "Deep Learning"], image: imgFacerecog },
  { id: "ai3", title: "Loan Approval Prediction", description: "AI model predicting loan eligibility.", category: "Machine Learning", tags: ["Python", "Scikit-learn"], image: imgLoan },
  { id: "ai4", title: "House Price Prediction", description: "AI system predicting property value.", category: "Machine Learning", tags: ["Regression Models", "Python"], image: imgHouseprice },
  { id: "ai5", title: "Used Vehicle Price Prediction", description: "Predicts old vehicle resale price.", category: "Machine Learning", tags: ["Random Forest", "Python"], image: imgVehicleprice },
  { id: "ai6", title: "AI Resume Screening", description: "Automatically ranks resumes using AI.", category: "NLP", tags: ["NLP", "Python"], image: imgResume },
  { id: "ai7", title: "Sales Forecasting Dashboard", description: "Predictive analytics dashboard for businesses.", category: "Power BI", tags: ["Power BI", "DAX"], image: imgPowerbi },
  { id: "ai8", title: "AI Document Analyzer", description: "Extracts insights from documents.", category: "NLP", tags: ["NLP", "Python"], image: imgNlp },
  { id: "ai9", title: "AI Recommendation Engine", description: "Product recommendation system.", category: "Machine Learning", tags: ["Collaborative Filtering", "Python"], image: imgRecommend },
  { id: "ai10", title: "AI Fraud Detection", description: "Detects financial fraud using anomaly detection.", category: "Machine Learning", tags: ["Anomaly Detection", "Python"], image: imgFraud },
  { id: "ai11", title: "Medical Image Diagnosis AI", description: "Detects disease patterns in medical images.", category: "Deep Learning", tags: ["CNN", "TensorFlow"], image: imgDeeplearning },
  { id: "ai12", title: "Emotion Detection System", description: "Identifies facial emotions in real-time.", category: "Computer Vision", tags: ["OpenCV", "Deep Learning"], image: imgEmotion },
  { id: "ai13", title: "AI Voice Assistant", description: "Voice-based assistant for task automation.", category: "NLP", tags: ["Speech Recognition", "Python"], image: imgVoiceassist },
  { id: "ai14", title: "Generative AI Content Creator", description: "Auto content generation system.", category: "Generative AI", tags: ["GPT", "LangChain"], image: imgGenai },
  { id: "ai15", title: "AI Code Assistant", description: "Coding assistant powered by LLM.", category: "Generative AI", tags: ["LLM", "Python"], image: imgCodeassist },
  { id: "ai16", title: "Agentic AI Task Automation", description: "Autonomous agents completing complex tasks.", category: "Agentic AI", tags: ["LangChain", "Python"], image: imgAgentic },
  { id: "ai17", title: "Multi-Agent Collaboration", description: "Agents cooperating to solve workflows.", category: "Agentic AI", tags: ["CrewAI", "Python"], image: imgPersonalagent },
  { id: "ai18", title: "MCP Integration Platform", description: "Multi-agent coordination platform.", category: "Agentic AI", tags: ["MCP", "LangChain"], image: imgMl },
  { id: "ai19", title: "AI Smart Surveillance", description: "Real-time threat detection system.", category: "Computer Vision", tags: ["YOLO", "OpenCV"], image: imgVision },
  { id: "ai20", title: "Predictive Maintenance AI", description: "Predicts equipment failure before it happens.", category: "Machine Learning", tags: ["Time Series", "Python"], image: imgMaintenance },
];

export const advancedAIProjects: AIProject[] = [
  { id: "adv1", title: "AI Snapchat Style Face Filters", description: "Real-time face filters similar to Snapchat and Instagram.", category: "Computer Vision", tags: ["OpenCV", "MediaPipe", "Deep Learning"], image: imgFacefilters },
  { id: "adv2", title: "Blur to Clear Image Enhancement", description: "Converts blurry images into clear high-resolution images.", category: "Deep Learning", tags: ["Super Resolution GAN", "PyTorch"], image: imgImageenhance },
  { id: "adv3", title: "AI Image Background Remover", description: "Automatically removes image backgrounds for e-commerce.", category: "Computer Vision", tags: ["U-Net", "DeepLab"], image: imgBgremover },
  { id: "adv4", title: "AI Photo Restoration System", description: "Restores old damaged photographs automatically.", category: "Deep Learning", tags: ["GAN Models"], image: imgPhotorestore },
  { id: "adv5", title: "AI Video Caption Generator", description: "Generates captions automatically for videos.", category: "NLP", tags: ["Transformers", "Computer Vision"], image: imgVideocaption },
  { id: "adv6", title: "AI Video Object Tracking", description: "Tracks objects and people in surveillance footage.", category: "Computer Vision", tags: ["YOLO", "Deep SORT"], image: imgObjecttrack },
  { id: "adv7", title: "AI Virtual Try-On System", description: "Lets users try clothes virtually online.", category: "Computer Vision", tags: ["Deep Learning", "Image Transformation"], image: imgVirtualtryon },
  { id: "adv8", title: "AI Meeting Notes Generator", description: "Converts meeting audio into structured notes.", category: "NLP", tags: ["Speech-to-Text", "Generative AI"], image: imgMeetingnotes },
  { id: "adv9", title: "AI Voice Cloning System", description: "Generates synthetic voice from small samples.", category: "Deep Learning", tags: ["Tacotron", "VITS"], image: imgVoiceclone },
  { id: "adv10", title: "AI Video Generator", description: "Generates marketing videos automatically from text prompts.", category: "Generative AI", tags: ["Diffusion Models"], image: imgVideogen },
  { id: "adv11", title: "AI Marketing Content Generator", description: "Auto generates blog posts, ads and marketing content.", category: "Generative AI", tags: ["LLMs"], image: imgMarketing },
  { id: "adv12", title: "AI Personal Assistant Agent", description: "Autonomous assistant that performs tasks online.", category: "Agentic AI", tags: ["LLM Agents", "Automation"], image: imgPersonalagent },
];

export const aiStats = [
  { value: 50, suffix: "+", label: "AI Projects Built" },
  { value: 30, suffix: "+", label: "AI Models Deployed" },
  { value: 40, suffix: "+", label: "Businesses Served" },
  { value: 25, suffix: "+", label: "AI Integrations" },
];

export const industries = [
  { title: "Finance", icon: Landmark, desc: "Fraud detection, risk analysis & trading algorithms" },
  { title: "Healthcare", icon: HeartPulse, desc: "Medical imaging, diagnostics & patient analytics" },
  { title: "Retail", icon: ShoppingCart, desc: "Recommendations, demand forecasting & pricing" },
  { title: "Real Estate", icon: Building2, desc: "Price prediction, market analysis & valuation" },
  { title: "Education", icon: GraduationCap, desc: "Adaptive learning, grading & content generation" },
  { title: "Manufacturing", icon: Factory, desc: "Predictive maintenance, quality control & automation" },
];

export const techStack = [
  "Python", "TensorFlow", "PyTorch", "OpenCV", "Scikit-learn",
  "LangChain", "OpenAI", "HuggingFace", "Power BI", "FastAPI",
];

export const futureInnovations = [
  { title: "Autonomous Agents", desc: "Self-operating AI systems that plan, decide, and act independently." },
  { title: "AI Copilots", desc: "Intelligent assistants embedded in every workflow and application." },
  { title: "AI Automation Systems", desc: "End-to-end automated pipelines replacing manual processes." },
  { title: "Intelligent Dashboards", desc: "Self-updating analytics that surface insights proactively." },
];
