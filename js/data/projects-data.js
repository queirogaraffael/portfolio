export const projects = [
  {
    id: 1,
    title: "REST API Service",
    category: "api",
    image: "https://placehold.co/600x220?text=REST+API+Service",
    description: "A scalable REST API service built with Spring Boot for managing user data and authentication.",
    tags: ["Java", "Spring Boot", "PostgreSQL"],
    features: [
      "Secure user authentication with JWT",
      "CRUD operations for user data",
      "Integrated with PostgreSQL database",
      "RESTful API design following best practices"
    ],
    githubUrl: "https://github.com/queirogaraffael/rest-api-service",
    visitUrl: "#" // Link para o projeto em produção (se houver)
  },
  {
    id: 2,
    title: "CI/CD Pipeline",
    category: "devops",
    image: "https://placehold.co/600x220?text=CI%2FCD+Pipeline",
    description: "Automated CI/CD pipeline using GitHub Actions, Docker, and AWS for microservices deployment.",
    tags: ["GitHub Actions", "Docker", "AWS", "CI/CD"],
    features: [
      "Automated build, test, and deployment",
      "Containerization with Docker",
      "Infrastructure on AWS (EC2)",
      "Continuous integration and delivery"
    ],
    githubUrl: "https://github.com/queirogaraffael/cicd-pipeline-project",
    visitUrl: "#"
  },
  {
    id: 3,
    title: "GraphQL API",
    category: "api",
    image: "https://placehold.co/600x220?text=GraphQL+API",
    description: "A modern GraphQL API for an e-commerce platform with real-time updates and caching.",
    tags: ["Node.js", "GraphQL", "MongoDB", "Redis"],
    features: [
      "Efficient data fetching with GraphQL",
      "Real-time updates via subscriptions",
      "Caching with Redis for performance",
      "Integrated with a NoSQL MongoDB database"
    ],
    githubUrl: "https://github.com/queirogaraffael/graphql-api",
    visitUrl: "#"
  },
];