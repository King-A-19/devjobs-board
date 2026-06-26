// JobDetails.tsx

import { useParams } from "react-router-dom";
import { jobs } from "../data/jobs";
import { useNavigate } from "react-router-dom";

function JobDetails() {
  const { id } = useParams();
  const navigate = useNavigate();

  const job = jobs.find((job) => job.id === Number(id));

  if (!job) {
    return <p>Job not found</p>;
  }

  return (
    <div style={{ padding: "20px" }}>
      <button
        onClick={() => navigate(-1)}
        style={{
          marginBottom: "15px",
          padding: "8px 12px",
          border: "none",
          borderRadius: "5px",
          background: "#2563eb",
          color: "white",
          cursor: "pointer",
        }}
      >
        ← Back
      </button>
      <h1>{job.position}</h1>
      <p>
        <strong>{job.company}</strong> — {job.location}
      </p>
      <p>{job.type}</p>
      <p>{job.description}</p>

      <div style={{ marginTop: "10px" }}>
        {job.tags.map((tag) => (
          <span
            key={tag}
            style={{
              marginRight: "5px",
              background: "#2563eb",
              color: "white",
              padding: "5px 10px",
              borderRadius: "5px",
            }}
          >
            {tag}
          </span>
        ))}
      </div>

      <br />
      <small>{job.postedAt}</small>
    </div>
  );
}

export default JobDetails;
