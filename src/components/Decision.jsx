import styles from "./Decision.module.css";

const FIELDS = [
  {
    key: "recommendation",
    label: "Recommendation",
    icon: "◆",
    color: "accent",
    description: "Primary architectural choice",
  },
  {
    key: "reasons",
    label: "Reasoning",
    icon: "⬡",
    color: "blue",
    description: "Why this is the right call",
  },
  {
    key: "alternatives",
    label: "Alternatives",
    icon: "⇄",
    color: "amber",
    description: "Other viable options",
  },
  {
    key: "tradeoffs",
    label: "Trade-offs",
    icon: "⚖",
    color: "red",
    description: "What you give up",
  },
  {
    key: "verdict",
    label: "Final Verdict",
    icon: "✓",
    color: "green",
    description: "Bottom line",
  },
];

const renderValue = (value) => {
  if (!value || value === "-")
    return <span style={{ color: "var(--text3)" }}>—</span>;
  if (typeof value === "string") return value;
  if (Array.isArray(value)) return value.join(", ");
  if (typeof value === "object") {
    return Object.entries(value)
      .map(([k, v]) => `${k}: ${v}`)
      .join(" · ");
  }
  return String(value);
};

/* Skeleton loader */
const Skeleton = () => (
  <div className={styles.skeletonGrid}>
    {FIELDS.map((f) => (
      <div key={f.key} className={styles.skeletonCard}>
        <div className={styles.skeletonLabel} />
        <div className={styles.skeletonLine} />
        <div className={styles.skeletonLine} style={{ width: "75%" }} />
        <div className={styles.skeletonLine} style={{ width: "50%" }} />
      </div>
    ))}
  </div>
);

const Decision = ({ data, loading }) => {
  if (loading) return <Skeleton />;
  if (!data) return null;

  if (data.error) {
    return (
      <div className={styles.errorCard}>
        <span className={styles.errorIcon}>!</span>
        <div>
          <p className={styles.errorTitle}>System Error</p>
          <p className={styles.errorMsg}>{data.error}</p>
        </div>
      </div>
    );
  }

  return (
    <div className={styles.wrapper}>
      {/* Status bar */}
      <div className={styles.statusBar}>
        <span className={styles.statusDot} />
        <span className={styles.statusText}>ANALYSIS COMPLETE</span>
        <span className={styles.statusLine} />
      </div>

      {/* Cards grid */}
      <div className={styles.grid}>
        {FIELDS.map((field, i) => (
          <div
            key={field.key}
            className={`${styles.card} ${styles[`card_${field.color}`]}`}
            style={{ animationDelay: `${i * 80}ms` }}
          >
            <div className={styles.cardHeader}>
              <span
                className={`${styles.icon} ${styles[`icon_${field.color}`]}`}
              >
                {field.icon}
              </span>
              <div>
                <p className={styles.cardLabel}>{field.label}</p>
                <p className={styles.cardDesc}>{field.description}</p>
              </div>
            </div>
            <p className={styles.cardValue}>{renderValue(data[field.key])}</p>
          </div>
        ))}
      </div>
    </div>
  );
};

export default Decision;
