import { createFileRoute } from "@tanstack/react-router";
import { motion } from "framer-motion";
import {
  Linkedin, MapPin, Mail, Download, Brain, Database, Sparkles, GraduationCap, Send, FileText,
  CheckCircle2, Zap, Terminal, Award, BadgeCheck, Smartphone,
} from "lucide-react";
import { NeuralBackground } from "@/components/NeuralBackground";
import { AiWelcome } from "@/components/AiWelcome";
import { Typewriter } from "@/components/Typewriter";

import { Button } from "@/components/ui/button";
import { useState, type FormEvent } from "react";
import profileImg from "@/assets/profile.png";

export const Route = createFileRoute("/")({
  head: () => ({
    meta: [
      { title: "Harshitha Makina — AI/ML Engineer & Python Developer Portfolio" },
      { name: "description", content: "AI/ML Engineer and Python Developer specializing in machine learning, generative AI, NLP and backend development." },
      { property: "og:title", content: "Harshitha Makina — AI/ML Portfolio" },
      { property: "og:description", content: "AI/ML and Python portfolio with projects in resume analysis, finance APIs, career guidance and generative AI." },
      { property: "og:type", content: "website" },
      { property: "og:url", content: "/" },
    ],
    links: [{ rel: "canonical", href: "/" }],
  }),
  component: Portfolio,
});

const NAME = "Harshitha Makina";


const skills = {
  Programming: [
    "Python",
    "Java",
    "SQL",
    "JavaScript",
  ],

  "AI & ML": [
    "Machine Learning",
    "Supervised Learning",
    "Deep Learning (Basics)",
    "NLP",
    "Model Evaluation",
    "Generative AI",
    "LLM Basics",
    "Prompt Engineering",
    "RAG",
  ],

  Libraries: [
    "NumPy",
    "Pandas",
    "Scikit-learn",
    "TensorFlow (Basics)",
  ],

  "Backend, Databases & Tools": [
    "FastAPI",
    "Django",
    "Pydantic",
    "Streamlit",
    "SQLAlchemy",
    "PostgreSQL",
    "SQLite",
    "JWT Authentication",
    "HTML",
    "CSS",
    "Git",
    "GitHub",
    "Docker",
    "VS Code",
    "Google Colab",
    "n8n",
    "Android Studio",
  ],
};


const projects: Array<{
  title: string;
  problem: string;
  tech: string[];
  features: string[];
  github?: string;
}> = [
  {
    title: "AI Resume Analyzer",
    problem: "Helps job seekers analyze resumes and compare them against target roles.",
    tech: ["Python", "Streamlit", "spaCy", "pdfplumber", "Groq API"],
    features: ["Resume PDF parsing", "Skill extraction", "ATS scoring", "Resume-job description matching", "AI-generated improvement suggestions"],
    github: "https://github.com/Harshithamakina/ai-resume-analyzer",
  },
  {
    title: "FinTrack API",
    problem: "Provides a backend foundation for secure personal finance applications.",
    tech: ["FastAPI", "SQLAlchemy", "SQLite", "JWT", "Pydantic"],
    features: ["Authentication", "Role-based access control", "Finance API endpoints"],
    github: "https://github.com/Harshithamakina/finance-system",
  },
  {
    title: "Placement Preparation Portal",
    problem: "A web platform that helps students prepare for placements with guided learning and interview practice.",
    tech: ["HTML", "CSS", "JavaScript"],
    features: ["Placement roadmaps", "Quizzes", "AI tutor", "Mock interviews", "Company-based interview practice"],
    github: "https://github.com/Harshithamakina/Placement-preparation-portal",
  },
  {
    title: "VBCUA",
    problem: "Analyzes audio and produces structured scoring reports.",
    tech: ["Whisper", "Sentence-BERT", "NLTK", "Librosa", "Streamlit"],
    features: ["Audio analysis", "Scoring", "PDF reports"],
    github: "https://github.com/Harshithamakina/SmartBridge-Voice_Based_Concept_Understanding_Analyser",
  },
  {
    title: "Book Binge",
    problem: "A responsive bingo-style reading web app designed to promote book discovery and active reading habits.",
    tech: ["HTML", "CSS", "JavaScript"],
    features: ["Responsive web design", "Bingo-style book category layout", "Clean and user-friendly UI"],
    github: "https://github.com/Harshithamakina/BookBinge",
  },
];

const journey: Array<{
  date: string;
  academicStage: string;
  type: "Internship" | "Education";
  role: string;
  organization: string;
  project?: string;
  projectType?: string;
  technologies?: string[];
  description: string;
}> = [
  {
    date: "June–July 2025",
    academicStage: "2nd Year",
    type: "Internship",
    role: "Generative AI with IBM Cloud",
    organization: "SmartBridge Educational Services",
    project: "SDLC-AI",
    projectType: "Team project",
    technologies: ["IBM Granite", "Python", "FastAPI", "Streamlit"],
    description: "A team project completed as part of the IBM Cloud Generative AI internship.",
  },
  {
    date: "May–July 2026",
    academicStage: "3rd Year",
    type: "Internship",
    role: "Google Cloud Generative AI",
    organization: "SmartBridge Educational Services",
    project: "VBCUA",
    technologies: ["Whisper", "Sentence-BERT", "NLTK", "Librosa", "Streamlit"],
    description: "Analyzes audio and produces structured scoring reports.",
  },
  {
    date: "June–July 2026",
    academicStage: "3rd Year",
    type: "Internship",
    role: "AI – Machine Learning Intern",
    organization: "Council for Skills and Competencies (CSC India)",
    technologies: ["Python", "Machine Learning", "Data preprocessing", "Feature engineering", "Model evaluation"],
    description: "Worked on data preprocessing, feature engineering, and model evaluation.",
  },
  {
    date: "2027",
    academicStage: "Final Year",
    type: "Education",
    role: "B.Tech Artificial Intelligence and Machine Learning",
    organization: "PSCMR College of Engineering & Technology",
    description: "Graduation expected May 2027.",
  },
];

const fadeUp = {
  initial: { opacity: 0, y: 24 },
  whileInView: { opacity: 1, y: 0 },
  viewport: { once: true, margin: "-80px" },
  transition: { duration: 0.6, ease: [0.22, 1, 0.36, 1] as const },
};

function Section({
  id, eyebrow, title, children,
}: { id: string; eyebrow: string; title: string; children: React.ReactNode }) {
  return (
    <section id={id} className="relative mx-auto w-full max-w-7xl px-6 py-24 md:py-32">
      <motion.div {...fadeUp} className="mb-12 md:mb-16">
        <div className="mb-3 flex items-center gap-2 font-mono text-xs uppercase tracking-[0.3em] text-[var(--cyan)]">
          <span className="h-px w-8 bg-[var(--cyan)]" /> {eyebrow}
        </div>
        <h2 className="text-4xl font-bold md:text-5xl">{title}</h2>
      </motion.div>
      {children}
    </section>
  );
}

function Nav() {
  const links = [
    ["About", "about"],
    ["Skills", "skills"],
    ["Projects", "projects"],
    ["Experience", "certs"],
    ["Achievements", "achievements"],
    ["Contact", "contact"],
  ];
  return (
    <header className="fixed inset-x-0 top-0 z-50 flex justify-center px-4 pt-4">
      <nav className="glass flex items-center gap-1 rounded-full px-2 py-2 text-sm">
        <a href="#top" className="px-3 py-1.5 font-mono text-xs font-bold tracking-wider text-gradient">
          {"</HM>"}
        </a>
        <span className="mx-1 h-4 w-px bg-white/10" />
        {links.map(([l, h]) => (
          <a key={h} href={`#${h}`} className="hidden rounded-full px-3 py-1.5 text-muted-foreground transition-colors hover:bg-white/5 hover:text-foreground md:inline-block">
            {l}
          </a>
        ))}
      </nav>
    </header>
  );
}

function Portfolio() {
  const [contactForm, setContactForm] = useState({
    name: "",
    email: "",
    subject: "",
    message: "",
  });
  const [contactStatus, setContactStatus] = useState<"idle" | "submitting" | "success" | "error">("idle");
  const [contactErrors, setContactErrors] = useState<Record<string, string>>({});

  const validateContactForm = () => {
    const errors: Record<string, string> = {};
    if (!contactForm.name.trim()) errors.name = "Please enter your name.";
    if (!contactForm.email.trim()) errors.email = "Please enter your email address.";
    else if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(contactForm.email.trim())) {
      errors.email = "Please enter a valid email address.";
    }
    if (!contactForm.subject.trim()) errors.subject = "Please enter a subject.";
    if (!contactForm.message.trim()) errors.message = "Please enter a message.";
    return errors;
  };

  const submitContactForm = async (event: FormEvent<HTMLFormElement>) => {
    event.preventDefault();
    if (contactStatus === "submitting") return;

    const errors = validateContactForm();
    setContactErrors(errors);
    if (Object.keys(errors).length > 0) {
      setContactStatus("idle");
      return;
    }

    setContactStatus("submitting");
    try {
      const response = await fetch("/api/contact", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({
          ...contactForm,
          name: contactForm.name.trim(),
          email: contactForm.email.trim(),
          subject: contactForm.subject.trim(),
          message: contactForm.message.trim(),
          website: "",
        }),
      });
      const result = (await response.json()) as { success?: boolean; message?: string };
      if (!response.ok || !result.success) {
        setContactStatus("error");
        setContactErrors({ form: "Unable to send your message right now. Please try again in a moment." });
        return;
      }

      setContactForm({ name: "", email: "", subject: "", message: "" });
      setContactErrors({});
      setContactStatus("success");
    } catch {
      setContactStatus("error");
      setContactErrors({ form: "Unable to send your message right now. Please try again in a moment." });
    }
  };

  return (
    <div id="top" className="relative min-h-screen text-foreground">
      <NeuralBackground />
      <div className="pointer-events-none fixed inset-0 -z-10 grid-bg opacity-30" />
      <AiWelcome />
      <Nav />


      {/* HERO */}
      <section className="relative mx-auto flex min-h-screen w-full max-w-7xl flex-col-reverse items-center gap-12 px-6 pt-32 pb-20 md:flex-row md:gap-16">
        <div className="flex-1">
          <motion.div initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }} transition={{ duration: 0.6 }}>
            <div className="mb-5 inline-flex items-center gap-2 rounded-full border border-[var(--cyan)]/30 bg-[var(--cyan)]/5 px-3 py-1 font-mono text-xs text-[var(--cyan)]">
              <span className="h-1.5 w-1.5 animate-pulse rounded-full bg-[var(--cyan)]" />
              Available for Internships · 2026
            </div>
            <h1 className="text-5xl font-bold leading-[1.05] tracking-tight md:text-7xl">
              Hello, I'm <span className="text-gradient">{NAME}</span>
            </h1>
            <p className="mt-5 font-mono text-base text-muted-foreground md:text-lg">
              AI/ML Engineering · Python Development
            </p>
            <div className="mt-3 text-lg font-medium md:text-xl">
              <Typewriter
                words={["AI/ML Engineer", "Python Developer", "Generative AI", "Backend Development"]}
                className="text-gradient"
              />
            </div>

            <div className="mt-10 flex flex-wrap gap-3">
              <Button asChild className="rounded-full bg-gradient-to-r from-[var(--cyan)] to-[var(--purple)] text-background hover:opacity-90 glow-cyan">
                <a href="/resume.pdf" download="Harshitha_Makina_Resume.pdf">
                  <Download className="mr-2 h-4 w-4" /> Download Resume
                </a>
              </Button>
              <Button asChild variant="outline" className="rounded-full border-white/15 bg-white/5 hover:bg-white/10">
                <a href="#contact"><Mail className="mr-2 h-4 w-4" /> Contact Me</a>
              </Button>
              <Button asChild variant="ghost" size="icon" className="rounded-full border border-white/10 bg-white/5 hover:bg-white/10">
                <a href="https://www.linkedin.com/in/harshithamakina" target="_blank" rel="noreferrer" aria-label="LinkedIn"><Linkedin className="h-4 w-4" /></a>
              </Button>
            </div>
          </motion.div>
        </div>

        <motion.div
          initial={{ opacity: 0, scale: 0.9 }}
          animate={{ opacity: 1, scale: 1 }}
          transition={{ duration: 0.8 }}
          className="relative"
        >
          <div className="absolute -inset-8 rounded-full bg-gradient-to-tr from-[var(--cyan)]/30 to-[var(--purple)]/30 blur-3xl" />
          <div className="relative h-64 w-64 overflow-hidden rounded-full border border-white/10 p-1 md:h-80 md:w-80">
            <div className="absolute inset-0 animate-spin rounded-full bg-[conic-gradient(from_0deg,transparent,var(--cyan),transparent,var(--purple),transparent)]" style={{ animationDuration: "8s" }} />
            <img
              src={profileImg}
              alt={`${NAME} profile portrait`}
              width={768}
              height={768}
              className="relative h-full w-full rounded-full object-cover"
            />
          </div>
          <div className="absolute -bottom-2 -right-2 glass rounded-2xl px-4 py-2 font-mono text-xs animate-float">
            <span className="text-[var(--cyan)]">●</span> model.status = <span className="text-[var(--purple)]">"online"</span>
          </div>
        </motion.div>
      </section>

      {/* ABOUT */}
      <Section id="about" eyebrow="01 · About" title="The Engineer Behind the Models">
        <div className="grid gap-8 md:grid-cols-3">
          <motion.div {...fadeUp} className="md:col-span-2 glass rounded-2xl p-8">
            <div className="flex flex-col items-center gap-6 sm:flex-row">
              <img
                src={profileImg}
                alt={`${NAME} portrait`}
                width={895}
                height={1120}
                className="aspect-[895/1120] w-40 shrink-0 rounded-xl object-contain"
              />
              <p className="text-lg leading-relaxed text-muted-foreground">
                An AI/ML engineering student focused on building intelligent applications using
                <span className="text-foreground"> Python</span>,
                <span className="text-foreground"> Machine Learning</span>, and
                <span className="text-foreground"> Generative AI</span>.
                I enjoy solving real-world problems through technology and developing practical solutions
                across machine learning, generative AI, NLP and backend development.
              </p>
            </div>
          </motion.div>
          <motion.div {...fadeUp} className="glass rounded-2xl p-6">
            <div className="mb-4 flex items-center gap-2 font-mono text-xs uppercase tracking-widest text-[var(--cyan)]">
              <GraduationCap className="h-4 w-4" /> Education
            </div>
            <div className="relative space-y-6 border-l border-white/10 pl-5">
              {[
                { d: "May 2027", t: "B.Tech in Artificial Intelligence and Machine Learning", s: "PSCMR College of Engineering & Technology" },
                { d: "CGPA", t: "8.30/10", s: "Up to 6th semester" },
              ].map((e, i) => (
                <div key={i} className="relative">
                  <span className="absolute -left-[26px] top-1.5 h-3 w-3 rounded-full bg-gradient-to-br from-[var(--cyan)] to-[var(--purple)] glow-cyan" />
                  <div className="font-mono text-xs text-[var(--cyan)]">{e.d}</div>
                  <div className="font-semibold">{e.t}</div>
                  <div className="text-sm text-muted-foreground">{e.s}</div>
                </div>
              ))}
            </div>
          </motion.div>
        </div>
      </Section>

      {/* SKILLS */}
      <Section id="skills" eyebrow="02 · Skills" title="The Neural Stack">
        <div className="grid gap-6 md:grid-cols-2 lg:grid-cols-4">
          {Object.entries(skills).map(([cat, items], i) => {
            const Icon = [Terminal, Brain, Database, Zap][i];
            return (
              <motion.div
                key={cat}
                {...fadeUp}
                transition={{ duration: 0.6, delay: i * 0.08 }}
                className="glass glass-hover rounded-2xl p-6"
              >
                <div className="mb-5 flex items-center gap-3">
                  <div className="rounded-lg bg-gradient-to-br from-[var(--cyan)]/20 to-[var(--purple)]/20 p-2">
                    <Icon className="h-5 w-5 text-[var(--cyan)]" />
                  </div>
                  <h3 className="font-semibold">{cat}</h3>
                </div>
                <div className="flex flex-wrap gap-2">
                  {items.map((s) => (
                    <span key={s} className="rounded-full border border-white/10 bg-white/5 px-3 py-1 font-mono text-xs text-muted-foreground transition-colors hover:border-[var(--cyan)]/40 hover:text-foreground">
                      {s}
                    </span>
                  ))}
                </div>
              </motion.div>
            );
          })}
        </div>
      </Section>

      {/* PROJECTS */}
      <Section id="projects" eyebrow="03 · Projects" title="Selected Work">
        <div className="grid gap-6 md:grid-cols-2">
          {projects.map((p, i) => {
            const Card = p.github ? motion.a : motion.article;
            const linkProps = p.github
              ? {
                  href: p.github,
                  target: "_blank",
                  rel: "noopener noreferrer",
                  "aria-label": `View ${p.title} on GitHub`,
                }
              : {};

            return (
              <Card
                key={p.title}
                {...fadeUp}
                {...linkProps}
                transition={{ duration: 0.6, delay: (i % 2) * 0.1 }}
                className={`group glass glass-hover relative overflow-hidden rounded-2xl p-7 ${p.github ? "cursor-pointer transition-transform duration-300 hover:-translate-y-1 hover:border-[var(--cyan)]/40" : ""}`}
              >
              <div className="absolute right-0 top-0 h-32 w-32 -translate-y-12 translate-x-12 rounded-full bg-gradient-to-br from-[var(--cyan)]/20 to-[var(--purple)]/20 blur-2xl transition-opacity group-hover:opacity-100" />
              <div className="relative">
                <div className="mb-1 font-mono text-xs text-[var(--cyan)]">/ project_{String(i + 1).padStart(2, "0")}</div>
                <h3 className="text-xl font-bold md:text-2xl">{p.title}</h3>
                <p className="mt-3 text-sm text-muted-foreground">{p.problem}</p>

                <div className="mt-5">
                  <div className="font-mono text-[10px] uppercase tracking-widest text-muted-foreground">Stack</div>
                  <div className="mt-2 flex flex-wrap gap-1.5">
                    {p.tech.map((t) => (
                      <span key={t} className="rounded border border-[var(--purple)]/30 bg-[var(--purple)]/10 px-2 py-0.5 font-mono text-[11px] text-[var(--purple)]">
                        {t}
                      </span>
                    ))}
                  </div>
                </div>

                <ul className="mt-5 space-y-1.5 text-sm">
                  {p.features.map((f) => (
                    <li key={f} className="flex items-start gap-2 text-muted-foreground">
                      <CheckCircle2 className="mt-0.5 h-4 w-4 shrink-0 text-[var(--cyan)]" /> {f}
                    </li>
                  ))}
                </ul>

              </div>
              </Card>
            );
          })}
        </div>
      </Section>

      {/* CAREER TIMELINE */}
      <Section id="certs" eyebrow="06 · Career Timeline" title="Experience & Education">
        <div className="relative space-y-8 before:absolute before:bottom-6 before:left-3 before:top-5 before:w-px before:bg-gradient-to-b before:from-[var(--cyan)]/70 before:via-[var(--purple)]/40 before:to-transparent md:space-y-0 md:before:bottom-8 md:before:left-[calc(28.57%+0.36rem)]">
          {journey.map((entry, i) => (
            <motion.article
              key={`${entry.date}-${entry.role}`}
              {...fadeUp}
              transition={{ duration: 0.55, delay: i * 0.08 }}
              className="relative grid grid-cols-[1.5rem_minmax(0,1fr)] gap-x-4 pb-2 md:grid-cols-[minmax(0,0.8fr)_2.5rem_minmax(0,2fr)] md:gap-x-5 md:py-8"
            >
              <div className="col-start-2 mb-3 md:col-start-1 md:mb-0 md:self-start md:pt-5 md:text-right">
                <div className="font-mono text-lg font-bold text-gradient md:text-2xl">{entry.date}</div>
                <div className="mt-1 inline-flex rounded-full border border-[var(--purple)]/25 bg-[var(--purple)]/10 px-2.5 py-1 font-mono text-[10px] uppercase tracking-[0.16em] text-[var(--purple)]">
                  {entry.academicStage}
                </div>
              </div>

              <div className="col-start-1 row-span-2 row-start-1 flex justify-center pt-6 md:col-start-2 md:row-span-1 md:row-start-1 md:pt-6">
                <span className="relative z-10 h-3 w-3 rounded-full border-2 border-[var(--cyan)] bg-background shadow-[0_0_16px_var(--cyan)] transition-transform duration-300 hover:scale-125" />
              </div>

              <div className="glass glass-hover group col-start-2 row-start-2 rounded-2xl p-5 md:col-start-3 md:row-start-1 md:p-6">
                <div className="mb-3 flex flex-wrap items-center gap-2">
                  <span className="font-mono text-[10px] uppercase tracking-[0.2em] text-[var(--cyan)]">
                    {entry.type}
                  </span>
                  {entry.projectType && (
                    <span className="rounded-full border border-white/10 px-2 py-0.5 font-mono text-[10px] text-muted-foreground">
                      {entry.projectType}
                    </span>
                  )}
                </div>
                <h3 className="text-xl font-semibold leading-snug transition-colors group-hover:text-[var(--cyan)] md:text-2xl">
                  {entry.role}
                </h3>
                <p className="mt-1 text-sm text-muted-foreground">{entry.organization}</p>

                {entry.project && (
                  <div className="mt-5 border-t border-white/10 pt-4">
                    <div className="font-mono text-[10px] uppercase tracking-[0.18em] text-muted-foreground">Project</div>
                    <div className="mt-1 font-semibold text-[var(--purple)]">{entry.project}</div>
                  </div>
                )}

                <p className="mt-4 text-sm leading-relaxed text-muted-foreground">{entry.description}</p>

                {entry.technologies && (
                  <div className="mt-5 flex flex-wrap gap-2">
                    {entry.technologies.map((technology) => (
                      <span
                        key={technology}
                        className="rounded-full border border-[var(--cyan)]/15 bg-[var(--cyan)]/5 px-2.5 py-1 font-mono text-[10px] text-foreground/75"
                      >
                        {technology}
                      </span>
                    ))}
                  </div>
                )}
              </div>
            </motion.article>
          ))}
        </div>
      </Section>

      {/* ACHIEVEMENTS & CERTIFICATIONS */}
      <Section id="achievements" eyebrow="08 · Highlights" title="ACHIEVEMENTS & CERTIFICATIONS">
        <motion.p {...fadeUp} className="mb-8 max-w-3xl text-base leading-relaxed text-muted-foreground md:mb-10 md:text-lg">
          Certifications, milestones and learning experiences that reflect my journey in AI and technology.
        </motion.p>
        <div className="grid gap-5 md:grid-cols-2">
          <motion.article
            {...fadeUp}
            className="glass group relative overflow-hidden rounded-2xl border-[var(--purple)]/35 p-6 transition-transform duration-300 hover:-translate-y-1 hover:shadow-[var(--shadow-glow-purple)] sm:p-8 md:col-span-2"
          >
            <div className="absolute -right-12 -top-16 h-48 w-48 rounded-full bg-[var(--purple)]/15 blur-3xl transition-opacity group-hover:opacity-80" />
            <div className="relative flex flex-col gap-5 sm:flex-row sm:items-start">
              <div className="w-fit rounded-2xl border border-[var(--purple)]/30 bg-[var(--purple)]/10 p-4">
                <Award aria-hidden="true" className="h-7 w-7 text-[var(--purple)]" />
              </div>
              <div className="min-w-0 flex-1">
                <div className="mb-3 inline-flex rounded-full border border-[var(--purple)]/30 bg-[var(--purple)]/10 px-3 py-1 font-mono text-[10px] uppercase tracking-[0.2em] text-[var(--purple)]">
                  Achievement · Smart India Hackathon
                </div>
                <h3 className="text-xl font-bold md:text-2xl">Smart India Hackathon (SIH)</h3>
                <ul className="mt-4 space-y-3 text-sm leading-relaxed text-muted-foreground md:text-base">
                  <li className="flex items-start gap-3">
                    <CheckCircle2 aria-hidden="true" className="mt-0.5 h-4 w-4 shrink-0 text-[var(--cyan)]" />
                    Selected to represent my college at Smart India Hackathon.
                  </li>
                  <li className="flex items-start gap-3">
                    <CheckCircle2 aria-hidden="true" className="mt-0.5 h-4 w-4 shrink-0 text-[var(--cyan)]" />
                    Developed and delivered a working Placement Preparation Platform under competition conditions.
                  </li>
                </ul>
              </div>
            </div>
          </motion.article>

          <motion.article {...fadeUp} transition={{ duration: 0.6, delay: 0.05 }} className="glass glass-hover rounded-2xl p-6 sm:p-7">
            <div className="mb-5 flex items-start justify-between gap-4">
              <div className="rounded-xl bg-gradient-to-br from-[var(--cyan)]/20 to-[var(--purple)]/20 p-3">
                <Brain aria-hidden="true" className="h-5 w-5 text-[var(--cyan)]" />
              </div>
              <span className="rounded-full border border-[var(--cyan)]/20 bg-[var(--cyan)]/5 px-3 py-1 font-mono text-[10px] uppercase tracking-wider text-[var(--cyan)]">
                Certificate
              </span>
            </div>
            <h3 className="text-lg font-bold md:text-xl">Hugging Face Certificate</h3>
            <p className="mt-1 text-sm text-muted-foreground">Hugging Face</p>
            <ul className="mt-4 space-y-2 text-sm text-foreground/85">
              <li>Fundamentals of LLMs</li>
              <li>The LLM Course</li>
            </ul>
            <div className="mt-6 border-t border-white/10 pt-4 font-mono text-xs text-muted-foreground">
              Year <span className="ml-2 font-semibold text-[var(--cyan)]">2026</span>
            </div>
          </motion.article>

          <motion.article {...fadeUp} transition={{ duration: 0.6, delay: 0.1 }} className="glass glass-hover rounded-2xl p-6 sm:p-7">
            <div className="mb-5 flex items-start justify-between gap-4">
              <div className="rounded-xl bg-gradient-to-br from-[var(--cyan)]/20 to-[var(--purple)]/20 p-3">
                <BadgeCheck aria-hidden="true" className="h-5 w-5 text-[var(--cyan)]" />
              </div>
              <span className="rounded-full border border-[var(--cyan)]/20 bg-[var(--cyan)]/5 px-3 py-1 font-mono text-[10px] uppercase tracking-wider text-[var(--cyan)]">
                Certificate & Badge
              </span>
            </div>
            <h3 className="text-lg font-bold md:text-xl">IBM Certificate & Badge</h3>
            <p className="mt-1 text-sm text-muted-foreground">IBM SkillsBuild</p>
            <p className="mt-4 text-sm text-foreground/85">Artificial Intelligence Fundamentals</p>
            <div className="mt-6 border-t border-white/10 pt-4 font-mono text-xs text-muted-foreground">
              Year <span className="ml-2 font-semibold text-[var(--cyan)]">2025</span>
            </div>
          </motion.article>

          <motion.article {...fadeUp} transition={{ duration: 0.6, delay: 0.05 }} className="glass glass-hover rounded-2xl p-6 sm:p-7">
            <div className="mb-5 flex items-start justify-between gap-4">
              <div className="rounded-xl bg-gradient-to-br from-[var(--cyan)]/20 to-[var(--purple)]/20 p-3">
                <Sparkles aria-hidden="true" className="h-5 w-5 text-[var(--cyan)]" />
              </div>
              <span className="rounded-full border border-[var(--purple)]/25 bg-[var(--purple)]/10 px-3 py-1 font-mono text-[10px] uppercase tracking-wider text-[var(--purple)]">
                Workshop
              </span>
            </div>
            <h3 className="text-lg font-bold md:text-xl">Generative AI Workshop</h3>
            <p className="mt-4 text-sm leading-relaxed text-muted-foreground">
              Participated in workshops covering AI-powered 3D modelling tools, prompt engineering and creative AI applications.
            </p>
          </motion.article>

          <motion.article {...fadeUp} transition={{ duration: 0.6, delay: 0.1 }} className="glass glass-hover rounded-2xl p-6 sm:p-7">
            <div className="mb-5 flex items-start justify-between gap-4">
              <div className="rounded-xl bg-gradient-to-br from-[var(--cyan)]/20 to-[var(--purple)]/20 p-3">
                <Smartphone aria-hidden="true" className="h-5 w-5 text-[var(--cyan)]" />
              </div>
              <span className="rounded-full border border-[var(--purple)]/25 bg-[var(--purple)]/10 px-3 py-1 font-mono text-[10px] uppercase tracking-wider text-[var(--purple)]">
                Workshop
              </span>
            </div>
            <h3 className="text-lg font-bold md:text-xl">Android Development Workshop</h3>
            <p className="mt-4 text-sm leading-relaxed text-muted-foreground">
              Learned Android Studio fundamentals, UI development and activity navigation.
            </p>
          </motion.article>
        </div>
      </Section>

      {/* RESUME */}
      <Section id="resume" eyebrow="07 · Resume" title="One PDF. Full Stack of Me.">
        <motion.div {...fadeUp} className="glass relative overflow-hidden rounded-2xl p-10 md:p-14">
          <div className="absolute -right-20 -top-20 h-64 w-64 rounded-full bg-[var(--purple)]/20 blur-3xl" />
          <div className="absolute -left-20 -bottom-20 h-64 w-64 rounded-full bg-[var(--cyan)]/20 blur-3xl" />
          <div className="relative flex flex-col items-start gap-6 md:flex-row md:items-center md:justify-between">
            <div className="flex items-center gap-5">
              <div className="rounded-2xl border border-white/10 bg-white/5 p-5">
                <FileText className="h-8 w-8 text-[var(--cyan)]" />
              </div>
              <div>
                <div className="font-mono text-xs text-[var(--cyan)]">resume_v2026.pdf</div>
                <div className="text-2xl font-bold">{NAME} — CV</div>
                <div className="text-sm text-muted-foreground">Updated · One page · ATS-friendly</div>
              </div>
            </div>
            <Button asChild className="rounded-full bg-gradient-to-r from-[var(--cyan)] to-[var(--purple)] text-background hover:opacity-90 glow-purple">
              <a href="/resume.pdf" download="Harshitha_Makina_Resume.pdf"><Download className="mr-2 h-4 w-4" /> Download PDF</a>
            </Button>
          </div>
        </motion.div>
      </Section>

      {/* CONTACT */}
      <Section id="contact" eyebrow="09 · Contact" title="Let's Build Something Intelligent">
        <div className="grid gap-6 md:grid-cols-5">
          <motion.div {...fadeUp} className="md:col-span-2 space-y-3">
            {[
              { i: Linkedin, l: "linkedin.com/in/harshithamakina", h: "https://www.linkedin.com/in/harshithamakina" },
              { i: MapPin, l: "Andhra Pradesh, India", h: undefined },
            ].map((c) => {
              const Icon = c.i;
              const content = (
                <>
                  <Icon className="h-5 w-5 text-[var(--cyan)]" />
                  <span className="font-mono text-sm">{c.l}</span>
                </>
              );
              return c.h ? (
                <a key={c.l} href={c.h} target="_blank" rel="noreferrer" className="glass glass-hover flex items-center gap-4 rounded-xl p-4">
                  {content}
                </a>
              ) : (
                <div key={c.l} className="glass flex items-center gap-4 rounded-xl p-4">
                  {content}
                </div>
              );
            })}
          </motion.div>
          <motion.form
            {...fadeUp}
            onSubmit={submitContactForm}
            className="glass md:col-span-3 space-y-4 rounded-2xl p-6"
          >
            <div className="grid gap-4 md:grid-cols-2">
              <div>
                <input
                  required
                  name="name"
                  placeholder="Your name"
                  maxLength={100}
                  value={contactForm.name}
                  onChange={(event) => setContactForm((form) => ({ ...form, name: event.target.value }))}
                  disabled={contactStatus === "submitting"}
                  className="w-full rounded-lg border border-white/10 bg-white/5 px-4 py-3 text-sm outline-none transition focus:border-[var(--cyan)]/60"
                />
                {contactErrors.name && <p className="mt-1 text-xs text-red-400">{contactErrors.name}</p>}
              </div>
              <div>
                <input
                  required
                  type="email"
                  name="email"
                  placeholder="Email address"
                  maxLength={254}
                  value={contactForm.email}
                  onChange={(event) => setContactForm((form) => ({ ...form, email: event.target.value }))}
                  disabled={contactStatus === "submitting"}
                  className="w-full rounded-lg border border-white/10 bg-white/5 px-4 py-3 text-sm outline-none transition focus:border-[var(--cyan)]/60"
                />
                {contactErrors.email && <p className="mt-1 text-xs text-red-400">{contactErrors.email}</p>}
              </div>
            </div>
            <div>
              <input
                required
                name="subject"
                placeholder="Subject"
                maxLength={200}
                value={contactForm.subject}
                onChange={(event) => setContactForm((form) => ({ ...form, subject: event.target.value }))}
                disabled={contactStatus === "submitting"}
                className="w-full rounded-lg border border-white/10 bg-white/5 px-4 py-3 text-sm outline-none transition focus:border-[var(--cyan)]/60"
              />
              {contactErrors.subject && <p className="mt-1 text-xs text-red-400">{contactErrors.subject}</p>}
            </div>
            <div>
              <textarea
                required
                name="message"
                rows={5}
                placeholder="Tell me about the role or project..."
                maxLength={5000}
                value={contactForm.message}
                onChange={(event) => setContactForm((form) => ({ ...form, message: event.target.value }))}
                disabled={contactStatus === "submitting"}
                className="w-full rounded-lg border border-white/10 bg-white/5 px-4 py-3 text-sm outline-none transition focus:border-[var(--cyan)]/60"
              />
              {contactErrors.message && <p className="mt-1 text-xs text-red-400">{contactErrors.message}</p>}
            </div>
            <input
              type="text"
              name="website"
              tabIndex={-1}
              autoComplete="off"
              aria-hidden="true"
              className="hidden"
            />
            <Button
              type="submit"
              disabled={contactStatus === "submitting"}
              className="w-full rounded-full bg-gradient-to-r from-[var(--cyan)] to-[var(--purple)] text-background hover:opacity-90 glow-cyan disabled:cursor-not-allowed disabled:opacity-70"
            >
              <Send className="mr-2 h-4 w-4" />
              {contactStatus === "submitting" ? "Transmitting..." : "Transmit Message"}
            </Button>
            {contactStatus === "success" && (
              <p role="status" className="flex items-center justify-center gap-2 text-sm text-[var(--cyan)]">
                <CheckCircle2 className="h-4 w-4" />
                Message transmitted successfully! Thank you for reaching out. I&apos;ll get back to you soon.
              </p>
            )}
            {contactStatus === "error" && (
              <p role="alert" className="text-center text-sm text-red-400">
                {contactErrors.form || "Unable to send your message right now. Please try again in a moment."}
              </p>
            )}
          </motion.form>
        </div>
      </Section>

      <footer className="border-t border-white/5 px-6 py-8 text-center font-mono text-xs text-muted-foreground">
        © 2026 {NAME} · Crafted with React, Tailwind & Framer Motion
      </footer>
    </div>
  );
}
