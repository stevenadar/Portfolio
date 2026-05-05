import { useEffect, useRef } from 'react';
import gsap from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';
import { Github, Linkedin, Code2, Mail, Phone } from 'lucide-react';
import DataFlowField from '../components/DataFlowField';

gsap.registerPlugin(ScrollTrigger);

const socialLinks = [
  { icon: <Github size={20} />, label: 'GitHub', href: 'https://github.com/stevenadar' },
  { icon: <Linkedin size={20} />, label: 'LinkedIn', href: 'https://www.linkedin.com/in/steve-nadar/' },
  { icon: <Code2 size={20} />, label: 'LeetCode', href: 'https://leetcode.com/u/Steve_1235/' },
];

export default function Contact() {
  const emailRef = useRef<HTMLAnchorElement>(null);
  const headingRef = useRef<HTMLHeadingElement>(null);
  const contentRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const tweens: gsap.core.Tween[] = [];

    // Simple heading animation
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

    // Content fade in
    if (contentRef.current) {
      tweens.push(gsap.fromTo(
        contentRef.current,
        { y: 40, opacity: 0 },
        {
          y: 0,
          opacity: 1,
          duration: 1,
          ease: 'power3.out',
          scrollTrigger: {
            trigger: contentRef.current,
            start: 'top 85%',
            toggleActions: 'play none none none',
          },
        }
      ));
    }

    return () => {
      tweens.forEach((tween) => tween.kill());
    };
  }, []);

  return (
    <section
      id="contact"
      className="relative py-[clamp(100px,15vh,200px)] overflow-hidden"
      style={{ backgroundColor: '#111111' }}
    >
      {/* Background Data Flow Field */}
      <div className="absolute inset-0 opacity-30">
        <DataFlowField opacity={0.3} reverse />
      </div>

      {/* Decorative line */}
      <div className="absolute top-0 left-1/2 -translate-x-1/2 w-[60%] h-[1px]" style={{ backgroundColor: 'rgba(0, 212, 255, 0.3)' }} />

      <div className="relative z-10 max-w-[1200px] mx-auto px-6 text-center">
        <span className="section-label block mb-4">GET IN TOUCH</span>
        <h2
          ref={headingRef}
          className="font-display text-[clamp(32px,5vw,48px)] leading-[1.1] tracking-normal mb-6"
          style={{ color: '#f5f5dc' }}
        >
          Let's Build Something Data-Driven
        </h2>

        <div ref={contentRef} style={{ opacity: 0 }}>
          <p
            className="text-[16px] leading-[1.7] mb-12 max-w-[500px] mx-auto"
            style={{ color: '#a8a8a0' }}
          >
            Whether you need a dashboard that tells a story, a pipeline that scales, or insights that drive decisions, I'm ready to dive in.
          </p>

          {/* Email CTA */}
          <a
            ref={emailRef}
            href="mailto:23bsm041@iiitdmj.ac.in"
            className="inline-flex items-center gap-3 font-display text-[clamp(24px,4vw,36px)] tracking-normal mb-8 transition-[transform,text-shadow] duration-300 hover:scale-[1.02]"
            style={{ color: '#00d4ff' }}
            onMouseEnter={(e) => {
              (e.currentTarget as HTMLElement).style.textShadow = '0 0 30px rgba(0, 212, 255, 0.3)';
            }}
            onMouseLeave={(e) => {
              (e.currentTarget as HTMLElement).style.textShadow = 'none';
            }}
          >
            <Mail size={28} />
            23bsm041@iiitdmj.ac.in
          </a>

          {/* Phone */}
          <div className="flex items-center justify-center gap-2 mb-12" style={{ color: '#6b6b5f' }}>
            <Phone size={14} />
            <span className="font-mono text-sm">+91 7900181152</span>
          </div>

          {/* Social Links */}
          <div className="flex items-center justify-center gap-6">
            {socialLinks.map((link) => (
              <a
                key={link.label}
                href={link.href}
                target="_blank"
                rel="noopener noreferrer"
                className="flex items-center gap-2 px-5 py-2.5 rounded-lg font-body text-sm transition-[border-color,color] duration-300 group"
                style={{
                  color: '#a8a8a0',
                  border: '1px solid rgba(245, 245, 220, 0.1)',
                }}
                onMouseEnter={(e) => {
                  (e.currentTarget as HTMLElement).style.borderColor = '#00d4ff';
                  (e.currentTarget as HTMLElement).style.color = '#00d4ff';
                }}
                onMouseLeave={(e) => {
                  (e.currentTarget as HTMLElement).style.borderColor = 'rgba(245, 245, 220, 0.1)';
                  (e.currentTarget as HTMLElement).style.color = '#a8a8a0';
                }}
              >
                {link.icon}
                <span className="relative">
                  {link.label}
                  <span className="absolute -bottom-0.5 left-0 w-0 h-[1.5px] bg-[#00d4ff] transition-[width] duration-300 group-hover:w-full" />
                </span>
              </a>
            ))}
          </div>
        </div>
      </div>

      {/* Footer */}
      <div className="absolute bottom-0 left-0 right-0 py-6 text-center">
        <p className="font-mono text-[11px] tracking-[1px] uppercase" style={{ color: '#6b6b5f' }}>
          (c) 2026 Steve Nadar. Built with precision.
        </p>
      </div>
    </section>
  );
}
