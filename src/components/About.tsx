import { motion } from 'framer-motion';
import { useEffect, useRef, useState } from 'react';

export default function About() {
  const ref = useRef(null);
  const [isVisible, setIsVisible] = useState(false);

  useEffect(() => {
    const observer = new IntersectionObserver(
      ([entry]) => setIsVisible(entry.isIntersecting),
      { threshold: 0.3 }
    );

    if (ref.current) {
      observer.observe(ref.current);
    }

    return () => {
      if (ref.current) {
        observer.unobserve(ref.current);
      }
    };
  }, []);

  return (
    <section
      id="about"
      className="min-h-screen w-full flex flex-col items-start justify-center bg-neutral-200 dark:bg-black text-neutral-900 dark:text-white transition-colors px-6 sm:px-8 py-12 sm:py-8"
      aria-labelledby="about-title"
    >
      <div className="flex flex-col w-full max-w-7xl mx-auto py-24">
        {/* Center: Bio */}
        <div className="w-full flex items-start justify-center">
          <motion.div
            ref={ref}
            initial={{ opacity: 0, y: 50 }}
            animate={isVisible ? { opacity: 1, y: 0 } : { opacity: 0, y: 50 }}
            transition={{ duration: 0.8, ease: 'easeOut' }}
            className="max-w-2xl text-sm sm:text-base font-mono text-justify leading-relaxed"
          >
            <p>
              CyberSETA 2025 is a student-led cybersecurity awareness initiative built to change how people think about digital safety. We don’t just talk about threats — we turn them into stories, posts, and experiments that make awareness actually stick.<br />
              <br />Our mission is to make cybersecurity human again — practical, relatable, and impossible to ignore. From phishing simulations to social-engineering campaigns and bite-sized content, we design experiences that make people think before they click.<br />
              <br />Born out of academia and driven by curiosity, CyberSETA 2025 bridges classroom learning with real-world impact — one scroll, one quiz, one smart decision at a time.
            </p>
          </motion.div>
        </div>
      </div>
    </section>
  );
}