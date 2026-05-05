import { useEffect, useRef } from 'react';
import gsap from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';

gsap.registerPlugin(ScrollTrigger);

const aboutText =
  "I'm a Data Analyst currently pursuing B.Tech in Smart Manufacturing at IIIT Jabalpur. With hands-on experience in SQL, Python, and Power BI, I build end-to-end analytics pipelines that transform complex datasets into clear, actionable dashboards. My internship at Momento sharpened my ability to segment leads, evaluate business authenticity, and drive 25% improvement in demo scheduling success rates.";

function CanvasScatterPortrait() {
  const canvasRef = useRef<HTMLCanvasElement>(null);

  useEffect(() => {
    const canvas = canvasRef.current;
    if (!canvas) return;

    const ctx = canvas.getContext('2d');
    if (!ctx) return;

    const dpr = Math.min(window.devicePixelRatio, 1.25);
    const rect = canvas.getBoundingClientRect();
    canvas.width = rect.width * dpr;
    canvas.height = rect.height * dpr;
    ctx.scale(dpr, dpr);

    const width = rect.width;
    const height = rect.height;
    const particleCount = Math.min(520, Math.max(260, Math.floor((width * height) / 650)));
    const colors = ['#00d4ff', '#f5f5dc', '#a8a8a0'];
    const baseRadius = 2.5;
    const connectionDistance = 80;
    const connectionDistSq = connectionDistance * connectionDistance;
    const reduceMotion = window.matchMedia('(prefers-reduced-motion: reduce)').matches;

    // Generate particles in oval/head shape
    const particles: {
      x: number;
      y: number;
      originX: number;
      originY: number;
      vx: number;
      vy: number;
      color: string;
      radius: number;
      driftPhase: number;
      driftSpeed: number;
    }[] = [];

    for (let i = 0; i < particleCount; i++) {
      // Create oval shape (head silhouette)
      const angle = Math.random() * Math.PI * 2;
      const radiusX = width * 0.35;
      const radiusY = height * 0.4;
      const r = Math.sqrt(Math.random()) * 0.9;

      const x = width / 2 + Math.cos(angle) * radiusX * r;
      const y = height / 2 + Math.sin(angle) * radiusY * r;

      // Add some clustering for facial features area
      const isCenter = Math.abs(x - width / 2) < width * 0.15 && y > height * 0.35 && y < height * 0.65;
      const densityBoost = isCenter ? 1.5 : 1.0;

      if (Math.random() < densityBoost) {
        particles.push({
          x,
          y,
          originX: x,
          originY: y,
          vx: 0,
          vy: 0,
          color: colors[Math.floor(Math.random() * colors.length)],
          radius: baseRadius + Math.random() * 2.0,
          driftPhase: Math.random() * Math.PI * 2,
          driftSpeed: 0.015 + Math.random() * 0.02,
        });
      }
    }

    let mouseX = -1000;
    let mouseY = -1000;
    let frame = 0;
    let animId: number | null = null;
    let isVisible = true;

    const handleMouseMove = (e: MouseEvent) => {
      const rect = canvas.getBoundingClientRect();
      mouseX = e.clientX - rect.left;
      mouseY = e.clientY - rect.top;
    };

    const handleMouseLeave = () => {
      mouseX = -1000;
      mouseY = -1000;
    };

    canvas.addEventListener('mousemove', handleMouseMove, { passive: true });
    canvas.addEventListener('mouseleave', handleMouseLeave);

    const animate = () => {
      animId = null;
      frame += 1;
      ctx.clearRect(0, 0, width, height);

      // Update and draw particles
      for (let i = 0; i < particles.length; i++) {
        const p = particles[i];

        // Low-cost deterministic drift avoids per-frame random number generation.
        if (!reduceMotion) {
          p.vx += Math.sin(frame * p.driftSpeed + p.driftPhase) * 0.012;
          p.vy += Math.cos(frame * p.driftSpeed + p.driftPhase) * 0.012;
        }

        // Spring force toward origin
        p.vx += (p.originX - p.x) * 0.02;
        p.vy += (p.originY - p.y) * 0.02;

        // Mouse repulsion
        const dx = p.x - mouseX;
        const dy = p.y - mouseY;
        const dist = Math.sqrt(dx * dx + dy * dy);
        if (dist < 120 && dist > 0) {
          const force = (120 - dist) / 120 * 2;
          p.vx += (dx / dist) * force;
          p.vy += (dy / dist) * force;
        }

        // Damping
        p.vx *= 0.95;
        p.vy *= 0.95;

        p.x += p.vx;
        p.y += p.vy;

        // Draw particle
        ctx.beginPath();
        ctx.arc(p.x, p.y, p.radius, 0, Math.PI * 2);
        ctx.fillStyle = p.color;
        ctx.globalAlpha = 0.8;
        ctx.fill();
      }

      ctx.globalAlpha = 1;

      // Draw connections (optimized: only check nearby particles)
      ctx.strokeStyle = '#6b6b5f';
      const gridSize = 150;
      const gridMap = new Map<string, number[]>();
      
      // Build spatial grid (every 4th particle to reduce overhead)
      for (let i = 0; i < particles.length; i += 4) {
        const gridX = Math.floor(particles[i].x / gridSize);
        const gridY = Math.floor(particles[i].y / gridSize);
        const key = `${gridX},${gridY}`;
        if (!gridMap.has(key)) gridMap.set(key, []);
        gridMap.get(key)!.push(i);
      }
      
      // Only draw connections for particles in grid
      gridMap.forEach((indices) => {
        for (let i = 0; i < indices.length; i++) {
          for (let j = i + 1; j < indices.length; j++) {
            const p1 = particles[indices[i]];
            const p2 = particles[indices[j]];
            const dx = p1.x - p2.x;
            const dy = p1.y - p2.y;
            const distSq = dx * dx + dy * dy;

            if (distSq < connectionDistSq) {
              const dist = Math.sqrt(distSq);
              ctx.globalAlpha = 0.08 * (1 - dist / connectionDistance);
              ctx.beginPath();
              ctx.moveTo(p1.x, p1.y);
              ctx.lineTo(p2.x, p2.y);
              ctx.stroke();
            }
          }
        }
      });

      ctx.globalAlpha = 1;
      if (!reduceMotion && isVisible) {
        animId = requestAnimationFrame(animate);
      }
    };

    animate();

    const observer = new IntersectionObserver(
      ([entry]) => {
        isVisible = entry.isIntersecting;
        if (isVisible && !reduceMotion && animId === null) {
          animId = requestAnimationFrame(animate);
        } else if (!isVisible && animId !== null) {
          cancelAnimationFrame(animId);
          animId = null;
        }
      },
      { threshold: 0.05 }
    );
    observer.observe(canvas);

    return () => {
      observer.disconnect();
      if (animId !== null) {
        cancelAnimationFrame(animId);
      }
      canvas.removeEventListener('mousemove', handleMouseMove);
      canvas.removeEventListener('mouseleave', handleMouseLeave);
    };
  }, []);

  return (
    <canvas
      ref={canvasRef}
      style={{
        width: '100%',
        height: '100%',
        display: 'block',
      }}
    />
  );
}

export default function About() {
  const sectionRef = useRef<HTMLElement>(null);
  const headingRef = useRef<HTMLHeadingElement>(null);
  const textRef = useRef<HTMLParagraphElement>(null);
  const wordRefs = useRef<HTMLSpanElement[]>([]);

  useEffect(() => {
    const tweens: gsap.core.Tween[] = [];
    const reduceMotion = window.matchMedia('(prefers-reduced-motion: reduce)').matches;

    // Simple heading animation without DOM splitting
    if (headingRef.current) {
      tweens.push(gsap.fromTo(
        headingRef.current,
        { y: 30, opacity: 0 },
        {
          y: 0,
          opacity: 1,
          duration: 0.8,
          ease: 'power3.out',
          scrollTrigger: {
            trigger: headingRef.current,
            start: 'top 80%',
            toggleActions: 'play none none none',
          },
        }
      ));
    }

    if (textRef.current) {
      tweens.push(gsap.fromTo(
        textRef.current,
        { y: 24, opacity: 0 },
        {
          y: 0,
          opacity: 1,
          duration: 0.8,
          ease: 'power3.out',
          scrollTrigger: {
            trigger: textRef.current,
            start: 'top 82%',
            toggleActions: 'play none none none',
          },
        }
      ));

      const words = wordRefs.current.filter(Boolean);
      if (words.length > 0) {
        if (reduceMotion) {
          gsap.set(words, { color: '#a8a8a0', y: 0 });
        } else {
          tweens.push(gsap.fromTo(
            words,
            { color: '#6b6b5f', y: 0 },
            {
              color: '#f5f5dc',
              y: -3,
              ease: 'none',
              stagger: 0.035,
              scrollTrigger: {
                trigger: textRef.current,
                start: 'top 78%',
                end: 'bottom 48%',
                scrub: 0.4,
              },
            }
          ));
        }
      }
    }

    return () => {
      tweens.forEach((tween) => tween.kill());
    };
  }, []);

  const traits = ['EDA Expert', 'Dashboard Design', 'Machine Learning', 'Business Intelligence'];
  const textTokens = aboutText.split(/(\s+)/);

  return (
    <section
      id="about"
      ref={sectionRef}
      className="relative py-[clamp(80px,12vh,160px)]"
      style={{ backgroundColor: '#0a0a0a' }}
    >
      <div className="max-w-[1200px] mx-auto px-6">
        <div className="grid grid-cols-1 lg:grid-cols-[45%_55%] gap-12 lg:gap-16 items-center">
          {/* Left: Canvas Portrait */}
          <div className="relative h-[400px] lg:h-[500px] rounded-xl overflow-hidden" style={{ backgroundColor: '#111111' }}>
            <CanvasScatterPortrait />
          </div>

          {/* Right: Text Content */}
          <div>
            <span className="section-label block mb-4">ABOUT</span>
            <h2
              ref={headingRef}
              className="font-display text-[clamp(32px,5vw,48px)] leading-[1.1] tracking-normal mb-8"
              style={{ color: '#f5f5dc' }}
            >
              From Raw Data to Strategic Impact
            </h2>

            <p
              ref={textRef}
              className="text-[16px] leading-[1.7] mb-8"
              style={{ color: '#6b6b5f' }}
            >
              {textTokens.map((token, index) => {
                if (/^\s+$/.test(token)) {
                  return token;
                }

                return (
                  <span
                    key={`${token}-${index}`}
                    ref={(node) => {
                      if (node) wordRefs.current[index] = node;
                    }}
                    className="inline-block will-change-transform"
                  >
                    {token}
                  </span>
                );
              })}
            </p>

            <div className="flex flex-wrap gap-3" data-stagger>
              {traits.map((trait) => (
                <span
                  key={trait}
                  className="px-4 py-2 rounded text-sm font-mono"
                  style={{
                    backgroundColor: 'rgba(0, 212, 255, 0.1)',
                    color: '#00d4ff',
                    border: '1px solid rgba(0, 212, 255, 0.15)',
                  }}
                >
                  {trait}
                </span>
              ))}
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
