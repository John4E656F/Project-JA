// Fixed, page-wide animated backdrop: slow drifting colour glows plus twinkling gold sparkles.
// Pure CSS animation (see app/animated-background.css); positions are fixed so server and
// client render the same markup.

const sparkles = [
  [8, 12, 3, 0],
  [22, 64, 2, 1.4],
  [35, 28, 4, 2.6],
  [48, 82, 2, 0.8],
  [61, 15, 3, 3.1],
  [74, 52, 2, 1.9],
  [86, 30, 4, 0.3],
  [93, 74, 3, 2.2],
  [15, 88, 2, 3.6],
  [28, 44, 3, 1.1],
  [42, 6, 2, 2.9],
  [55, 58, 4, 0.6],
  [68, 92, 2, 3.3],
  [80, 8, 3, 1.6],
  [5, 50, 2, 2.4],
  [52, 36, 2, 3.8],
  [90, 48, 3, 0.9],
  [18, 32, 2, 2.0],
  [70, 70, 3, 2.7],
  [38, 96, 2, 1.3],
] as const;

export function AnimatedBackground() {
  return (
    <div className="animated-bg" aria-hidden="true">
      <span className="glow glow-a" />
      <span className="glow glow-b" />
      <span className="glow glow-c" />
      {sparkles.map(([x, y, size, delay], i) => (
        <i
          key={i}
          className="sparkle"
          style={{
            left: `${x}%`,
            top: `${y}%`,
            width: `${size}px`,
            height: `${size}px`,
            animationDelay: `${delay}s`,
          }}
        />
      ))}
    </div>
  );
}
