import { useEffect, useRef } from 'react';
import gsap from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';
import {
  Code2,
  BarChart3,
  Library,
  Database,
  Cloud,
  BrainCircuit,
} from 'lucide-react';

gsap.registerPlugin(ScrollTrigger);

interface SkillCategory {
  icon: React.ReactNode;
  title: string;
  skills: { name: string; level: number }[];
}

const skillCategories: SkillCategory[] = [
  {
    icon: <Code2 size={20} />,
    title: 'Programming',
    skills: [
      { name: 'Python', level: 90 },
      { name: 'SQL', level: 92 },
    ],
  },
  {
    icon: <BarChart3 size={20} />,
    title: 'Analytics & Visualization',
    skills: [
      { name: 'Power BI', level: 90 },
      { name: 'Microsoft Fabric', level: 85 },
      { name: 'Excel', level: 88 },
    ],
  },
  {
    icon: <Library size={20} />,
    title: 'Libraries',
    skills: [
      { name: 'Pandas', level: 90 },
      { name: 'NumPy', level: 85 },
      { name: 'Matplotlib / Seaborn', level: 88 },
      { name: 'Scikit-learn', level: 82 },
    ],
  },
  {
    icon: <Database size={20} />,
    title: 'Databases',
    skills: [
      { name: 'PostgreSQL', level: 88 },
      { name: 'MySQL', level: 90 },
    ],
  },
  {
    icon: <Cloud size={20} />,
    title: 'Cloud Platforms',
    skills: [
      { name: 'Azure Synapse', level: 80 },
      { name: 'Azure Data Factory', level: 78 },
      { name: 'Azure Storage', level: 82 },
    ],
  },
  {
    icon: <BrainCircuit size={20} />,
    title: 'Core Skills',
    skills: [
      { name: 'EDA & Data Cleaning', level: 92 },
      { name: 'KPI Design', level: 88 },
      { name: 'A/B Testing', level: 85 },
      { name: 'Cohort Analysis', level: 86 },
      { name: 'Machine Learning', level: 82 },
    ],
  },
];

function SkillBar({ name, level, delay }: { name: string; level: number; delay: number }) {
  const barRef = useRef<HTMLDivElement>(null);
  const widthRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    if (!widthRef.current) return;
    const tween = gsap.fromTo(
      widthRef.current,
      { width: '0%' },
      {
        width: `${level}%`,
        duration: 1.2,
        ease: 'power3.out',
        delay,
        scrollTrigger: {
          trigger: barRef.current,
          start: 'top 90%',
          toggleActions: 'play none none none',
        },
      }
    );
    return () => {
      tween.kill();
    };
  }, [level, delay]);

  return (
    <div ref={barRef} className="mb-3 last:mb-0">
      <div className="flex justify-between mb-1.5">
        <span className="text-sm" style={{ color: '#a8a8a0' }}>{name}</span>
        <span className="text-sm font-mono" style={{ color: '#6b6b5f' }}>{level}%</span>
      </div>
      <div className="h-1.5 rounded-full overflow-hidden" style={{ backgroundColor: 'rgba(245, 245, 220, 0.06)' }}>
        <div
          ref={widthRef}
          className="h-full rounded-full"
          style={{ backgroundColor: '#00d4ff', width: '0%' }}
        />
      </div>
    </div>
  );
}

function SkillCard({ category, index }: { category: SkillCategory; index: number }) {
  const cardRef = useRef<HTMLDivElement>(null);

  return (
    <div
      ref={cardRef}
      className="p-8 rounded-xl transition-[transform,box-shadow,border-color,background-color] duration-300 group cursor-default"
      style={{
        backgroundColor: '#111111',
        border: '1px solid rgba(245, 245, 220, 0.08)',
      }}
      onMouseEnter={(e) => {
        (e.currentTarget as HTMLElement).style.borderColor = 'rgba(0, 212, 255, 0.3)';
        (e.currentTarget as HTMLElement).style.backgroundColor = '#1a1a1a';
        (e.currentTarget as HTMLElement).style.transform = 'translateY(-4px)';
        (e.currentTarget as HTMLElement).style.boxShadow = '0 12px 40px rgba(0, 0, 0, 0.4)';
      }}
      onMouseLeave={(e) => {
        (e.currentTarget as HTMLElement).style.borderColor = 'rgba(245, 245, 220, 0.08)';
        (e.currentTarget as HTMLElement).style.backgroundColor = '#111111';
        (e.currentTarget as HTMLElement).style.transform = 'translateY(0)';
        (e.currentTarget as HTMLElement).style.boxShadow = 'none';
      }}
    >
      <div className="flex items-center gap-3 mb-6">
        <span style={{ color: '#00d4ff' }}>{category.icon}</span>
        <h3 className="font-display text-xl tracking-normal" style={{ color: '#f5f5dc' }}>
          {category.title}
        </h3>
      </div>
      <div>
        {category.skills.map((skill, i) => (
          <SkillBar key={skill.name} name={skill.name} level={skill.level} delay={index * 0.1 + i * 0.08} />
        ))}
      </div>
    </div>
  );
}

export default function Skills() {
  const headingRef = useRef<HTMLHeadingElement>(null);

  useEffect(() => {
    let tween: gsap.core.Tween | undefined;

    if (headingRef.current) {
      tween = gsap.fromTo(
        headingRef.current,
        { y: 40, opacity: 0 },
        {
          y: 0,
          opacity: 1,
          duration: 1,
          ease: 'power3.out',
          scrollTrigger: {
            trigger: headingRef.current,
            start: 'top 85%',
            toggleActions: 'play none none none',
          },
        }
      );
    }

    return () => {
      tween?.kill();
    };
  }, []);

  return (
    <section
      id="skills"
      className="relative py-[clamp(80px,12vh,160px)]"
      style={{ backgroundColor: '#0a0a0a' }}
    >
      <div className="max-w-[1200px] mx-auto px-6">
        <span className="section-label block mb-4">EXPERTISE</span>
        <h2
          ref={headingRef}
          className="font-display text-[clamp(32px,5vw,48px)] leading-[1.1] tracking-normal mb-16"
          style={{ color: '#f5f5dc' }}
        >
          Technical Toolkit
        </h2>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
          {skillCategories.map((category, index) => (
            <SkillCard key={category.title} category={category} index={index} />
          ))}
        </div>
      </div>
    </section>
  );
}
