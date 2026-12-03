import { useEffect, useState } from "react";

/**
 * ProgressRing
 * A reusable circular progress indicator with an animated stroke
 * and a count-up percentage label.
 *
 * Props:
 *  - percent: number (0-100)
 *  - size:    outer diameter in px
 *  - stroke:  ring thickness in px
 *  - color:   progress stroke color
 *  - track:   background track color
 *  - label:   accessible label for screen readers
 *  - children: custom content rendered at the center of the ring
 */
export default function ProgressRing({
  percent = 0,
  size = 120,
  stroke = 10,
  color = "#0b2a6f",
  track = "#e5dcc5",
  label = "Progress",
  children,
}) {
  const safePercent = Math.min(100, Math.max(0, percent));
  const [fillValue, setFillValue] = useState(0);
  const [displayValue, setDisplayValue] = useState(0);

  const radius = (size - stroke) / 2;
  const circumference = 2 * Math.PI * radius;
  const dashOffset = circumference - (fillValue / 100) * circumference;

  // Animate the ring stroke after the first paint
  useEffect(() => {
    const timer = setTimeout(() => setFillValue(safePercent), 150);
    return () => clearTimeout(timer);
  }, [safePercent]);

  // Animate the numeric label from 0 to the target value
  useEffect(() => {
    let startTime = null;
    let frameId;
    const duration = 1300;

    const tick = (timestamp) => {
      if (!startTime) startTime = timestamp;
      const progress = Math.min((timestamp - startTime) / duration, 1);
      setDisplayValue(Math.round(progress * safePercent));
      if (progress < 1) frameId = requestAnimationFrame(tick);
    };

    frameId = requestAnimationFrame(tick);
    return () => cancelAnimationFrame(frameId);
  }, [safePercent]);

  return (
    <div
      role="progressbar"
      aria-label={label}
      aria-valuemin={0}
      aria-valuemax={100}
      aria-valuenow={safePercent}
      className={`relative inline-flex items-center justify-center ${
        safePercent >= 100 ? "ring-done" : ""
      }`}
      style={{ width: size, height: size, "--ring": color }}
    >
      <svg width={size} height={size} className="-rotate-90" aria-hidden="true">
        {/* Background track */}
        <circle
          cx={size / 2}
          cy={size / 2}
          r={radius}
          fill="none"
          stroke={track}
          strokeWidth={stroke}
        />
        {/* Progress arc */}
        <circle
          cx={size / 2}
          cy={size / 2}
          r={radius}
          fill="none"
          stroke={color}
          strokeWidth={stroke}
          strokeLinecap="round"
          strokeDasharray={circumference}
          strokeDashoffset={dashOffset}
          style={{
            transition: "stroke-dashoffset 1.4s cubic-bezier(.3,.8,.2,1)",
          }}
        />
      </svg>

      {/* Center content */}
      <div className="absolute inset-0 flex flex-col items-center justify-center">
        {children ?? (
          <span className="text-xl font-bold" style={{ color }}>
            {displayValue}%
          </span>
        )}
      </div>
    </div>
  );
}
