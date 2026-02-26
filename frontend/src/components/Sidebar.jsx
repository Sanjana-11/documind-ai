import { useState } from "react";
import axios from "axios";

export default function Sidebar() {
  const [fileName, setFileName] = useState("");

  const handleUpload = async (e) => {
    const file = e.target.files[0];
    if (!file) return;

    setFileName(file.name);

    const formData = new FormData();
    formData.append("file", file);

    try {
      await axios.post("http://localhost:5000/upload", formData, {
        headers: {
          "Content-Type": "multipart/form-data",
        },
      });

      alert("PDF uploaded successfully!");
    } catch (err) {
      console.error(err);
      alert("Upload failed");
    }
  };

  return (
    <div className="sidebar">
      <h2>📄 PDF QA</h2>

      <input
        type="file"
        accept="application/pdf"
        onChange={handleUpload}
      />

      {fileName && <p style={{ marginTop: "15px" }}>📎 {fileName}</p>}
    </div>
  );
}
