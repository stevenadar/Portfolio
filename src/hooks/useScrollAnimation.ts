import { useEffect, useRef } from 'react';
import gsap from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';

gsap.registerPlugin(ScrollTrigger);

export function useScrollAnimation() {
  const initialized = useRef(false);

  useEffect(() => {
    if (initialized.current) return;
    initialized.current = true;

    // General section entrance animations
    const sections = document.querySelectorAll('[data-scroll-section]');
    sections.forEach((section) => {
      gsap.fromTo(
        section,
        { y: 60, opacity: 0 },
        {
          y: 0,
          opacity: 1,
          duration: 1,
          ease: 'power3.out',
          scrollTrigger: {
            trigger: section,
            start: 'top 80%',
            end: 'top 50%',
            toggleActions: 'play none none none',
          },
        }
      );
    });

    // Staggered children animations
    const staggerContainers = document.querySelectorAll('[data-stagger]');
    staggerContainers.forEach((container) => {
      const children = container.children;
      gsap.fromTo(
        children,
        { y: 40, opacity: 0 },
        {
          y: 0,
          opacity: 1,
          duration: 0.8,
          ease: 'power3.out',
          stagger: 0.1,
          scrollTrigger: {
            trigger: container,
            start: 'top 85%',
            toggleActions: 'play none none none',
          },
        }
      );
    });

    return () => {
      ScrollTrigger.getAll().forEach((t) => t.kill());
    };
  }, []);
}

export function useCharAnimation(ref: React.RefObject<HTMLElement | null>, triggerOnScroll = false) {
  useEffect(() => {
    const el = ref.current;
    if (!el) return;

    const text = el.textContent || '';
    el.innerHTML = '';

    const chars = text.split('');
    chars.forEach((char) => {
      const wrapper = document.createElement('span');
      wrapper.className = 'char-slide-container';
      const span = document.createElement('span');
      span.className = 'char-slide-char';
      span.textContent = char === ' ' ? '\u00A0' : char;
      wrapper.appendChild(span);
      el.appendChild(wrapper);
    });

    const charElements = el.querySelectorAll('.char-slide-char');

    if (triggerOnScroll) {
      gsap.to(charElements, {
        y: 0,
        opacity: 1,
        duration: 0.6,
        ease: 'power3.out',
        stagger: 0.03,
        scrollTrigger: {
          trigger: el,
          start: 'top 80%',
          toggleActions: 'play none none none',
        },
      });
    } else {
      gsap.to(charElements, {
        y: 0,
        opacity: 1,
        duration: 0.6,
        ease: 'power3.out',
        stagger: 0.03,
        delay: 0.3,
      });
    }

    return () => {
      gsap.killTweensOf(charElements);
    };
  }, [ref, triggerOnScroll]);
}

export function useCountUp(ref: React.RefObject<HTMLElement | null>, target: number, suffix = '', duration = 1.5) {
  useEffect(() => {
    const el = ref.current;
    if (!el) return;

    const obj = { val: 0 };

    gsap.to(obj, {
      val: target,
      duration,
      ease: 'power2.out',
      snap: { val: target % 1 === 0 ? 1 : 0.1 },
      scrollTrigger: {
        trigger: el,
        start: 'top 85%',
        toggleActions: 'play none none none',
      },
      onUpdate: () => {
        const formatted = target % 1 === 0 ? Math.round(obj.val) : obj.val.toFixed(1);
        el.textContent = formatted + suffix;
      },
    });
  }, [ref, target, suffix, duration]);
}
