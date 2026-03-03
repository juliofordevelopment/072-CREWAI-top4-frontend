import styles from "../styles/layout.module.css";

export default function Layout(props) {
  return (
    <div className={styles.layout}>
      <h1 className={styles.title}>AI Financial Analyst</h1>
      <p className={styles.subtitle}>
        Powered by CrewAI — 3 AI analysts working in parallel
      </p>
      {props.children}
    </div>
  );
}
