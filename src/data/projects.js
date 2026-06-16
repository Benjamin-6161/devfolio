/*
 * projects.js
 * ──────────────────────────────────────────────────────────────
 * Single source of truth for all project data.
 * Add a new object to this array to add a project to the site.
 *
 * Fields:
 *   id              – unique slug used in the URL  (e.g. "my-app")
 *   projectName     – display title
 *   shortDescription– one-liner shown on ProjectCard
 *   mainScreenshot  – hero image shown on ProjectCard + top of Details
 *   screenshot1     – second screenshot (ProjectDetails image slot 2)
 *   screenshot2     – third  screenshot (ProjectDetails image slot 3)
 *   githubLink      – GitHub repo URL (always required)
 *   projectWebsite  – live URL — leave as null/undefined if not deployed
 *   problem         – paragraph describing the problem the project solves
 *   solution        – paragraph describing your approach / solution
 *   technologies    – array of tech strings shown as tags
 * ──────────────────────────────────────────────────────────────
 */

const projects = [
  {
    id: "insites",
    projectName: "Insites",
    shortDescription: "A full stack AI powered comment/engagement analysis engine made for content creators.",
    mainScreenshot: "/project_screenshots/insites_screenshot.jpg",
    screenshot1:    "/project_screenshots/insites_screenshot2.jpg",
    screenshot2:    "/project_screenshots/insites_screenshot3.jpg",
    githubLink: "https://github.com/Benjamin-6161/Insites",
    projectWebsite: null,
    problem:
      "Content creators often receive hundreds or thousands of comments across multiple platforms. Manually reading, categorizing, and extracting meaningful insights from this volume of feedback becomes increasingly difficult as audiences grow. Important questions, recurring requests, and audience sentiment can easily be missed.",
    solution:
      "Insites is an AI-powered audience intelligence platform that transforms large volumes of social media comments into actionable insights. The platform aggregates comments from multiple sources and generates structured summaries, sentiment analysis, recurring themes, frequently asked questions, and content recommendations. This allows creators to quickly understand audience feedback without manually reviewing every comment. In addition to creator-focused workflows, users can analyze public content by submitting links to videos, posts, or PlayStore apps and receiving summarized audience feedback.",
    technologies: ["React", "Javascript", "CSS3", "Axios", "Postgresql", "Java", "Springboot", "Redis"],
  },//insites
  {
    id: "showloader",
    projectName: "Showloader",
    shortDescription: "A cli browser automation tool that navigates anti-bot protections and automates bulk media acquisition workflows.",
    mainScreenshot: "/project_screenshots/showloader_screenshot.jpg",
    screenshot1:    "/project_screenshots/showloader_screenshot2.jpg",
    screenshot2:    "/project_screenshots/showloader_screenshot3.jpg",
    githubLink: "https://github.com/Benjamin-6161/showloader",
    projectWebsite: null, // CLI tool — not deployed
    problem:
      "Downloading media from certain streaming platforms often involves navigating excessive advertisements, redirects, popups, and multi-step workflows that create a frustrating user experience.",
    solution:
      "A command-line automation tool that streamlines bulk episode downloads from streaming sources. Users specify the content they want, the episode range, and season. The tool then handles navigation, content discovery, download orchestration, and file management automatically. The result is a workflow that reduces a repetitive multi-step process to a single command.",
    technologies: ["Python", "Playwright", "Requests", "BeautifulSoup"],
  },//showloader
  {
    id: "devfolio",
    projectName: "Devfolio",
    shortDescription: "This portfolio site — a React + Vite SPA with a generative starry-night background...You're looking at it.",
    mainScreenshot: "/project_screenshots/devfolio_screenshot.jpg",
    screenshot1:    null,
    screenshot2:    null,
    githubLink: "https://github.com/Benjamin-6161/devfolio",
    projectWebsite: null,
    problem:
      "Existing portfolio templates felt generic and were hard to customise without fighting against the template's opinions. I wanted full creative control and a chance to practice React.",
    solution:
      "Built from scratch with React + Vite, React Router for SPA navigation, and a custom JS star/shooting-star generator for the animated background. Component-driven architecture keeps each section independent and easy to extend.",
    technologies: ["React", "Vite", "React Router", "CSS3", "JavaScript"],
  },//devfolio
  {
    id: "gambly",
    projectName: "Gambly",
    shortDescription: "An AI powered sports analysis and prediction engine.",
    mainScreenshot: "/project_screenshots/gambly_screenshot2.jpg",
    screenshot1:    "/project_screenshots/gambly_screenshot3.jpg",
    screenshot2:    "/project_screenshots/gambly_screenshot.jpg",
    githubLink: "https://github.com/Benjamin-6161/Gambly",
    projectWebsite: null,
    problem:
      "Researching sports matches manually can be time-consuming. Gathering team statistics, historical performance, head-to-head records, and expert opinions across multiple sources every day creates a repetitive workflow that doesn't scale well.",
    solution:
      "Gambly is an AI-powered sports analysis workflow that automatically gathers match data, evaluates upcoming fixtures, and generates prediction summaries. Every morning, the system retrieves scheduled matches, analyzes team performance metrics, historical results, and external expert insights, then produces prediction reports delivered directly through Telegram. The workflow also tracks completed matches and stores results for future analysis, creating a feedback loop that can be used to evaluate prediction accuracy over time.",
    technologies: ["Python", "Langgraph", "Github Actions", "SQLite"],
  },//gambly
  {
    id: "quizit",
    projectName: "Quizit",
    shortDescription: "A full stack web app built for a local community",
    mainScreenshot: "/project_screenshots/quizit_screenshot.jpg",
    screenshot1:    "/project_screenshots/quizit_screenshot2.jpg",
    screenshot2:    "/project_screenshots/quizit_screenshot3.jpg",
    githubLink: "https://github.com/Benjamin-6161/Quizit",
    projectWebsite: null,
    problem:
      "Communities often rely on group chats and social media platforms for discussions, but valuable information quickly gets buried in message history. Questions are repeatedly asked, useful answers become difficult to find, and knowledge shared by community members is often lost over time. I wanted to create a centralized space where members of a local community could ask questions, share knowledge, and build a searchable collection of discussions that remained accessible to everyone.",
    solution:
      "Quizit is a community-driven question-and-answer platform designed to help members ask questions, share insights, and learn from one another. Users can create posts, engage in discussions through comments, and contribute answers to questions raised by other members. By organizing conversations around individual topics rather than real-time chat messages, the platform makes it easier for users to discover relevant information and benefit from previous discussions.",
    technologies: ["React", "Javascript", "CSS3", "Axios", "Postgresql", "Java", "Springboot"],
  },//quizit
];

export default projects;
