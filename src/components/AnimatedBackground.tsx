/**
 * Simple dark background - replaces heavy THREE.js shader
 * Performance: 0 JS overhead, pure CSS
 */
export default function AnimatedBackground() {
  return (
    <div
      className="fixed inset-0 pointer-events-none -z-10"
      style={{
        background: `
          radial-gradient(ellipse 80% 50% at 50% -20%, rgba(40, 40, 45, 0.8), transparent),
          linear-gradient(to bottom, #1a1a1a 0%, #0f0f0f 100%)
        `,
      }}
    />
  );
}
