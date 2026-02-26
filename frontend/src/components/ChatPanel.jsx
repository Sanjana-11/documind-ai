import { useState, useRef, useEffect } from "react";
import axios from "axios";
import ChatMessage from "./ChatMessage";
import InputBox from "./InputBox";

export default function ChatPanel() {
  const [messages, setMessages] = useState([]);
  const [loading, setLoading] = useState(false);
  const bottomRef = useRef(null);

  useEffect(() => {
    bottomRef.current?.scrollIntoView({ behavior: "smooth" });
  }, [messages]);

  const sendMessage = async (question) => {
    const updated = [...messages, { role: "user", text: question }];
    setMessages(updated);
    setLoading(true);

    try {
      const res = await axios.post("http://localhost:5000/ask", {
        question,
      });

      setMessages([
        ...updated,
        { role: "ai", text: res.data.answer },
      ]);
    } catch (err) {
      console.error(err);
      alert("Error getting answer");
    }

    setLoading(false);
  };

  return (
    <div className="chat-panel">
      <div className="chat-messages">
        {messages.map((msg, index) => (
          <ChatMessage
            key={index}
            role={msg.role}
            text={msg.text}
          />
        ))}

        {loading && (
          <ChatMessage role="ai" text="Thinking..." />
        )}

        <div ref={bottomRef} />
      </div>

      <InputBox onSend={sendMessage} loading={loading} />
    </div>
  );
}
