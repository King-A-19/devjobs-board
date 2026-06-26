// App.tsx

import { jobs } from "./data/jobs";
import JobCard from "./components/JobCard";
import { useState } from "react";
import FilterBar from "./components/FilterBar";
import { useDebounce } from "use-debounce";
import { Routes, Route } from "react-router-dom";
import JobDetails from "./pages/JobDetails";
import { useEffect } from "react";
import toast from "react-hot-toast";

function App() {
  const [filter, setFilter] = useState<string>("All");
  const [search, setSearch] = useState<string>("");
  const [debouncedSearch] = useDebounce(search, 300);
  const [favorites, setFavorites] = useState<number[]>(() => {
    const stored = localStorage.getItem("favorites");
    return stored ? JSON.parse(stored) : [];
  });

  useEffect(() => {
    localStorage.setItem("favorites", JSON.stringify(favorites));
  }, [favorites]);

  const filteredJobs = jobs.filter((job) => {
    const matchesFilter =
      filter === "All"
        ? true
        : filter === "Remote"
          ? job.type === "Remote"
          : filter === "Favorites"
            ? favorites.includes(job.id)
            : job.tags.includes(filter);

    const matchesSearch =
      job.position.toLowerCase().includes(debouncedSearch.toLowerCase()) ||
      job.company.toLowerCase().includes(debouncedSearch.toLowerCase()) ||
      job.location.toLowerCase().includes(debouncedSearch.toLowerCase());

    return matchesFilter && matchesSearch;
  });

  const toggleFavorite = (id: number) => {
    setFavorites((prev) => {
      if (prev.includes(id)) {
        toast("Removed from favorites ❌", {
          id: "fav-toast",
        });
        return prev.filter((favId) => favId !== id);
      } else {
        toast.success("Added to favorites ⭐", {
          id: "fav-toast",
        });
        return [...prev, id];
      }
    });
  };

  return (
    <Routes>
      <Route
        path="/"
        element={
          <div style={{ padding: "20px" }}>
            <h1>DevJobs Board</h1>

            <input
              type="text"
              placeholder="Search jobs..."
              value={search}
              onChange={(e) => setSearch(e.target.value)}
              style={{
                padding: "10px",
                width: "100%",
                maxWidth: "400px",
                marginBottom: "15px",
                borderRadius: "5px",
                border: "1px solid #ccc",
              }}
            />

            <FilterBar filter={filter} setFilter={setFilter} />

            {filteredJobs.length === 0 ? (
              <p>No jobs found.</p>
            ) : (
              filteredJobs.map((job) => (
                <JobCard
                  key={job.id}
                  job={job}
                  isFavorite={favorites.includes(job.id)}
                  toggleFavorite={toggleFavorite}
                />
              ))
            )}
          </div>
        }
      />

      <Route path="/job/:id" element={<JobDetails />} />
    </Routes>
  );
}

export default App;
