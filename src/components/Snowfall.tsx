// Lightweight pure-CSS snowfall overlay (zero animation loop, pointer-events disabled).
const FLAKES = [
  { left: "4%", size: 5, delay: "0s", duration: "11s", opacity: 0.75 },
  { left: "11%", size: 4, delay: "-4s", duration: "14s", opacity: 0.6 },
  { left: "18%", size: 6, delay: "-2s", duration: "12s", opacity: 0.8 },
  { left: "26%", size: 4, delay: "-7s", duration: "15s", opacity: 0.55 },
  { left: "34%", size: 5, delay: "-1s", duration: "13s", opacity: 0.7 },
  { left: "42%", size: 7, delay: "-5s", duration: "16s", opacity: 0.65 },
  { left: "50%", size: 4, delay: "-3s", duration: "11.5s", opacity: 0.75 },
  { left: "58%", size: 6, delay: "-8s", duration: "14.5s", opacity: 0.6 },
  { left: "66%", size: 5, delay: "-2.5s", duration: "12.5s", opacity: 0.8 },
  { left: "74%", size: 4, delay: "-6s", duration: "15.5s", opacity: 0.55 },
  { left: "82%", size: 6, delay: "-1.5s", duration: "13.5s", opacity: 0.7 },
  { left: "90%", size: 5, delay: "-4.5s", duration: "12s", opacity: 0.75 },
  { left: "96%", size: 4, delay: "-9s", duration: "14s", opacity: 0.6 },
  { left: "7%", size: 3, delay: "-6.5s", duration: "17s", opacity: 0.5 },
  { left: "30%", size: 3, delay: "-3.5s", duration: "18s", opacity: 0.5 },
  { left: "54%", size: 4, delay: "-7.5s", duration: "16.5s", opacity: 0.55 },
  { left: "78%", size: 3, delay: "-5.5s", duration: "17.5s", opacity: 0.5 },
  { left: "92%", size: 3, delay: "-10s", duration: "16s", opacity: 0.55 },
];

export default function Snowfall() {
  return (
    <div aria-hidden className="snowfall-layer pointer-events-none fixed inset-0 z-[60] overflow-hidden">
      {FLAKES.map((f, i) => (
        <span
          key={i}
          className="snowflake"
          style={{
            left: f.left,
            width: `${f.size}px`,
            height: `${f.size}px`,
            opacity: f.opacity,
            animationDelay: f.delay,
            animationDuration: f.duration,
          }}
        />
      ))}
    </div>
  );
}
