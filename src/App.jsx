
import { useState } from 'react';
import './App.css';

function App() {

  // State to remember the selected PDF
  const [selectedFile, setSelectedFile] = useState(null);

  // Function that runs when a user selects a file
  const handleFileChange = (event) => {

    // Get the first selected file
    const file = event.target.files[0];

    // If no file was selected, stop here
    if (!file) {
      return;
    }

    // Check whether the selected file is a PDF
    if (file.type !== 'application/pdf') {
      alert('Please select a PDF file.');

      // Clear the invalid selection
      event.target.value = '';
      return;
    }

    // Save the selected PDF in React state
    setSelectedFile(file);
  };

  // Function to remove the selected PDF
  const removeFile = () => {
    setSelectedFile(null);
  };

  return (
    <div className="app">

      {/* Navigation bar */}
      <nav className="navbar">
        <h2 className="logo">DocuMind.</h2>
        <span className="nav-text">
          AI Knowledge Assistant
        </span>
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
          Upload your documents and get ready to
          explore your knowledge with AI.
        </p>

        {/* Upload section */}
        <section className="upload-card">

          <div className="upload-icon">↑</div>

          <h2>Upload your document</h2>

          <p className="upload-description">
            Select a PDF file from your computer
            to get started.
          </p>

          {/* Hidden file input */}
          <input
            type="file"
            id="pdf-upload"
            accept=".pdf,application/pdf"
            onChange={handleFileChange}
          />

          {/* Button connected to file input */}
          <label htmlFor="pdf-upload" className="upload-button">
            Choose PDF
          </label>

          <p className="file-note">
            PDF files only
          </p>

          {/* Show file information if a PDF is selected */}
          {selectedFile && (
            <div className="file-info">

              <div className="file-icon">PDF</div>

              <div className="file-details">
                <p className="file-name">
                  {selectedFile.name}
                </p>

                <p className="file-size">
                  {(selectedFile.size / 1024 / 1024).toFixed(2)} MB
                </p>
              </div>

              <button
                className="remove-button"
                onClick={removeFile}
              >
                Remove
              </button>

            </div>
          )}

        </section>

        <p className="note">
          Your documents, organised in one place.
        </p>

      </main>

      {/* Footer */}
      <footer className="footer">
        Built with curiosity and AI.
      </footer>

    </div>
  );
}

export default App;
