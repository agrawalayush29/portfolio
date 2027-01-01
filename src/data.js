const GH = 'https://github.com/agrawalayush29'

export const links = {
  email: 'ayush.2601agrawal@gmail.com',
  linkedin: 'https://www.linkedin.com/in/ayush-agrawal-1825582a0/',
  github: GH,
  resume: '/Ayush-Agrawal-Resume.pdf',
}

// The buttons under the dots in the header. `shape` is a picture in shapes.js.
export const picks = [
  { shape: 'voice', name: 'Andaaz Se', line: 'Turns cooking recordings into recipes, and asks about vague amounts.', to: '#work' },
  { shape: 'table', name: 'AutoCleanML', line: 'Finds and fixes the bad cells in a dataset, and explains each fix.', to: '#clean' },
  { shape: 'code', name: 'Code Clone Detection', line: 'Spots code that does the same job, even when it is written differently.', to: '#clone' },
  { shape: 'bars', name: 'AI CPU Scheduler', line: 'Keeps average wait within 5% of the algorithm it learned from.', to: '#cpu' },
  { shape: 'tea', name: 'Desi-Scribe', line: 'Turns a product photo into an advertisement poster with a slogan.', to: '#poster' },
  { shape: 'face', name: 'Deepfake Detection', line: 'Classifies images and short videos as real or fake.', to: '#fake' },
]

export const glance = [
  ['Internships', 'Data analyst at Tenneco, and AI/ML at Sunfinity Technology Solutions'],
  ['Freelance', 'Developer for Sunfinity, and LLM evaluator for DataAnnotation'],
  ['Research', 'Paper on code clone detection, presented at IC3 2026'],
  ['Leadership', 'Led the 40-member technical team at my college robotics hub'],
]

export const featured = {
  title: 'Andaaz Se',
  text: 'Turns Hindi and Hinglish cooking recordings into recipes. When a cook says “thoda sa”, the app asks what they meant instead of inventing a number.',
  role: 'I led a team of four at Winter Hacks 2026 and owned the architecture, AI pipeline and AWS infrastructure.',
  stack: 'Python, AWS Lambda, CDK, Amazon Transcribe, React',
  code: `${GH}/andaaz-se`,
  demo: 'https://youtu.be/u0m1uweBH-c',
}

export const projects = [
  {
    id: 'clean',
    title: 'AutoCleanML',
    text: 'Finds and fixes missing values, outliers and schema problems in a dataset, then explains each decision. It also records how users rate each cleaning method.',
    stack: 'Python, Polars, FastAPI, Streamlit',
    code: `${GH}/AutoCleanML`,
  },
  {
    id: 'clone',
    title: 'Code Clone Detection',
    text: 'Compares two pieces of code four ways, from exact text to meaning, using CodeBERT embeddings for the last. Returns a similarity score for each through a REST API.',
    stack: 'Python, Flask, CodeBERT',
    code: `${GH}/Code-Clone-Detection`,
  },
  {
    id: 'cpu',
    title: 'AI CPU Scheduler',
    text: 'A random forest that learned scheduling by imitating shortest remaining time first. Tested on 15 unseen simulated workloads.',
    stack: 'Python, scikit-learn, FastAPI',
    code: `${GH}/AI-CPU-SCHEDULER`,
  },
  {
    id: 'poster',
    title: 'Desi-Scribe',
    text: 'Turns a product photo or a short description into an advertisement poster, with a slogan in Hindi, English or another supported language.',
    stack: 'FastAPI, BLIP, Qwen, FLUX.1-schnell',
    code: `${GH}/Desi-Scribe-AI-Powered-Advertisement-Poster-Generator-`,
  },
  {
    id: 'fake',
    title: 'Deepfake Detection',
    text: 'Classifies images and short videos as real or fake. I built the FastAPI backend in a team of three. The image model scored 75% on 900 held-out images.',
    stack: 'PyTorch, EfficientNet-B0, FastAPI',
    code: `${GH}/deepfake-detection`,
  },
]

export const jobs = [
  {
    company: 'Sunfinity Technology Solutions',
    role: 'Freelance developer',
    when: 'Oct 2026 to Jan 2027',
    points: [
      'Developed a tool that maps and migrates Oracle databases to PostgreSQL, with a FastAPI backend and a browser interface.',
      'Built rule-based conversion of tables, views, functions and triggers, with reports on what needs manual review.',
      'Added parallel loading, resumable runs, change capture, rollback and source-to-target validation.',
    ],
  },
  {
    company: 'DataAnnotation',
    role: 'LLM evaluator, freelance',
    when: 'Sep 2026',
    points: [
      'Evaluated model responses for accuracy, relevance and how well they followed instructions.',
      'Identified hallucinations, reasoning errors and inconsistencies, and wrote structured feedback.',
    ],
  },
  {
    company: 'Tenneco',
    role: 'Data analyst intern, Pune',
    when: 'May to Jul 2026',
    points: [
      'Classified defects in a large, highly imbalanced automotive dataset using text embeddings with categorical and numerical features.',
      'Trained a class-weighted XGBoost model that reached 96.12% test accuracy on subcategories, with the right answer in its top 10 guesses 98% of the time.',
    ],
  },
  {
    company: 'Sunfinity Technology Solutions',
    role: 'AI/ML intern, remote',
    when: 'Jan to Apr 2026',
    points: [
      'Built AutoCleanML, a data-cleaning framework with optional LLM-assisted reasoning that explains its decisions.',
      'Served it through FastAPI, with a feedback loop that records user ratings.',
    ],
  },
]

export const skills = [
  ['Machine learning', 'PyTorch, scikit-learn, XGBoost, PySpark, NLP, deep learning'],
  ['Generative AI', 'LangChain, LangGraph, LangSmith, RAG, AI agents, BLIP, Qwen, FLUX'],
  ['Backend and cloud', 'FastAPI, Flask, REST APIs, AWS, Docker, Linux, Git, pytest'],
  ['Data', 'Pandas, NumPy, Polars, PostgreSQL, MySQL'],
  ['Languages', 'Python, C++, C, JavaScript'],
]
