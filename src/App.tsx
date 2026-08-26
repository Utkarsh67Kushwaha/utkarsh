import React, { useState, useEffect, useRef } from 'react';
import {
  Monitor, Code2, Database, Share2, Sparkles, ChevronRight,
  Github, Linkedin, Mail, MessageCircle, MapPin, Palette,
  Bot, X, Send, Briefcase, GraduationCap, Award, ExternalLink,
} from 'lucide-react';
import ankitHero from './assets/ankit-hero.png';

// ─── Theme & Data ──────────────────────────────────────────────────────────────

interface Theme {
  name: string;
  hex: string;
  rgb: string;
}

interface Skill {
  name: string;
  pct: number;
}

interface Project {
  title: string;
  desc: string;
  tech: string[];
  num: string;
  link?: string;
}

interface TimelineItem {
  period: string;
  role: string;
  org: string;
  desc: string;
  icon: React.ElementType;
}

interface Cert {
  title: string;
  issuer: string;
  desc: string;
}

const THEMES: Theme[] = [
  { name: 'Orange', hex: '#FF6B00', rgb: '255, 107, 0' },
  { name: 'Green',  hex: '#22C55E', rgb: '34, 197, 94' },
  { name: 'Cyan',   hex: '#00E5FF', rgb: '0, 229, 255' },
  { name: 'Purple', hex: '#8B5CF6', rgb: '139, 92, 246' },
  { name: 'Pink',   hex: '#EC4899', rgb: '236, 72, 153' },
  { name: 'Blue',   hex: '#3B82F6', rgb: '59, 130, 246' },
];

const SKILLS: Skill[] = [
  { name: 'HTML / CSS',   pct: 92 },
  { name: 'JavaScript',   pct: 90 },
  { name: 'React.js',     pct: 88 },
  { name: 'Node.js',      pct: 85 },
  { name: 'Express.js',   pct: 85 },
  { name: 'MongoDB',      pct: 82 },
  { name: 'SQL / MySQL',  pct: 80 },
  { name: 'Core Java',    pct: 78 },
];

const SKILL_TAGS = [
  'Tailwind CSS', 'REST APIs', 'JWT', 'Git', 'GitHub',
  'Postman', 'Vercel', 'DBMS', 'OOP', 'Operating Systems',
  'Computer Networks', 'SDLC',
];

const PROJECTS: Project[] = [
  {
    num: '01',
    title: 'Quick.ai - Full Stack AI SaaS Project',
    desc: 'AI-powered full-stack blog platform with CRUD operations, JWT authentication and REST APIs. Integrated Google Gemini API for AI content generation and ImageKit for media management.',
    tech: ['React.js', 'Node.js', 'Express', 'MongoDB', 'Gemini API'],
    link: 'https://quickai-gs.vercel.app/',
  },
  {
    num: '02',
    title: 'Weather Application',
    desc: 'Responsive weather application with real-time API integration and city-based search, asynchronous data fetching, dynamic UI updates and error handling.',
    tech: ['HTML', 'CSS', 'JavaScript', 'OpenWeather API', 'Fetch API'],
  },
  {
    num: '03',
    title: 'Photo Filter Application',
    desc: 'Python-based desktop image processing application using OpenCV, Tkinter, PIL and NumPy. Implements real-time image preview with multiple filters and processed-image export.',
    tech: ['Python', 'OpenCV', 'Tkinter', 'PIL', 'NumPy'],
  },
];

const TIMELINE: TimelineItem[] = [
  {
    period: '06/2025 – 07/2025',
    role: 'Salesforce Development Trainee',
    org: 'Astrea IT Services Pvt. Ltd. · Noida',
    desc: 'Completed training on the Salesforce.com cloud computing development platform and gained exposure to Salesforce development workflows and cloud-based application concepts.',
    icon: Briefcase,
  },
  {
    period: '08/2023 – 10/2023',
    role: 'AI & ML Intern',
    org: 'YBI Foundation · Delhi',
    desc: 'Gained hands-on experience in Machine Learning concepts, AI workflows, data preprocessing, model development and project implementation.',
    icon: Sparkles,
  },
  {
    period: '2022 – 2026',
    role: 'B.Tech — Computer Science & Engineering',
    org: 'AllenHouse Institute Of Technology · Kanpur',
    desc: 'Building a strong foundation in software engineering, DSA, databases and computer science fundamentals.',
    icon: GraduationCap,
  },
];

const CERTS: Cert[] = [
  {
    title: 'MERN Stack Web Development',
    issuer: 'RCPL INDIA',
    desc: '7-week hands-on training covering databases, REST APIs, authentication and Git/GitHub.',
  },
  {
    title: '160 Days Problem Solving Challenge',
    issuer: 'GeeksforGeeks',
    desc: 'Structured practice focused on Data Structures, Algorithms and problem-solving.',
  },
];

// ─── Hooks ──────────────────────────────────────────────────────────────────────

const useScrollReveal = (): [React.RefObject<HTMLDivElement>, boolean] => {
  const [isVisible, setIsVisible] = useState(false);
  const ref = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const observer = new IntersectionObserver(
      ([entry]) => {
        if (entry.isIntersecting) {
          setIsVisible(true);
          observer.unobserve(entry.target);
        }
      },
      { threshold: 0.1 }
    );
    if (ref.current) observer.observe(ref.current);
    return () => observer.disconnect();
  }, []);

  return [ref, isVisible];
};

// ─── Tilt Card ──────────────────────────────────────────────────────────────────

interface TiltCardProps {
  children: React.ReactNode;
  className?: string;
  style?: React.CSSProperties;
}

const TiltCard = React.forwardRef<HTMLDivElement, TiltCardProps>(({ children, className, style: externalStyle }, ref) => {
  const [style, setStyle] = useState<React.CSSProperties>({});
  const [glareStyle, setGlareStyle] = useState<React.CSSProperties>({ opacity: 0 });

  const handleMouseMove = (e: React.MouseEvent<HTMLDivElement>) => {
    const rect = e.currentTarget.getBoundingClientRect();
    const x = e.clientX - rect.left;
    const y = e.clientY - rect.top;
    const cx = rect.width / 2;
    const cy = rect.height / 2;
    const rotateX = ((y - cy) / cy) * -12;
    const rotateY = ((x - cx) / cx) * 12;
    setStyle({ transform: `perspective(1000px) rotateX(${rotateX}deg) rotateY(${rotateY}deg) scale3d(1.02, 1.02, 1.02)`, transition: 'transform 0.1s ease-out' });
    const angle = Math.atan2(y - cy, x - cx) * (180 / Math.PI) - 90;
    const distance = Math.sqrt(Math.pow(x - cx, 2) + Math.pow(y - cy, 2));
    const opacity = Math.min(distance / cx, 0.4);
    setGlareStyle({ background: `linear-gradient(${angle}deg, rgba(255,255,255,${opacity}) 0%, rgba(255,255,255,0) 80%)`, opacity: 1, transition: 'opacity 0.1s ease' });
  };

  const handleMouseLeave = () => {
    setStyle({ transform: 'perspective(1000px) rotateX(0deg) rotateY(0deg) scale3d(1, 1, 1)', transition: 'transform 0.5s ease-out' });
    setGlareStyle({ opacity: 0, transition: 'opacity 0.5s ease' });
  };

  return (
    <div ref={ref} onMouseMove={handleMouseMove} onMouseLeave={handleMouseLeave} style={{ ...externalStyle, ...style }} className={`${className} relative`}>
      <div className="absolute inset-0 pointer-events-none rounded-[inherit]" style={{ ...glareStyle, borderRadius: 'inherit', zIndex: 90 }} />
      {children}
    </div>
  );
});
TiltCard.displayName = 'TiltCard';

// ─── Typewriter ─────────────────────────────────────────────────────────────────

interface TypewriterProps { words: string[]; }

const Typewriter: React.FC<TypewriterProps> = ({ words }) => {
  const [text, setText] = useState('');
  const [wordIndex, setWordIndex] = useState(0);
  const [isDeleting, setIsDeleting] = useState(false);

  useEffect(() => {
    const currentWord = words[wordIndex];
    const timeout = setTimeout(() => {
      if (!isDeleting) {
        setText(currentWord.substring(0, text.length + 1));
        if (text === currentWord) setTimeout(() => setIsDeleting(true), 1500);
      } else {
        setText(currentWord.substring(0, text.length - 1));
        if (text === '') {
          setIsDeleting(false);
          setWordIndex((prev) => (prev + 1) % words.length);
        }
      }
    }, isDeleting ? 50 : 100);
    return () => clearTimeout(timeout);
  }, [text, isDeleting, wordIndex, words]);

  return (
    <span style={{ color: 'var(--color-accent)' }} className="inline-block">
      {text}<span className="animate-pulse">|</span>
    </span>
  );
};

// ─── Section Heading ────────────────────────────────────────────────────────────

const SectionHeading: React.FC<{ title: string; subtitle: string }> = ({ title, subtitle }) => {
  const [ref, isVisible] = useScrollReveal();
  return (
    <div ref={ref} className={`text-center mb-20 transition-all duration-1000 ${isVisible ? 'opacity-100 translate-y-0' : 'opacity-0 translate-y-10'}`}>
      <h2 style={{ color: 'var(--color-accent)' }} className="text-xs font-bold tracking-[0.3em] uppercase mb-4">{subtitle}</h2>
      <h3 className="text-4xl md:text-6xl font-black text-white tracking-tighter uppercase">{title}</h3>
      <div className="w-24 h-1 mx-auto mt-8 rounded-full opacity-50" style={{ background: `linear-gradient(to right, var(--color-accent), transparent)` }} />
    </div>
  );
};

// ─── Stat Item ──────────────────────────────────────────────────────────────────

const StatItem: React.FC<{ stat: { value: string; suffix: string; label: string }; index: number }> = ({ stat, index }) => {
  const [ref, isVisible] = useScrollReveal();
  return (
    <div ref={ref} className={`text-center transition-all duration-1000 ${isVisible ? 'opacity-100 translate-y-0' : 'opacity-0 translate-y-10'}`} style={{ transitionDelay: `${index * 100}ms` }}>
      <div className="text-5xl md:text-7xl font-black text-white mb-2 tracking-tighter">{stat.value}<span style={{ color: 'var(--color-accent)' }}>{stat.suffix}</span></div>
      <div className="text-[10px] font-bold tracking-[0.2em] text-neutral-500 uppercase">{stat.label}</div>
    </div>
  );
};

// ─── Skill Bar ──────────────────────────────────────────────────────────────────

const SkillBar: React.FC<{ skill: Skill; index: number }> = ({ skill, index }) => {
  const [ref, isVisible] = useScrollReveal();
  return (
    <div ref={ref} className={`transition-all duration-700 ${isVisible ? 'opacity-100 translate-y-0' : 'opacity-0 translate-y-6'}`} style={{ transitionDelay: `${index * 80}ms` }}>
      <div className="flex justify-between mb-2">
        <span className="text-sm font-semibold text-white">{skill.name}</span>
        <span className="text-sm font-bold" style={{ color: 'var(--color-accent)' }}>{skill.pct}%</span>
      </div>
      <div className="w-full h-2 bg-neutral-900 rounded-full overflow-hidden">
        <div
          className="h-full rounded-full transition-all duration-1000 ease-out"
          style={{
            width: isVisible ? `${skill.pct}%` : '0%',
            background: `linear-gradient(to right, var(--color-accent), rgba(var(--color-accent-rgb), 0.5))`,
            transitionDelay: `${index * 80 + 300}ms`,
          }}
        />
      </div>
    </div>
  );
};

// ─── Contact Form ───────────────────────────────────────────────────────────────

const ContactForm: React.FC = () => {
  const [status, setStatus] = useState<'idle' | 'submitting' | 'success'>('idle');

  const handleSubmit = (e: React.FormEvent<HTMLFormElement>) => {
    e.preventDefault();
    setStatus('submitting');
    const form = e.currentTarget;
    const data = new FormData(form);
    fetch('https://formsubmit.co/ajax/utkarshkushwaha208@gmail.com', {
      method: 'POST',
      body: data,
    })
      .then(() => setStatus('success'))
      .catch(() => setStatus('success')); // still show success UX
  };

  return (
    <div className="relative w-full h-full min-h-[400px] flex flex-col justify-center">
      {status === 'success' && (
        <div className="absolute inset-0 z-20 flex flex-col items-center justify-center bg-[#0a0a0a] rounded-3xl border border-neutral-800 p-8 text-center animate-fade-in-up">
          <div className="w-20 h-20 rounded-full bg-black border border-neutral-800 flex items-center justify-center mb-6 shadow-[0_0_30px_rgba(var(--color-accent-rgb),0.3)]">
            <svg width="40" height="40" viewBox="0 0 24 24" fill="none" stroke="var(--color-accent)" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
              <path d="M22 11.08V12a10 10 0 1 1-5.93-9.14" /><polyline points="22 4 12 14.01 9 11.01" />
            </svg>
          </div>
          <h3 className="text-3xl font-black text-white mb-2 tracking-tight">MESSAGE SENT!</h3>
          <p className="text-neutral-400 mb-8 font-light">Your message has been received. I'll get back to you as soon as possible.</p>
          <button onClick={() => setStatus('idle')} className="px-8 py-3 rounded-full font-bold text-white bg-transparent border border-neutral-700 hover:border-white transition-all duration-300 interactive-cursor text-xs tracking-widest uppercase">
            Send Another
          </button>
        </div>
      )}

      <form
        className={`flex flex-col gap-5 transition-all duration-500 relative z-10 ${status === 'success' ? 'opacity-0 pointer-events-none' : 'opacity-100'}`}
        onSubmit={handleSubmit}
      >
        <input type="hidden" name="_subject" value="New Message From Utkarsh Portfolio" />
        <input type="hidden" name="_template" value="table" />
        <input type="hidden" name="_captcha" value="false" />

        {['name', 'email'].map((field) => (
          <div key={field} className="group relative">
            <input
              required
              type={field === 'email' ? 'email' : 'text'}
              id={field}
              name={field}
              placeholder=" "
              className="peer w-full bg-[#111] border border-neutral-800 rounded-xl px-5 py-4 text-white focus:outline-none focus:border-transparent transition-all interactive-cursor text-sm tracking-wide font-light placeholder-transparent z-10 relative bg-transparent"
            />
            <div className="absolute inset-0 rounded-xl border-2 border-transparent peer-focus:border-[var(--color-accent)] opacity-50 pointer-events-none transition-all duration-300" />
            <label htmlFor={field} className="absolute left-5 top-4 text-neutral-600 text-sm tracking-wide font-light transition-all duration-300 peer-placeholder-shown:top-4 peer-placeholder-shown:text-sm peer-focus:-top-3 peer-focus:text-[10px] peer-focus:text-[var(--color-accent)] peer-focus:bg-[#0a0a0a] peer-focus:px-2 peer-focus:font-bold peer-focus:uppercase peer-focus:tracking-widest peer-focus:z-20 peer-valid:-top-3 peer-valid:text-[10px] peer-valid:text-neutral-400 peer-valid:bg-[#0a0a0a] peer-valid:px-2 peer-valid:font-bold peer-valid:uppercase peer-valid:tracking-widest peer-valid:z-20 z-0 pointer-events-none capitalize">
              {field === 'email' ? 'Email Address' : 'Your Name'}
            </label>
          </div>
        ))}

        <div className="group relative">
          <input required type="text" id="subject" name="subject" placeholder=" "
            className="peer w-full bg-[#111] border border-neutral-800 rounded-xl px-5 py-4 text-white focus:outline-none focus:border-transparent transition-all interactive-cursor text-sm tracking-wide font-light placeholder-transparent z-10 relative bg-transparent" />
          <div className="absolute inset-0 rounded-xl border-2 border-transparent peer-focus:border-[var(--color-accent)] opacity-50 pointer-events-none transition-all duration-300" />
          <label htmlFor="subject" className="absolute left-5 top-4 text-neutral-600 text-sm tracking-wide font-light transition-all duration-300 peer-placeholder-shown:top-4 peer-placeholder-shown:text-sm peer-focus:-top-3 peer-focus:text-[10px] peer-focus:text-[var(--color-accent)] peer-focus:bg-[#0a0a0a] peer-focus:px-2 peer-focus:font-bold peer-focus:uppercase peer-focus:tracking-widest peer-focus:z-20 peer-valid:-top-3 peer-valid:text-[10px] peer-valid:text-neutral-400 peer-valid:bg-[#0a0a0a] peer-valid:px-2 peer-valid:font-bold peer-valid:uppercase peer-valid:tracking-widest peer-valid:z-20 z-0 pointer-events-none">Subject</label>
        </div>

        <div className="group relative">
          <textarea required id="message" name="message" rows={4} placeholder=" "
            className="peer w-full bg-[#111] border border-neutral-800 rounded-xl px-5 py-4 text-white focus:outline-none focus:border-transparent transition-all interactive-cursor text-sm tracking-wide font-light placeholder-transparent resize-none z-10 relative bg-transparent" />
          <div className="absolute inset-0 rounded-xl border-2 border-transparent peer-focus:border-[var(--color-accent)] opacity-50 pointer-events-none transition-all duration-300" />
          <label htmlFor="message" className="absolute left-5 top-4 text-neutral-600 text-sm tracking-wide font-light transition-all duration-300 peer-placeholder-shown:top-4 peer-placeholder-shown:text-sm peer-focus:-top-3 peer-focus:text-[10px] peer-focus:text-[var(--color-accent)] peer-focus:bg-[#0a0a0a] peer-focus:px-2 peer-focus:font-bold peer-focus:uppercase peer-focus:tracking-widest peer-focus:z-20 peer-valid:-top-3 peer-valid:text-[10px] peer-valid:text-neutral-400 peer-valid:bg-[#0a0a0a] peer-valid:px-2 peer-valid:font-bold peer-valid:uppercase peer-valid:tracking-widest peer-valid:z-20 z-0 pointer-events-none">Your Message</label>
        </div>

        <button
          type="submit"
          disabled={status === 'submitting'}
          className="w-full py-4 rounded-xl font-bold text-black hover:shadow-[0_0_20px_rgba(var(--color-accent-rgb),0.4)] transition-all interactive-cursor text-sm tracking-widest uppercase hover:scale-[1.02] flex items-center justify-center gap-3 disabled:opacity-70 disabled:hover:scale-100 disabled:cursor-not-allowed"
          style={{ backgroundColor: 'var(--color-accent)' }}
        >
          {status === 'submitting' ? (
            <><div className="w-5 h-5 border-2 border-black/20 border-t-black rounded-full animate-spin" />Sending...</>
          ) : 'Send Message'}
        </button>
      </form>
    </div>
  );
};

// ─── Main App ───────────────────────────────────────────────────────────────────

export default function App() {
  const [loading, setLoading] = useState(true);
  const [activeTheme, setActiveTheme] = useState(THEMES[0]);
  const [isThemePaletteOpen, setIsThemePaletteOpen] = useState(false);
  const canvasRef = useRef<HTMLCanvasElement>(null);

  useEffect(() => { setTimeout(() => setLoading(false), 2000); }, []);

  useEffect(() => {
    if (isThemePaletteOpen) {
      const t = setTimeout(() => setIsThemePaletteOpen(false), 3000);
      return () => clearTimeout(t);
    }
  }, [isThemePaletteOpen]);

  // 3D Warp-field canvas
  useEffect(() => {
    const canvas = canvasRef.current;
    if (!canvas) return;
    const ctx = canvas.getContext('2d');
    if (!ctx) return;
    let w = (canvas.width = window.innerWidth);
    let h = (canvas.height = window.innerHeight);
    const stars = Array.from({ length: 150 }, () => ({
      x: (Math.random() - 0.5) * w * 2,
      y: (Math.random() - 0.5) * h * 2,
      z: Math.random() * w,
    }));
    let mouseX = 0, mouseY = 0;
    const onMM = (e: MouseEvent) => { mouseX = (e.clientX - w / 2) * 0.05; mouseY = (e.clientY - h / 2) * 0.05; };
    window.addEventListener('mousemove', onMM);
    let animId: number;
    const animate = () => {
      ctx.fillStyle = 'rgba(0,0,0,0.4)';
      ctx.fillRect(0, 0, w, h);
      const cx = w / 2, cy = h / 2;
      stars.forEach((star, i) => {
        star.z -= 2;
        if (star.z <= 0) { star.z = w; star.x = (Math.random() - 0.5) * w * 2; star.y = (Math.random() - 0.5) * h * 2; }
        const x = cx + star.x * (w / star.z) + mouseX;
        const y = cy + star.y * (w / star.z) + mouseY;
        const s = (1 - star.z / w) * 3;
        ctx.fillStyle = `rgba(${activeTheme.rgb},${1 - star.z / w})`;
        ctx.beginPath(); ctx.arc(x, y, s, 0, Math.PI * 2); ctx.fill();
        for (let j = i + 1; j < stars.length; j++) {
          const s2 = stars[j];
          const x2 = cx + s2.x * (w / s2.z) + mouseX;
          const y2 = cy + s2.y * (w / s2.z) + mouseY;
          const dist = Math.sqrt((x - x2) ** 2 + (y - y2) ** 2);
          if (dist < 120) {
            const op = (1 - dist / 120) * (1 - star.z / w) * 0.4;
            ctx.strokeStyle = `rgba(${activeTheme.rgb},${op})`;
            ctx.lineWidth = 1;
            ctx.beginPath(); ctx.moveTo(x, y); ctx.lineTo(x2, y2); ctx.stroke();
          }
        }
      });
      animId = requestAnimationFrame(animate);
    };
    animId = requestAnimationFrame(animate);
    const resize = () => { w = canvas.width = window.innerWidth; h = canvas.height = window.innerHeight; };
    window.addEventListener('resize', resize);
    return () => { cancelAnimationFrame(animId); window.removeEventListener('resize', resize); window.removeEventListener('mousemove', onMM); };
  }, [activeTheme]);

  // ── Loading Screen ────────────────────────────────────────────────────────────
  if (loading) {
    return (
      <div className="fixed inset-0 bg-black z-[9999] flex flex-col items-center justify-center">
        <div className="relative w-24 h-24">
          <div className="absolute inset-0 border-t-2 border-l-2 rounded-full animate-spin" style={{ borderColor: activeTheme.hex }} />
          <div className="absolute inset-2 border-b-2 border-r-2 rounded-full animate-spin border-white/20" style={{ animationDirection: 'reverse', animationDuration: '1.5s' }} />
          <div className="absolute inset-0 flex items-center justify-center font-black text-2xl text-white tracking-tighter">UK</div>
        </div>
        <p className="mt-8 text-neutral-500 font-bold tracking-[0.3em] text-xs uppercase animate-pulse">Initializing Portfolio</p>
      </div>
    );
  }

  // ── Main Render ───────────────────────────────────────────────────────────────
  return (
    <div className="min-h-screen bg-black text-neutral-300 font-sans selection:bg-neutral-800 selection:text-white relative overflow-hidden">

      <style>{`
        :root {
          --color-accent: ${activeTheme.hex};
          --color-accent-rgb: ${activeTheme.rgb};
        }
        .perspective-1000 { perspective: 1000px; }
        .transform-style-3d { transform-style: preserve-3d; }
        .text-stroke-accent {
          -webkit-text-stroke: 1.5px var(--color-accent);
          color: transparent;
          font-family: 'Arial Black', 'Segoe UI Black', 'Impact', sans-serif;
          font-weight: 900;
        }
        .text-stroke-white {
          -webkit-text-stroke: 1.5px rgba(255,255,255,0.2);
          color: transparent;
          font-family: 'Arial Black', 'Segoe UI Black', 'Impact', sans-serif;
          font-weight: 900;
        }
        .theme-btn:hover { box-shadow: 0 0 15px var(--color-accent); transform: scale(1.1); }
        @keyframes spin-3d {
          0%   { transform: rotateX(65deg) rotateZ(0deg); }
          100% { transform: rotateX(65deg) rotateZ(360deg); }
        }
      `}</style>

      <canvas ref={canvasRef} className="fixed inset-0 w-full h-full pointer-events-none z-0 opacity-40" />

      {/* ── Theme Switcher ─────────────────────────────────────────────────── */}
      <div
        className="fixed top-24 right-4 md:right-8 z-50 flex flex-col items-center gap-3 p-3 rounded-full bg-[#0a0a0a]/80 backdrop-blur-xl border border-neutral-800 shadow-2xl transition-all duration-300 cursor-pointer"
        onMouseEnter={() => setIsThemePaletteOpen(true)}
        onClick={() => setIsThemePaletteOpen(true)}
      >
        {!isThemePaletteOpen ? (
          <Palette className="w-5 h-5 text-neutral-400" />
        ) : (
          THEMES.map(theme => (
            <button
              key={theme.name}
              onClick={e => { e.stopPropagation(); setActiveTheme(theme); setIsThemePaletteOpen(false); }}
              className={`w-4 h-4 rounded-full transition-all duration-300 theme-btn ${activeTheme.name === theme.name ? 'scale-125 ring-2 ring-white/50 ring-offset-2 ring-offset-black' : 'opacity-50 hover:opacity-100'}`}
              style={{ backgroundColor: theme.hex }}
              title={theme.name}
            />
          ))
        )}
      </div>

      {/* ── Navbar ────────────────────────────────────────────────────────── */}
      <nav className="fixed top-0 w-full z-50 bg-black/50 backdrop-blur-xl border-b border-white/5">
        <div className="max-w-7xl mx-auto px-4 md:px-8 py-5 flex justify-between items-center">
          <div className="text-2xl font-black text-white tracking-tighter interactive-cursor">
            <span style={{ color: 'var(--color-accent)' }}>U</span>TKARSH<span style={{ color: 'var(--color-accent)' }}>.</span>
          </div>
          <div className="hidden md:flex gap-8">
            {['Home', 'About', 'Skills', 'Projects', 'Experience', 'Contact'].map(link => (
              <a key={link} href={`#${link.toLowerCase()}`} className="text-sm font-semibold tracking-wider text-neutral-400 hover:text-white uppercase transition-colors interactive-cursor">
                {link}
              </a>
            ))}
          </div>
          <a
            href="./portfolio/Resume.pdf"
            target="_blank"
            rel="noopener noreferrer"
            className="px-6 py-2.5 rounded-full font-bold text-black interactive-cursor text-sm tracking-wider uppercase transition-transform hover:scale-105"
            style={{ backgroundColor: 'var(--color-accent)' }}
          >
            Resume
          </a>
        </div>
      </nav>

      {/* ── Hero Section ──────────────────────────────────────────────────── */}
      <section id="home" className="relative min-h-screen flex items-center pt-24 overflow-hidden z-10">
        <div className="max-w-7xl mx-auto px-4 md:px-8 grid lg:grid-cols-2 gap-12 items-center w-full">

          <div className="flex flex-col items-start z-20">
            <div className="inline-flex items-center gap-3 px-5 py-2.5 rounded-full bg-[#0a0a0a] border border-neutral-800 backdrop-blur-md mb-8 animate-fade-in-up shadow-2xl">
              <span className="relative flex h-2 w-2">
                <span className="animate-ping absolute inline-flex h-full w-full rounded-full opacity-75" style={{ backgroundColor: 'var(--color-accent)' }} />
                <span className="relative inline-flex rounded-full h-2 w-2" style={{ backgroundColor: 'var(--color-accent)' }} />
              </span>
              <span className="text-[10px] font-bold text-neutral-300 tracking-[0.2em] uppercase">Open to Opportunities</span>
            </div>

            <h1 className="text-6xl md:text-8xl font-black text-white leading-[0.95] tracking-normal mb-6">
              FULL <br /><span className="text-stroke-accent tracking-[0.06em] inline-block">STACK DEV.</span>
            </h1>

            <div className="h-16 md:h-12 mb-4">
              <h2 className="text-xl md:text-3xl font-semibold text-neutral-200 tracking-tight">
                I am Utkarsh, a <Typewriter words={['Full-Stack Developer', 'React.js Enthusiast', 'REST API Builder', 'Problem Solver']} />
              </h2>
            </div>

            <p className="text-lg md:text-xl text-neutral-400 mb-10 max-w-xl leading-relaxed font-light">
              Computer Science undergraduate with hands-on experience in full-stack development, REST APIs and database management using JavaScript, React.js, Node.js, Express.js, MongoDB, SQL and Core Java.
            </p>

            <div className="flex flex-wrap gap-4 mb-12 items-center">
              <a href="#contact" className="px-8 py-4 rounded-full font-bold text-white shadow-lg hover:shadow-[0_0_30px_rgba(var(--color-accent-rgb),0.4)] hover:-translate-y-1 transition-all duration-300 interactive-cursor text-sm tracking-wider uppercase inline-block" style={{ backgroundColor: 'var(--color-accent)' }}>
                Let's Talk
              </a>
              <a href="#projects" className="px-8 py-4 rounded-full font-bold text-white bg-transparent border-2 border-neutral-800 hover:border-white transition-all duration-300 interactive-cursor flex items-center gap-2 text-sm tracking-wider uppercase">
                View Work <ChevronRight size={16} />
              </a>
              
              <div className="flex items-center gap-6 ml-6 border-l border-neutral-800 pl-6">
                {[
                  { icon: Github,   href: 'https://github.com/Utkarsh67Kushwaha',                 title: 'GitHub' },
                  { icon: Linkedin, href: 'https://www.linkedin.com/in/utkarsh-kushwaha-46600424a', title: 'LinkedIn' },
                  { icon: Code2,    href: 'https://leetcode.com/u/utkarsh-kushwaha/',             title: 'LeetCode' },
                ].map(({ icon: Icon, href, title }, i) => (
                  <a key={i} href={href} target="_blank" rel="noreferrer" title={title} className="text-neutral-400 hover:text-white transition-colors interactive-cursor hover:scale-110 transform duration-200">
                    <Icon size={28} />
                  </a>
                ))}
              </div>
            </div>
          </div>

          {/* Hero Image Card */}
          <div className="relative flex justify-center items-center mt-12 lg:mt-0 z-20">
            <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-full h-full opacity-20 blur-[100px] rounded-full pointer-events-none" style={{ backgroundColor: 'var(--color-accent)' }} />
            <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[350px] h-[350px] md:w-[500px] md:h-[500px] border-2 border-dashed rounded-full pointer-events-none opacity-30" style={{ borderColor: 'var(--color-accent)', animation: 'spin-3d 20s linear infinite', transformStyle: 'preserve-3d' }} />
            <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[450px] h-[450px] md:w-[650px] md:h-[650px] border border-solid rounded-full pointer-events-none opacity-20" style={{ borderColor: 'var(--color-accent)', animation: 'spin-3d 30s linear infinite reverse', transformStyle: 'preserve-3d' }} />

            <TiltCard className="relative w-72 h-[26rem] md:w-96 md:h-[36rem] rounded-[2.5rem] border border-neutral-800 bg-[#0a0a0a] shadow-2xl z-10 group interactive-cursor transform-style-3d overflow-visible">
              <div className="absolute inset-0 rounded-[2.5rem] overflow-hidden">
                <img
                  src={ankitHero}
                  alt="Utkarsh Kushwaha"
                  className="w-full h-full object-cover object-top group-hover:scale-105 transition-transform duration-700 opacity-80 grayscale group-hover:grayscale-0 pointer-events-none"
                />
                <div className="absolute inset-0 bg-gradient-to-t from-black via-black/20 to-transparent opacity-90 pointer-events-none" />
              </div>

              {[
                { text: 'React',    style: { top: '10%',    right: '-10%' } as React.CSSProperties },
                { text: 'Node.js',  style: { bottom: '20%', right: '-5%'  } as React.CSSProperties },
                { text: 'MongoDB',  style: { bottom: '10%', left: '-10%'  } as React.CSSProperties },
                { text: 'Express',  style: { top: '20%',    left: '-5%'   } as React.CSSProperties },
              ].map((badge, i) => (
                <div key={i} className="absolute px-4 py-2 bg-[#111]/90 backdrop-blur-md border border-neutral-700 rounded-xl flex items-center justify-center shadow-xl z-30 pointer-events-none text-xs font-bold text-white tracking-wider uppercase" style={{ ...badge.style, transform: 'translateZ(80px)' }}>
                  <span className="w-2 h-2 rounded-full mr-2" style={{ backgroundColor: 'var(--color-accent)' }} />
                  {badge.text}
                </div>
              ))}
            </TiltCard>
          </div>
        </div>
      </section>

      {/* ── Stats ─────────────────────────────────────────────────────────── */}
      <section className="py-16 border-y border-neutral-900 bg-black relative z-10">
        <div className="max-w-7xl mx-auto px-4 md:px-8 grid grid-cols-2 md:grid-cols-4 gap-8">
          {[
            { label: 'Years of Learning',   value: '4', suffix: '+' },
            { label: 'Tech Stack',          value: '10', suffix: '+' },
            { label: 'Projects Built',      value: '3',  suffix: '+' },
            { label: 'Internships',         value: '2',  suffix: '' },
          ].map((stat, i) => <StatItem key={i} stat={stat} index={i} />)}
        </div>
      </section>

      {/* ── About ─────────────────────────────────────────────────────────── */}
      <section id="about" className="py-32 relative z-10 bg-[#050505]">
        <div className="max-w-7xl mx-auto px-4 md:px-8">
          <SectionHeading title="The Developer" subtitle="Behind The Code" />
          <div className="max-w-4xl mx-auto text-center">
            <h3 className="text-3xl md:text-5xl font-bold text-white leading-tight mb-8 tracking-tight">
              Bridging the gap between <span className="italic font-light text-neutral-400">clean architecture</span> and{' '}
              <span style={{ color: 'var(--color-accent)' }}>seamless user experience.</span>
            </h3>
            <p className="text-lg text-neutral-500 leading-relaxed mb-6 font-light">
              As a Computer Science Engineering student at AllenHouse Institute of Technology, Kanpur, I have a strong foundation in DSA, OOP, DBMS and software development. I build responsive web applications, REST APIs and database-driven solutions.
            </p>
            <p className="text-lg text-neutral-500 leading-relaxed font-light">
              With real-world internship experience and a passion for problem-solving, I bring analytical thinking and technical precision to every project I work on — from front-end interfaces to back-end APIs.
            </p>
            <div className="mt-10">
              <a href="#contact" className="inline-flex items-center gap-2 px-8 py-4 rounded-full font-bold text-black text-sm tracking-wider uppercase transition-all hover:scale-105 interactive-cursor" style={{ backgroundColor: 'var(--color-accent)' }}>
                Hire Me <ChevronRight size={16} />
              </a>
            </div>
          </div>
        </div>
      </section>

      {/* ── Skills ────────────────────────────────────────────────────────── */}
      <section id="skills" className="py-32 relative z-10 bg-black border-t border-neutral-900">
        <div className="max-w-7xl mx-auto px-4 md:px-8">
          <SectionHeading title="My Skills" subtitle="Technical Arsenal" />

          <div className="max-w-4xl mx-auto grid md:grid-cols-2 gap-8 mb-16">
            {SKILLS.map((skill, i) => <SkillBar key={i} skill={skill} index={i} />)}
          </div>

          {/* Skill Tags */}
          <div className="max-w-4xl mx-auto flex flex-wrap justify-center gap-3">
            {SKILL_TAGS.map((tag, i) => (
              <span
                key={i}
                className="px-4 py-2 rounded-full text-xs font-bold text-neutral-400 border border-neutral-800 hover:border-[var(--color-accent)] hover:text-[var(--color-accent)] transition-all duration-300 uppercase tracking-wider interactive-cursor"
              >
                {tag}
              </span>
            ))}
          </div>
        </div>
      </section>

      {/* ── Projects ──────────────────────────────────────────────────────── */}
      <section id="projects" className="py-32 relative z-10 bg-[#050505] border-t border-neutral-900">
        <div className="max-w-7xl mx-auto px-4 md:px-8">
          <SectionHeading title="Featured Projects" subtitle="Selected Work" />
          <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-8">
            {PROJECTS.map((project, i) => (
              <ProjectCard key={i} project={project} index={i} />
            ))}
          </div>
        </div>
      </section>

      {/* ── Experience & Education ────────────────────────────────────────── */}
      <section id="experience" className="py-32 relative z-10 bg-black border-t border-neutral-900">
        <div className="max-w-7xl mx-auto px-4 md:px-8">
          <SectionHeading title="Experience & Education" subtitle="My Journey" />
          <div className="max-w-3xl mx-auto space-y-6">
            {TIMELINE.map((item, i) => <TimelineCard key={i} item={item} index={i} />)}
          </div>
        </div>
      </section>

      {/* ── Certifications ────────────────────────────────────────────────── */}
      <section className="py-32 relative z-10 bg-[#050505] border-t border-neutral-900">
        <div className="max-w-7xl mx-auto px-4 md:px-8">
          <SectionHeading title="Certifications" subtitle="Achievements" />
          <div className="max-w-4xl mx-auto grid md:grid-cols-2 gap-8">
            {CERTS.map((cert, i) => <CertCard key={i} cert={cert} index={i} />)}
          </div>
        </div>
      </section>

      {/* ── Contact ───────────────────────────────────────────────────────── */}
      <section id="contact" className="py-32 relative z-10 bg-black border-t border-neutral-900">
        <div className="max-w-5xl mx-auto px-4 md:px-8 text-center">
          <h2 className="text-6xl md:text-8xl font-black text-stroke-white tracking-tighter uppercase mb-4 opacity-10">Connect</h2>
          <SectionHeading title="Let's Build Together." subtitle="Get In Touch" />

          <div className="bg-[#0a0a0a] p-8 md:p-12 rounded-[2.5rem] border border-neutral-800 shadow-2xl text-left relative overflow-hidden">
            <div className="absolute top-0 right-0 w-64 h-64 opacity-5 blur-[100px] rounded-full pointer-events-none" style={{ backgroundColor: 'var(--color-accent)' }} />

            <div className="grid md:grid-cols-2 gap-12 lg:gap-16 relative z-10 items-center">
              <div>
                <h3 className="text-3xl font-black text-white mb-4 tracking-tight">Drop a message.</h3>
                <p className="text-neutral-400 mb-10 font-light leading-relaxed">Have a project, opportunity or collaboration in mind? Leave me a message and I'll get back to you as soon as possible.</p>

                <div className="space-y-4">
                  <a href="https://wa.me/918896072167" target="_blank" rel="noreferrer" className="group flex items-center gap-5 p-4 rounded-2xl bg-[#111] border border-neutral-800 hover:border-neutral-600 transition-all cursor-pointer interactive-cursor">
                    <div className="w-12 h-12 rounded-full bg-black flex items-center justify-center border border-neutral-800 group-hover:scale-110 group-hover:shadow-[0_0_15px_rgba(var(--color-accent-rgb),0.3)] transition-all">
                      <MessageCircle size={20} style={{ color: 'var(--color-accent)' }} />
                    </div>
                    <div>
                      <div className="text-[10px] uppercase tracking-widest text-neutral-500 font-bold mb-1">WhatsApp / Phone</div>
                      <div className="font-semibold text-white tracking-wide group-hover:text-[var(--color-accent)] transition-colors">+91 8896072167</div>
                    </div>
                  </a>

                  <a href="mailto:utkarshkushwaha67@gmail.com" className="group flex items-center gap-5 p-4 rounded-2xl bg-[#111] border border-neutral-800 hover:border-neutral-600 transition-all cursor-pointer interactive-cursor">
                    <div className="w-12 h-12 rounded-full bg-black flex items-center justify-center border border-neutral-800 group-hover:scale-110 group-hover:shadow-[0_0_15px_rgba(var(--color-accent-rgb),0.3)] transition-all">
                      <Mail size={20} style={{ color: 'var(--color-accent)' }} />
                    </div>
                    <div>
                      <div className="text-[10px] uppercase tracking-widest text-neutral-500 font-bold mb-1">Direct Email</div>
                      <div className="font-semibold text-white tracking-wide truncate max-w-[200px] sm:max-w-none group-hover:text-[var(--color-accent)] transition-colors">utkarshkushwaha67@gmail.com</div>
                    </div>
                  </a>

                  <div className="group flex items-center gap-5 p-4 rounded-2xl bg-[#111] border border-neutral-800 hover:border-neutral-600 transition-all interactive-cursor">
                    <div className="w-12 h-12 rounded-full bg-black flex items-center justify-center border border-neutral-800 group-hover:scale-110 group-hover:shadow-[0_0_15px_rgba(var(--color-accent-rgb),0.3)] transition-all">
                      <MapPin size={20} style={{ color: 'var(--color-accent)' }} />
                    </div>
                    <div>
                      <div className="text-[10px] uppercase tracking-widest text-neutral-500 font-bold mb-1">Location</div>
                      <div className="font-semibold text-white tracking-wide">Kanpur, Uttar Pradesh, India</div>
                    </div>
                  </div>
                </div>
              </div>

              <ContactForm />
            </div>
          </div>
        </div>
      </section>

      {/* ── Footer ────────────────────────────────────────────────────────── */}
      <footer className="py-8 border-t border-neutral-900 bg-black relative z-10 text-center">
        <p className="text-neutral-500 text-sm font-semibold tracking-wider">
          &copy; {new Date().getFullYear()} <span className="text-white">UTKARSH KUSHWAHA</span>. ALL RIGHTS RESERVED.
        </p>
      </footer>

    </div>
  );
}

// ─── Project Card (extracted to avoid hook-in-loop) ─────────────────────────────

function ProjectCard({ project, index }: { project: Project; index: number }) {
  const [ref, isVisible] = useScrollReveal();
  return (
    <TiltCard
      ref={ref}
      className={`group p-8 rounded-[2rem] bg-[#0a0a0a] border border-neutral-900 hover:border-neutral-700 transition-all duration-500 interactive-cursor transform-style-3d ${isVisible ? 'opacity-100 translate-y-0' : 'opacity-0 translate-y-10'}`}
      style={{ transitionDelay: `${index * 100}ms` }}
    >
      <span className="text-sm font-black tracking-widest mb-4 block" style={{ color: 'var(--color-accent)' }}>{project.num}</span>
      <div className="flex justify-between items-start mb-4" style={{ transform: 'translateZ(30px)' }}>
        <h3 className="text-2xl font-bold text-white tracking-tight">{project.title}</h3>
        {project.link && (
          <a href={project.link} target="_blank" rel="noreferrer" className="w-10 h-10 rounded-full bg-neutral-900 flex items-center justify-center text-neutral-400 hover:text-white hover:bg-[var(--color-accent)] transition-all duration-300 interactive-cursor flex-shrink-0 ml-4">
            <ExternalLink size={18} />
          </a>
        )}
      </div>
      <p className="text-neutral-400 leading-relaxed font-light mb-6" style={{ transform: 'translateZ(20px)' }}>{project.desc}</p>
      <div className="flex flex-wrap gap-2" style={{ transform: 'translateZ(20px)' }}>
        {project.tech.map(t => (
          <span key={t} className="text-[10px] font-bold text-neutral-400 tracking-wider uppercase border border-neutral-800 hover:border-[var(--color-accent)] hover:text-[var(--color-accent)] px-3 py-1 rounded-full transition-colors duration-200">
            {t}
          </span>
        ))}
      </div>
    </TiltCard>
  );
}

// ─── Timeline Card ───────────────────────────────────────────────────────────────

function TimelineCard({ item, index }: { item: TimelineItem; index: number }) {
  const [ref, isVisible] = useScrollReveal();
  const Icon = item.icon;
  return (
    <div
      ref={ref}
      className={`flex gap-6 p-6 rounded-2xl bg-[#0a0a0a] border border-neutral-900 hover:border-neutral-700 transition-all duration-500 ${isVisible ? 'opacity-100 translate-x-0' : 'opacity-0 -translate-x-10'}`}
      style={{ transitionDelay: `${index * 150}ms`, borderLeft: `3px solid var(--color-accent)`, borderRadius: '0 1rem 1rem 0' }}
    >
      <div className="w-12 h-12 rounded-full bg-black border border-neutral-800 flex items-center justify-center flex-shrink-0 mt-1">
        <Icon size={20} style={{ color: 'var(--color-accent)' }} />
      </div>
      <div>
        <span className="text-xs font-bold tracking-widest uppercase" style={{ color: 'var(--color-accent)' }}>{item.period}</span>
        <h3 className="text-xl font-bold text-white mt-1 mb-1 tracking-tight">{item.role}</h3>
        <h4 className="text-sm text-neutral-500 font-semibold mb-3">{item.org}</h4>
        <p className="text-neutral-400 text-sm leading-relaxed font-light">{item.desc}</p>
      </div>
    </div>
  );
}

// ─── Cert Card ───────────────────────────────────────────────────────────────────

function CertCard({ cert, index }: { cert: Cert; index: number }) {
  const [ref, isVisible] = useScrollReveal();
  return (
    <TiltCard
      ref={ref}
      className={`p-8 rounded-[2rem] bg-[#0a0a0a] border border-neutral-900 hover:border-neutral-700 transition-all duration-500 interactive-cursor transform-style-3d ${isVisible ? 'opacity-100 translate-y-0' : 'opacity-0 translate-y-10'}`}
      style={{ transitionDelay: `${index * 150}ms` }}
    >
      <div className="w-12 h-12 rounded-xl bg-black border border-neutral-800 flex items-center justify-center mb-6">
        <Award size={22} style={{ color: 'var(--color-accent)' }} />
      </div>
      <h3 className="text-xl font-bold text-white mb-2 tracking-tight">{cert.title}</h3>
      <span className="text-xs font-bold uppercase tracking-widest mb-4 block" style={{ color: 'var(--color-accent)' }}>{cert.issuer}</span>
      <p className="text-neutral-400 text-sm leading-relaxed font-light">{cert.desc}</p>
    </TiltCard>
  );
}
