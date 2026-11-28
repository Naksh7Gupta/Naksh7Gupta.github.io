const projects = [
  {
    name: "Agentic AI",
    language: "AI Systems",
    year: "Exploration",
    description:
      "Learning how AI agents can plan, use tools, and work through useful tasks, with an emphasis on careful experimentation and clear explanations.",
    link: "https://github.com/Naksh7Gupta",
    focus: "Applied learning",
    stars: "Learning in public",
  },
  {
    name: "Generative AI & Deep Learning",
    language: "Deep Learning",
    year: "Ongoing",
    description:
      "Exploring generative models and advanced deep learning through hands-on experiments that make the concepts easier to understand.",
    link: "https://github.com/Naksh7Gupta",
    focus: "AI exploration",
    stars: "Open experiments",
  },
  {
    name: "AI for Medical Learning",
    language: "Learning Tools",
    year: "Exploration",
    description:
      "Developing ideas for an AI workspace that could help medical students organize learning and work with complex study material.",
    link: "https://github.com/Naksh7Gupta",
    focus: "Human-centered AI",
    stars: "Early-stage ideas",
  },
  {
    name: "AI + Space",
    language: "Frontier exploration",
    year: "Ongoing",
    description:
      "Following how artificial intelligence could support discovery, exploration, and new ways of understanding space.",
    link: "https://github.com/Naksh7Gupta",
    focus: "Cross-disciplinary",
    stars: "Research interest",
  },
  {
    name: "Open AI Experiments",
    language: "AI Engineering",
    year: "Ongoing",
    description:
      "Building and sharing practical experiments, documenting what works, what fails, and what can be improved next.",
    link: "https://github.com/Naksh7Gupta",
    focus: "Open work",
    stars: "Build and share",
  },
  {
    name: "ThinkNet",
    language: "AI Learning Community",
    year: "Growing",
    description:
      "A long-term effort to make AI accessible through a YouTube-led learning community that can grow into an open-source organization creating useful, ambitious projects.",
    link: "https://github.com/Naksh7Gupta",
    focus: "Community mission",
    stars: "Learn together",
  },
];

const projectGrid = document.querySelector("#project-grid");

projectGrid.innerHTML = projects
  .map(
    (project) => `
      <article class="project-card reveal">
        <div class="project-topline">
          <p class="eyebrow">${project.focus}</p>
          <span class="project-language">${project.language}</span>
        </div>
        <div class="project-copy">
          <h3>${project.name}</h3>
          <p>${project.description}</p>
        </div>
        <div class="project-meta">
          <span>${project.year}</span>
          <span>${project.stars}</span>
        </div>
        <a class="project-link" href="${project.link}" target="_blank" rel="noreferrer">
          View ${project.name === "ThinkNet" ? "work" : "focus"}
        </a>
      </article>
    `
  )
  .join("");

const observer = new IntersectionObserver(
  (entries) => {
    entries.forEach((entry) => {
      if (entry.isIntersecting) {
        entry.target.classList.add("visible");
        observer.unobserve(entry.target);
      }
    });
  },
  { threshold: 0.18 }
);

document.querySelectorAll(".section, .quote-shell, .footer, .story-card, .signal-card").forEach((item) => {
  item.classList.add("reveal");
  observer.observe(item);
});

document.querySelectorAll(".project-card").forEach((card) => observer.observe(card));
