export default function Home() {
  return (
    <section>
      <h1>AlgoDeck</h1>
      <div className="stats">
        <div className="stat">
          <span className="stat-value">0</span>
          <span className="stat-label">Due</span>
        </div>
        <div className="stat">
          <span className="stat-value">0</span>
          <span className="stat-label">New</span>
        </div>
        <div className="stat">
          <span className="stat-value">0</span>
          <span className="stat-label">Streak</span>
        </div>
      </div>
      <button className="primary" disabled>
        Start review
      </button>
      <p className="muted">Add problems you've solved from the Library to start building your deck.</p>
    </section>
  );
}
