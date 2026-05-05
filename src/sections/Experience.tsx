import { useEffect, useRef } from 'react';
import gsap from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';
import { MapPin, Calendar, ExternalLink } from 'lucide-react';

gsap.registerPlugin(ScrollTrigger);

const experience = {
  role: 'Business Development & Growth Analyst Intern',
  company: 'Momento (Humora Technologies)',
  period: 'Jan 2026 - April 2026',
  type: 'Remote Internship',
  bullets: [
    'Cleaned, organized, and structured 500+ lead records in Excel, improving data accuracy and usability for business development campaigns.',
    'Evaluated business authenticity via website & social media analysis, prioritizing the top 15-20% high-conversion prospects and improving demo scheduling success rate by ~25%.',
    'Segmented lead data by region, business type & engagement score, enabling 3 targeted outreach campaigns and reducing time-to-contact by ~30% for the BD team.',
  ],
};

export default function Experience() {
  const sectionRef = useRef<HTMLElement>(null);
  const cardRef = useRef<HTMLDivElement>(null);
  const timelineRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const tweens: gsap.core.Tween[] = [];
    
    if (cardRef.current) {
      tweens.push(gsap.fromTo(
        cardRef.current,
        { x: 40, opacity: 0 },
        {
          x: 0,
          opacity: 1,
          duration: 1,
          ease: 'power3.out',
          scrollTrigger: {
            trigger: cardRef.current,
            start: 'top 80%',
            toggleActions: 'play none none none',
          },
        }
      ));
    }

    if (timelineRef.current) {
      tweens.push(gsap.fromTo(
        timelineRef.current,
        { scaleY: 0 },
        {
          scaleY: 1,
          duration: 1.2,
          ease: 'power3.out',
          scrollTrigger: {
            trigger: timelineRef.current,
            start: 'top 80%',
            toggleActions: 'play none none none',
          },
        }
      ));
    }

    return () => {
      tweens.forEach((t) => t.kill());
    };
  }, []);

  return (
    <section
      id="experience"
      ref={sectionRef}
      className="relative py-[clamp(80px,12vh,160px)]"
      style={{ backgroundColor: '#0a0a0a' }}
    >
      <div className="max-w-[1200px] mx-auto px-6">
        <span className="section-label block mb-4">EXPERIENCE</span>
        <h2
          className="font-display text-[clamp(32px,5vw,48px)] leading-[1.1] tracking-normal mb-16"
          style={{ color: '#f5f5dc' }}
        >
          Professional Journey
        </h2>

        <div className="relative flex gap-8 md:gap-12">
          {/* Timeline line */}
          <div className="relative hidden md:flex flex-col items-center">
            <div
              ref={timelineRef}
              className="w-[2px] flex-1 origin-top"
              style={{ backgroundColor: '#00d4ff', transform: 'scaleY(0)' }}
            />
            <div className="relative my-4">
              <div
                className="w-3 h-3 rounded-full"
                style={{ backgroundColor: '#00d4ff' }}
              />
              <div
                className="absolute inset-0 w-3 h-3 rounded-full animate-pulse-ring"
                style={{ backgroundColor: '#00d4ff' }}
              />
            </div>
            <div className="w-[2px] flex-1" style={{ backgroundColor: 'rgba(0, 212, 255, 0.2)' }} />
          </div>

          {/* Experience Card */}
          <div ref={cardRef} className="flex-1" style={{ opacity: 0 }}>
            <div
              className="p-8 rounded-xl"
              style={{
                backgroundColor: '#111111',
                border: '1px solid rgba(245, 245, 220, 0.08)',
              }}
            >
              <div className="flex flex-wrap items-start justify-between gap-4 mb-6">
                <div>
                  <h3
                    className="font-display text-[24px] leading-[1.2] tracking-normal mb-2"
                    style={{ color: '#f5f5dc' }}
                  >
                    {experience.role}
                  </h3>
                  <div className="flex flex-wrap items-center gap-4 text-sm" style={{ color: '#a8a8a0' }}>
                    <span className="flex items-center gap-1.5">
                      <ExternalLink size={14} style={{ color: '#00d4ff' }} />
                      {experience.company}
                    </span>
                    <span className="flex items-center gap-1.5">
                      <Calendar size={14} style={{ color: '#00d4ff' }} />
                      {experience.period}
                    </span>
                    <span className="flex items-center gap-1.5">
                      <MapPin size={14} style={{ color: '#00d4ff' }} />
                      {experience.type}
                    </span>
                  </div>
                </div>
              </div>

              <ul className="space-y-4">
                {experience.bullets.map((bullet, i) => (
                  <li
                    key={i}
                    className="flex gap-3 text-[15px] leading-[1.7]"
                    style={{ color: '#a8a8a0' }}
                  >
                    <span
                      className="mt-2 w-1.5 h-1.5 rounded-full flex-shrink-0"
                      style={{ backgroundColor: '#00d4ff' }}
                    />
                    {bullet}
                  </li>
                ))}
              </ul>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
