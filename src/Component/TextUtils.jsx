import { useState } from "react";

const TextUtils = () => {
  const [text, setText] = useState("");
  const [darkMode, setDarkMode] = useState(false);

  const toUpperCase = () => setText(text.toUpperCase());

  const toLowerCase = () => setText(text.toLowerCase());

  const clearText = () => setText("");

  const removeExtraSpaces = () =>
    setText(text.replace(/\s+/g, " ").trim());

  const copyToClipboard = () => {
    navigator.clipboard.writeText(text);
    alert("Text copied to clipboard");
  };

  const speakText = () => {
    if (!text.trim()) return;
    const speech = new SpeechSynthesisUtterance(text);
    window.speechSynthesis.speak(speech);
  };

  // ---------- Stats ----------
  const wordCount =
    text.trim() === "" ? 0 : text.trim().split(/\s+/).length;

  const charCount = text.length;

  const readingTime = (wordCount * 0.008).toFixed(2);

  // ---------- Styles ----------
  const containerStyle = {
    minHeight: "100vh",
    padding: "40px",
    backgroundColor: darkMode ? "#121212" : "#f5f5f5",
    color: darkMode ? "#ffffff" : "#000000",
    transition: "all 0.3s ease",
  };

  const buttonStyle = {
    marginRight: "10px",
    marginTop: "10px",
    padding: "8px 14px",
    cursor: "pointer",
    border: "none",
    borderRadius: "6px",
  };

  return (
    <div style={containerStyle}>
      <h1>TextUtils</h1>
      <p>Text utility tool built with React</p>

      <button
        style={{
          ...buttonStyle,
          backgroundColor: darkMode ? "#ffffff" : "#121212",
          color: darkMode ? "#121212" : "#ffffff",
        }}
        onClick={() => setDarkMode(!darkMode)}
      >
        {darkMode ? "Light Mode" : "Dark Mode"}
      </button>

      <div style={{ marginTop: "20px" }}>
        <textarea
          value={text}
          onChange={(e) => setText(e.target.value)}
          rows="8"
          style={{
            width: "100%",
            padding: "12px",
            fontSize: "16px",
            borderRadius: "8px",
            backgroundColor: darkMode ? "#1e1e1e" : "#ffffff",
            color: darkMode ? "#ffffff" : "#000000",
          }}
          placeholder="Enter your text here..."
        />
      </div>

      <div>
        <button style={buttonStyle} onClick={toUpperCase}>
          UPPERCASE
        </button>
        <button style={buttonStyle} onClick={toLowerCase}>
          lowercase
        </button>
        <button style={buttonStyle} onClick={removeExtraSpaces}>
          Remove Spaces
        </button>
        <button style={buttonStyle} onClick={copyToClipboard}>
          Copy
        </button>
        <button style={buttonStyle} onClick={speakText}>
          Speak
        </button>
        <button
          style={{ ...buttonStyle, backgroundColor: "#ff4d4d", color: "#fff" }}
          onClick={clearText}
        >
          Clear
        </button>
      </div>

      <hr style={{ margin: "30px 0" }} />

      <h3>Text Summary</h3>
      <p>
        <strong>{wordCount}</strong> words &{" "}
        <strong>{charCount}</strong> characters
      </p>
      <p>Estimated reading time: {readingTime} minutes</p>

      <h3>Preview</h3>
      <p>{text || "Nothing to preview..."}</p>
    </div>
  );
};

export default TextUtils;
