import { useEffect, useRef } from 'react';
import gsap from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';
import { Trophy, Award, FileCheck, Cloud } from 'lucide-react';

gsap.registerPlugin(ScrollTrigger);

const achievements = [
  {
    icon: <Trophy size={24} />,
    value: '400+',
    label: 'DSA Problems Solved on LeetCode',
  },
  {
    icon: <Award size={24} />,
    value: 'Google Data Analytics',
    label: 'Professional Certificate - Coursera',
  },
  {
    icon: <FileCheck size={24} />,
    value: 'HackerRank SQL',
    label: 'Intermediate & Advanced Certified',
  },
  {
    icon: <Cloud size={24} />,
    value: 'Microsoft Azure',
    label: 'Badges in Data Analytics & Synapse Analytics',
  },
];

export default function Achievements() {
  const cardsRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    if (cardsRef.current) {
      const cards = cardsRef.current.children;
      const tween = gsap.fromTo(
        cards,
        { y: 30, opacity: 0 },
        {
          y: 0,
          opacity: 1,
          duration: 0.7,
          ease: 'power3.out',
          stagger: 0.1,
          scrollTrigger: {
            trigger: cardsRef.current,
            start: 'top 85%',
            toggleActions: 'play none none none',
          },
        }
      );
      return () => {
        tween.kill();
      };
    }
  }, []);

  return (
    <section
      id="achievements"
      className="relative py-[clamp(60px,10vh,120px)]"
      style={{ backgroundColor: '#0a0a0a' }}
    >
      <div className="max-w-[1200px] mx-auto px-6">
        <span className="section-label block mb-4">ACHIEVEMENTS</span>
        <h2
          className="font-display text-[clamp(32px,5vw,48px)] leading-[1.1] tracking-normal mb-12"
          style={{ color: '#f5f5dc' }}
        >
          Milestones & Certifications
        </h2>

        <div
          ref={cardsRef}
          className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6"
          style={{ perspective: '1000px' }}
        >
          {achievements.map((achievement, index) => (
            <div
              key={index}
              className="p-6 rounded-xl text-center transition-[transform,box-shadow] duration-300"
              style={{
                backgroundColor: '#111111',
                borderTop: '4px solid #00d4ff',
                borderLeft: '1px solid rgba(245, 245, 220, 0.08)',
                borderRight: '1px solid rgba(245, 245, 220, 0.08)',
                borderBottom: '1px solid rgba(245, 245, 220, 0.08)',
                opacity: 0,
              }}
              onMouseEnter={(e) => {
                (e.currentTarget as HTMLElement).style.transform = 'translateY(-4px)';
                (e.currentTarget as HTMLElement).style.boxShadow = '0 12px 40px rgba(0, 0, 0, 0.4)';
              }}
              onMouseLeave={(e) => {
                (e.currentTarget as HTMLElement).style.transform = 'translateY(0)';
                (e.currentTarget as HTMLElement).style.boxShadow = 'none';
              }}
            >
              <div className="flex justify-center mb-4" style={{ color: '#00d4ff' }}>
                {achievement.icon}
              </div>
              <div
                className="font-display text-[24px] leading-[1.2] tracking-normal mb-2"
                style={{ color: '#f5f5dc' }}
              >
                {achievement.value}
              </div>
              <div
                className="text-[13px] leading-[1.5]"
                style={{ color: '#a8a8a0' }}
              >
                {achievement.label}
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
