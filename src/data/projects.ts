export type Screenshot = { src: string; alt: string };

export type Project = {
  slug: string;
  name: string;
  summary: string;
  stack: string[];
  live: string;
  code: string;
  screenshots: [Screenshot, ...Screenshot[]];
  overview: string;
  problem: string;
  solution: string;
  implementation: string[];
  architecture: string[];
  results?: string; // verified results only; leave out if there are none
};

export const projects: Project[] = [
  {
    slug: "supportpilot",
    name: "SupportPilot",
    summary: "A support assistant that answers from your documents and cites its sources.",
    stack: ["Python", "FastAPI", "Next.js", "FAISS", "BM25", "PostgreSQL"],
    live: "https://ai-support-pilot.vercel.app/",
    code: "https://github.com/sahilsable-24/ai-support-pilot",
    screenshots: [
      { src: "/projects/supportpilot-chat.webp", alt: "SupportPilot answering a refund question with a page citation." },
      { src: "/projects/supportpilot-documents.webp", alt: "SupportPilot’s knowledge base with three uploaded documents." },
    ],
    overview:
      "SupportPilot answers customer support questions using a company’s own PDF, Markdown and text documents.",
    problem:
      "A support answer is only useful if it can be trusted. A language model on its own can guess when the documents do not cover a question.",
    solution:
      "It retrieves passages first and checks that they are relevant enough before generating. If they are not, it says so and recommends escalation.",
    implementation: [
      "Hybrid retrieval combines FAISS vector search with BM25 keyword search.",
      "A relevance threshold stops unsupported questions before they reach the language model.",
      "The model writes only citation numbers. Document titles and pages come from the database.",
      "Follow-up questions are rewritten using the conversation history before retrieval.",
    ],
    architecture: [
      "Documents are split into chunks and embedded",
      "Vector and keyword search find matching chunks",
      "The evidence check decides whether to answer",
      "The model writes an answer from those chunks",
      "Citations are resolved from the database",
    ],
  },
  {
    slug: "workout-tracker",
    name: "Workout Tracker",
    summary: "Calendar-based workout logging with an assistant that knows your recent sessions.",
    stack: ["Python", "FastAPI", "React", "PostgreSQL", "Docker"],
    live: "https://workout-tracker-ashy-ten.vercel.app/",
    code: "https://github.com/sahilsable-24/workout_tracker",
    screenshots: [
      { src: "/projects/workout-assistant.webp", alt: "The assistant summarising a recent training session in a table." },
      { src: "/projects/workout-logger.webp", alt: "The workout logger showing sets, reps and weights." },
    ],
    overview:
      "A workout log built around a calendar, with progression suggestions and an AI assistant.",
    problem:
      "Deciding what to do next means remembering what you lifted last time.",
    solution:
      "Every set is logged by date. Rules based on your history suggest more reps, more weight or a repeat, and the assistant answers using your recent workouts.",
    implementation: [
      "Progression suggestions are deterministic and use no language model.",
      "The assistant streams its replies and does not give medical advice.",
      "Passwords are hashed with bcrypt, and sessions use JWT.",
      "Workout endpoints check ownership, with automated tests for cross-user access.",
    ],
    architecture: [
      "React front end on Vercel",
      "FastAPI service in Docker on Render",
      "PostgreSQL database on Neon",
      "Groq API for the assistant",
    ],
  },
  {
    slug: "retail-demand",
    name: "Retail Demand",
    summary: "Daily sales forecasts for individual stores.",
    stack: ["Python", "pandas", "scikit-learn", "FastAPI", "React", "Docker"],
    live: "https://retail-demand-forecasting-platform-1.onrender.com/",
    code: "https://github.com/sahilsable-24/retail-demand-forecasting-platform",
    screenshots: [
      { src: "/projects/retail-dashboard.webp", alt: "Forecast dashboard with historical and forecasted sales for one store." },
    ],
    overview:
      "A full-stack app that forecasts daily sales by store, trained on the public Rossmann Store Sales dataset.",
    problem:
      "Ordering too little stock risks running out. Ordering too much ties up money.",
    solution:
      "Pick a store and a number of days, and a Random Forest model returns a day-by-day forecast next to recent sales.",
    implementation: [
      "Lag and rolling-average features use only earlier days.",
      "Data is split by time, so the model is never scored on days before its training data.",
      "Multi-day forecasts are recursive, so error can grow with each day ahead.",
      "The app currently assumes Sunday closures and no promotions.",
    ],
    architecture: [
      "React front end",
      "FastAPI service in Docker",
      "Recursive prediction pipeline",
      "Random Forest model and historical sales data",
    ],
    results:
      "On the June 2015 validation month, open days only, mean absolute error was about 838, against 1,425 for a store and weekday average: about 41% lower.",
  },
];
