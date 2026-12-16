
import { useState } from 'react';
import './App.css';

function App() {

  // State to remember the selected PDF
  const [selectedFile, setSelectedFile] = useState(null);

  // Stores data received from the API
  const [apiData, setApiData] = useState(null);

  // Tracks whether the API request is in progress
  const [isLoading, setIsLoading] = useState(false);

  // Stores an error message if the request fails
  const [apiError, setApiError] = useState("");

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
   

// Function to retrieve data from the API
  const fetchSampleData = async () => {

  // Start the loading state
    setIsLoading(true);

  // Clear previous data and errors
    setApiError("");
    setApiData(null);

    try {

    // Send a GET request to the API
      const response = await fetch(
        "https://jsonplaceholder.typicode.com/posts/1"
      );

    // Check whether the HTTP request succeeded
      if (!response.ok) {
        throw new Error("Unable to retrieve data from the API.");
      }

    // Convert the response into JSON
      const data = await response.json();

    // Save the received data in React state
      setApiData(data);

    } catch (error) {

    // Save the error message
      setApiError(error.message);

    } finally {

    // Stop the loading state
      setIsLoading(false);

    }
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
        
        {/* API communication section */}
        <section className="api-card">

          <h2>API Communication Demo</h2>

          <p>
            Retrieve sample information from an external API.
          </p>

          <button
            className="api-button"
            onClick={fetchSampleData}
          disabled={isLoading}
          >
          {isLoading ? "Fetching Data..." : "Fetch Sample Data"}
          </button>

          {/* Loading message */}
          {isLoading && (
            <p className="loading-message">
              Please wait. Fetching data...
            </p>
          )}

          {/* Error message */}
          {apiError && (
            <p className="error-message">
              {apiError}
            </p>
          )}

          {/* Display API response */}
          {apiData && (
            <div className="api-result">

              <h3>Data Retrieved Successfully!</h3>

              <p><strong>Post ID:</strong> {apiData.id}</p>

              <p><strong>Title:</strong> {apiData.title}</p>

              <p><strong>Content:</strong> {apiData.body}</p>

              <p><strong>User ID:</strong> {apiData.userId}</p>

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
