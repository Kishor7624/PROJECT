import React, { useState } from "react";
import axios from "axios";
function App() {
  const [image, setImage] = useState(null);
  const [caption, setCaption] = useState("");
  const [loading, setLoading] = useState(false);

  const speakCaption = (text) => {
    const utterance = new SpeechSynthesisUtterance(text);
    utterance.lang = 'en-US';
    speechSynthesis.speak(utterance);
  };

  const handleUpload = async () => {
    if (!image) {
      alert("Please select an image first.");
      return;
    }

    const formData = new FormData();
    formData.append("file", image);

    setLoading(true);
    try {
      const response = await axios.post("http://127.0.0.1:8000/caption", formData, {
        headers: { "Content-Type": "multipart/form-data" },
      });
      const caption = response.data.caption;
      setCaption(caption);
      speakCaption(caption);  // Speak it 🔊
    } catch (error) {
      console.error("Error:", error);
      setCaption("Failed to generate caption.");
    }
    setLoading(false);
  };

  return (
    <div style={{ textAlign: "center", marginTop: "50px" }}>
      <h1>Image Captioning App</h1>
      <input type="file" accept="image/*" onChange={(e) => setImage(e.target.files[0])} />
      <button onClick={handleUpload} disabled={loading}>
        {loading ? "Generating..." : "Upload & Generate Caption"}
      </button>
      {caption && <p><strong>Caption:</strong> {caption}</p>}
    </div>
  );
}
export default App;



