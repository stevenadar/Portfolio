import { useEffect, useRef } from 'react';
import gsap from 'gsap';
import DataFlowField from '../components/DataFlowField';

export default function Hero() {
  const nameRef = useRef<HTMLHeadingElement>(null);
  const labelRef = useRef<HTMLSpanElement>(null);
  const taglineRef = useRef<HTMLParagraphElement>(null);
  const buttonsRef = useRef<HTMLDivElement>(null);
  const statsRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const tl = gsap.timeline({ delay: 0.2 });

    if (labelRef.current) {
      tl.fromTo(labelRef.current, { y: 20, opacity: 0 }, { y: 0, opacity: 1, duration: 0.6, ease: 'power3.out' });
    }

    if (nameRef.current) {
      tl.fromTo(nameRef.current, { y: 30, opacity: 0 }, { y: 0, opacity: 1, duration: 0.8, ease: 'power3.out' }, '-=0.3');
    }

    if (taglineRef.current) {
      tl.fromTo(taglineRef.current, { y: 30, opacity: 0 }, { y: 0, opacity: 1, duration: 0.8, ease: 'power3.out' }, '-=0.4');
    }

    if (buttonsRef.current) {
      tl.fromTo(buttonsRef.current, { y: 20, opacity: 0 }, { y: 0, opacity: 1, duration: 0.6, ease: 'power3.out' }, '-=0.4');
    }

    if (statsRef.current) {
      const statItems = statsRef.current.children;
      tl.fromTo(statItems, { y: 20, opacity: 0 }, { y: 0, opacity: 1, duration: 0.5, ease: 'power3.out', stagger: 0.1 }, '-=0.3');
    }

    return () => {
      tl.kill();
    };
  }, []);

  const scrollToProjects = () => {
    document.querySelector('#projects')?.scrollIntoView({ behavior: 'smooth' });
  };

  return (
    <section
      id="hero"
      className="relative min-h-screen flex items-center overflow-hidden"
      style={{ backgroundColor: '#0a0a0a' }}
    >
      {/* Data Flow Field Background */}
      <div className="absolute inset-0">
        <DataFlowField opacity={0.7} />
      </div>

      {/* Content */}
      <div className="relative z-10 max-w-[1200px] mx-auto px-6 py-32 w-full">
        <div className="max-w-[700px]">
          <span
            ref={labelRef}
            className="font-mono text-[13px] tracking-[2px] uppercase block mb-6"
            style={{ color: '#00d4ff', opacity: 0 }}
          >
            DATA ANALYST
          </span>

          <h1
            ref={nameRef}
            className="font-display text-[clamp(48px,8vw,72px)] leading-[1] tracking-normal mb-8"
            style={{ color: '#f5f5dc' }}
          >
            Steve Nadar
          </h1>

          <p
            ref={taglineRef}
            className="text-[clamp(16px,2vw,18px)] leading-[1.6] mb-10 max-w-[560px]"
            style={{ color: '#a8a8a0', opacity: 0 }}
          >
            Transforming raw data into actionable business intelligence. Specializing in SQL, Python, Power BI, and machine learning to build KPI-driven dashboards and unlock strategic insights.
          </p>

          <div ref={buttonsRef} className="flex flex-wrap gap-4 mb-16" style={{ opacity: 0 }}>
            <button
              onClick={scrollToProjects}
              className="px-8 py-3 rounded-lg font-body text-sm font-medium transition-[transform,box-shadow] duration-300 hover:scale-[1.02]"
              style={{
                backgroundColor: '#00d4ff',
                color: '#0a0a0a',
              }}
              onMouseEnter={(e) => {
                e.currentTarget.style.boxShadow = '0 0 20px rgba(0, 212, 255, 0.3)';
              }}
              onMouseLeave={(e) => {
                e.currentTarget.style.boxShadow = 'none';
              }}
            >
              View Projects
            </button>
            <a
              href="mailto:23bsm041@iiitdmj.ac.in?subject=Resume%20Request"
              className="px-8 py-3 rounded-lg font-body text-sm font-medium border transition-[transform,border-color,color] duration-300 hover:scale-[1.02]"
              style={{
                borderColor: 'rgba(245, 245, 220, 0.2)',
                color: '#f5f5dc',
              }}
              onMouseEnter={(e) => {
                e.currentTarget.style.borderColor = '#00d4ff';
                e.currentTarget.style.color = '#00d4ff';
              }}
              onMouseLeave={(e) => {
                e.currentTarget.style.borderColor = 'rgba(245, 245, 220, 0.2)';
                e.currentTarget.style.color = '#f5f5dc';
              }}
            >
              Request Resume
            </a>
          </div>

          {/* Stats Row */}
          <div ref={statsRef} className="grid grid-cols-2 md:grid-cols-4 gap-8">
            {[
              { value: '500+', label: 'Leads Analyzed' },
              { value: '3', label: 'Major Projects' },
              { value: '84%', label: 'Model Accuracy' },
              { value: '400+', label: 'DSA Problems' },
            ].map((stat, i) => (
              <div key={i} className="text-left">
                <div className="font-display text-[32px] leading-[1.1] tracking-normal" style={{ color: '#f5f5dc' }}>
                  {stat.value}
                </div>
                <div className="font-body text-[13px] mt-1" style={{ color: '#6b6b5f' }}>
                  {stat.label}
                </div>
              </div>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}
