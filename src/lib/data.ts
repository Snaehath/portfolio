/** Text shown to visitors, in both site languages. `**bold**` is supported in bullets. */
export interface LocalizedText {
  en: string;
  de: string;
}

export interface Experience {
  id: string;
  role: string;
  company: string;
  type: "Full-time" | "Internship";
  period: LocalizedText;
  stack: string[];
  bullets: LocalizedText[];
}

export interface ProjectLink {
  label: "Live demo" | "Website" | "GitHub";
  url: string;
}

export interface Project {
  id: string;
  name: string;
  year: string;
  /** Names must match `skills` exactly for the skill search to find the project. */
  stack: string[];
  summary: LocalizedText;
  links: ProjectLink[];
  /** Present on projects shown on the main page; the rest appear under "All projects". */
  featured?: {
    kind: "model" | "product";
    bullets: LocalizedText[];
    /** Shown for models only. */
    metrics?: { value: string; label: LocalizedText }[];
    image?: { src: string; alt: LocalizedText };
  };
}

export interface Hackathon {
  title: string;
  year: string;
  detail: LocalizedText;
  link?: string;
}

export const CONTACT = {
  name: "Snaehath P",
  email: "snaehath972002@gmail.com",
  github: "https://github.com/Snaehath",
  linkedin: "https://www.linkedin.com/in/snaehath-p-755997364/",
  source: "https://github.com/Snaehath/portfolio",
  resume: "resume.pdf",
};

export const EXPERIENCE: Experience[] = [
  {
    id: "goodbards",
    role: "Software Developer",
    company: "GoodBards",
    type: "Full-time",
    period: { en: "Sep 2025 – May 2026", de: "Sep. 2025 – Mai 2026" },
    stack: ["React", "Next.js", "TypeScript", "Tailwind", "Shadcn"],
    bullets: [
      {
        en: "Architected the core of the **customer data platform (CDP)**: unified **Contacts and Companies** modules and an extensible **Custom Field System** that lets users expand entity schemas at runtime.",
        de: "Architektur des Kerns der **Customer Data Platform (CDP)**: einheitliche Module für **Kontakte und Unternehmen** sowie ein erweiterbares **Custom-Field-System**, mit dem Nutzer Datenschemata zur Laufzeit erweitern.",
      },
      {
        en: "Developed the **import pipeline** for large-scale **CSV bulk uploads**, with automated entity provisioning, job history and progress tracking.",
        de: "Entwicklung der **Import-Pipeline** für umfangreiche **CSV-Massenimporte** mit automatischer Anlage von Datensätzen, Job-Historie und Fortschrittsanzeige.",
      },
      {
        en: "Built the **segmentation engine**, using multi-condition query logic for real-time cohort tracking and targeted campaigns.",
        de: "Aufbau der **Segmentierungs-Engine** mit kombinierbaren Abfragebedingungen für Echtzeit-Kohorten und zielgerichtete Kampagnen.",
      },
      {
        en: "Developed the **AI Translation Studio** with chain-of-thought auditing and a central **Prompt Studio** for versioned agent orchestration.",
        de: "Entwicklung des **AI Translation Studio** mit nachvollziehbaren Gedankenketten (Chain-of-Thought) und eines zentralen **Prompt Studio** zur versionierten Agenten-Orchestrierung.",
      },
      {
        en: "Added **OCR business-card ingestion**, an **email marketing engine** and a **social media hub** for multi-platform scheduling.",
        de: "Ergänzung um **OCR-Erfassung von Visitenkarten**, eine **E-Mail-Marketing-Engine** und einen **Social-Media-Hub** zur plattformübergreifenden Planung.",
      },
    ],
  },
  {
    id: "cmrl",
    role: "Deep Learning Engineer",
    company: "CMRL (Chennai Metro)",
    type: "Internship",
    period: { en: "Mar – May 2024", de: "März – Mai 2024" },
    stack: ["Python", "YOLOv8", "OCR", "Flask", "OpenCV"],
    bullets: [
      {
        en: "Built a **vehicle classification system** with HSV color detection and OCR, and integrated it into metro POS machines through a Flask API. Each vehicle is processed in **under 2 seconds**.",
        de: "Entwicklung eines **Systems zur Fahrzeugklassifizierung** mit HSV-Farberkennung und OCR, per Flask-API in die POS-Geräte der Metro integriert; Verarbeitung in **unter 2 Sekunden**.",
      },
    ],
  },
];

export const PROJECTS: Project[] = [
  {
    id: "tinytts",
    name: "TinyTTS",
    year: "2026",
    stack: ["Python", "PyTorch"],
    summary: {
      en: "Compact English text-to-speech model, trained and run on a 4 GB laptop GPU.",
      de: "Kompaktes englisches Text-to-Speech-Modell, trainiert und betrieben auf einer Laptop-GPU mit 4 GB.",
    },
    links: [{ label: "GitHub", url: "https://github.com/Snaehath/Tinytts" }],
    featured: {
      kind: "model",
      metrics: [
        { value: "18M", label: { en: "parameters", de: "Parameter" } },
        { value: "5.8%", label: { en: "word error rate (real speech: 3.6%)", de: "Wortfehlerrate (echte Sprache: 3,6 %)" } },
        { value: "25×", label: { en: "faster than real time", de: "schneller als Echtzeit" } },
      ],
      bullets: [
        {
          en: "**Flow-matching** mel decoder with a Transformer text encoder and a pretrained Vocos vocoder.",
          de: "**Flow-Matching**-Mel-Decoder mit Transformer-Textencoder und vortrainiertem Vocos-Vocoder.",
        },
        {
          en: "Word error rate was measured on 100 held-out sentences with an independent speech recognizer. You can hear this model at the top of the page.",
          de: "Gemessen an 100 zurückgehaltenen Sätzen mit einem unabhängigen Spracherkenner. Die Stimme oben auf dieser Seite ist dieses Modell.",
        },
      ],
    },
  },
  {
    id: "tinytext",
    name: "TinyText",
    year: "2026",
    stack: ["Python", "PyTorch", "SFT"],
    summary: {
      en: "Language model built from scratch in PyTorch: tokenizer, pretraining, instruction tuning and local inference.",
      de: "Von Grund auf in PyTorch entwickeltes Sprachmodell: Tokenizer, Vortraining, Instruction-Tuning und lokale Inferenz.",
    },
    links: [{ label: "GitHub", url: "https://github.com/Snaehath/tinytext" }],
    featured: {
      kind: "model",
      metrics: [
        { value: "19.27M", label: { en: "parameters", de: "Parameter" } },
        { value: "400M", label: { en: "training tokens", de: "Trainings-Tokens" } },
        { value: "~86", label: { en: "tokens per second on a CPU", de: "Tokens pro Sekunde auf der CPU" } },
      ],
      bullets: [
        {
          en: "Modern decoder design (**grouped-query attention**, RoPE, SwiGLU) that needs less than 90 MB of VRAM on a GPU.",
          de: "Moderne Decoder-Architektur (**Grouped-Query Attention**, RoPE, SwiGLU), die auf der GPU weniger als 90 MB VRAM belegt.",
        },
        {
          en: "A bounded reasoning layer handles arithmetic and constrained outputs deterministically instead of guessing.",
          de: "Eine begrenzte Reasoning-Schicht löst Arithmetik und Ausgaben mit festen Vorgaben deterministisch, statt zu raten.",
        },
      ],
    },
  },
  {
    id: "ai-author-pipeline",
    name: "AI Author Pipeline",
    year: "2026",
    stack: ["Python", "PyTorch", "SFT", "DPO", "Ollama"],
    summary: {
      en: "Turns a one-paragraph premise into a planned novel and keeps a small local model consistent while it writes.",
      de: "Macht aus einer kurzen Prämisse einen geplanten Roman und hält ein kleines lokales Modell beim Schreiben konsistent.",
    },
    links: [{ label: "GitHub", url: "https://github.com/Snaehath/AI-Author-Pipeline" }],
    featured: {
      kind: "model",
      metrics: [
        { value: "20→80%", label: { en: "valid scenes", de: "gültige Szenen" } },
        { value: "−80%", label: { en: "continuity violations", de: "Kontinuitätsfehler" } },
        { value: "1.5B", label: { en: "parameters in the writer model", de: "Parameter im Schreibmodell" } },
      ],
      bullets: [
        {
          en: "A deterministic **state compiler** rejects scenes that break story continuity and guides best-of-N selection.",
          de: "Ein deterministischer **State-Compiler** verwirft Szenen mit Kontinuitätsfehlern und steuert die Best-of-N-Auswahl.",
        },
        {
          en: "Includes a **QLoRA** fine-tuning pipeline that runs on a 4 GB GPU.",
          de: "Enthält eine **QLoRA**-Fine-Tuning-Pipeline, die auf einer 4-GB-GPU läuft.",
        },
      ],
    },
  },
  {
    id: "readhub",
    name: "ReadHub",
    year: "2025",
    stack: ["Next.js", "React", "TypeScript", "Node.js", "Express.js", "MongoDB", "SSE", "Tool-calling agents"],
    summary: {
      en: "AI news and reading platform with a research agent that answers questions from a news archive and book catalog, with citations.",
      de: "KI-gestützte Nachrichten- und Leseplattform mit einem Rechercheagenten, der auf Basis eines Nachrichtenarchivs und Buchkatalogs mit Quellenangaben antwortet.",
    },
    links: [
      { label: "Live demo", url: "https://readhub-frontend.vercel.app/" },
      { label: "GitHub", url: "https://github.com/Snaehath/readhub-backend" },
    ],
    featured: {
      kind: "product",
      image: {
        src: "projects/readhub.webp",
        alt: { en: "ReadHub home page with a globe of news sources", de: "ReadHub-Startseite mit einem Globus der Nachrichtenquellen" },
      },
      bullets: [
        {
          en: "Multi-provider failover (Gemini → NVIDIA NIM → OpenRouter), an **SSRF-safe scraper** and JWT cookie auth with per-user rate limits.",
          de: "Automatischer Anbieterwechsel bei Ausfällen (Gemini → NVIDIA NIM → OpenRouter), **SSRF-sicherer Scraper** und JWT-Cookie-Authentifizierung mit Ratenbegrenzung pro Nutzer.",
        },
        {
          en: "Hides the delay of a slow news API (10–30 s per call) with a **stale-while-revalidate cache**, request queuing and shared in-flight calls.",
          de: "Macht eine langsame Nachrichten-API (10–30 s pro Aufruf) schnell: **Stale-while-revalidate-Cache**, Warteschlange und gemeinsam genutzte laufende Anfragen.",
        },
      ],
    },
  },
  {
    id: "zorter",
    name: "Zorter",
    year: "2026",
    stack: ["Rust", "Tauri", "TypeScript", "Ollama"],
    summary: {
      en: "Windows app that uses local AI models to rename and sort your files and make them searchable by meaning. Nothing leaves your computer.",
      de: "Windows-App, in der ein lokales Vision-Modell Dateien umbenennt, sortiert und semantisch durchsuchbar macht. Alle Daten bleiben auf dem Gerät.",
    },
    links: [{ label: "GitHub", url: "https://github.com/Snaehath/Zorter" }],
    featured: {
      kind: "product",
      image: {
        src: "projects/zorter.webp",
        alt: { en: "Zorter analyzing an image and suggesting a file name", de: "Zorter analysiert ein Bild und schlägt einen Dateinamen vor" },
      },
      bullets: [
        {
          en: "File moves are **transactional**: a failed batch rolls back completely, and every run can be undone.",
          de: "Dateiverschiebungen sind **transaktional**: Fehlgeschlagene Vorgänge werden vollständig zurückgerollt, und jeder Lauf lässt sich rückgängig machen.",
        },
        {
          en: "Semantic search uses local embeddings, and the whole app runs on a GPU with 4 GB of VRAM.",
          de: "Suche nach Bedeutung mit lokalen Embeddings, ausgelegt für GPUs mit 4 GB VRAM.",
        },
      ],
    },
  },
  {
    id: "spotlight-win",
    name: "Spotlight-Win",
    year: "2026",
    stack: ["Rust", "Tauri", "Win32 API", "JavaScript"],
    summary: {
      en: "Keyboard-first launcher for Windows that finds apps, files and folders as you type.",
      de: "Tastaturorientierter Launcher für Windows, der Apps, Dateien und Ordner schon beim Tippen findet.",
    },
    links: [
      { label: "Website", url: "https://snaehath.github.io/Win-Spotlight/" },
      { label: "GitHub", url: "https://github.com/Snaehath/Win-Spotlight" },
    ],
    featured: {
      kind: "product",
      image: {
        src: "projects/spotlight-win.webp",
        alt: { en: "Spotlight-Win showing results for the search “byte”", de: "Spotlight-Win mit Ergebnissen für die Suche „byte“" },
      },
      bullets: [
        {
          en: "**Sub-1 ms search** on a Tantivy index, with typo-tolerant matching and ranking that learns from usage.",
          de: "**Suche in unter 1 ms** auf einem Tantivy-Index, mit Fehlertoleranz und einem Ranking, das aus der Nutzung lernt.",
        },
        {
          en: "**10× faster startup** by caching application icons asynchronously.",
          de: "**10× schnellerer Start** durch asynchrones Caching der App-Symbole.",
        },
      ],
    },
  },
  {
    id: "byte",
    name: "Byte",
    year: "2026",
    stack: ["Rust", "Tauri", "Whisper", "Ollama", "Tool-calling agents"],
    summary: {
      en: "Hands-free voice assistant for Windows. The speech recognition, language model and voice all run locally by default.",
      de: "Freihändiger Sprachassistent für Windows. Spracherkennung, Sprachmodell und Stimme laufen standardmäßig lokal.",
    },
    links: [
      { label: "Website", url: "https://snaehath.github.io/Byte/" },
      { label: "GitHub", url: "https://github.com/Snaehath/Byte" },
    ],
    featured: {
      kind: "product",
      image: {
        src: "projects/byte.webp",
        alt: { en: "Byte's glowing orb with the status “Listening”", de: "Die leuchtende Kugel von Byte mit dem Status „Listening“" },
      },
      bullets: [
        {
          en: "Wake word → **Whisper** → local LLM **tool calling** → spoken reply. It controls apps, media and system settings.",
          de: "Aktivierungswort → **Whisper** → **Tool-Calling** mit lokalem LLM → gesprochene Antwort; steuert Apps, Medien und Systemeinstellungen.",
        },
        {
          en: "Finds files by voice using Spotlight-Win's index, which it reaches over a local named pipe.",
          de: "Findet Dateien per Sprache über den Index von Spotlight-Win, verbunden durch eine lokale Named Pipe.",
        },
      ],
    },
  },
  {
    id: "lumio",
    name: "Lumio",
    year: "2026",
    stack: ["Flutter", "FastAPI", "ComfyUI", "SSE"],
    summary: {
      en: "Mobile app that generates images on your own PC by running ComfyUI workflows from your phone.",
      de: "Mobiles Studio zur Bildgenerierung auf dem eigenen PC: ComfyUI-Workflows, gesteuert vom Smartphone.",
    },
    links: [{ label: "GitHub", url: "https://github.com/Snaehath/lumio" }],
    featured: {
      kind: "product",
      image: {
        src: "projects/lumio.webp",
        alt: { en: "Lumio's model picker and prompt screen on two phones", de: "Modellauswahl und Prompt-Ansicht von Lumio auf zwei Smartphones" },
      },
      bullets: [
        {
          en: "Flutter app connected through a **FastAPI bridge**, with live step progress streamed over **SSE**.",
          de: "Flutter-App, angebunden über eine **FastAPI-Bridge**, mit Live-Fortschritt per **SSE**.",
        },
        {
          en: "Supports 8-step LoRA and 25-step models, with an on-device gallery.",
          de: "Unterstützt 8-Schritt-LoRA- und 25-Schritt-Modelle, mit Galerie auf dem Gerät.",
        },
      ],
    },
  },
  {
    id: "local-agent-harness",
    name: "Local Agent Harness",
    year: "2026",
    stack: ["TypeScript", "Bun", "Ollama", "Tool-calling agents", "MCP"],
    summary: {
      en: "Coding agent that runs entirely on local models: it edits files, runs commands and asks before doing anything risky.",
      de: "Coding-Agent, der vollständig mit lokalen Modellen läuft: bearbeitet Dateien, führt Befehle aus und fragt vor riskanten Aktionen nach.",
    },
    links: [{ label: "GitHub", url: "https://github.com/Snaehath/autonomous-local-system-agent" }],
  },
  {
    id: "redrob-ranker",
    name: "Redrob Ranker",
    year: "2026",
    stack: ["Python", "scikit-learn", "Streamlit"],
    summary: {
      en: "Explainable candidate-ranking system that scores corroborated evidence instead of keyword similarity.",
      de: "Nachvollziehbares Ranking-System für Bewerberprofile, das belegte Nachweise statt Keyword-Ähnlichkeit bewertet.",
    },
    links: [
      { label: "Live demo", url: "https://huggingface.co/spaces/Snaehath/redrob" },
      { label: "GitHub", url: "https://github.com/Snaehath/redrob-glassbox-ranking-engine" },
    ],
  },
  {
    id: "rag-kit",
    name: "RAG-Kit",
    year: "2026",
    stack: ["Node.js", "JavaScript", "RAG", "MongoDB", "PostgreSQL"],
    summary: {
      en: "Node.js toolkit for retrieval-augmented generation, with document loaders, pluggable embeddings and vector-store adapters.",
      de: "Node.js-Toolkit für Retrieval-Augmented Generation mit Dokument-Loadern, austauschbaren Embeddings und Vektorspeicher-Adaptern.",
    },
    links: [],
  },
  {
    id: "tbx-finance-assistant",
    name: "TBX Finance Assistant",
    year: "2026",
    stack: ["React", "TypeScript", "Express.js", "PostgreSQL", "SQL"],
    summary: {
      en: "Hackathon finance chatbot that answers from PostgreSQL through validated intents and parameterized SQL.",
      de: "Finanz-Chatbot aus einem Hackathon, der über validierte Intents und parametrisiertes SQL aus PostgreSQL antwortet.",
    },
    links: [{ label: "GitHub", url: "https://github.com/DoxxKnight-Studios/tbx-finance-assistant" }],
  },
  {
    id: "tinysprite",
    name: "TinySprite",
    year: "2026",
    stack: ["Python", "PyTorch", "MaskGIT", "VQ-VAE"],
    summary: {
      en: "20M-parameter pixel-art generator, trained from scratch to create 32×32 transparent game sprites.",
      de: "Pixel-Art-Generator mit 20 Mio. Parametern, von Grund auf trainiert, für transparente 32×32-Spielsprites.",
    },
    links: [],
  },
  {
    id: "decision-model",
    name: "Rust Decision Model",
    year: "2026",
    stack: ["Rust", "Candle"],
    summary: {
      en: "Ongoing research project covering training, inference and policy evaluation for decision models with Candle.",
      de: "Laufendes Forschungsprojekt: Training, Inferenz und Policy-Evaluierung für Entscheidungsmodelle mit Candle.",
    },
    links: [],
  },
  {
    id: "aquaflow",
    name: "AquaFlow",
    year: "2026",
    stack: ["React Native", "TypeScript", "Expo", "Zustand", "MMKV"],
    summary: {
      en: "Offline-first hydration companion with an animated water bottle, waking-hours reminders and on-device storage.",
      de: "Offline-first-Trinkbegleiter mit animierter Wasserflasche, Erinnerungen während der Wachzeiten und lokaler Speicherung.",
    },
    links: [
      { label: "Website", url: "https://snaehath.github.io/AquaFlow/" },
      { label: "GitHub", url: "https://github.com/Snaehath/AquaFlow" },
    ],
  },
  {
    id: "saywise",
    name: "SayWise",
    year: "2026",
    stack: ["React Native", "TypeScript", "Expo", "Gemini"],
    summary: {
      en: "English-speaking coach for one minute a day: it evaluates your speech and suggests one thing to improve.",
      de: "Englisch-Sprechtrainer für eine Minute am Tag: bewertet die Aussprache und nennt einen konkreten Verbesserungspunkt.",
    },
    links: [{ label: "GitHub", url: "https://github.com/Snaehath/SayWise" }],
  },
  {
    id: "readhub-mobile",
    name: "ReadHub Mobile",
    year: "2026",
    stack: ["React Native", "TypeScript", "Expo", "Zustand"],
    summary: {
      en: "Mobile client for ReadHub with paginated news feeds, category filters and user accounts.",
      de: "Mobiler Client für ReadHub mit paginierten Nachrichten-Feeds, Kategoriefiltern und Benutzerkonten.",
    },
    links: [{ label: "GitHub", url: "https://github.com/Snaehath/ReadHub_Mobile" }],
  },
  {
    id: "devbridge",
    name: "DevBridge",
    year: "2026",
    stack: ["React", "Tauri", "TypeScript", "Zustand"],
    summary: {
      en: "Desktop workspace that brings project setup and AI agent workflows together.",
      de: "Desktop-Arbeitsumgebung, die Projekteinrichtung und KI-Agenten-Workflows verbindet.",
    },
    links: [],
  },
  {
    id: "promptsmith",
    name: "PromptSmith",
    year: "2025",
    stack: ["Next.js", "React", "TypeScript", "SSE", "Zustand"],
    summary: {
      en: "Prompt-engineering workspace that turns a rough idea into a structured blueprint and then an image.",
      de: "Arbeitsumgebung für Prompt-Engineering: von der groben Idee über einen strukturierten Entwurf zum fertigen Bild.",
    },
    links: [
      { label: "Live demo", url: "https://prompt-smith-navy.vercel.app" },
      { label: "GitHub", url: "https://github.com/Snaehath/Prompt_Smith-Frontend" },
    ],
  },
  {
    id: "github-dogtags",
    name: "GitHub DogTags",
    year: "2025",
    stack: ["React", "TypeScript", "REST APIs"],
    summary: {
      en: "Generates customizable dog-tag badges from a GitHub profile.",
      de: "Erstellt anpassbare Badges im Stil von Erkennungsmarken aus einem GitHub-Profil.",
    },
    links: [{ label: "GitHub", url: "https://github.com/Snaehath/Github_DogTag_Generator" }],
  },
  {
    id: "image-puzzle",
    name: "Image Puzzle",
    year: "2025",
    stack: ["React", "TypeScript"],
    summary: {
      en: "Sliding puzzle made from your own images, with an auto-solve mode guided by Manhattan distance.",
      de: "Schiebepuzzle aus eigenen Bildern mit automatischer Lösung auf Basis der Manhattan-Distanz.",
    },
    links: [{ label: "GitHub", url: "https://github.com/Snaehath/Sliding-image-puzzle" }],
  },
  {
    id: "socket-chat",
    name: "Socket Chat",
    year: "2023",
    stack: ["Node.js", "Express.js", "WebSockets"],
    summary: {
      en: "Real-time, room-based chat with user presence and typing indicators.",
      de: "Echtzeit-Chat mit Räumen, Anwesenheitsanzeige und Tippindikator.",
    },
    links: [{ label: "GitHub", url: "https://github.com/Snaehath/chat-app" }],
  },
  {
    id: "ping-pong",
    name: "Ping Pong",
    year: "2023",
    stack: ["JavaScript", "Canvas API"],
    summary: {
      en: "Neon arcade game played against the computer, built without any libraries.",
      de: "Neon-Arcade-Spiel gegen den Computer, ganz ohne Bibliotheken.",
    },
    links: [
      { label: "Live demo", url: "https://snaehath.github.io/ping-pong/" },
      { label: "GitHub", url: "https://github.com/Snaehath/ping-pong" },
    ],
  },
];

export const SKILLS: { group: "AI / ML" | "Full-stack" | "Databases" | "Tools"; items: string[] }[] = [
  {
    group: "AI / ML",
    items: ["PyTorch", "SFT", "DPO", "RAG", "Tool-calling agents", "Ollama", "ComfyUI", "Whisper", "YOLOv8", "OpenCV", "scikit-learn"],
  },
  {
    group: "Full-stack",
    items: [
      "JavaScript", "TypeScript", "Python", "Rust", "React", "Next.js", "React Native", "Flutter",
      "Node.js", "Express.js", "FastAPI", "REST APIs", "WebSockets", "SSE", "OAuth",
    ],
  },
  { group: "Databases", items: ["MongoDB", "PostgreSQL", "SQL", "Redis"] },
  { group: "Tools", items: ["Docker", "Git", "Postman", "Tauri", "Win32 API", "Figma", "AWS"] },
];

export const EDUCATION = {
  degree: {
    en: "B.Tech in Artificial Intelligence and Data Science",
    de: "B.Tech in Künstlicher Intelligenz und Data Science",
  },
  school: "Sri Venkateswara College of Engineering (SVCE)",
  graduated: "2024",
};

export const CERTIFICATIONS: { name: string; issuer: string; url?: string }[] = [
  { name: "React: The Complete Guide", issuer: "Udemy" },
  {
    name: "Scientific Computing with Python",
    issuer: "freeCodeCamp",
    url: "https://www.freecodecamp.org/certification/Snaehath/scientific-computing-with-python-v7",
  },
  { name: "Web Dev Bootcamp", issuer: "Udemy" },
];

export const HACKATHONS: Hackathon[] = [
  {
    title: "Bessemer Tech Catalyst",
    year: "2026",
    detail: {
      en: "Built **TBX Finance Assistant**, a natural-language finance chatbot. The model only recognizes the user's intent; answers come from PostgreSQL through validated, parameterized SQL.",
      de: "Entwicklung von **TBX Finance Assistant**, einem Finanz-Chatbot in natürlicher Sprache. Das Modell erkennt nur die Absicht; die Antworten kommen über validiertes, parametrisiertes SQL aus PostgreSQL.",
    },
    link: "https://github.com/DoxxKnight-Studios/tbx-finance-assistant",
  },
  {
    title: "Mammathon",
    year: "2025",
    detail: {
      en: "Built **Pirate Land**, a real-time Web3 arcade game with one-click Para onboarding and on-chain move verification via Celestia.",
      de: "Entwicklung von **Pirate Land**, einem Web3-Arcade-Spiel in Echtzeit mit Ein-Klick-Onboarding über Para und On-Chain-Prüfung der Spielzüge via Celestia.",
    },
  },
];
