import Head from "next/head";
import Layout from "../components/layout";
import AnalysisForm from "../components/analysis-form";
import AnalysisList from "../components/analysis-list";
import { useState, useEffect, useRef } from "react";

export default function Home() {
  const [analyses, setAnalyses] = useState(null);
  const didFetchRef = useRef(false);

  // Fetch past analyses when the page loads (runs once)
  useEffect(() => {
    if (didFetchRef.current === false) {
      didFetchRef.current = true;
      fetchAnalyses();
    }
  }, []);

  // Fetch all past analyses from the backend
  async function fetchAnalyses() {
    const res = await fetch(process.env.NEXT_PUBLIC_API_URL + "/analyses");
    const json = await res.json();
    setAnalyses(json);
  }

  // Called when a new analysis is completed
  function handleNewAnalysis(newAnalysis) {
    setAnalyses([newAnalysis, ...(analyses || [])]);
  }

  // Called when an analysis is deleted
  async function handleDelete(id) {
    const res = await fetch(
      process.env.NEXT_PUBLIC_API_URL + `/analyses/${id}`,
      { method: "DELETE" }
    );
    if (res.ok || res.status === 404) {
      // Remove from UI. We also handle 404 because the in-memory
      // backend loses data on server restart — if the item is already
      // gone from the backend, we still remove it from the frontend.
      setAnalyses(analyses.filter((a) => a.id !== id));
    }
  }

  return (
    <div>
      <Head>
        <title>CrewAI Financial Analysis</title>
        <meta name="description" content="AI-Powered Financial Analysis" />
        <link rel="icon" href="/favicon.ico" />
      </Head>
      <Layout>
        <AnalysisForm onNewAnalysis={handleNewAnalysis} />
        <AnalysisList analyses={analyses} onDelete={handleDelete} />
      </Layout>
    </div>
  );
}
