import { useState } from 'react';

const projects = [
  { name: 'Industrial Training XR', category: 'Web design', description: 'A website for next-generation industrial training and XR solutions.', type: 'Industrial XR · Website', color: 'bg-[#e8e6f3]', kind: '1:2001', number: '01' },
  { name: 'Kako Kids', category: 'Web design', description: 'A playful digital experience for a children\u2019s learning and gaming platform.', type: 'EdTech · Website', color: 'bg-[#28231b]', kind: '1:18417', number: '02' },
  { name: 'Nike \u2014 Digital Storefront', category: 'Product design', description: 'A sports-inspired digital storefront and interface design case study.', type: 'E-commerce · Case study', color: 'bg-[#161b12]', kind: '1:19098', number: '03' },
  { name: 'AccountsPro', category: 'Product design', description: 'An accounting platform website connecting technology and human expertise.', type: 'Fintech · Website', color: 'bg-[#e6e2f4]', kind: '1:32720', number: '04' },
  { name: 'Automotive \u2014 Digital Experience', category: 'Web design', description: 'An automotive case study exploring immersive showrooms and interactive vehicle experiences.', type: 'Automotive · Case study', color: 'bg-[#20251c]', kind: '1:742', number: '05' },
  { name: 'Mozimo \u2014 Chocolate Storefront', category: 'Web design', description: 'A bean-to-bar chocolate storefront with product collections and brand storytelling.', type: 'E-commerce · Website', color: 'bg-[#eee1d9]', kind: '1:34317', number: '06' },
  { name: 'Mozimo \u2014 Our Story', category: 'Web design', description: 'A companion brand-story page introducing Mozimo\u2019s founders and chocolate-making journey.', type: 'E-commerce · About page', color: 'bg-[#eee1d9]', kind: '1:34508', number: '07' },
  { name: 'ARC Psychiatry \u2014 Mental Health', category: 'Web design', description: 'A mental-health website presenting therapy, psychiatric care, and consultation services.', type: 'Healthcare · Website', color: 'bg-[#e2ecd5]', kind: '1:34868', number: '08' },
  { name: 'Coca-Cola \u2014 Interactive Activation', category: 'Presentation design', description: 'A presentation of an interactive brand activation with face-morphing and virtual-bottle experiences.', type: 'Brand experience · Presentation', color: 'bg-[#3c1518]', kind: '1:16185', number: '16' },
  { name: 'Abhiwan \u2014 Technology Showcase', category: 'Presentation design', description: 'An immersive-technology showcase from the portfolio presentation.', type: 'Technology · Presentation', color: 'bg-[#17152c]', kind: '1:14873', number: '17' },
  { name: 'Industrial Training XR \u2014 Dark Version', category: 'Web design', description: 'The dark-theme desktop variant of the industrial XR training website.', type: 'Industrial XR · Dark variant', color: 'bg-[#161b12]', kind: '1:5369', number: '18' },
  { name: 'Mozimo \u2014 Mobile Version', category: 'Web design', description: 'The mobile website layout for the Mozimo chocolate-store experience.', type: 'E-commerce · Mobile variant', color: 'bg-[#eee1d9]', kind: '1:34867', number: '20' },
];

const figmaFile = 'https://www.figma.com/design/0AW6wEgfoJDXLyXg39LXjW/Portfolio';
const figmaPortfolioUrl = 'https://www.figma.com/design/0AW6wEgfoJDXLyXg39LXjW/Portfolio?node-id=0-1&p=f&t=yQjHHnTzJYl9Hsgr-0';
const designUrl = (nodeId: string) => `${figmaFile}?node-id=${nodeId.replace(':', '-')}`;

function ProjectImage({ project, onExpand }: { project: (typeof projects)[number]; onExpand: () => void }) {
  const [failed, setFailed] = useState(false);
  return <button onClick={onExpand} aria-label={`Expand ${project.name} preview`} className={`group relative block aspect-[1.5] w-full overflow-hidden rounded-sm border border-[#46513a] text-left ${project.color}`}>
    {failed
      ? <span className="absolute inset-0 flex items-center justify-center bg-[#20281b] p-6 text-center text-sm text-[#f0f2e9]">Image unavailable. Open the full design preview.</span>
      : <img src={`/projects/${project.number}.webp`} alt={`${project.name} — upper-half design preview`} loading="lazy" decoding="async" onError={() => setFailed(true)} className={`h-full w-full object-cover transition-transform duration-500 group-hover:scale-[1.025] ${project.number === '16' ? 'object-center' : 'object-top'}`} />}
    <span aria-hidden="true" className="absolute right-3 top-3 flex size-11 items-center justify-center rounded-full border border-white/20 bg-[#131610] text-[#f0f2e9] shadow-lg"><Arrow diagonal /></span>
  </button>;
}

function FigmaPreview({ nodeId, title, interactive = false }: { nodeId: string; title: string; interactive?: boolean }) {
  const [failed, setFailed] = useState(false);
  if (failed) return <div className="flex h-full items-center justify-center bg-[#20281b] p-6 text-center text-sm text-[#f0f2e9]">Preview unavailable. Use "Open in Figma" to view this design.</div>;
  return <iframe
    src={`https://www.figma.com/embed?embed_host=share&url=${encodeURIComponent(`${designUrl(nodeId)}&scaling=scale-down&hide-ui=1`)}`}
    title={`${title} — Figma design preview`}
    className={`h-full w-full border-0 ${interactive ? '' : 'pointer-events-none'}`}
    loading="lazy"
    tabIndex={interactive ? 0 : -1}
    aria-hidden={!interactive}
    allowFullScreen={interactive}
    onError={() => setFailed(true)}
  />;
}

const tools = ['Figma', 'React.js', 'HTML5', 'CSS3', 'JavaScript', 'TypeScript', 'Tailwind CSS', 'Bootstrap', 'Material UI', 'Framer', 'Webflow', 'VS Code', 'Git', 'GitHub', 'Notion', 'ChatGPT', 'Midjourney'];

function ToolsMarquee() {
  return (
    <div className="overflow-hidden border-y border-[#343b2d] py-4 my-0">
      <div className="flex w-max animate-marquee gap-10">
        {[...tools, ...tools].map((tool, i) => (
          <span key={i} className="flex items-center gap-2.5 whitespace-nowrap text-sm text-[#b6bdac]">
            <span className="size-1.5 rounded-full bg-[#bfd58f]" />{tool}
          </span>
        ))}
      </div>
    </div>
  );
}

function ToolIcon({ name }: { name: string }) {
  const icons: Record<string, JSX.Element> = {
    figma: <svg width="55" height="55" viewBox="0 0 38 57" fill="none" xmlns="http://www.w3.org/2000/svg"><path d="M19 28.5A9.5 9.5 0 1 1 28.5 19 9.5 9.5 0 0 1 19 28.5z" fill="#1ABCFE"/><path d="M0 47.5A9.5 9.5 0 0 1 9.5 38H19v9.5a9.5 9.5 0 0 1-19 0z" fill="#0ACF83"/><path d="M19 0v19h9.5a9.5 9.5 0 0 0 0-19z" fill="#FF7262"/><path d="M0 9.5a9.5 9.5 0 0 0 9.5 9.5H19V0H9.5A9.5 9.5 0 0 0 0 9.5z" fill="#F24E1E"/><path d="M0 28.5A9.5 9.5 0 0 0 9.5 38H19V19H9.5A9.5 9.5 0 0 0 0 28.5z" fill="#A259FF"/></svg>,
    react: <svg width="36" height="36" viewBox="0 0 24 24" fill="none" xmlns="http://www.w3.org/2000/svg"><circle cx="12" cy="12" r="2.5" fill="#61DAFB"/><ellipse cx="12" cy="12" rx="10" ry="4" stroke="#61DAFB" strokeWidth="1.2" fill="none"/><ellipse cx="12" cy="12" rx="10" ry="4" stroke="#61DAFB" strokeWidth="1.2" fill="none" transform="rotate(60 12 12)"/><ellipse cx="12" cy="12" rx="10" ry="4" stroke="#61DAFB" strokeWidth="1.2" fill="none" transform="rotate(120 12 12)"/></svg>,
    html5: <svg width="34" height="34" viewBox="0 0 24 24" fill="none" xmlns="http://www.w3.org/2000/svg"><path d="M3 2l1.5 17L12 21l7.5-2L21 2H3z" fill="#E44D26"/><path d="M12 19.5l6-1.667L19.5 4H12v15.5z" fill="#F16529"/><path d="M12 9H8.5l.25 2.5H12V9zM12 14.5h-2.75l.167 2L12 17v-2.5z" fill="#EBEBEB"/><path d="M12 9v2.5h3l-.25 3L12 15.25V17.5l3.5-1 .5-5.5H12z" fill="white"/></svg>,
    css3: <svg width="34" height="34" viewBox="0 0 24 24" fill="none" xmlns="http://www.w3.org/2000/svg"><path d="M3 2l1.5 17L12 21l7.5-2L21 2H3z" fill="#1572B6"/><path d="M12 19.5l6-1.667L19.5 4H12v15.5z" fill="#33A9DC"/><path d="M12 9.5H8.25L8.5 12H12V9.5zM12 14.75l-2.5-.75.167 1.75L12 16.25v-1.5z" fill="#EBEBEB"/><path d="M12 9.5v2.5h3.25l-.25 2.5L12 15.25v1.5l3.5-1 .5-6H12z" fill="white"/></svg>,
    js: <svg width="34" height="34" viewBox="0 0 24 24" xmlns="http://www.w3.org/2000/svg"><rect width="24" height="24" rx="2" fill="#F7DF1E"/><text x="2" y="18" fontSize="11" fontWeight="bold" fontFamily="Arial,sans-serif" fill="#323330">JS</text></svg>,
    tailwind: <svg width="36" height="36" viewBox="0 0 24 24" fill="none" xmlns="http://www.w3.org/2000/svg"><path d="M12 6c-2.67 0-4.33 1.33-5 4 1-1.33 2.17-1.83 3.5-1.5.76.19 1.3.74 1.9 1.35.98 1 2.09 2.15 4.6 2.15 2.67 0 4.33-1.33 5-4-1 1.33-2.17 1.83-3.5 1.5-.76-.19-1.3-.74-1.9-1.35C15.62 7.15 14.51 6 12 6zM7 12c-2.67 0-4.33 1.33-5 4 1-1.33 2.17-1.83 3.5-1.5.76.19 1.3.74 1.9 1.35C8.38 16.85 9.49 18 12 18c2.67 0 4.33-1.33 5-4-1 1.33-2.17 1.83-3.5 1.5-.76-.19-1.3-.74-1.9-1.35C10.62 13.15 9.51 12 7 12z" fill="#38BDF8"/></svg>,
  };
  return icons[name] ?? null;
}

function Arrow({ diagonal = false, className = '' }: { diagonal?: boolean; className?: string }) {
  return <svg className={className} width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.5" aria-hidden="true"><path d={diagonal ? 'M5 19 19 5M5 5h14v14' : 'M4 12h15m-6-6 6 6-6 6'} /></svg>;
}

export default function App() {
  const [filter, setFilter] = useState('All work');
  const [selected, setSelected] = useState<(typeof projects)[number] | null>(null);
  const [showPortfolio, setShowPortfolio] = useState(false);
  const [menu, setMenu] = useState(false);
  const [copied, setCopied] = useState(false);
  const email = 'vaibhav34kashyap@gmail.com';
  const phone = '7505536264';
  return <div className="mx-auto max-w-[1600px] px-6 sm:px-12 lg:px-20">
    <header className="relative flex h-25 items-center justify-between border-b border-[#343b2d]">
      <a href="#" aria-label="Vaibhav Kashyap home" className="flex items-center gap-2 text-xl font-bold tracking-[-1px]">Vaibhav Kashyap<span className="text-3xl text-[#bfd58f]">✳</span></a>
      <nav className="hidden items-center gap-9 text-sm md:flex"><a className="hover:text-[#bfd58f]" href="#work">Work</a><a className="hover:text-[#bfd58f]" href="#about">About</a><a className="hover:text-[#bfd58f]" href="#contact">Contact</a></nav>
      <a href="/Vaibhav_Kashyap_CV_Updated (6).pdf" download className="hidden min-h-11 items-center gap-2 rounded-full border border-[#738363] px-5 text-sm hover:bg-[#252e1e] sm:flex">Resume <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.5" aria-hidden="true"><path d="M12 3v13m0 0-4-4m4 4 4-4M3 19h18" /></svg></a>
      <button className="min-h-11 px-3 sm:hidden" onClick={() => setMenu(!menu)} aria-expanded={menu} aria-label="Toggle navigation">{menu ? 'Close −' : 'Menu +'}</button>
      {menu && <nav className="absolute left-0 right-0 top-24 z-20 grid border border-[#343b2d] bg-[#1d2318] p-4 shadow-lg">
        {['Work', 'About', 'Contact'].map(x => <a onClick={() => setMenu(false)} className="py-3 hover:text-[#bfd58f]" href={`#${x.toLowerCase()}`} key={x}>{x}</a>)}
        <a href="/Vaibhav_Kashyap_CV_Updated (6).pdf" download className="py-3 text-[#bfd58f] flex items-center gap-2">Download Resume <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.5" aria-hidden="true"><path d="M12 3v13m0 0-4-4m4 4 4-4M3 19h18" /></svg></a>
      </nav>}
    </header>
    <main>
      <section className="relative pb-16 pt-16 sm:pb-21 sm:pt-20">
        <div className="mb-7 flex items-center gap-2.5 text-sm"><span className="size-2 rounded-full bg-[#bfd58f]" />Available for new projects</div>
        <div className="flex items-center justify-between gap-5">
          <h1 className="text-[clamp(44px,6.5vw,88px)] font-medium leading-[1.08] tracking-[-.065em]">Thoughtful design.<br />Meaningful <span className="font-serif italic text-[#bfd58f]">experiences.</span></h1>
          <div className="relative hidden lg:block shrink-0">
            {/* Floating tool icons around profile */}
            {[
              { icon: 'figma', top: '-10%', left: '-18%', cls: 'float-1' },
              { icon: 'react', top: '5%', right: '-18%', cls: 'float-2' },
              { icon: 'html5', bottom: '10%', left: '-16%', cls: 'float-3' },
              { icon: 'css3', bottom: '-8%', left: '20%', cls: 'float-4' },
              { icon: 'js', top: '-8%', right: '15%', cls: 'float-5' },
              { icon: 'tailwind', bottom: '5%', right: '-16%', cls: 'float-6' },
            ].map(({ icon, cls, ...pos }) => (
              <span key={icon} style={{ position: 'absolute', ...pos }} className={`flex size-11 items-center justify-center rounded-full shadow-lg ${cls}`}>
                <ToolIcon name={icon} />
              </span>
            ))}
            <img src="/profile.jpg" alt="Vaibhav Kashyap" className="size-80 rounded-full object-cover object-top ring-2 ring-[#bfd58f]" />
          </div>
        </div>
        <div className="mt-8 flex flex-col justify-between gap-8 sm:flex-row sm:items-end"><p className="max-w-md text-base leading-7 text-[#b6bdac]">Hi, I'm <span className="font-semibold text-[#f0f2e9] text-xl">Vaibhav Kashyap</span> — a <span className="font-medium text-[#bfd58f]">Web Designer, UI/UX Designer & Frontend Developer</span> with 3 years of experience.<br className="hidden lg:block" /> I turn complex problems into simple, human experiences.</p><a href="#work" className="flex min-h-11 items-center gap-7 self-start border-b border-[#738363] pb-2 text-sm sm:self-auto">Explore my work <span className="text-xl">↓</span></a></div>
      </section>
      <ToolsMarquee />
      <section id="work" className="scroll-mt-6 border-t border-[#343b2d] pt-10">
        <div className="mb-5 flex flex-wrap items-center justify-between gap-6"><h2 className="flex items-start gap-3 text-2xl font-medium tracking-tight">Selected work <span className="mt-1 text-[12px] text-[#b6bdac]">({String(projects.filter(p => filter === 'All work' || p.category === filter).length).padStart(2, '0')})</span></h2><div role="group" aria-label="Filter projects" className="flex flex-wrap gap-1">{['All work', 'Product design', 'Web design', 'Presentation design'].map(item => <button key={item} onClick={() => setFilter(item)} aria-pressed={filter === item} className={`min-h-11 rounded-full px-4 text-sm transition-colors ${filter === item ? 'bg-[#bfd58f] text-[#1c2414]' : 'text-[#b6bdac] hover:bg-[#252e1e]'}`}>{item}</button>)}</div></div>
        <div className="mb-7 flex flex-wrap items-center justify-between gap-3 text-sm text-[#b6bdac]"><p>Projects, dashboard screens & design variants · Upper-half image previews</p><a href={figmaFile} target="_blank" rel="noopener noreferrer" className="flex min-h-11 items-center gap-2 text-[#bfd58f]">View full Figma portfolio <Arrow diagonal /></a></div>
        <div className="grid gap-x-7 gap-y-10 md:grid-cols-2">{projects.filter(p => filter === 'All work' || p.category === filter).map(project => <article key={project.name} className="min-w-0">
          <ProjectImage project={project} onExpand={() => setSelected(project)} />
          <div className="mt-4 flex flex-wrap items-center justify-between gap-3"><h3 className="text-xl font-medium tracking-tight">{project.name}</h3><span className="text-[12px] text-[#b6bdac]">{project.type}</span></div><p className="mt-1 text-sm leading-6 text-[#b6bdac]">{project.description}</p>
          <div className="mt-3 flex flex-wrap items-center gap-x-6"><button onClick={() => setSelected(project)} className="flex min-h-11 items-center gap-2 text-sm text-[#bfd58f]">Expand preview <span aria-hidden="true">⤢</span></button><a href={designUrl(project.kind)} target="_blank" rel="noopener noreferrer" className="flex min-h-11 items-center gap-2 text-sm text-[#bfd58f]">Open in Figma <Arrow diagonal /></a></div>
        </article>)}</div>
        <p className="mt-6 text-sm leading-6 text-[#b6bdac]">Click an image to expand the full Figma design. Full previews require an internet connection and access to the Figma file.</p>
        <div className="mt-10 flex justify-center">
          <button onClick={() => setShowPortfolio(true)} className="flex min-h-12 items-center gap-3 rounded-full border border-[#738363] px-8 text-sm hover:bg-[#252e1e] transition-colors">View more projects <Arrow diagonal /></button>
        </div>
      </section>
      <section id="about" className="mb-16 mt-20 border-y border-[#343b2d] py-12">
        <div className="grid gap-8 md:grid-cols-[1fr_1.4fr]">
          <div>
            <span className="text-sm text-[#b6bdac]">A LITTLE ABOUT ME</span>
            <h2 className="mt-4 text-3xl font-medium leading-tight tracking-tight">Curious by nature.<br /><span className="font-serif italic text-[#bfd58f]">Designer by choice.</span></h2>
            <p className="mt-6 flex items-baseline gap-3"><span className="text-4xl font-medium text-[#bfd58f]">3 years</span><span className="text-sm text-[#b6bdac]">of professional experience</span></p>
            <div className="mt-6 flex flex-wrap gap-3">{['Web Design', 'UI/UX Design', 'Frontend Dev', 'Figma', 'React.js', 'Pixel-perfect'].map(x => <span key={x} className="rounded-full border border-[#46513a] px-4 py-2 text-sm">{x}</span>)}</div>
          </div>
          <div className="space-y-4 text-base leading-8 text-[#b6bdac]">
            <p>I am a passionate <span className="text-[#f0f2e9] font-medium">Web Designer, UI/UX Designer, and Frontend Developer</span> with 3 years of professional experience in creating modern, responsive, and user-friendly web applications and websites.</p>
            <p>I have strong knowledge of <span className="text-[#bfd58f]">HTML5, CSS3, JavaScript, React.js, Bootstrap, and Material UI (MUI)</span>. I also have experience in UI/UX design, wireframing, prototyping, website layouts, responsive design, and creating intuitive user interfaces using Figma.</p>
            <p>I specialize in converting design concepts and Figma layouts into functional, <span className="text-[#f0f2e9] font-medium">pixel-perfect, and responsive websites</span>. I enjoy working on landing pages, dashboards, business websites, e-commerce interfaces, and web applications.</p>
            <p>I am continuously learning new technologies and AI-powered design tools to improve my workflow. My goal is to create visually appealing digital experiences that are both <span className="text-[#bfd58f]">user-friendly and technically efficient.</span></p>
          </div>
        </div>
      </section>
      <section id="contact" className="mb-16 flex flex-col justify-between gap-7 rounded-sm border border-[#343f2b] bg-[#20281b] p-8 sm:flex-row sm:flex-wrap sm:items-center sm:p-12">
        <div className="min-w-0"><p className="mb-4 text-sm text-[#bec9af]">HAVE SOMETHING IN MIND?</p><h2 className="text-4xl font-medium tracking-[-.05em] sm:text-5xl">Let's make it <span className="font-serif italic text-[#bfd58f]">happen.</span></h2>
          <div className="mt-5 flex flex-col items-start text-sm text-[#bec9af]">
            <a href={`mailto:${email}`} className="flex min-h-11 max-w-full items-center gap-3 hover:text-[#bfd58f]"><span className="min-w-0 break-all">{email}</span><Arrow diagonal className="shrink-0" /></a>
            <a href={`tel:+91${phone}`} className="flex min-h-11 items-center gap-3 hover:text-[#bfd58f]"><span>+91 {phone}</span><Arrow diagonal /></a>
            <a href="https://www.linkedin.com/in/vaibhav-k-7489201b5/" target="_blank" rel="noopener noreferrer" aria-label="Vaibhav Kashyap on LinkedIn (opens in a new tab)" className="flex min-h-11 items-center gap-3 hover:text-[#bfd58f]"><span>LinkedIn · Vaibhav Kashyap</span><Arrow diagonal className="shrink-0" /></a>
          </div>
        </div>
        <div><a href={`mailto:${email}`} className="flex min-h-12 items-center justify-center gap-8 rounded-full bg-[#bfd58f] px-6 text-sm text-[#1c2414] hover:bg-[#d1e6a5]">Say hello <Arrow diagonal /></a><button className="mt-2 min-h-11 w-full text-sm text-[#bec9af]" onClick={async () => { try { await navigator.clipboard.writeText(email); setCopied(true); setTimeout(() => setCopied(false), 2500); } catch { setCopied(false); } }}>{copied ? 'Email copied!' : 'or copy email address'}</button></div>
      </section>
    </main>
    <footer className="flex flex-wrap items-center justify-between gap-5 border-t border-[#343b2d] py-7 text-sm text-[#b6bdac]"><span>© {new Date().getFullYear()} Vaibhav Kashyap. Crafted with intention.</span><a href="#work" className="flex min-h-11 items-center gap-2">Back to the good stuff <span>↑</span></a><span>Based in India · Working everywhere</span></footer>
    {showPortfolio && <dialog ref={node => { if (node && !node.open) node.showModal(); }} aria-label="Full Figma portfolio" onCancel={() => setShowPortfolio(false)} onClick={e => { if (e.target === e.currentTarget) setShowPortfolio(false); }} className="fixed inset-0 m-auto max-h-[94dvh] w-[94vw] max-w-6xl overflow-auto rounded-lg border border-[#46513a] bg-[#1d2318] p-4 text-[#f0f2e9] shadow-2xl backdrop:bg-black/80 sm:p-6">
      <div className="mb-4 flex items-center justify-between gap-4"><h2 className="text-xl font-medium">Full Portfolio</h2><button autoFocus onClick={() => setShowPortfolio(false)} aria-label="Close portfolio preview" className="flex size-11 shrink-0 items-center justify-center rounded-full bg-[#303c26] text-2xl text-white">×</button></div>
      <div className="h-[75dvh] min-h-64 overflow-hidden rounded border border-[#46513a]">
        <iframe src={`https://www.figma.com/embed?embed_host=share&url=${encodeURIComponent(figmaPortfolioUrl)}`} title="Full Figma portfolio" className="h-full w-full border-0" loading="lazy" allowFullScreen />
      </div>
      <div className="mt-4 flex justify-end"><a href={figmaPortfolioUrl} target="_blank" rel="noopener noreferrer" className="flex min-h-11 items-center gap-2 text-sm text-[#bfd58f]">Open in Figma <Arrow diagonal /></a></div>
    </dialog>}
    {selected && <dialog ref={node => { if (node && !node.open) node.showModal(); }} aria-label={`${selected.name} project preview`} onCancel={() => setSelected(null)} onClick={e => { if (e.target === e.currentTarget) setSelected(null); }} className="fixed inset-0 m-auto max-h-[94dvh] w-[94vw] max-w-6xl overflow-auto rounded-lg border border-[#46513a] bg-[#1d2318] p-4 text-[#f0f2e9] shadow-2xl backdrop:bg-black/80 sm:p-6">
      <div className="mb-4 flex items-center justify-between gap-4"><h2 className="text-xl font-medium">{selected.name}</h2><button autoFocus onClick={() => setSelected(null)} aria-label="Close project preview" className="flex size-11 shrink-0 items-center justify-center rounded-full bg-[#303c26] text-2xl text-white">×</button></div>
      <div className="h-[65dvh] min-h-64 overflow-hidden rounded border border-[#46513a]"><FigmaPreview nodeId={selected.kind} title={selected.name} interactive /></div>
      <div className="mt-4 flex flex-wrap items-center justify-between gap-3"><p className="text-sm text-[#b6bdac]">{selected.description}</p><a href={designUrl(selected.kind)} target="_blank" rel="noopener noreferrer" className="flex min-h-11 items-center gap-2 text-sm text-[#bfd58f]">Open in Figma <Arrow diagonal /></a></div>
    </dialog>}
  </div>;
}
