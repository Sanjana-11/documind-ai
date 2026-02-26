import { useState } from "react";

export default function InputBox({ onSend, loading }) {
  const [input, setInput] = useState("");

  const handleSend = () => {
    if (!input.trim() || loading) return;
    onSend(input);
    setInput("");
  };

  return (
    <div className="input-box">
      <input
        type="text"
        placeholder="Ask something about the document..."
        value={input}
        onChange={(e) => setInput(e.target.value)}
        disabled={loading}
      />

      <button onClick={handleSend} disabled={loading}>
        Send
      </button>
    </div>
  );
}
