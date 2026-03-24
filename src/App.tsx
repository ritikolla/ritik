import React, { useState, useEffect } from 'react';
import { motion, AnimatePresence } from 'motion/react';
import { 
  Github, 
  Linkedin, 
  Mail, 
  ExternalLink, 
  Code2, 
  Terminal, 
  Cpu, 
  Globe, 
  Send,
  ChevronRight,
  Menu,
  X
} from 'lucide-react';

// --- Types ---
interface Project {
  title: string;
  description: string;
  tags: string[];
  link: string;
  github: string;
  image: string;
}

interface Skill {
  name: string;
  category: 'Frontend' | 'Backend' | 'Tools' | 'Other';
  icon: React.ReactNode;
}

// --- Data ---
const PROJECTS: Project[] = [
  {
    title: "E-Commerce Platform",
    description: "A full-stack marketplace with real-time inventory and secure payments.",
    tags: ["React", "Node.js", "PostgreSQL", "Tailwind"],
    link: "#",
    github: "#",
    image: "https://picsum.photos/seed/shop/600/400"
  },
  {
    title: "AI Content Generator",
    description: "Leveraging LLMs to generate high-quality marketing copy and images.",
    tags: ["Next.js", "Gemini API", "TypeScript", "Prisma"],
    link: "#",
    github: "#",
    image: "https://picsum.photos/seed/ai/600/400"
  },
  {
    title: "DevOps Dashboard",
    description: "Monitoring tool for cloud infrastructure with automated alerts.",
    tags: ["React", "Go", "Docker", "Kubernetes"],
    link: "#",
    github: "#",
    image: "https://picsum.photos/seed/devops/600/400"
  }
];

const SKILLS: Skill[] = [
  { name: "React / Next.js", category: "Frontend", icon: <Globe size={18} /> },
  { name: "TypeScript", category: "Frontend", icon: <Code2 size={18} /> },
  { name: "Node.js / Express", category: "Backend", icon: <Terminal size={18} /> },
  { name: "PostgreSQL / MongoDB", category: "Backend", icon: <Cpu size={18} /> },
  { name: "Docker / AWS", category: "Tools", icon: <Terminal size={18} /> },
  { name: "Tailwind CSS", category: "Frontend", icon: <Code2 size={18} /> },
];

// --- Components ---

const Navbar = () => {
  const [isOpen, setIsOpen] = useState(false);
  const [scrolled, setScrolled] = useState(false);

  useEffect(() => {
    const handleScroll = () => setScrolled(window.scrollY > 50);
    window.addEventListener('scroll', handleScroll);
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  const navLinks = [
    { name: 'About', href: '#about' },
    { name: 'Skills', href: '#skills' },
    { name: 'Projects', href: '#projects' },
    { name: 'Contact', href: '#contact' },
  ];

  return (
    <nav className={`fixed top-0 w-full z-50 transition-all duration-300 ${scrolled ? 'bg-white/80 backdrop-blur-md border-b border-gray-100 py-4' : 'bg-transparent py-6'}`}>
      <div className="max-w-7xl mx-auto px-6 flex justify-between items-center">
        <a href="#" className="text-2xl font-bold tracking-tighter text-gray-900">
          RITIK<span className="text-blue-600">.</span>
        </a>

        {/* Desktop Nav */}
        <div className="hidden md:flex space-x-8">
          {navLinks.map((link) => (
            <a 
              key={link.name} 
              href={link.href} 
              className="text-sm font-medium text-gray-600 hover:text-blue-600 transition-colors"
            >
              {link.name}
            </a>
          ))}
        </div>

        {/* Mobile Toggle */}
        <button className="md:hidden text-gray-900" onClick={() => setIsOpen(!isOpen)}>
          {isOpen ? <X /> : <Menu />}
        </button>
      </div>

      {/* Mobile Menu */}
      <AnimatePresence>
        {isOpen && (
          <motion.div 
            initial={{ opacity: 0, y: -20 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: -20 }}
            className="absolute top-full left-0 w-full bg-white border-b border-gray-100 p-6 flex flex-col space-y-4 md:hidden"
          >
            {navLinks.map((link) => (
              <a 
                key={link.name} 
                href={link.href} 
                className="text-lg font-medium text-gray-900"
                onClick={() => setIsOpen(false)}
              >
                {link.name}
              </a>
            ))}
          </motion.div>
        )}
      </AnimatePresence>
    </nav>
  );
};

const Hero = () => (
  <section className="pt-32 pb-20 px-6">
    <div className="max-w-7xl mx-auto grid md:grid-cols-2 gap-12 items-center">
      <motion.div
        initial={{ opacity: 0, x: -20 }}
        animate={{ opacity: 1, x: 0 }}
        transition={{ duration: 0.6 }}
      >
        <span className="inline-block px-3 py-1 bg-blue-50 text-blue-600 text-xs font-bold tracking-widest uppercase rounded-full mb-6">
          Full Stack Developer
        </span>
        <h1 className="text-6xl md:text-8xl font-bold tracking-tight text-gray-900 leading-tight mb-6">
          Building digital <br />
          <span className="text-blue-600">experiences.</span>
        </h1>
        <p className="text-xl text-gray-600 max-w-lg mb-10 leading-relaxed">
          Hi, I'm Ritik. I design and develop robust, scalable, and user-centric web applications using modern technologies.
        </p>
        <div className="flex space-x-4">
          <a href="#projects" className="px-8 py-4 bg-gray-900 text-white rounded-xl font-medium hover:bg-gray-800 transition-all flex items-center">
            View Projects <ChevronRight className="ml-2" size={18} />
          </a>
          <div className="flex items-center space-x-4 ml-6">
            <a href="#" className="text-gray-400 hover:text-gray-900 transition-colors"><Github size={24} /></a>
            <a href="#" className="text-gray-400 hover:text-gray-900 transition-colors"><Linkedin size={24} /></a>
          </div>
        </div>
      </motion.div>
      <motion.div 
        initial={{ opacity: 0, scale: 0.9 }}
        animate={{ opacity: 1, scale: 1 }}
        transition={{ duration: 0.8, delay: 0.2 }}
        className="relative hidden md:block"
      >
        <div className="aspect-square bg-blue-600 rounded-3xl rotate-3 absolute inset-0 opacity-10 blur-3xl"></div>
        <img 
          src="https://picsum.photos/seed/man-sitting-chair/800/800" 
          alt="Ritik" 
          className="rounded-3xl shadow-2xl relative z-10 grayscale hover:grayscale-0 transition-all duration-700"
          referrerPolicy="no-referrer"
        />
      </motion.div>
    </div>
  </section>
);

const Skills = () => (
  <section id="skills" className="py-20 px-6 bg-gray-50">
    <div className="max-w-7xl mx-auto">
      <div className="mb-16">
        <h2 className="text-3xl font-bold text-gray-900 mb-4">Technical Arsenal</h2>
        <div className="h-1 w-20 bg-blue-600"></div>
      </div>
      <div className="grid grid-cols-2 md:grid-cols-3 lg:grid-cols-6 gap-6">
        {SKILLS.map((skill, idx) => (
          <motion.div 
            key={skill.name}
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            transition={{ delay: idx * 0.1 }}
            viewport={{ once: true }}
            className="bg-white p-6 rounded-2xl border border-gray-100 shadow-sm hover:shadow-md transition-shadow"
          >
            <div className="text-blue-600 mb-4">{skill.icon}</div>
            <h3 className="font-bold text-gray-900 text-sm">{skill.name}</h3>
            <p className="text-xs text-gray-400 mt-1">{skill.category}</p>
          </motion.div>
        ))}
      </div>
    </div>
  </section>
);

const Projects = () => (
  <section id="projects" className="py-20 px-6">
    <div className="max-w-7xl mx-auto">
      <div className="mb-16 flex justify-between items-end">
        <div>
          <h2 className="text-3xl font-bold text-gray-900 mb-4">Featured Work</h2>
          <div className="h-1 w-20 bg-blue-600"></div>
        </div>
        <a href="#" className="text-sm font-bold text-blue-600 hover:underline flex items-center">
          All Projects <ChevronRight size={16} />
        </a>
      </div>
      <div className="grid md:grid-cols-3 gap-8">
        {PROJECTS.map((project, idx) => (
          <motion.div 
            key={project.title}
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            transition={{ delay: idx * 0.1 }}
            viewport={{ once: true }}
            className="group"
          >
            <div className="relative overflow-hidden rounded-2xl mb-6 aspect-[4/3]">
              <img 
                src={project.image} 
                alt={project.title} 
                className="object-cover w-full h-full group-hover:scale-110 transition-transform duration-500"
                referrerPolicy="no-referrer"
              />
              <div className="absolute inset-0 bg-gray-900/40 opacity-0 group-hover:opacity-100 transition-opacity flex items-center justify-center space-x-4">
                <a href={project.github} className="p-3 bg-white rounded-full text-gray-900 hover:bg-blue-600 hover:text-white transition-colors"><Github size={20} /></a>
                <a href={project.link} className="p-3 bg-white rounded-full text-gray-900 hover:bg-blue-600 hover:text-white transition-colors"><ExternalLink size={20} /></a>
              </div>
            </div>
            <h3 className="text-xl font-bold text-gray-900 mb-2">{project.title}</h3>
            <p className="text-gray-500 text-sm mb-4 leading-relaxed">{project.description}</p>
            <div className="flex flex-wrap gap-2">
              {project.tags.map(tag => (
                <span key={tag} className="text-[10px] font-bold uppercase tracking-wider text-gray-400 border border-gray-200 px-2 py-1 rounded-md">
                  {tag}
                </span>
              ))}
            </div>
          </motion.div>
        ))}
      </div>
    </div>
  </section>
);

const Contact = () => {
  const [status, setStatus] = useState<'idle' | 'loading' | 'success' | 'error'>('idle');
  const [formData, setFormData] = useState({ name: '', email: '', message: '' });

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setStatus('loading');
    try {
      const res = await fetch('/api/contact', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify(formData),
      });
      if (res.ok) {
        setStatus('success');
        setFormData({ name: '', email: '', message: '' });
      } else {
        setStatus('error');
      }
    } catch (err) {
      setStatus('error');
    }
  };

  return (
    <section id="contact" className="py-20 px-6 bg-gray-900 text-white">
      <div className="max-w-7xl mx-auto grid md:grid-cols-2 gap-20">
        <div>
          <h2 className="text-4xl font-bold mb-8">Let's build something <br /><span className="text-blue-500">extraordinary.</span></h2>
          <p className="text-gray-400 mb-12 text-lg leading-relaxed">
            Whether you have a question or just want to say hi, my inbox is always open. I'll do my best to get back to you!
          </p>
          <div className="space-y-6">
            <div className="flex items-center space-x-4">
              <div className="p-3 bg-white/5 rounded-xl text-blue-500"><Mail size={20} /></div>
              <div>
                <p className="text-xs text-gray-500 uppercase font-bold tracking-widest">Email Me</p>
                <p className="font-medium">ritikolla80@gmail.com</p>
              </div>
            </div>
            <div className="flex items-center space-x-4">
              <div className="p-3 bg-white/5 rounded-xl text-blue-500"><Linkedin size={20} /></div>
              <div>
                <p className="text-xs text-gray-500 uppercase font-bold tracking-widest">LinkedIn</p>
                <p className="font-medium">linkedin.com/in/ritik</p>
              </div>
            </div>
          </div>
        </div>

        <div className="bg-white/5 p-8 rounded-3xl border border-white/10 backdrop-blur-sm">
          <form onSubmit={handleSubmit} className="space-y-6">
            <div className="grid gap-6">
              <div>
                <label className="text-xs font-bold uppercase tracking-widest text-gray-500 mb-2 block">Name</label>
                <input 
                  required
                  type="text" 
                  value={formData.name}
                  onChange={e => setFormData({...formData, name: e.target.value})}
                  className="w-full bg-white/5 border border-white/10 rounded-xl px-4 py-3 focus:outline-none focus:border-blue-500 transition-colors"
                  placeholder="John Doe"
                />
              </div>
              <div>
                <label className="text-xs font-bold uppercase tracking-widest text-gray-500 mb-2 block">Email</label>
                <input 
                  required
                  type="email" 
                  value={formData.email}
                  onChange={e => setFormData({...formData, email: e.target.value})}
                  className="w-full bg-white/5 border border-white/10 rounded-xl px-4 py-3 focus:outline-none focus:border-blue-500 transition-colors"
                  placeholder="john@example.com"
                />
              </div>
            </div>
            <div>
              <label className="text-xs font-bold uppercase tracking-widest text-gray-500 mb-2 block">Message</label>
              <textarea 
                required
                rows={4}
                value={formData.message}
                onChange={e => setFormData({...formData, message: e.target.value})}
                className="w-full bg-white/5 border border-white/10 rounded-xl px-4 py-3 focus:outline-none focus:border-blue-500 transition-colors resize-none"
                placeholder="How can I help you?"
              ></textarea>
            </div>
            <button 
              disabled={status === 'loading'}
              className="w-full py-4 bg-blue-600 text-white rounded-xl font-bold hover:bg-blue-700 transition-all flex items-center justify-center disabled:opacity-50"
            >
              {status === 'loading' ? 'Sending...' : (
                <>Send Message <Send className="ml-2" size={18} /></>
              )}
            </button>
            {status === 'success' && (
              <p className="text-green-400 text-sm text-center">Message sent successfully!</p>
            )}
            {status === 'error' && (
              <p className="text-red-400 text-sm text-center">Something went wrong. Please try again.</p>
            )}
          </form>
        </div>
      </div>
    </section>
  );
};

export default function App() {
  return (
    <div className="min-h-screen bg-white font-sans selection:bg-blue-100 selection:text-blue-900">
      <Navbar />
      <main>
        <Hero />
        <Skills />
        <Projects />
        <Contact />
      </main>
      <footer className="py-10 px-6 border-t border-gray-100 text-center">
        <p className="text-sm text-gray-400">
          © {new Date().getFullYear()} Ritik. Built with React, Express & Tailwind.
        </p>
      </footer>
    </div>
  );
}
