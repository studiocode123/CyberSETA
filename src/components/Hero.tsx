import { motion } from 'framer-motion';

export default function Hero() {
  return (
    <section
      id="intro"
      aria-label="Hero section"
      className="min-h-screen w-full flex flex-col items-start justify-center bg-neutral-200 dark:bg-black transition-colors px-4 sm:px-8"
    >
      <motion.div
        initial={{ opacity: 0, y: 40 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 1 }}
        className="flex flex-col items-start justify-center text-left max-w-5xl mx-auto"
      >
        <h1 className="font-gambarino text-[2.8rem] sm:text-6xl md:text-7xl leading-tight text-neutral-900 dark:text-white mb-8">
          Builds caution<span className="text-green-600">.</span><br />
          Upgrades instincts<span className="text-green-600">.</span><br />
          Makes scammers miserable<span className="text-green-600">.</span><br />
          CyberSETA 2025<span className="text-green-600">.</span>
        </h1>
      </motion.div>
    </section>
  );
}