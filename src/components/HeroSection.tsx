import { useEffect, useRef } from 'react';

const HeroSection = () => {
  const titleRef = useRef<HTMLHeadingElement>(null);
  const subtitleRef = useRef<HTMLParagraphElement>(null);
  const taglineRef = useRef<HTMLParagraphElement>(null);
  const scrollRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const els = [titleRef, subtitleRef, taglineRef, scrollRef];
    els.forEach((ref, i) => {
      if (ref.current) {
        ref.current.style.opacity = '0';
        ref.current.style.transform = 'translateY(30px)';
        setTimeout(() => {
          if (ref.current) {
            ref.current.style.transition = 'opacity 0.8s ease, transform 0.8s ease';
            ref.current.style.opacity = '1';
            ref.current.style.transform = 'translateY(0)';
          }
        }, 300 + i * 200);
      }
    });
  }, []);

  return (
    <section className="hero" id="hero">
      <div className="hero-bg-grid" aria-hidden="true" />
      <div className="container hero-content">
        <p className="hero-greeting" ref={subtitleRef}>
          <span className="hero-dot" />
          Software Engineer
        </p>
        <h1 className="hero-title" ref={titleRef}>
          Jithin B<br />Thomas<span className="hero-cursor">_</span>
        </h1>
        <p className="hero-tagline" ref={taglineRef}>
          Building AI-enhanced solutions & robust backend systems.
          <br />
          Turning complex workflows into elegant automation.
        </p>
        <div className="hero-scroll" ref={scrollRef}>
          <div className="hero-scroll-line" />
          <span className="hero-scroll-text">scroll</span>
        </div>
      </div>
    </section>
  );
};

export default HeroSection;
