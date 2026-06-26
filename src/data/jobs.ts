import type { Job } from "../types/job";

export const jobs: Job[] = [
  {
    id: 1,
    company: "Google",
    position: "Frontend Developer",
    location: "Remote",
    type: "Full-Time",
    tags: ["React", "TypeScript", "CSS"],
    description: "Work on scalable frontend systems.",
    postedAt: "2 days ago",
  },
  {
    id: 2,
    company: "Amazon",
    position: "Backend Developer",
    location: "USA",
    type: "Full-Time",
    tags: ["Node.js", "AWS", "MongoDB"],
    description: "Build and maintain APIs.",
    postedAt: "5 days ago",
  },
  {
    id: 3,
    company: "Netflix",
    position: "Full Stack Developer",
    location: "Remote",
    type: "Remote",
    tags: ["React", "Node.js", "GraphQL"],
    description: "Work across the stack.",
    postedAt: "1 week ago",
  },
];
