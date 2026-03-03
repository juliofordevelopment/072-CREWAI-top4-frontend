import styles from "../styles/analysis-form.module.css";
import { useState } from "react";

const COMPANIES = [
  "NovaTech Solutions",
  "RetailMax Corp",
  "SteadyBank Financial",
];

export default function AnalysisForm({ onNewAnalysis }) {
  const [selectedCompany, setSelectedCompany] = useState(COMPANIES[0]);
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState(null);

  async function handleAnalyze() {
    setLoading(true);
    setError(null);

    try {
      const res = await fetch(
        process.env.NEXT_PUBLIC_API_URL + "/analyses",
        {
          method: "POST",
          body: JSON.stringify({ company: selectedCompany }),
          headers: { "Content-Type": "application/json" },
        }
      );

      if (res.ok) {
        const json = await res.json();
        onNewAnalysis(json);
      } else {
        setError("Analysis failed. Please try again.");
      }
    } catch (err) {
      setError("Cannot connect to the backend. Is it running?");
    }

    setLoading(false);
  }

  return (
    <div className={styles.formContainer}>
      <div className={styles.inputRow}>
        <select
          className={styles.companySelect}
          value={selectedCompany}
          onChange={(e) => setSelectedCompany(e.target.value)}
          disabled={loading}
        >
          {COMPANIES.map((company) => (
            <option key={company} value={company}>
              {company}
            </option>
          ))}
        </select>
        <button
          className={styles.analyzeBtn}
          onClick={handleAnalyze}
          disabled={loading}
        >
          {loading ? "Analyzing..." : "Analyze"}
        </button>
      </div>
      {loading && (
        <p className={styles.loadingText}>
          3 AI analysts are working in parallel... This takes about 1 minute.
        </p>
      )}
      {error && <p className={styles.errorText}>{error}</p>}
    </div>
  );
}
