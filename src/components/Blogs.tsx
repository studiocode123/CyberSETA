import { motion } from "framer-motion";
import { useEffect, useState } from "react";
import { ArrowUpRight } from "lucide-react";
export default function Blogs() {
  const [isMobile, setIsMobile] = useState(false);

  useEffect(() => {
    const checkMobile = () => {
      setIsMobile(window.innerWidth < 768); // 768px is typical tablet/mobile breakpoint
    };
    
    checkMobile();
    window.addEventListener('resize', checkMobile);
    
    return () => window.removeEventListener('resize', checkMobile);
  }, []);

  const projects = [
    {
      title: "Impersonation Scams",
      description: "Impersonation scams come in various forms, each designed to trick unsuspecting targets into divulging sensitive information or parting with their hard-earned money.",
      image: "/src/assets/impersonation-scam.png",
      href: "/impersonation-scams",
    },
    {
      title: "Homograph Attacks",
      description: "A homograph attack is a type of cybersecurity threat where a malicious website or domain name is made to look identical to a legitimate one.",
      image: "/src/assets/homograph-attack.png",
      href: "/homograph-attacks",
    },
    {/*    
    {
      title: "Blog Three",
      description: "A brief description of Blog Three.",
      image: "https://picsum.photos/seed/project3/400/225",
      href: "/blog-three",
    },
    {
      title: "Blog Four",
      description: "A brief description of Blog Four.",
      image: "https://picsum.photos/seed/project4/400/225",
      href: "/blog-four",
    },
    {
      title: "Blog Five",
      description: "A brief description of Blog Five.",
      image: "https://picsum.photos/seed/project5/400/225",
      href: "/blog-five",
    },
    {
      title: "Blog Six",
      description: "A brief description of Blog Six.",
      image: "https://picsum.photos/seed/project6/400/225",
      href: "/blog-six",
    }, */}
  ];

  const handleMouseMove = (e: React.MouseEvent<HTMLDivElement>) => {
    if (isMobile) return; // Don't apply 3D effect on mobile
    
    const card = e.currentTarget;
    const rect = card.getBoundingClientRect();
    const x = e.clientX - rect.left;
    const y = e.clientY - rect.top;
    
    const centerX = rect.width / 2;
    const centerY = rect.height / 2;
    
    const rotateX = (y - centerY) / 15;
    const rotateY = (centerX - x) / 15;
    
    card.style.transform = `perspective(1000px) rotateX(${rotateX}deg) rotateY(${rotateY}deg)`;
  };

  const handleMouseLeave = (e: React.MouseEvent<HTMLDivElement>) => {
    if (isMobile) return; // Don't reset transform on mobile
    e.currentTarget.style.transform = 'perspective(1000px) rotateX(0) rotateY(0)';
  };

  return (
    <motion.section
      id="blogs"
      className="min-h-screen w-full flex flex-col items-center justify-center bg-neutral-200 dark:bg-black transition-colors py-12 sm:py-8 md:pl-[10%]"
      aria-labelledby="portfolio-title"
      initial="hidden"
      whileInView="visible"
      viewport={{ once: true, amount: 0.2 }}
      transition={{ staggerChildren: 0.2 }}
      variants={{
        hidden: {},
        visible: {},
      }}
    >
      <motion.div
        className="w-full max-w-6xl mx-auto"
      >
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-8 px-5 sm:gap-y-10 gap-y-14">
          {projects.map((project, index) => (
            <motion.div
              key={index}
              className="group h-full flex border border-green-500/20 dark:border-green-500/20 rounded-xl flex-col p-6  backdrop-blur-sm transition-all duration-300 hover:border-green-500/50 hover:dark:border-green-500/30"
              initial={{ opacity: 0, y: 40 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, amount: 0.3 }}
              onMouseMove={handleMouseMove}
              onMouseLeave={handleMouseLeave}
              style={{
                transformStyle: 'preserve-3d',
                transition: 'transform 0.5s cubic-bezier(0.23, 1, 0.32, 1)',
                willChange: 'transform'
              }}
            >
              <div
                aria-label={`Project: ${project.title}`}
                className="flex flex-col gap-4 flex-1"
              >
                <div className="flex flex-col gap-4 flex-1">
                  <div className="w-full aspect-[16/9] overflow-hidden rounded-lg mb-2">
                    <motion.img
                      src={project.image}
                      alt={project.title}
                      className="w-full h-full object-cover"
                      loading="lazy"
                      initial={{ scale: 1 }}
                      transition={{ duration: 0.5 }}
                    />
                  </div>
                  <a href={project.href} className="font-gambarino text-[1.45rem] sm:text-2xl font-semibold text-neutral-900 dark:text-white mb-1 leading-tight">
                    {project.title}
                  </a>
                  <p className="text-neutral-600 dark:text-neutral-400 font-mono text-[1rem] leading-relaxed mb-3">
                    {project.description}
                  </p>
                  <div className="mt-auto pt-4 flex justify-end">
                    <a
                      href={project.href}
                      aria-label={`Read more about ${project.title}`}
                      className="inline-flex items-center justify-center w-10 h-10 rounded-full border border-green-500/30 dark:border-green-500/30 text-green-600 dark:text-green-400 transition-colors hover:border-green-500 hover:dark:border-green-500"
                    >
                      <ArrowUpRight className="w-5 h-5" />
                    </a>
                  </div>
                </div>
              </div>
            </motion.div>
          ))}
        </div>
      </motion.div>
    </motion.section>
  );
}
