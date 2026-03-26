import { motion, type Variants } from 'framer-motion';
import { ArrowUpRight, ExternalLink } from 'lucide-react';
import { projects, type Project } from '../data/projects';
import { clsx } from 'clsx';

// Container variants for staggered entrance - consultancy glide
const containerVariants: Variants = {
  hidden: { opacity: 0 },
  visible: {
    opacity: 1,
    transition: {
      staggerChildren: 0.15,
      delayChildren: 0.3,
    },
  },
};

// Card entrance variants - luxurious fade and slide
const cardVariants: Variants = {
  hidden: { 
    opacity: 0, 
    y: 60,
  },
  visible: { 
    opacity: 1, 
    y: 0,
    transition: {
      duration: 0.8,
      ease: [0.22, 1, 0.36, 1],
    },
  },
};

// Header entrance variants
const headerVariants: Variants = {
  hidden: { opacity: 0, y: -20 },
  visible: { 
    opacity: 1, 
    y: 0,
    transition: {
      duration: 0.8,
      ease: [0.22, 1, 0.36, 1] as const,
      delay: 0.1,
    },
  },
};

const PortfolioDashboard = () => {
  const featuredProject = projects[0];
  const otherProjects = projects.slice(1);

  const ProjectCard = ({ project, isFeatured = false }: { project: Project; isFeatured?: boolean }) => {
    // Format tech stack as editorial all-caps with slashes
    const formattedTech = project.techStack.join('  /  ').toUpperCase();
    
    return (
      <motion.div
        variants={cardVariants}
        whileHover={{ 
          y: -2,
          transition: {
            duration: 0.4,
            ease: [0.22, 1, 0.36, 1] as const,
          },
        }}
        className={clsx(
          'relative group cursor-pointer overflow-hidden',
          'bg-white border border-gray-200',
          'hover:shadow-[0_20px_40px_-15px_rgba(0,0,0,0.05)]',
          'transition-shadow duration-500',
          isFeatured 
            ? 'lg:col-span-2 lg:row-span-2 rounded-sm' 
            : 'rounded-sm',
          isFeatured ? 'p-10 lg:p-12' : 'p-8'
        )}
      >
        {/* External Link Overlay */}
        <a 
          href={project.link || '#'} 
          target="_blank" 
          rel="noopener noreferrer"
          className="absolute inset-0 z-20"
          aria-label={`View ${project.title}`}
        />
        
        {/* Hover Arrow - Top Right */}
        <div className="absolute top-6 right-6 z-30 opacity-0 group-hover:opacity-100 transition-opacity duration-500">
          <ArrowUpRight 
            className="w-6 h-6 text-stone transition-transform duration-500 group-hover:translate-x-1 group-hover:-translate-y-1" 
            strokeWidth={1}
          />
        </div>
        
        <div className="relative h-full flex flex-col justify-between">
          {/* Content layer */}
          <div>
            {/* Title - Editorial Serif */}
            <h3 className={clsx(
              'font-serif font-medium text-charcoal mb-4 leading-tight tracking-tight',
              isFeatured ? 'text-4xl lg:text-5xl' : 'text-2xl'
            )}>
              {project.title}
            </h3>
            
            {/* Description */}
            <p className={clsx(
              'font-sans text-stone leading-relaxed',
              isFeatured ? 'text-base max-w-lg' : 'text-sm'
            )}>
              {project.description}
            </p>
          </div>
          
          {/* Tech Stack - Editorial All-Caps */}
          <div className="mt-8 pt-6 border-t border-gray-100">
            <span className="font-sans text-xs text-gray-400 tracking-[0.2em] font-medium">
              {formattedTech}
            </span>
          </div>
        </div>
      </motion.div>
    );
  };

  return (
    <div className="min-h-screen bg-alabaster p-6 sm:p-10 lg:p-16">
      <div className="max-w-6xl mx-auto">
        {/* Header - Editorial */}
        <motion.div
          variants={headerVariants}
          initial="hidden"
          animate="visible"
          className="mb-16 lg:mb-24"
        >
          <div className="flex items-center gap-3 mb-4">
            <p className="font-sans text-xs text-stone tracking-[0.3em] uppercase">
              Alexander Lukas
            </p>
            <a
              href="https://www.linkedin.com/in/alexander-lukas-940736145/"
              target="_blank"
              rel="noopener noreferrer"
              className="text-stone hover:text-charcoal transition-colors duration-300"
              aria-label="LinkedIn Profile"
            >
              <ExternalLink className="w-4 h-4" strokeWidth={1.5} />
            </a>
          </div>
          <h1 className="font-serif text-5xl sm:text-6xl lg:text-7xl font-medium text-charcoal tracking-tight">
            Portfolio
          </h1>
        </motion.div>

        {/* Editorial Grid */}
        <motion.div 
          className="grid grid-cols-1 md:grid-cols-2 gap-px bg-gray-200"
          variants={containerVariants}
          initial="hidden"
          animate="visible"
        >
          {/* Featured Project */}
          <ProjectCard project={featuredProject} isFeatured={true} />
          
          {/* Other Projects */}
          {otherProjects.map((project) => (
            <ProjectCard key={project.id} project={project} />
          ))}
        </motion.div>
        
        {/* Footer */}
        <motion.div 
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ delay: 1.5, duration: 0.8, ease: [0.22, 1, 0.36, 1] }}
          className="mt-20 pt-8 border-t border-gray-200"
        >
          <p className="font-sans text-xs text-gray-400 tracking-[0.2em] uppercase">
            Built with precision & purpose
          </p>
        </motion.div>
      </div>
    </div>
  );
};

export default PortfolioDashboard;
