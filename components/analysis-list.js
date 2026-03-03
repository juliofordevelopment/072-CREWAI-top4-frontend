import styles from "../styles/analysis-list.module.css";
import AnalysisCard from "./analysis-card";

export default function AnalysisList({ analyses, onDelete }) {
  if (!analyses) {
    return <div className={styles.loading}>Loading past analyses...</div>;
  }

  if (analyses.length === 0) {
    return (
      <div className={styles.empty}>
        No analyses yet. Select a company and click &quot;Analyze&quot; to get started!
      </div>
    );
  }

  return (
    <div className={styles.list}>
      <h2 className={styles.listTitle}>Past Analyses</h2>
      {analyses.map((analysis) => (
        <AnalysisCard
          key={analysis.id}
          analysis={analysis}
          onDelete={onDelete}
        />
      ))}
    </div>
  );
}
