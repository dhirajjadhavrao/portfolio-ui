export const YEAR = new Date().getFullYear();

export const profile = {
  first: "Dhiraj",
  last: "Jadhavrao",
  city: "Pune, India",
  email: "jadhavraodhiraj@gmail.com",
  github: "https://github.com/dhirajjadhavrao",
  linkedin: "https://linkedin.com/in/dhirajjadhavrao",
  resume: "/Dhiraj_Jadhavrao_Resume.pdf",
  /** Drop a photo at public/dhiraj.jpg and it appears automatically. */
  photo: "/dhiraj.jpg",

  /** Used by vite.config.ts to fill the <title> and meta tags in index.html. */
  seo: {
    title: "Dhiraj Jadhavrao — Backend Engineer",
    description: "Associate Staff Engineer at Nagarro. Java, Spring Boot and Kubernetes services for Lufthansa, Bank of Baroda and Rakuten.",
    ogDescription: "Java · Spring Boot · Kubernetes. Six years of production backends for airlines, banks and e-commerce.",
  },

  intro:
    "I design the Spring Boot services behind flight bookings, credit cards and e-commerce — and keep them up when traffic spikes. Six years in production, currently leading a team of four.",
  available: "Open to senior & staff backend roles",

  clients: ["Lufthansa", "Bank of Baroda", "Rakuten", "Nagarro", "Josh Software"],

  numbers: [
    { n: "6+", l: "years of Java in production" },
    { n: "15+", l: "microservices built or modernised" },
    { n: "99.9%", l: "availability through a zero-downtime GKE migration" },
    { n: "−25%", l: "average API latency on the current platform" },
  ],

  work: [
    {
      name: "BookaGroup",
      client: "Lufthansa Airlines",
      line: "Group flight booking platform. I lead the backend: Spring Boot services, the PostgreSQL schema and the API contracts the UI builds on.",
      stack: "Java 21 · Spring Boot 3 · PostgreSQL · WildFly",
      tone: "yellow",
    },
    {
      name: "Jocata BOBFL",
      client: "Bank of Baroda",
      line: "Credit card application management. Spring Boot microservices on GKE with an Angular front end.",
      stack: "Java · Spring Boot · Kubernetes · PostgreSQL · Angular",
      tone: "paper",
    },
    {
      name: "Privacy Platform",
      client: "Rakuten",
      line: "The mediator between Rakuten's businesses and their data processors for CCPA requests.",
      stack: "Java · Spring Boot · Kubernetes · React",
      tone: "red",
    },
    {
      name: "Catalog Platform",
      client: "Rakuten",
      line: "Watches cloud-storage buckets, diffs new and old catalog files, publishes the result in several formats.",
      stack: "Java · Spring Boot · Google Cloud Storage",
      tone: "green",
    },
    {
      name: "Price Navi",
      client: "Rakuten",
      line: "Rewrite of a legacy PHP pricing app onto Rakuten's Java framework, without changing behaviour.",
      stack: "Java 8 · Play Framework",
      tone: "paper",
    },
  ],

  experience: [
    { years: "2024 —", company: "Nagarro", role: "Associate Staff Engineer", note: "Led the zero-downtime move to GKE. 15+ services, latency down a quarter, test coverage above 85%. Team of four." },
    { years: "2022 – 24", company: "Nagarro", role: "Senior Software Engineer", note: "Backend for multi-tenant enterprise apps. JPA and query tuning, Postman regression suites." },
    { years: "2019 – 22", company: "Josh Software", role: "Software Engineer", note: "Microservices on GKE for Rakuten and Bank of Baroda. Hibernate, JMS, JUnit." },
    { years: "2019", company: "ThinkQuotient", role: "Java Developer Intern", note: "Core Java, JDBC, first production bugs." },
  ],

  projects: [
    { name: "RMC Cloud Platform", line: "Multi-tenant restaurant platform — Spring Cloud Gateway, Eureka, one schema per tenant.", url: "https://github.com/dhirajjadhavrao/rukmae" },
    { name: "BhoomiSetu", line: "Land-registry workflow with role-based access and a React Native client.", url: "https://github.com/dhirajjadhavrao" },
    { name: "wellfrog-os", line: "Self-hosted personal finance on Java 21 virtual threads, React on top.", url: "https://github.com/dhirajjadhavrao" },
    { name: "habit-analytics-engine", line: "Python that turns habit logs into formatted, charted spreadsheets.", url: "https://github.com/dhirajjadhavrao" },
  ],

  toolbox: [
    { k: "Languages", v: ["Java 8 – 21", "SQL", "C++"] },
    { k: "Backend", v: ["Spring Boot 3", "Spring Cloud", "Spring Security", "Spring Data JPA", "Hibernate", "REST", "JMS"] },
    { k: "Data", v: ["PostgreSQL", "MySQL", "Schema design", "Query tuning"] },
    { k: "Cloud", v: ["GCP", "Kubernetes · GKE", "Docker", "CI/CD", "Maven"] },
    { k: "Testing", v: ["JUnit 5", "Mockito", "Postman", "TDD"] },
    { k: "Also", v: ["API gateway", "Circuit breaker", "GitHub Copilot", "OpenAI Codex", "React"] },
  ],

  writing: [
    { title: "Mockito: a unit testing framework", where: "Josh Software blog", year: "2020", url: "https://blog.joshsoftware.com/2020/05/27/introduction-to-mockito-unit-testing-framework/" },
    { title: "Installing .tar.gz packages on Fedora", where: "Blog", year: "2017", url: "https://dhirajjadhavrao.wixsite.com/dhirajjadhavrao/single-post/2017/08/20/how-to-install-tartz-files-on-fedora-20" },
    { title: "VLC on Fedora 18 – 20", where: "Blog", year: "2016", url: "https://fedoradj.blogspot.com/2016/12/howto-install-vlc-in-fedora-20-19-18.html" },
    { title: "A quick overview of C++", where: "Blog", year: "2016", url: "https://oopsnewtheory.blogspot.com/2016/11/quick-overview-of-c.html" },
  ],

  education: "B.E. Computer Engineering — Savitribai Phule Pune University, 2016",
  openTo: "Pune · Mumbai · Bengaluru · Hyderabad · Remote",
};

export const NAV = [
  { id: "work", label: "Work" },
  { id: "experience", label: "Experience" },
  { id: "toolbox", label: "Toolbox" },
  { id: "writing", label: "Writing" },
  { id: "contact", label: "Contact" },
];
