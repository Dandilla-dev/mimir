export default function GreenGlow() {
  return (
    <div
      className="absolute inset-0 z-0 pointer-events-none"
      style={{
        background:
          "radial-gradient(ellipse 60% 50% at 15% 0%, rgba(87,138,102,0.10), transparent 60%), radial-gradient(ellipse 55% 45% at 100% 100%, rgba(87,138,102,0.07), transparent 65%)",
      }}
    />
  );
}
