import { useState } from "react";
import QueryInput from "../components/QueryInput";
import Decision from "../components/Decision";
import "../index.css";
import styles from "./Home.module.css";

const Home = () => {
  const [result, setResult] = useState(null);
  const [loading, setLoading] = useState(false);

  return (
    <div className={styles.page}>
      {/* Background grid */}
      <div className={styles.grid} aria-hidden="true" />

      {/* Header */}
      <header className={styles.header}>
        <div className={styles.badge}>
          <span className={styles.dot} />
          SYSTEM ONLINE
        </div>
        <h1 className={styles.title}>
          <span className={styles.titleAccent}>AI</span> Decision
          <br />
          Engine
        </h1>
        <p className={styles.subtitle}>
          Describe your tech problem. Get a structured architectural verdict.
        </p>
      </header>

      {/* Query section */}
      <main className={styles.main}>
        <QueryInput
          setResult={setResult}
          setLoading={setLoading}
          loading={loading}
        />
        <Decision data={result} loading={loading} />
      </main>

      {/* Footer */}
      <footer className={styles.footer}>
        <span>RAG · Vector Search · Gemini</span>
        <span className={styles.footerDot}>◆</span>
        <span>Built with Node.js + MongoDB</span>
      </footer>
    </div>
  );
};

export default Home;
