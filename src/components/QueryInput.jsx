import { useState } from "react";
import { getDecision } from "../services/api.js";
import styles from "./QueryInput.module.css";

const EXAMPLES = [
  "Should I use MongoDB or PostgreSQL?",
  "REST API vs GraphQL for mobile app",
  "Monolith or microservices for a startup?",
  "When should I add Redis caching?",
];

const QueryInput = ({ setResult, setLoading, loading }) => {
  const [query, setQuery] = useState("");
  const [error, setError] = useState("");

  const handleSubmit = async () => {
    if (loading || !query.trim()) return;
    setError("");
    setLoading(true);
    try {
      const res = await getDecision(query.trim());
      setResult(res);
    } catch (err) {
      if (err.response?.status === 429) {
        setError("Rate limited — wait a moment and try again.");
      } else if (err.response?.status === 400) {
        setError("Please enter a valid query.");
      } else {
        setError("Server error — make sure the backend is running.");
      }
    }
    setLoading(false);
  };

  const handleKey = (e) => {
    if (e.key === "Enter" && !e.shiftKey) {
      e.preventDefault();
      handleSubmit();
    }
  };

  const handleExample = (ex) => {
    setQuery(ex);
    setError("");
  };

  return (
    <div className={styles.wrapper}>
      {/* Input row */}
      <div
        className={`${styles.inputRow} ${loading ? styles.inputRowLoading : ""}`}
      >
        <span className={styles.prompt} aria-hidden="true">
          &gt;_
        </span>
        <input
          className={styles.input}
          type="text"
          placeholder="Describe your architectural decision..."
          value={query}
          onChange={(e) => {
            setQuery(e.target.value);
            setError("");
          }}
          onKeyDown={handleKey}
          disabled={loading}
          aria-label="Decision query"
          autoFocus
        />
        <button
          className={`${styles.btn} ${loading ? styles.btnLoading : ""}`}
          onClick={handleSubmit}
          disabled={loading || !query.trim()}
          aria-label="Analyze"
        >
          {loading ? (
            <span className={styles.spinner} aria-hidden="true" />
          ) : (
            <svg
              width="18"
              height="18"
              viewBox="0 0 24 24"
              fill="none"
              stroke="currentColor"
              strokeWidth="2.5"
              strokeLinecap="round"
              strokeLinejoin="round"
            >
              <line x1="22" y1="2" x2="11" y2="13" />
              <polygon points="22 2 15 22 11 13 2 9 22 2" />
            </svg>
          )}
        </button>
      </div>

      {/* Error */}
      {error && (
        <div className={styles.error} role="alert">
          <span aria-hidden="true">⚠</span> {error}
        </div>
      )}

      {/* Example queries */}
      <div className={styles.examples}>
        <span className={styles.examplesLabel}>TRY:</span>
        {EXAMPLES.map((ex) => (
          <button
            key={ex}
            className={styles.exampleBtn}
            onClick={() => handleExample(ex)}
            disabled={loading}
          >
            {ex}
          </button>
        ))}
      </div>
    </div>
  );
};

export default QueryInput;
