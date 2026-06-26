// FilterBar.tsx

interface FilterBarProps {
  filter: string;
  setFilter: (value: string) => void;
}

const filters = ["All", "React", "Node.js", "Remote", "Favorites"];

function FilterBar({ filter, setFilter }: FilterBarProps) {
  return (
    <div style={{ marginBottom: "20px" }}>
      {filters.map((item) => (
        <button
          key={item}
          onClick={() => setFilter(item)}
          style={{
            marginRight: "10px",
            padding: "8px 12px",
            border: "none",
            borderRadius: "5px",
            background: filter === item ? "#2563eb" : "#e5e7eb",
            color: filter === item ? "white" : "black",
            cursor: "pointer",
          }}
        >
          {item}
        </button>
      ))}
    </div>
  );
}

export default FilterBar;
