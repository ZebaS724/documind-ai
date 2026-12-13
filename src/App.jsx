
import './App.css'

function App() {
  return (
    <div className="app">

      {/* Navigation bar */}
      <nav className="navbar">
        <h2 className="logo">DocuMind.</h2>
        <button className="nav-button">
          Get Started
        </button>
      </nav>

      {/* Main section */}
      <main className="hero">

        <p className="tagline">
          YOUR PERSONAL AI KNOWLEDGE ASSISTANT
        </p>

        <h1>
          Your Documents,
          <br />
          <span>Now Understandable.</span>
        </h1>

        <p className="description">
          Upload your documents, ask questions,
          and get intelligent answers powered by AI.
          Your knowledge, all in one place.
        </p>

        <button className="upload-button">
          Upload Your First PDF
        </button>

        <p className="note">
          Start turning your documents into knowledge.
        </p>

      </main>

      {/* Footer */}
      <footer className="footer">
        Built with curiosity and AI.
      </footer>

    </div>
  )
}

export default App
