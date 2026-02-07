export default function ErrorBanner({ message }) {
  if (!message) return null;

  return (
    <div
      style={{
        background: "#ffe5e5",
        color: "#a10000",
        padding: "10px",
        marginBottom: "15px",
        border: "1px solid #ffb3b3",
      }}
    >
      {message}
    </div>
  );
}
