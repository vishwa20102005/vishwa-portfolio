import { useEffect, useState } from 'react'
import azureAiFundamentalsCert from './assets/azure-ai-fundamentals-cert.svg'
import tcsCodevitaCert from './assets/tcs-codevita-cert.svg'
import horizonInternshipCert from './assets/horizon-internship-cert.png'
import horizonWebDevCert from './assets/horizon-web-dev-internship-cert.png'

const GH = 'https://github.com/vishwa20102005'

const projects = [
  { name: 'Twiggy Genie', tag: 'Hackathon Round 2', color: 'from-amber-400 to-orange-600', desc: 'Multilingual food-ordering AI agent over MCP — order from any AI assistant in English, Hindi, Tamil, Telugu or Kannada. Genie Guard enforces diet, allergen and budget safety in code, with voice ordering, live tracking and 39/40 eval success with 0 safety violations.', stack: ['Next.js', 'TypeScript', 'MCP', 'AI Agent'], live: 'https://twiggy-genie-eight-theta.vercel.app', gh: `${GH}/twiggy-genie` },
  { name: 'JobRadar AI', tag: 'Live Product', color: 'from-cyan-400 to-blue-600', desc: 'Personalized job discovery platform with explainable matching, email verification, timezone-aware daily digests and a PWA install experience. Deployed free on Netlify with Supabase + Brevo email pipeline.', stack: ['Next.js', 'TypeScript', 'Supabase', 'PWA'], live: 'https://jobradarai-india.netlify.app', gh: null },
  { name: 'AI Employee Onboarding Copilot', tag: 'Enterprise AI', color: 'from-sky-400 to-indigo-700', desc: 'RAG-powered onboarding assistant with skill-gap analysis, learning recommendations and mentor matching for new employees.', stack: ['FastAPI', 'Streamlit', 'RAG', 'Python'], gh: `${GH}/employee-onboarding-project` },
  { name: 'AI Code Explainer', tag: 'LLM Tool', color: 'from-pink-400 to-rose-700', desc: 'Paste any code and get a human-readable breakdown powered by an LLM — built to cut debugging and onboarding time for multi-language snippets.', stack: ['Python', 'Streamlit', 'Gemini'], gh: `${GH}/AI-code-explain` },
  { name: 'FocusTask', tag: 'Productivity App', color: 'from-emerald-400 to-teal-700', desc: 'Modern to-do web app with localStorage persistence, priorities, category chips, live search, drag-and-drop reordering, due-date badges, undo delete, backup/restore and dark/light themes.', stack: ['JavaScript', 'HTML5', 'CSS3', 'localStorage'], gh: `${GH}/ToDo` },
]

const certifications = [
  { title: 'Microsoft Certified: Azure AI Engineer Associate', issuer: 'Microsoft · Exam AI-102', badge: 'AI-102', detail: 'Specialized cloud AI engineering credential.', link: 'https://learn.microsoft.com/api/credentials/share/en-us/VishwaV-6716/408D21416B466FC9?sharingId=5B3284AA9185DB6', linkLabel: 'Verify credential ↗' },
  { title: 'Microsoft Certified: Azure AI Fundamentals', issuer: 'Microsoft · Exam AI-900', badge: 'AI-900', detail: 'Issued April 10, 2026 · Verification code MqV5-s4wW', image: azureAiFundamentalsCert, link: 'https://verify.certiport.com', linkLabel: 'Verify on Certiport ↗' },
  { title: 'TCS CodeVita Season XII Rank Certificate', issuer: 'Tata Consultancy Services (TCS)', badge: 'Rank 6557', detail: 'Secured Global Rank 6557 in TCS CodeVita Season 12.', image: tcsCodevitaCert },
  { title: 'Horizon Intern: Certificate of Internship', issuer: 'Horizon Intern', badge: 'Internship', detail: '5-week Web Development internship, Aug – Sep 2026 · Verification ID HI-CERT-2026-7884', image: horizonInternshipCert },
  { title: 'Horizon Intern: Web Development Internship Certificate', issuer: 'Horizon Intern', badge: 'Web Dev', detail: 'Web Development Intern, Aug – Sep 2026.', image: horizonWebDevCert },
  { title: 'NPTEL Cloud Computing', issuer: 'NPTEL', badge: 'NPTEL', detail: 'Cloud Computing certification (as listed on résumé).' },
]

const skills = [
  { group: 'Languages', items: ['Python', 'Java', 'JavaScript', 'TypeScript', 'SQL'] },
  { group: 'AI / ML', items: ['LLMs', 'NLP', 'Generative AI', 'Machine Learning', 'RAG', 'Prompt Engineering'] },
  { group: 'Web & APIs', items: ['React', 'Next.js', 'FastAPI', 'Node.js', 'REST APIs', 'HTML/CSS'] },
  { group: 'Cloud & Tools', items: ['Microsoft Azure', 'Git & GitHub', 'Supabase', 'Docker', 'Netlify'] },
]

const roles = ['AI Application Engineer', 'Python Developer', 'Full-Stack Developer', 'Azure AI Engineer']

function useTypewriter(words) {
  const [text, setText] = useState('')
  useEffect(() => {
    let w = 0, i = 0, del = false, t
    const tick = () => {
      const word = words[w]
      i += del ? -1 : 1
      setText(word.slice(0, i))
      let delay = del ? 40 : 85
      if (!del && i === word.length) { delay = 1600; del = true }
      else if (del && i === 0) { del = false; w = (w + 1) % words.length; delay = 350 }
      t = setTimeout(tick, delay)
    }
    t = setTimeout(tick, 400)
    return () => clearTimeout(t)
  }, [])
  return text
}

function Reveal({ children, className = '' }) {
  const [seen, setSeen] = useState(false)
  return (
    <div ref={(el) => { if (el && !seen) { const o = new IntersectionObserver(([e]) => { if (e.isIntersecting) { setSeen(true); o.disconnect() } }, { threshold: 0.12 }); o.observe(el) } }}
      className={`transition-all duration-700 ${seen ? 'opacity-100 translate-y-0' : 'opacity-0 translate-y-8'} ${className}`}>{children}</div>
  )
}

export default function App() {
  const role = useTypewriter(roles)
  const [menu, setMenu] = useState(false)
  const nav = [['About', '#about'], ['Skills', '#skills'], ['Projects', '#projects'], ['Certifications', '#certifications'], ['Journey', '#journey'], ['Contact', '#contact']]
  return (
    <div className="min-h-screen bg-[#050714] text-slate-100 overflow-x-hidden">
      <div className="fixed inset-0 pointer-events-none" aria-hidden="true">
        <div className="absolute -top-40 -left-40 w-[34rem] h-[34rem] rounded-full bg-cyan-500/20 blur-3xl animate-pulse" />
        <div className="absolute top-1/3 -right-40 w-[30rem] h-[30rem] rounded-full bg-violet-600/20 blur-3xl animate-pulse" />
        <div className="absolute bottom-0 left-1/3 w-[26rem] h-[26rem] rounded-full bg-emerald-500/10 blur-3xl" />
      </div>
      <header className="fixed top-0 inset-x-0 z-50 backdrop-blur-xl bg-[#050714]/70 border-b border-white/10">
        <div className="max-w-6xl mx-auto px-5 h-16 flex items-center justify-between">
          <a href="#top" className="font-heading font-bold text-xl">Vishwa V</a>
          <nav className="hidden md:flex gap-7 text-sm text-slate-300">
            {nav.map(([l, h]) => <a key={h} href={h} className="hover:text-cyan-300 transition">{l}</a>)}
          </nav>
          <div className="flex items-center gap-3">
            <a href="/assets/vishwa-resume.pdf" download className="hidden sm:inline-block bg-cyan-500 hover:bg-cyan-400 text-slate-950 font-semibold text-sm px-4 py-2 rounded-full transition">Download Résumé</a>
            <button onClick={() => setMenu(!menu)} className="md:hidden text-2xl" aria-label="Menu">☰</button>
          </div>
        </div>
        {menu && <nav className="md:hidden px-5 pb-4 flex flex-col gap-3 text-slate-200">{nav.map(([l, h]) => <a key={h} href={h} onClick={() => setMenu(false)}>{l}</a>)}</nav>}
      </header>
      <main id="top" className="relative max-w-6xl mx-auto px-5">
        <section className="pt-36 pb-20 grid md:grid-cols-[1.4fr_1fr] gap-12 items-center">
          <div>
            <p className="inline-flex items-center gap-2 text-sm text-emerald-300 border border-emerald-400/30 bg-emerald-400/10 rounded-full px-4 py-1.5"><span className="w-2 h-2 rounded-full bg-emerald-400 animate-ping" /> Open to internships & fresher roles · 2027 batch</p>
            <h1 className="font-heading text-5xl sm:text-7xl font-bold leading-tight mt-6">Hi, I'm <span className="bg-gradient-to-r from-cyan-300 via-sky-400 to-violet-500 bg-clip-text text-transparent">Vishwa V</span></h1>
            <p className="text-2xl sm:text-3xl mt-4 text-slate-300 h-10">{role}<span className="text-cyan-400 animate-pulse">|</span></p>
            <p className="text-slate-400 text-lg mt-5 max-w-xl">B.E. Electronics & Communication student at M Kumarasamy College of Engineering, Karur. Microsoft Certified <strong className="text-slate-200">Azure AI Engineer (AI-102)</strong> building LLM apps, full-stack products and automation that actually ship.</p>
            <div className="flex flex-wrap gap-4 mt-8">
              <a href="#projects" className="bg-gradient-to-r from-cyan-500 to-violet-600 font-semibold px-7 py-3.5 rounded-full hover:scale-105 transition shadow-lg shadow-cyan-500/25">View My Work →</a>
              <a href="#contact" className="border border-white/25 px-7 py-3.5 rounded-full hover:bg-white/10 transition font-semibold">Hire Me</a>
            </div>
            <div className="flex gap-6 mt-9 text-slate-300 font-medium">
              <a className="hover:text-cyan-300" href={GH} target="_blank" rel="noreferrer">GitHub ↗</a>
              <a className="hover:text-cyan-300" href="https://www.linkedin.com/in/vishwa20102005/" target="_blank" rel="noreferrer">LinkedIn ↗</a>
              <a className="hover:text-cyan-300" href="mailto:vishwamkce2023@gmail.com">Email ↗</a>
            </div>
          </div>
          <div className="relative mx-auto w-72 sm:w-80">
            <div className="absolute -inset-3 bg-gradient-to-tr from-cyan-500 via-violet-600 to-emerald-400 rounded-[2rem] blur-xl opacity-60 animate-pulse" />
            <img src="/assets/vishwa-profile.jpg" alt="Vishwa V" className="relative rounded-[2rem] w-full aspect-[4/5] object-cover border border-white/20" />
            <div className="absolute -bottom-5 -left-5 glass-card rounded-2xl px-4 py-3 text-sm"><span className="text-cyan-300 font-bold">AI-102</span> Azure AI Engineer</div>
            <div className="absolute -top-5 -right-3 glass-card rounded-2xl px-4 py-3 text-sm"><span className="text-violet-300 font-bold">16</span> GitHub repos</div>
          </div>
        </section>
        <Reveal><section className="grid grid-cols-2 md:grid-cols-4 gap-4 pb-20">
          {[['2', 'Microsoft Azure certs'], ['5', 'Featured projects'], ['2', 'Internships'], ['2027', 'Graduating batch']].map(([n, l]) => (
            <div key={l} className="glass-card rounded-3xl p-6 text-center"><div className="font-heading text-4xl font-bold text-cyan-300">{n}</div><div className="text-slate-400 text-sm mt-1">{l}</div></div>
          ))}
        </section></Reveal>
        <section id="about" className="py-14 scroll-mt-24">
          <Reveal>
            <h2 className="font-heading text-4xl font-bold">About <span className="text-cyan-400">Me</span></h2>
            <div className="grid md:grid-cols-2 gap-8 mt-8 text-slate-300 text-lg leading-relaxed">
              <p>I'm an ECE undergraduate from Namakkal, Tamil Nadu, specializing in Python development, AI application engineering and web development. I design intelligent applications with LLMs, NLP and cloud-integrated REST APIs — from an AI email auto-responder to a deployed job-discovery platform with real email verification.</p>
              <p>My edge: I ship end-to-end. Frontend, backend, database, auth, payments, deployment — I've built and deployed complete products on free-tier cloud, and I hold Microsoft's Azure AI Engineer Associate certification to back the AI side with real cloud skills.</p>
            </div>
          </Reveal>
        </section>
        <section id="skills" className="py-14 scroll-mt-24">
          <Reveal><h2 className="font-heading text-4xl font-bold">Tech <span className="text-cyan-400">Arsenal</span></h2></Reveal>
          <div className="grid sm:grid-cols-2 lg:grid-cols-4 gap-5 mt-8">
            {skills.map((s) => (
              <Reveal key={s.group}><div className="glass-card rounded-3xl p-6 h-full hover:-translate-y-1.5 transition-transform">
                <h3 className="font-heading font-bold text-lg text-cyan-300">{s.group}</h3>
                <div className="flex flex-wrap gap-2 mt-4">{s.items.map((x) => <span key={x} className="text-sm bg-white/5 border border-white/10 rounded-full px-3 py-1.5">{x}</span>)}</div>
              </div></Reveal>
            ))}
          </div>
        </section>
        <section id="projects" className="py-14 scroll-mt-24">
          <Reveal>
            <h2 className="font-heading text-4xl font-bold">Featured <span className="text-cyan-400">Projects</span></h2>
            <p className="text-slate-400 mt-3 text-lg">Real code, real links — every project below opens on GitHub or live.</p>
          </Reveal>
          <div className="grid sm:grid-cols-2 lg:grid-cols-3 gap-6 mt-9">
            {projects.map((p) => (
              <Reveal key={p.name}><article className="glass-card rounded-3xl overflow-hidden h-full flex flex-col hover:-translate-y-2 transition-transform duration-300">
                <div className={`h-28 bg-gradient-to-br ${p.color} relative`}>
                  <span className="absolute top-4 left-4 text-xs font-bold bg-black/35 backdrop-blur px-3 py-1 rounded-full">{p.tag}</span>
                  <span className="absolute bottom-3 right-5 font-heading text-5xl font-bold text-white/25">{p.name[0]}</span>
                </div>
                <div className="p-6 flex flex-col flex-1">
                  <h3 className="font-heading font-bold text-xl">{p.name}</h3>
                  <p className="text-slate-400 mt-2.5 leading-relaxed flex-1">{p.desc}</p>
                  <div className="flex flex-wrap gap-1.5 mt-4">{p.stack.map((x) => <span key={x} className="text-xs text-cyan-200 bg-cyan-400/10 border border-cyan-400/20 rounded-full px-2.5 py-1">{x}</span>)}</div>
                  <div className="flex gap-3 mt-5">
                    {p.live && <a href={p.live} target="_blank" rel="noreferrer" className="bg-emerald-500 text-slate-950 font-semibold text-sm px-4 py-2 rounded-full hover:bg-emerald-400 transition">● Live Demo</a>}
                    {p.gh && <a href={p.gh} target="_blank" rel="noreferrer" className="border border-white/25 font-semibold text-sm px-4 py-2 rounded-full hover:bg-white/10 transition">GitHub ↗</a>}
                  </div>
                </div>
              </article></Reveal>
            ))}
          </div>
        </section>

        <section id="certifications" className="py-14 scroll-mt-24">
          <Reveal>
            <h2 className="font-heading text-4xl font-bold">Certifications & <span className="text-cyan-400">Credentials</span></h2>
            <p className="text-slate-400 mt-3 text-lg">Verified credentials from my old portfolio — click a certificate to view it full size.</p>
          </Reveal>
          <div className="grid sm:grid-cols-2 lg:grid-cols-3 gap-6 mt-9">
            {certifications.map((c) => (
              <Reveal key={c.title}><article className="glass-card rounded-3xl overflow-hidden h-full flex flex-col hover:-translate-y-2 transition-transform duration-300">
                {c.image ? (
                  <a href={c.image} target="_blank" rel="noreferrer"><img src={c.image} alt={c.title} className="w-full h-44 object-cover object-top bg-white" loading="lazy" /></a>
                ) : (
                  <div className="h-44 bg-gradient-to-br from-cyan-500 to-violet-700 relative"><span className="absolute inset-0 flex items-center justify-center font-heading text-4xl font-bold text-white/90">{c.badge}</span></div>
                )}
                <div className="p-6 flex flex-col flex-1">
                  <span className="text-xs font-bold text-cyan-300 bg-cyan-400/10 border border-cyan-400/20 rounded-full px-2.5 py-1 self-start">{c.badge}</span>
                  <h3 className="font-heading font-bold text-lg mt-3">{c.title}</h3>
                  <p className="text-slate-400 text-sm mt-1">{c.issuer}</p>
                  <p className="text-slate-400 mt-2.5 leading-relaxed flex-1">{c.detail}</p>
                  {c.link && <a href={c.link} target="_blank" rel="noreferrer" className="mt-4 text-cyan-300 font-semibold text-sm hover:text-cyan-200">{c.linkLabel}</a>}
                </div>
              </article></Reveal>
            ))}
          </div>
        </section>
        <section id="journey" className="py-14 scroll-mt-24">
          <Reveal><h2 className="font-heading text-4xl font-bold">My <span className="text-cyan-400">Journey</span></h2></Reveal>
          <div className="mt-9 max-w-3xl">
            {[
              ['Aug – Sep 2026', 'Web Development Intern · Horizon Intern', 'Built responsive, mobile-first web UIs with HTML5, CSS3 and JavaScript; connected dynamic views to backend REST APIs.'],
              ['Jun – Jul 2025', 'Python with Machine Learning Intern', 'Dataset processing and predictive Python scripts; trained and troubleshot ML models with the engineering team.'],
              ['2023 – 2027', 'B.E. Electronics & Communication · MKCE, Karur', 'M Kumarasamy College of Engineering. Focus: AI/ML, embedded systems and software engineering.'],
              ['Certifications', 'Microsoft Azure AI Engineer (AI-102) · Azure AI Fundamentals (AI-900)', 'Plus TCS CodeVita and NPTEL Cloud Computing certifications.'],
            ].map(([when, title, desc]) => (
              <Reveal key={title}><div className="relative pl-10 pb-10 border-l border-cyan-400/25">
                <span className="absolute -left-[9px] top-1 w-4 h-4 rounded-full bg-cyan-400 shadow-lg shadow-cyan-400/50" />
                <p className="text-cyan-300 font-mono text-sm">{when}</p>
                <h3 className="font-heading font-bold text-xl mt-1">{title}</h3>
                <p className="text-slate-400 mt-1.5 leading-relaxed">{desc}</p>
              </div></Reveal>
            ))}
          </div>
        </section>
        <section id="contact" className="py-16 scroll-mt-24">
          <Reveal><div className="glass-card rounded-[2rem] p-10 sm:p-14 text-center relative overflow-hidden">
            <div className="absolute -top-24 left-1/2 -translate-x-1/2 w-96 h-48 bg-cyan-500/25 blur-3xl rounded-full" />
            <h2 className="relative font-heading text-4xl sm:text-5xl font-bold">Let's build something <span className="bg-gradient-to-r from-cyan-300 to-violet-500 bg-clip-text text-transparent">intelligent</span></h2>
            <p className="relative text-slate-400 text-lg mt-4 max-w-xl mx-auto">Looking for internships and fresher roles in AI/ML, Python and full-stack development across Tamil Nadu, Bengaluru and Kerala.</p>
            <div className="relative flex flex-wrap justify-center gap-4 mt-8">
              <a href="mailto:vishwamkce2023@gmail.com" className="bg-gradient-to-r from-cyan-500 to-violet-600 font-semibold px-7 py-3.5 rounded-full hover:scale-105 transition">✉ vishwamkce2023@gmail.com</a>
              <a href="/assets/vishwa-resume.pdf" download className="border border-white/25 font-semibold px-7 py-3.5 rounded-full hover:bg-white/10 transition">Download Résumé</a>
            </div>
            <p className="relative text-slate-500 mt-6 text-sm">Namakkal, Tamil Nadu, India · <a className="hover:text-cyan-300" href={GH} target="_blank" rel="noreferrer">GitHub</a> · <a className="hover:text-cyan-300" href="https://www.linkedin.com/in/vishwa20102005/" target="_blank" rel="noreferrer">LinkedIn</a></p>
          </div></Reveal>
        </section>
      </main>
      <footer className="relative border-t border-white/10 py-8 text-center text-slate-500 text-sm">
        © {new Date().getFullYear()} Vishwa V · Designed & built with React + Tailwind · Deployed on Netlify
      </footer>
    </div>
  )
}
