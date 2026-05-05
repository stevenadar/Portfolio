import { useEffect, useRef } from 'react';
import gsap from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';
import { Github } from 'lucide-react';

gsap.registerPlugin(ScrollTrigger);

interface Project {
  title: string;
  tech: string;
  description: string;
  image: string;
  stats: string[];
  link?: string;
}

const projects: Project[] = [
  {
    title: 'Real Time Stock Analytics',
    tech: 'Microsoft Fabric | KQL | Power BI | Medallion Architecture',
    description:
      'Engineered a real-time ingestion pipeline using Eventstream to Eventhouse (KQL Database) under Medallion Architecture (Bronze to Silver to Gold). Developed an interactive Power BI dashboard across 5 market sectors, identifying NSFT dominating ~78% of total trade volume.',
    image: '/img-project-1.jpg',
    stats: ['5 Market Sectors', 'Sub-second throughput', '78% Volume Insight'],
  },
  {
    title: 'Customer Churn Analytics Dashboard',
    tech: 'SQL | Python | Power BI | Machine Learning',
    description:
      'End-to-end EDA and Cohort Analysis on 8,000+ customer telecom dataset. Built Random Forest prediction model (~84% accuracy). Power BI dashboard with DAX KPIs identified retention strategies to cut early-tenure churn by 10-14%.',
    image: '/img-project-2.jpg',
    stats: ['8,000+ Customers', '84% Accuracy', '10-14% Churn Reduction'],
  },
  {
    title: 'Marketing Performance Analytics',
    tech: 'SQL | Python | Power BI | A/B Testing',
    description:
      'Built end-to-end marketing analytics pipeline across 4 channels & 3 regions. EDA revealed Direct Mail & Search Engine as top converters. A/B tested 5,500 records (Facebook Ads vs Google AdWords), and a t-test proved AdWords drove 20.80% higher CTR.',
    image: '/img-project-3.jpg',
    stats: ['4 Channels', '5,500 Records Tested', '8-12% ROI Improvement'],
  },
];

function ProjectCard({ project, index }: { project: Project; index: number }) {
  const cardRef = useRef<HTMLDivElement>(null);
  const imageRef = useRef<HTMLDivElement>(null);
  const projectLink = project.link?.trim();

  useEffect(() => {
    if (cardRef.current) {
      const tween = gsap.fromTo(
        cardRef.current,
        { y: 60, opacity: 0 },
        {
          y: 0,
          opacity: 1,
          duration: 1,
          ease: 'power3.out',
          delay: index * 0.15,
          scrollTrigger: {
            trigger: cardRef.current,
            start: 'top 85%',
            toggleActions: 'play none none none',
          },
        }
      );
      return () => {
        tween.kill();
      };
    }
  }, [index]);

  return (
    <div
      ref={cardRef}
      className="group rounded-xl overflow-hidden transition-[transform,box-shadow,border-color] duration-500"
      style={{
        backgroundColor: '#111111',
        border: '1px solid rgba(245, 245, 220, 0.08)',
        opacity: 0,
      }}
      onMouseEnter={(e) => {
        (e.currentTarget as HTMLElement).style.borderColor = 'rgba(0, 212, 255, 0.3)';
        (e.currentTarget as HTMLElement).style.transform = 'translateY(-4px)';
        (e.currentTarget as HTMLElement).style.boxShadow = '0 12px 40px rgba(0, 0, 0, 0.4)';
      }}
      onMouseLeave={(e) => {
        (e.currentTarget as HTMLElement).style.borderColor = 'rgba(245, 245, 220, 0.08)';
        (e.currentTarget as HTMLElement).style.transform = 'translateY(0)';
        (e.currentTarget as HTMLElement).style.boxShadow = 'none';
      }}
    >
      {/* Image */}
      <div ref={imageRef} className="relative overflow-hidden aspect-[4/3]">
        <img
          src={project.image}
          alt={project.title}
          loading="lazy"
          decoding="async"
          sizes="(min-width: 768px) 50vw, 100vw"
          className="w-full h-full object-cover transition-transform duration-500 group-hover:scale-[1.02]"
        />
        <div
          className="absolute inset-0 opacity-0 group-hover:opacity-100 transition-opacity duration-500"
          style={{
            background: 'linear-gradient(to top, rgba(0, 212, 255, 0.15) 0%, transparent 60%)',
          }}
        />
      </div>

      {/* Content */}
      <div className="p-6">
        <div className="flex items-start justify-between gap-4 mb-3">
          <h3
            className="font-display text-[22px] leading-[1.2] tracking-normal"
            style={{ color: '#f5f5dc' }}
          >
            {project.title}
          </h3>
          {projectLink ? (
            <a
              href={projectLink}
              target="_blank"
              rel="noopener noreferrer"
              className="flex-shrink-0 p-2 rounded-lg transition-colors duration-300"
              style={{ backgroundColor: 'rgba(0, 212, 255, 0.1)' }}
              aria-label={`${project.title} repository`}
              onMouseEnter={(e) => {
                e.currentTarget.style.backgroundColor = 'rgba(0, 212, 255, 0.2)';
              }}
              onMouseLeave={(e) => {
                e.currentTarget.style.backgroundColor = 'rgba(0, 212, 255, 0.1)';
              }}
            >
              <Github size={18} style={{ color: '#00d4ff' }} />
            </a>
          ) : (
            <span
              className="flex-shrink-0 p-2 rounded-lg"
              style={{
                backgroundColor: 'rgba(0, 212, 255, 0.06)',
                opacity: 0.55,
              }}
              aria-hidden="true"
            >
              <Github size={18} style={{ color: '#00d4ff' }} />
            </span>
          )}
        </div>

        <p
          className="font-mono text-[12px] tracking-[0.5px] mb-4"
          style={{ color: '#00d4ff' }}
        >
          {project.tech}
        </p>

        <p
          className="text-[15px] leading-[1.6] mb-6"
          style={{ color: '#a8a8a0' }}
        >
          {project.description}
        </p>

        {/* Stats */}
        <div className="flex flex-wrap gap-2">
          {project.stats.map((stat) => (
            <span
              key={stat}
              className="px-3 py-1.5 rounded text-xs font-mono"
              style={{
                backgroundColor: 'rgba(0, 212, 255, 0.08)',
                color: '#00d4ff',
                border: '1px solid rgba(0, 212, 255, 0.12)',
              }}
            >
              {stat}
            </span>
          ))}
        </div>
      </div>
    </div>
  );
}

export default function Projects() {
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
      id="projects"
      className="relative py-[clamp(80px,12vh,160px)]"
      style={{ backgroundColor: '#0a0a0a' }}
    >
      <div className="max-w-[1200px] mx-auto px-6">
        <span className="section-label block mb-4">PROJECTS</span>
        <h2
          ref={headingRef}
          className="font-display text-[clamp(32px,5vw,48px)] leading-[1.1] tracking-normal mb-16"
          style={{ color: '#f5f5dc' }}
        >
          Featured Work
        </h2>

        <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
          {projects.map((project, index) => (
            <ProjectCard key={project.title} project={project} index={index} />
          ))}
        </div>
      </div>
    </section>
  );
}
