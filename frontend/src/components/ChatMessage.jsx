export default function ChatMessage({ role, text }) {
  return (
    <div className={`message ${role}`}>
      {text}
    </div>
  );
}
