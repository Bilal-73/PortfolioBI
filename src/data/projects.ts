export interface ProjectLink {
  label: string;
  url: string;
}

export type ProjectCategory = "RAG" | "Computer vision" | "NLP" | "Agents" | "Other";

export interface Project {
  id: string;
  title: string;
  area: string;
  /** Bucket used by the filter chips on the projects grid. */
  category: ProjectCategory;
  description: string;
  /** First link is the primary one the title points to. */
  links: ProjectLink[];
  technologies: string[];
  featured?: boolean;
  /** Has a case-study page at /work/:id (content lives in caseStudies.ts). */
  caseStudy?: boolean;
  /** Optional screenshot in /public, shown on the large cards. */
  image?: string;
  /** Card visual: which small animated SVG to draw (see ProjectViz.tsx). */
  viz: ProjectViz;
  /** Card accent hue (HSL degrees). */
  hue: number;
  /** Caption under the visual; text in [brackets] is highlighted. */
  vizLabel: string;
  /** Short note in the card footer. */
  note: string;
  /** One-line summary on the back of the card; text in [brackets] is highlighted. */
  oneLiner: string;
}

export type ProjectViz = "graph" | "docs" | "page" | "face" | "mail" | "fields" | "flow" | "boxes" | "term" | "langs" | "chat" | "hub";

const gh = (repo: string) => `https://github.com/Bilal-73/${repo}`;

export const projects: Project[] = [
  {
    id: "ns-vqa",
    viz: "graph",
    hue: 72,
    vizLabel: "YOLO → [scene graph] → answer",
    note: "Led the team · Best FYP",
    oneLiner: "Ask your phone [what's in front of you], out loud, and get an answer reasoned from a scene graph.",
    title: "Neuro-Symbolic Visual Question Answering",
    area: "Computer vision · Final-year project",
    category: "Computer vision",
    description:
      "A voice-driven assistant for blind and visually impaired users. The phone captures a frame, the user asks a question out loud, and a hybrid engine answers from a scene graph built over YOLO detections, falling back across grammar, pattern and ML-based reasoning. A temporal mode watches a fixed camera and reports who comes and goes.",
    links: [
      { label: "Backend", url: gh("NueroSymbolicVisualQuestionAnwering-Backend") },
      { label: "Mobile app", url: gh("NueroSymbolicVisualQuestionAnwering-FrontEnd") },
    ],
    technologies: ["Flask", "YOLO", "Whisper", "Knowledge graphs", "React Native", "SQL Server"],
    featured: true,
    caseStudy: true,
  },
  {
    id: "medical-rag",
    viz: "docs",
    hue: 190,
    vizLabel: "10 papers · answer cites [[3]]",
    note: "Evaluated with RAGAS",
    oneLiner: "Q&A over ten diabetes papers where [every answer cites its source], checked with RAGAS.",
    title: "Medical RAG",
    area: "Multimodal RAG",
    category: "RAG",
    description:
      "Question answering over ten research papers on metformin and glycaemic control, where a wrong answer is costly. Text, tables and figure captions are all retrievable through hybrid dense and sparse search with reranking, every answer carries citations, and retrieval and generation are evaluated separately with a golden QA set and RAGAS.",
    links: [{ label: "Code", url: gh("DiabetesMedicalRAG") }],
    technologies: ["Docling", "Qdrant", "Azure OpenAI", "RAGAS", "Streamlit"],
    featured: true,
    caseStudy: true,
  },
  {
    id: "doculens",
    viz: "page",
    hue: 265,
    vizLabel: "text · [tables] · figures",
    note: "Retrieval logs on every answer",
    oneLiner: "Chat with PDFs, [tables and figures too], with logs showing why each chunk was picked.",
    title: "Doculens",
    area: "Multimodal RAG",
    category: "RAG",
    description:
      "Chat with PDFs, including their tables and figures, not just the text. Every answer comes with retrieval logs, so you can see why a chunk was or wasn't picked.",
    links: [{ label: "Code", url: gh("doculens") }],
    technologies: ["Docling", "CLIP", "Qdrant", "Redis", "Azure OpenAI", "FastAPI"],
    featured: true,
  },
  {
    id: "gatekeeper-ai",
    viz: "face",
    hue: 150,
    vizLabel: "match · [liveness] · gesture",
    note: "Contactless kiosk",
    oneLiner: "A contactless kiosk that checks [face, liveness and a hand gesture] to verify who you are.",
    title: "Gate Keeper AI",
    area: "Computer vision",
    category: "Computer vision",
    description:
      "A contactless identity-verification kiosk. It matches a face against enrolled users, rejects spoofing attempts with a liveness check, and asks for a hand gesture to confirm.",
    links: [{ label: "Code", url: gh("gatekeeper-ai") }],
    technologies: ["FastAPI", "InsightFace", "Qdrant", "MediaPipe"],
    featured: true,
  },
  {
    id: "phishing-spam",
    viz: "mail",
    hue: 320,
    vizLabel: "legit · spam · [phishing]",
    note: "Real-time API",
    oneLiner: "Sorts emails into [phishing, spam or legit], served in real time through FastAPI.",
    title: "Phishing & Spam Detection",
    area: "NLP",
    category: "NLP",
    description:
      "Classifies emails as phishing, spam or legitimate. SMOTE rebalances the skewed classes before training, and predictions are served in real time through a FastAPI endpoint.",
    links: [{ label: "Code", url: gh("Phishing-and-Spam-Detection") }],
    technologies: ["FastAPI", "scikit-learn", "TF-IDF", "SMOTE", "Random Forest"],
    featured: true,
  },
  {
    id: "resume-classification",
    viz: "fields",
    hue: 30,
    vizLabel: "résumé → [category] + skills",
    note: "Parse + classify",
    oneLiner: "Send in a résumé, get back [contact details, skills and a job category].",
    title: "Resume Classification & Extraction",
    area: "NLP",
    category: "NLP",
    description: "An API that pulls contact details and skills out of a résumé and predicts its job category.",
    links: [{ label: "Code", url: gh("Resume-Classification-and-Details-Extraction") }],
    technologies: ["FastAPI", "TF-IDF", "Random Forest"],
  },
  {
    id: "langchain-agents",
    viz: "flow",
    hue: 72,
    vizLabel: "plan → [tool] → answer",
    note: "Tool calling",
    oneLiner: "A LangChain assistant that [reaches for a calculator or search] when it needs one.",
    title: "LangChain Agents",
    area: "Agents",
    category: "Agents",
    description: "A tool-using LangChain assistant with calculator and search tools and separate prompt modules.",
    links: [{ label: "Code", url: gh("langchain-agents") }],
    technologies: ["LangChain", "OpenAI"],
  },
  {
    id: "yolov8-video",
    viz: "boxes",
    hue: 190,
    vizLabel: "[frame by frame]",
    note: "Upload → labelled video",
    oneLiner: "Upload a video, get it back with [every object labelled], frame by frame.",
    title: "YOLOv8 Video Object Detection",
    area: "Computer vision",
    category: "Computer vision",
    description: "Upload a video and get it back with detected objects labelled, frame by frame.",
    links: [{ label: "Code", url: gh("YOLOv8-Video-Object-Detection") }],
    technologies: ["Flask", "YOLOv8"],
  },
  {
    id: "streamlit-fastapi-course",
    viz: "term",
    hue: 110,
    vizLabel: "[live-coding] session",
    note: "Ran the session",
    oneLiner: "Live-coding demos ending in a [Streamlit client talking to a FastAPI backend].",
    title: "Streamlit & FastAPI Workshop",
    area: "Teaching",
    category: "Other",
    description: "Live-coding demos for a Streamlit and FastAPI session, ending with a Streamlit client calling a FastAPI RAG-style backend.",
    links: [{ label: "Code", url: gh("StreamlitBasicCourse") }],
    technologies: ["Streamlit", "FastAPI"],
  },
  {
    id: "neural-mt",
    viz: "langs",
    hue: 265,
    vizLabel: "MarianMT · [EN DE FR]",
    note: "Hugging Face",
    oneLiner: "English, German and French translation with [pretrained MarianMT models].",
    title: "Neural Machine Translation",
    area: "NLP",
    category: "NLP",
    description: "English, German and French translation with pretrained MarianMT models from Hugging Face.",
    links: [
      {
        label: "Code",
        url: gh("MultiLang-Translator-Neural-Machine-Translation-with-HuggingFace-Transformers"),
      },
    ],
    technologies: ["Transformers", "PyTorch"],
  },
  {
    id: "chatbot-faqs",
    viz: "chat",
    hue: 150,
    vizLabel: "cosine [similarity]",
    note: "Retrieval bot",
    oneLiner: "An FAQ bot that answers with the [closest matching question] by cosine similarity.",
    title: "ChatBotFAQs",
    area: "NLP",
    category: "NLP",
    description: "An FAQ bot that answers with the closest matching question by cosine similarity.",
    links: [{ label: "Code", url: gh("ChatBotFAQs") }],
    technologies: ["Flask", "TF-IDF", "scikit-learn"],
  },
  {
    id: "multilang-translator",
    viz: "hub",
    hue: 320,
    vizLabel: "[6] languages",
    note: "Flask app",
    oneLiner: "A Flask app that translates between [six languages].",
    title: "Multi-language Translator",
    area: "Web",
    category: "Other",
    description: "A Flask app translating between English, French, German, Spanish, Italian and Hindi.",
    links: [{ label: "Code", url: gh("MultiLang-Translator-using-DeepTranslator") }],
    technologies: ["Flask", "deep-translator"],
  },
];
