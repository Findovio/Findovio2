export function Toast({ text }: { text: string }) {
  if (!text) return null;
  return (
    <div className="toast">
      <span>✓</span>
      {text}
    </div>
  );
}
