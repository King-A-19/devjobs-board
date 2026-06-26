// JobCard.tsx

import type { Job } from "../types/job";
import "./JobCard.css";
import { useNavigate } from "react-router-dom";

interface JobCardProps {
  job: Job;
  isFavorite: boolean;
  toggleFavorite: (id: number) => void;
}

function JobCard({ job, isFavorite, toggleFavorite }: JobCardProps) {
  const navigate = useNavigate();

  return (
    <div className="job-card">
      <div style={{ display: "flex", justifyContent: "space-between" }}>
        <h2
          className="job-title"
          onClick={() => navigate(`/job/${job.id}`)}
          style={{ cursor: "pointer" }}
        >
          {job.position}
        </h2>

        <button
          onClick={() => toggleFavorite(job.id)}
          style={{
            border: "none",
            background: "transparent",
            cursor: "pointer",
            fontSize: "18px",
          }}
        >
          {isFavorite ? "⭐" : "☆"}
        </button>
      </div>

      <p className="job-company">
        <strong>{job.company}</strong> — {job.location}
      </p>

      <p>{job.type}</p>
      <p>{job.description}</p>

      <div className="job-tags">
        {job.tags.map((tag) => (
          <span key={tag} className="tag">
            {tag}
          </span>
        ))}
      </div>

      <small>{job.postedAt}</small>
    </div>
  );
}

export default JobCard;
