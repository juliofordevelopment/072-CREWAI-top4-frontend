import styles from "../styles/analysis-card.module.css";

// Maps recommendation text to a CSS class for color-coding
function getRecommendationClass(recommendation) {
  const lower = recommendation.toLowerCase();
  if (lower.includes("strong buy")) return styles.strongBuy;
  if (lower.includes("buy")) return styles.buy;
  if (lower.includes("hold")) return styles.hold;
  if (lower.includes("strong sell")) return styles.strongSell;
  if (lower.includes("sell")) return styles.sell;
  return styles.hold;
}

export default function AnalysisCard({ analysis, onDelete }) {
  const date = new Date(analysis.created_at).toLocaleDateString("en-US", {
    year: "numeric",
    month: "short",
    day: "numeric",
    hour: "2-digit",
    minute: "2-digit",
  });

  return (
    <div className={styles.card}>
      {/* Header: Company name + Recommendation badge */}
      <div className={styles.header}>
        <div>
          <h3 className={styles.companyName}>{analysis.company}</h3>
          <span className={styles.date}>{date}</span>
        </div>
        <span
          className={`${styles.badge} ${getRecommendationClass(
            analysis.recommendation
          )}`}
        >
          {analysis.recommendation}
        </span>
      </div>

      {/* Confidence + Overall Score */}
      <div className={styles.overviewRow}>
        <span>Confidence: <strong>{analysis.confidence_level}</strong></span>
        <span>Overall Score: <strong>{analysis.overall_score}/100</strong></span>
      </div>

      {/* Three Score Bars */}
      <div className={styles.scores}>
        <div className={styles.scoreRow}>
          <span className={styles.scoreLabel}>Fundamental</span>
          <div className={styles.scoreBar}>
            <div
              className={styles.scoreFill}
              style={{ width: `${analysis.fundamental_score}%` }}
            ></div>
          </div>
          <span className={styles.scoreValue}>
            {analysis.fundamental_score}
          </span>
        </div>
        <div className={styles.scoreRow}>
          <span className={styles.scoreLabel}>Technical</span>
          <div className={styles.scoreBar}>
            <div
              className={styles.scoreFill}
              style={{ width: `${analysis.technical_score}%` }}
            ></div>
          </div>
          <span className={styles.scoreValue}>
            {analysis.technical_score}
          </span>
        </div>
        <div className={styles.scoreRow}>
          <span className={styles.scoreLabel}>Sentiment</span>
          <div className={styles.scoreBar}>
            <div
              className={styles.scoreFill}
              style={{ width: `${analysis.sentiment_score}%` }}
            ></div>
          </div>
          <span className={styles.scoreValue}>
            {analysis.sentiment_score}
          </span>
        </div>
      </div>

      {/* Reasoning */}
      <div className={styles.section}>
        <h4 className={styles.sectionTitle}>Reasoning</h4>
        <ul className={styles.list}>
          {analysis.reasoning.map((reason, i) => (
            <li key={i}>{reason}</li>
          ))}
        </ul>
      </div>

      {/* Risk Factors */}
      <div className={styles.section}>
        <h4 className={styles.sectionTitle}>Risk Factors</h4>
        <ul className={styles.riskList}>
          {analysis.risk_factors.map((risk, i) => (
            <li key={i}>{risk}</li>
          ))}
        </ul>
      </div>

      {/* Delete button */}
      <button
        className={styles.deleteBtn}
        onClick={() => onDelete(analysis.id)}
      >
        Delete
      </button>
    </div>
  );
}
