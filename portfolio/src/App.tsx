import { useState, type ReactNode } from "react"
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card"
import { Badge } from "@/components/ui/badge"
import { Separator } from "@/components/ui/separator"
import {
  Mail, Github, Linkedin, Phone, ExternalLink, MapPin,
  Trophy, GraduationCap, Award, Briefcase, Eye, Terminal, Fish,
  ShieldCheck, Smartphone, Search, Flag,
} from "lucide-react"

const CONTACT = {
  email: "yashas.bansode2003@gmail.com",
  phoneDisplay: "+91 75066 44771",
  phoneHref: "tel:+917506644771",
  github: "https://github.com/yashas0510",
  linkedin: "https://www.linkedin.com/in/yashas-bansode-70400826b/",
}

const FRUIT_COLORS = ["#E23A3A", "#F2B705", "#2F6FED", "#35A853", "#7B4DFF", "#EF6FA5"]
const TAG_CLASSES = [
  "bg-[#F2B705] text-black",
  "bg-[#2F6FED] text-white",
  "bg-[#35A853] text-white",
  "bg-[#E23A3A] text-white",
  "bg-[#7B4DFF] text-white",
  "bg-[#EF6FA5] text-white",
]

const FRUITS = [
  { label: "Eventus Security", color: "#F2B705", icon: <Briefcase className="w-5 h-5 text-black" />, x: "46%", y: "12%", textDark: true },
  { label: "Deepfake Detector · XAI", color: "#E23A3A", icon: <Eye className="w-5 h-5 text-white" />, x: "27%", y: "26%", textDark: false },
  { label: "CTF Platform", color: "#2F6FED", icon: <Terminal className="w-5 h-5 text-white" />, x: "64%", y: "24%", textDark: false },
  { label: "Phishing Simulator", color: "#35A853", icon: <Fish className="w-5 h-5 text-white" />, x: "74%", y: "42%", textDark: false },
  { label: "VAPT · Nessus · Burp", color: "#7B4DFF", icon: <ShieldCheck className="w-5 h-5 text-white" />, x: "36%", y: "48%", textDark: false },
  { label: "Mobile Security · MobSF", color: "#EF6FA5", icon: <Smartphone className="w-5 h-5 text-white" />, x: "56%", y: "38%", textDark: false },
  { label: "OSINT · Recon", color: "#F08A1D", icon: <Search className="w-5 h-5 text-white" />, x: "18%", y: "44%", textDark: false },
  { label: "CTF Rank 239", color: "#2BA8A0", icon: <Flag className="w-5 h-5 text-white" />, x: "62%", y: "58%", textDark: false },
]

export default function App() {
  const [shaking, setShaking] = useState(false)

  const shakeTree = () => {
    setShaking(true)
    setTimeout(() => setShaking(false), 1600)
  }

  return (
    <main className="min-h-screen px-6 md:px-16 py-10 font-sans text-[#141414]">

      {/* ---------- Hero: Tree Portfolio (ui.debbie inspired, reel colors) ---------- */}
      <section className="max-w-5xl mx-auto">
        {/* mini nav — like the reel */}
        <div className="flex items-center justify-between text-sm">
          <span className="font-bold text-lg" style={{ fontFamily: "'Playfair Display', serif" }}>yashas<span className="text-[#E23A3A]">×</span></span>
          <nav className="hidden md:flex items-center gap-6 text-[#141414]/80">
            <a href="#experience" className="hover:underline">Work</a>
            <a href="#skills" className="hover:underline">About</a>
            <a href="#projects" className="hover:underline">Projects</a>
            <a href="#achievements" className="hover:underline">Playground</a>
            <a href="#contact" className="hover:underline">Contact</a>
          </nav>
          <a href="#contact" className="rounded-full bg-[#141414] text-[#FAF5EC] font-semibold text-xs md:text-sm px-4 py-2 hover:opacity-85 transition">
            Say hello →
          </a>
        </div>

        {/* tree */}
        <div className={`relative max-w-2xl mx-auto h-[330px] md:h-[380px] mt-2 ${shaking ? "tree-shake" : ""}`}>
          <svg viewBox="0 0 500 360" className="absolute inset-0 w-full h-full" fill="none" aria-hidden="true">
            <g stroke="#141414" strokeLinecap="round">
              <path d="M250 352 C245 285 248 225 255 165" strokeWidth="10" />
              <path d="M255 172 C255 120 250 80 245 32" strokeWidth="7" />
              <path d="M252 182 C220 150 182 130 142 114" strokeWidth="6" />
              <path d="M258 178 C296 148 338 128 378 112" strokeWidth="6" />
              <path d="M250 212 C210 192 172 178 126 172" strokeWidth="5" />
              <path d="M256 208 C302 188 342 174 388 168" strokeWidth="5" />
              <path d="M248 232 C216 218 186 208 154 202" strokeWidth="4" />
              <path d="M258 238 C292 222 322 212 352 206" strokeWidth="4" />
              <path d="M248 112 C226 92 206 76 182 66" strokeWidth="4" />
              <path d="M250 102 C276 82 302 66 328 56" strokeWidth="4" />
              <path d="M108 352 H392" strokeWidth="3" />
            </g>
          </svg>

          {FRUITS.map((fruit, i) => (
            <a
              key={fruit.label}
              href="#projects"
              title={fruit.label}
              className="group absolute flex items-center justify-center w-11 h-11 md:w-14 md:h-14 rounded-full border-2 border-[#141414] shadow-[3px_3px_0px_rgba(20,20,20,0.9)]"
              style={{
                left: fruit.x,
                top: fruit.y,
                backgroundColor: fruit.color,
                transform: shaking ? `translateY(${70 + i * 6}px) rotate(${i % 2 === 0 ? 24 : -24}deg)` : "translateY(0)",
                transition: `transform 900ms cubic-bezier(.34,1.56,.64,1) ${i * 70}ms`,
              }}
            >
              {fruit.icon}
              <span className="absolute -bottom-7 left-1/2 -translate-x-1/2 hidden group-hover:block whitespace-nowrap bg-[#141414] text-[#FAF5EC] text-[10px] font-semibold px-2 py-0.5 rounded-full z-10">
                {fruit.label}
              </span>
            </a>
          ))}
        </div>

        {/* confetti ground strip — multicolor doodle dots like the reel */}
        <div className="flex flex-wrap justify-center gap-1.5 max-w-xl mx-auto -mt-1 px-4" aria-hidden="true">
          {Array.from({ length: 56 }).map((_, i) => (
            <span
              key={i}
              className={i % 4 === 0 ? "rotate-45" : "rounded-full"}
              style={{
                width: i % 3 === 0 ? 9 : 7,
                height: i % 3 === 0 ? 9 : 7,
                backgroundColor: FRUIT_COLORS[i % FRUIT_COLORS.length],
                display: "inline-block",
              }}
            />
          ))}
        </div>

        <div className="text-center mt-7">
          <span className="inline-block rounded-full bg-[#F2B705] border border-[#141414] px-3 py-1 text-[11px] font-bold uppercase tracking-wide">
            Cybersecurity Analyst · Open to opportunities
          </span>
          <h1 className="mt-4 text-3xl md:text-4xl font-bold">Hi, I&apos;m Yashas Bansode.</h1>
          <p className="mt-2 text-2xl md:text-3xl font-semibold" style={{ fontFamily: "'Playfair Display', serif" }}>
            I secure experiences that{" "}
            <em className="bg-gradient-to-r from-[#E23A3A] via-[#F2B705] to-[#2F6FED] bg-clip-text text-transparent">grow</em>{" "}
            on people.
          </p>
          <p className="mt-3 max-w-xl mx-auto text-sm leading-relaxed text-[#3d3830]">
            I turn recon, scanning and a healthy pile of findings into systems that feel safe to use.
            Every fruit on this tree is a project or a role. Give it a shake and see what falls out.
          </p>

          <div className="mt-6 flex flex-wrap justify-center gap-3">
            <button
              onClick={shakeTree}
              className="rounded-full border-2 border-[#141414] bg-white px-5 py-2.5 font-semibold hover:bg-[#141414] hover:text-[#FAF5EC] transition"
            >
              Shake the tree
            </button>
            <a href={CONTACT.linkedin} target="_blank" rel="noopener noreferrer"
              className="inline-flex items-center gap-2 rounded-full bg-[#141414] text-[#FAF5EC] px-5 py-2.5 font-semibold hover:opacity-85 transition">
              <Linkedin className="w-4 h-4" /> LinkedIn
            </a>
            <a href={CONTACT.github} target="_blank" rel="noopener noreferrer"
              className="inline-flex items-center gap-2 rounded-full border-2 border-[#141414] px-5 py-2.5 font-semibold hover:bg-[#141414] hover:text-[#FAF5EC] transition">
              <Github className="w-4 h-4" /> GitHub
            </a>
          </div>

          <p className="mt-6 text-xs font-semibold uppercase tracking-wider text-[#141414]/60">
            50+ assessments &nbsp;·&nbsp; 0xfun CTF Rank 239/1300+ &nbsp;·&nbsp; AI-RTA Certified (CWL) &nbsp;·&nbsp; BTech CGPA 8.4/10
          </p>
        </div>
      </section>

      <Separator className="my-14 max-w-5xl mx-auto bg-[#141414]/30" />

      {/* ---------- Work Experience ---------- */}
      <section id="experience" className="max-w-5xl mx-auto scroll-mt-8">
        <p className="text-xs font-bold uppercase tracking-[0.25em] text-[#E23A3A]">Work</p>
        <h2 className="text-3xl md:text-4xl font-bold mt-2 mb-8">Work Experience</h2>

        <div className="space-y-8">
          <Experience
            role="Associate Security Consultant"
            org="Eventus Security · Vashi"
            period="Apr 2026 – Present"
            points={[
              "Conducted 50+ vulnerability assessments across web, mobile, and application environments using Nessus, Nmap, Burp Suite, Kali Linux, MobSF, Mobexler, Snyk, and SonarQube.",
              "Performed static and dynamic security analysis with JADX to surface application-level risks and misconfigurations.",
              "Supported vulnerability validation, risk documentation, remediation tracking, and security reporting — helping teams identify and mitigate application security risks.",
            ]}
          />
          <Experience
            role="Cybersecurity Intern"
            org="Cyber Secured India · Thane"
            period="Dec 2025 – Apr 2026"
            points={[
              "Conducted 50+ security assessments and supported digital forensic analysis with Burp Suite, Wireshark, and Kali Linux.",
              "Assisted incident-response work through evidence analysis and vulnerability identification.",
              "Performed password recovery and encryption analysis using Hashcat, strengthening understanding of cryptographic weaknesses.",
            ]}
          />
        </div>
      </section>

      <Separator className="my-14 max-w-5xl mx-auto bg-[#141414]/30" />

      {/* ---------- Skills ---------- */}
      <section id="skills" className="max-w-5xl mx-auto scroll-mt-8">
        <p className="text-xs font-bold uppercase tracking-[0.25em] text-[#2F6FED]">Toolkit</p>
        <h2 className="text-3xl md:text-4xl font-bold mt-2 mb-8">Technical Skills</h2>

        <div className="grid gap-6 md:grid-cols-3">
          <SkillCard
            title="Security Testing & Assessment"
            skills={["Nessus", "Nmap", "Burp Suite", "Acunetix", "Metasploit", "Wireshark", "Vulnerability Assessment"]}
          />
          <SkillCard
            title="Mobile & Application Security"
            skills={["MobSF", "Mobexler", "JADX", "Snyk", "SonarQube"]}
          />
          <SkillCard
            title="Platform & Development"
            skills={["Kali Linux", "OSINT", "Python", "React", "TypeScript"]}
          />
        </div>
      </section>

      <Separator className="my-14 max-w-5xl mx-auto bg-[#141414]/30" />

      {/* ---------- Projects ---------- */}
      <section id="projects" className="max-w-5xl mx-auto scroll-mt-8">
        <p className="text-xs font-bold uppercase tracking-[0.25em] text-[#35A853]">Builds</p>
        <h2 className="text-3xl md:text-4xl font-bold mt-2 mb-8">Projects</h2>

        <div className="grid gap-8 md:grid-cols-3">
          <Project
            title="AI-Powered Deepfake Detection System"
            link="https://github.com/yashas0510/Major-Project"
            description="AI-based deepfake detection using Explainable AI (XAI) — identifies manipulated media and gives interpretable, plain-English reasons for every prediction."
            tags={["Explainable AI", "Flask", "Computer Vision"]}
          />
          <Project
            title="Phishing Site Simulator"
            link="https://github.com/yashas0510/Phishing-Quiz"
            description="A phishing simulation site built to demonstrate how phishing pages work and how users can learn to spot them — built with HTML, CSS, JavaScript, and Flask."
            tags={["HTML", "CSS", "JavaScript", "Flask"]}
          />
          <Project
            title="CTF Platform"
            link="https://github.com/yashas0510/CTF1"
            description="A React-based CTF platform simulating XSS, SQL Injection, and LFI vulnerabilities so students can practice exploiting them in a safe lab."
            tags={["React", "TypeScript", "Web Security"]}
          />
        </div>
      </section>

      <Separator className="my-14 max-w-5xl mx-auto bg-[#141414]/30" />

      {/* ---------- Achievements + Education ---------- */}
      <section id="achievements" className="max-w-5xl mx-auto grid gap-8 md:grid-cols-2 scroll-mt-8">
        <div>
          <p className="text-xs font-bold uppercase tracking-[0.25em] text-[#F08A1D]">Highlights</p>
          <h2 className="text-3xl font-bold mt-2 mb-8 flex items-center gap-3">
            <Trophy className="w-7 h-7" /> Achievements
          </h2>
          <div className="space-y-5">
            <Card className="bg-[#141414] border-[#141414] text-[#FAF5EC] shadow-[6px_6px_0px_rgba(20,20,20,0.4)]">
              <CardContent>
                <p className="font-semibold">0xfun CTF — Global Rank 239 / 1300+ teams</p>
                <p className="text-sm mt-1 opacity-85">
                  As part of Team ERROR404 — solved web exploitation, OSINT, and privilege-escalation challenges.
                </p>
              </CardContent>
            </Card>
            <Card className="bg-white border-2 border-[#141414] text-[#141414] shadow-[6px_6px_0px_#141414]">
              <CardContent>
                <p className="font-semibold">OverTheWire — Bandit Track</p>
                <p className="text-sm mt-1 text-[#3d3830]">
                  Completed the full Bandit track, demonstrating practical Linux command-line, networking, and Git skills.
                </p>
              </CardContent>
            </Card>
            <Card className="bg-white border-2 border-[#141414] text-[#141414] shadow-[6px_6px_0px_#141414]">
              <CardContent>
                <p className="font-semibold flex items-center gap-2">
                  <Award className="w-5 h-5 text-[#7B4DFF]" />
                  AI-RTA Certificate — CWL
                </p>
                <p className="text-sm mt-1 text-[#3d3830]">
                  Successfully completed the AI Red Team Analyst (AI-RTA) certification from
                  Cyberwarfare Labs (CWL) — covering LLM security, prompt injection, AI agents,
                  RAG &amp; MCP security, and AI pentesting. Issued 12/7/2026.
                </p>
                <Badge className="mt-3 bg-[#7B4DFF] text-white border-[#141414] border px-3 py-1 font-bold">
                  Certified
                </Badge>
                <div>
                  <a
                    href="https://labs.cyberwarfare.live/credential/achievement/6b167974b39f1c4013a94ef3"
                    target="_blank"
                    rel="noopener noreferrer"
                    className="inline-flex items-center gap-1.5 mt-3 rounded-full border-2 border-[#141414] bg-[#FAF5EC] px-4 py-1.5 text-sm font-semibold hover:bg-[#7B4DFF] hover:text-white transition"
                  >
                    View certificate <ExternalLink className="w-3.5 h-3.5" />
                  </a>
                </div>
              </CardContent>
            </Card>
          </div>
        </div>

        <div>
          <p className="text-xs font-bold uppercase tracking-[0.25em] text-[#7B4DFF]">Education</p>
          <h2 className="text-3xl font-bold mt-2 mb-8 flex items-center gap-3">
            <GraduationCap className="w-7 h-7" /> Education
          </h2>
          <Card className="bg-white border-2 border-[#141414] text-[#141414] shadow-[6px_6px_0px_#141414]">
            <CardContent>
              <p className="font-semibold">BTech — Computer Engineering (Cyber-Security)</p>
              <p className="text-sm mt-1 text-[#3d3830]">Pillai College of Engineering</p>
              <Badge className="mt-3 bg-[#F2B705] text-black border-[#141414] border px-3 py-1 font-bold">
                CGPA 8.4 / 10
              </Badge>
            </CardContent>
          </Card>
        </div>
      </section>

      <Separator className="my-14 max-w-5xl mx-auto bg-[#141414]/30" />

      {/* ---------- Contact ---------- */}
      <section id="contact" className="max-w-5xl mx-auto scroll-mt-8">
        <p className="text-xs font-bold uppercase tracking-[0.25em] text-[#EF6FA5]">Get in touch</p>
        <h2 className="text-3xl md:text-4xl font-bold mt-2 mb-8">Say hello</h2>

        <div className="grid sm:grid-cols-2 gap-6">
          <ContactItem icon={<Mail className="w-5 h-5" />} href={`mailto:${CONTACT.email}`} text={CONTACT.email} />
          <ContactItem icon={<Phone className="w-5 h-5" />} href={CONTACT.phoneHref} text={CONTACT.phoneDisplay} />
          <ContactItem icon={<Github className="w-5 h-5" />} href={CONTACT.github} text="github.com/yashas0510" />
          <ContactItem icon={<Linkedin className="w-5 h-5" />} href={CONTACT.linkedin} text="linkedin.com/in/yashas-bansode" />
        </div>
      </section>

      <Separator className="my-14 max-w-5xl mx-auto bg-[#141414]/30" />

      <footer className="max-w-5xl mx-auto text-sm text-[#5c554b] flex items-center gap-2">
        <MapPin className="w-4 h-4" />
        Mumbai, India · Cybersecurity Analyst · grown with care
      </footer>
    </main>
  )
}

/* ---------- Components ---------- */

function Project({ title, link, description, tags }: { title: string; link: string; description: string; tags: string[] }) {
  return (
    <Card className="bg-white border-2 border-[#141414] shadow-[8px_8px_0px_#141414] cta-hover h-full">
      <CardHeader>
        <CardTitle className="flex items-start gap-2 text-lg leading-snug">
          <a href={link} target="_blank" rel="noopener noreferrer" className="flex gap-1.5 hover:underline">
            {title}
            <ExternalLink className="w-4 h-4 shrink-0 mt-1" />
          </a>
        </CardTitle>
      </CardHeader>
      <CardContent>
        <p className="text-[#3d3830] mb-4 text-sm leading-relaxed">{description}</p>
        <div className="flex flex-wrap gap-2">
          {tags.map((t, i) => (
            <Badge key={t} className={`${TAG_CLASSES[i % TAG_CLASSES.length]} border border-[#141414] font-semibold`}>{t}</Badge>
          ))}
        </div>
      </CardContent>
    </Card>
  )
}

function Experience({ role, org, period, points }: { role: string; org: string; period: string; points: string[] }) {
  return (
    <Card className="bg-white border-2 border-[#141414] shadow-[8px_8px_0px_#141414]">
      <CardHeader>
        <div className="flex flex-wrap items-baseline justify-between gap-2">
          <CardTitle className="text-xl">{role}</CardTitle>
          <Badge className="bg-[#141414] text-[#FAF5EC] border-transparent px-3 py-1">{period}</Badge>
        </div>
        <p className="text-sm font-medium text-[#5c554b]">{org}</p>
      </CardHeader>
      <CardContent>
        <ul className="list-disc pl-5 space-y-2 text-[#3d3830] text-sm leading-relaxed">
          {points.map((p) => <li key={p}>{p}</li>)}
        </ul>
      </CardContent>
    </Card>
  )
}

function SkillCard({ title, skills }: { title: string; skills: string[] }) {
  return (
    <Card className="bg-white border-2 border-[#141414] shadow-[6px_6px_0px_#141414] h-full">
      <CardHeader>
        <CardTitle>{title}</CardTitle>
      </CardHeader>
      <CardContent>
        <div className="flex flex-wrap gap-2">
          {skills.map((s, i) => (
            <Badge key={s} variant="outline" className="border-[#141414] text-[#141414] bg-[#FAF5EC] px-3 py-1 font-medium">
              <span className="w-2 h-2 rounded-full mr-1.5" style={{ backgroundColor: FRUIT_COLORS[i % FRUIT_COLORS.length] }} />
              {s}
            </Badge>
          ))}
        </div>
      </CardContent>
    </Card>
  )
}

function ContactItem({ icon, href, text }: { icon: ReactNode; href: string; text: string }) {
  return (
    <a
      href={href}
      target="_blank"
      rel="noopener noreferrer"
      className="flex items-center gap-3 rounded-xl border-2 border-[#141414] bg-white px-4 py-3 font-medium shadow-[6px_6px_0px_#141414] hover:-translate-y-1 hover:bg-[#141414] hover:text-[#FAF5EC] transition-all break-all"
    >
      {icon}
      <span>{text}</span>
    </a>
  )
}
