interface DataFlowFieldProps {
  opacity?: number;
  reverse?: boolean;
}

// Simplified CSS-based background instead of Three.js
export default function DataFlowField({ opacity = 1, reverse = false }: DataFlowFieldProps) {
  const angle = reverse ? '315deg' : '135deg';

  return (
    <div
      style={{
        position: 'absolute',
        inset: 0,
        background: `linear-gradient(${angle}, 
          rgba(0, 212, 255, ${0.25 * opacity}) 0%, 
          rgba(10, 10, 10, 0.7) 25%,
          rgba(245, 245, 220, ${0.15 * opacity}) 50%,
          rgba(10, 10, 10, 0.75) 75%,
          rgba(0, 212, 255, ${0.2 * opacity}) 100%)`,
        willChange: 'none',
        pointerEvents: 'none',
      }}
    />
  );
}
