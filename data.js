/* ALL SITE CONTENT LIVES HERE. Edit this file, save, push. Nothing else to change.

   Add a project: copy one { ... } block in `projects`, put it at the top, edit it.
     group:  "systems" | "ai" | "fullstack" | "learning"
     img:    optional file in /img     code:   optional GitHub link
   Add a certificate: put the PDF or image in /certificates, then add to `certificates`:
     { name: "AWS Cloud Practitioner", by: "Amazon", year: "2026", file: "certificates/aws.pdf" }
   The certificates section stays hidden until the list has at least one entry. */

const GH = "https://github.com/coderboy-yash/";

const DATA = {
  groups: {
    systems: "Backend and systems",
    ai: "AI",
    fullstack: "Full-stack products",
    learning: "Early builds",
  },

  projects: [
    { name: "Yash Bank", year: 2026, group: "ai", img: "bank", code: GH + "banking-ai-agent",
      text: "A banking app with an AI agent that reads your real balances and transactions, explains your spending and suggests a card that fits it. Transfers use row-level locking, so concurrent requests stay safe.",
      tech: ["Go", "Gin", "LangGraph", "FastAPI", "PostgreSQL", "React"] },
    { name: "Codify, an online judge", year: 2025, group: "systems", img: "codify", code: GH + "online-judge-with-kubernetes",
      text: "Write, run and submit C++ and Python solutions in the browser. Code runs in its own Docker compiler service, which Kubernetes scales up and down with demand.",
      tech: ["Kubernetes", "Docker", "Node.js", "MongoDB", "React"] },
    { name: "Mutual fund assistant", year: 2025, group: "ai", img: "rag", code: GH + "mutual-fund-rag-assistant",
      text: "Answers mutual fund questions from a library of 50+ finance PDFs and cites the source document for each answer.",
      tech: ["Python", "LangChain", "RAG", "FAISS", "Streamlit"] },
    { name: "FindMyRecipe", year: 2025, group: "fullstack", img: "recipe", code: GH + "react-native-food-recipe",
      text: "A mobile app for finding recipes by category or search and saving favourites, backed by its own API.",
      tech: ["React Native", "Expo", "Express", "Drizzle", "PostgreSQL"] },
    { name: "InterviewHub", year: 2023, group: "fullstack", img: "interviewhub", code: GH + "mock-interview-app",
      text: "Matches two people by skill level and time slot for a mock interview, then puts them in a live video call.",
      tech: ["React", "Node.js", "MongoDB", "Firebase", "ZegoCloud"] },
    { name: "Course Creator", year: 2023, group: "fullstack", img: "course", code: GH + "course-creator",
      text: "Turns a set of YouTube videos into a structured online course, with creator channels and sign-in.",
      tech: ["Next.js", "MongoDB", "NextAuth", "Cloudinary"] },
    { name: "Car Bazaar", year: 2023, group: "fullstack", img: "carbazaar", code: GH + "svelte",
      text: "A used-car marketplace where you can browse and search listings and add your own with photos.",
      tech: ["Svelte", "SvelteKit", "Tailwind CSS"] },
    { name: "IMDb clone", year: 2023, group: "fullstack", img: "imdb", code: GH + "imdb-clone",
      text: "Browse popular, top-rated and upcoming films, with a detail page for each one.",
      tech: ["React", "React Router"] },
    { name: "E-gallery", year: 2023, group: "fullstack", img: "egallery",
      text: "Cloud photo storage with accounts and shareable links for every image.",
      tech: ["React", "Express", "MongoDB", "JWT"] },
    { name: "MetaTunes", year: 2023, group: "fullstack", img: "metatunes", code: GH + "music-app",
      text: "A music player with search, artists, favourites and playlists.",
      tech: ["React", "Redux", "Express", "MongoDB"] },
    { name: "Skill Point", year: 2023, group: "fullstack", img: "skillpoint",
      text: "A catalogue of free video courses organised by topic, with user accounts.",
      tech: ["Next.js", "Supabase", "Tailwind CSS"] },
    { name: "WeatherWise", year: 2024, group: "fullstack", img: "weatherwise", code: GH + "nextjs-weather-app",
      text: "City weather lookup with a detailed view of current conditions.",
      tech: ["Next.js", "React"] },

    { name: "Online judge, first version", year: 2024, group: "learning", code: GH + "Online-judge", text: "The project that grew into Codify.", tech: ["React", "Node.js", "Firebase"] },
    { name: "Car rental system", year: 2026, group: "learning", code: GH + "rent-a-car---django-project", text: "Bookings, inventory and an admin panel.", tech: ["Django", "SQLite"] },
    { name: "E-commerce API", year: 2026, group: "learning", code: GH + "fastapi-backend-for-ecommerce", text: "Users, products, carts and orders.", tech: ["FastAPI", "Python"] },
    { name: "Focus Mode", year: 2024, group: "learning", code: GH + "focus-mode", text: "Browser extension that blocks distracting feeds.", tech: ["JavaScript", "Extension"] },
    { name: "NFT marketplace", year: 2023, group: "learning", code: GH + "nft-marketplace", text: "Marketplace interface and smart contract.", tech: ["Next.js", "Solidity"] },
    { name: "Crowdfunding dApp", year: 2023, group: "learning", code: GH + "crowdfunding", text: "Create and fund campaigns on-chain.", tech: ["React", "thirdweb", "ethers"] },
    { name: "Hodlinfo", year: 2023, group: "learning", code: GH + "quadB", text: "Crypto price table, built as an internship assignment.", tech: ["React", "Express", "MongoDB"] },
    { name: "Sales dashboard", year: 2023, group: "learning", code: GH + "mern-dashboard", text: "Admin dashboard with charts and data tables.", tech: ["React", "Redux Toolkit", "Nivo"] },
    { name: "Bank wallet API", year: 2023, group: "learning", text: "Accounts, PIN-protected transfers and admin logs.", tech: ["Express", "MongoDB", "JWT"] },
  ],

  // Growth chart. `added` lists what was new that year; the line adds them up.
  journey: [
    { year: 2022, title: "Web pages", text: "HTML, CSS and JavaScript sites, and my first pull requests.", added: ["HTML and CSS", "JavaScript"] },
    { year: 2023, title: "Full-stack apps", text: "MERN and Next.js products, then a React internship at SortWind.", added: ["React", "Node.js", "MongoDB", "Next.js"] },
    { year: 2024, title: "Problem solving", text: "Built my first online judge and entered my first rated contest.", added: ["C++ and DSA", "Docker"] },
    { year: 2025, title: "Systems that scale", text: "Codify on Kubernetes, and an assistant that answers from documents.", added: ["Kubernetes", "RAG", "React Native"] },
    { year: 2026, title: "APIs any app can use", text: "Go at Genesys, Codeforces Expert, and one dispatch API that runs both a food app and a grocery app.", added: ["Go", "PostgreSQL", "AWS", "Kafka", "gRPC"] },
  ],

  // Update these numbers when they change (last checked December 2026).
  profiles: [
    { site: "Codeforces", stat: "Expert, 1602", text: "94th in a Div. 2 round in August 2026. 163 problems solved.", url: "https://codeforces.com/profile/nigamy911" },
    { site: "LeetCode", stat: "938 solved", text: "576 medium and 143 hard. Peak contest rating 1826 over 28 contests.", url: "https://leetcode.com/u/Yash_Nigam123/" },
    { site: "CodeChef", stat: "3-star, 1651", text: "Current and highest rating.", url: "https://www.codechef.com/users/witty_cook_52" },
  ],

  contests: [
    ["Jun 2024", 420, "Round 954, Div. 3", 12614], ["Dec 2024", 714, "Round 991, Div. 3", 7869],
    ["Apr 2025", 872, "Round 1016, Div. 3", 15437], ["Jun 2025", 907, "Educational Round 179", 11696],
    ["Nov 2025", 1159, "Round 1064, Div. 2", 1999], ["Feb 2026", 1305, "Round 1078, Div. 2", 2467],
    ["Aug 2026", 1602, "Round 1113, Div. 2", 94],
  ],

  certificates: [
    { name: "Internship completion, Frontend Web Developer", by: "SortWind Private Limited", year: "Oct 2023 to Apr 2024", file: "certificates/sortwind-internship.webp" },
  ],
};
