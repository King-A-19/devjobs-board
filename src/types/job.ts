export interface Job {
  id: number;
  company: string;
  position: string;
  location: string;
  type: "Full-Time" | "Part-Time" | "Remote";
  tags: string[];
  description: string;
  postedAt: string;
}
