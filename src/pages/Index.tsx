import { useState, type ReactNode } from "react";
import { ArrowRight, ArrowUpRight, Github, Linkedin, Mail, Menu, X } from "lucide-react";
import {
  Dialog,
  DialogContent,
  DialogDescription,
  DialogHeader,
  DialogTitle,
} from "@/components/ui/dialog";
import { projects, type Project } from "@/data/projects";
import {
  links,
  marquee,
  nav,
  serviceTree,
  skills,
  steps,
  whatsappAbout,
  type ServiceBranch,
} from "@/data/site";
import { cn } from "@/lib/utils";

const external = { target: "_blank", rel: "noopener noreferrer" };

const primaryButton =
  "inline-flex items-center justify-center gap-2 rounded-full bg-lime px-7 py-4 font-semibold text-ink transition-transform duration-200 hover:-translate-y-0.5";
const outlineButton =
  "inline-flex items-center justify-center gap-2.5 rounded-full border border-[#3A3A45] px-7 py-4 font-semibold text-paper transition-colors duration-200 hover:border-lime hover:text-lime";
const cardBase = "rounded-card border border-line bg-surface";

const branchTones: Record<ServiceBranch["tone"], { head: string; price: string }> = {
  lime: { head: "bg-lime", price: "text-lime" },
  marigold: { head: "bg-marigold", price: "text-marigold" },
  paper: { head: "bg-paper", price: "text-paper" },
};

const WhatsAppDot = () => (
  <span aria-hidden="true" className="h-5 w-5 shrink-0 rounded-full bg-[#25D366]" />
);

const Tag = ({ children }: { children: ReactNode }) => (
  <li className="rounded-full border border-[#33333D] px-3 py-1.5 font-mono text-xs text-[#C9C5CE]">
    {children}
  </li>
);

const SectionHeading = ({
  children,
  accent,
  note,
}: {
  children: ReactNode;
  accent: string;
  note: string;
}) => (
  <div>
    <h2 className="font-display text-[clamp(2.5rem,5vw,3.75rem)] font-bold leading-none tracking-[-0.035em]">
      {children}{" "}
      <em className="font-serif font-normal text-marigold">{accent}</em>
    </h2>
    <p className="mt-4 font-mono text-sm text-muted-foreground">{`// ${note}`}</p>
  </div>
);

const Phone = ({ src, alt, className }: { src: string; alt: string; className: string }) => (
  <div
    className={cn(
      "absolute aspect-[9/18.5] w-[52%] max-w-[260px] overflow-hidden rounded-[2rem] border-[7px] border-[#2A2A33] bg-ink shadow-[0_40px_80px_rgba(0,0,0,.6)] sm:rounded-[2.5rem]",
      className,
    )}
  >
    <img src={src} alt={alt} className="h-full w-full object-cover object-top" />
  </div>
);

const ProjectActions = ({ project, onOpen }: { project: Project; onOpen: () => void }) => (
  <div className="mt-auto flex flex-wrap gap-3">
    <button
      type="button"
      onClick={onOpen}
      aria-label={`View ${project.title} screens`}
      className={cn(
        project.kind === "client" ? primaryButton : outlineButton,
        "px-5 py-3 text-sm",
      )}
    >
      View screens
    </button>
    {project.demo && (
      <a href={project.demo} {...external} className={cn(outlineButton, "px-5 py-3 text-sm")}>
        {project.demoLabel ?? "Visit site"}
        <ArrowUpRight className="h-4 w-4" />
      </a>
    )}
  </div>
);

const ClientCard = ({
  project,
  flip,
  onOpen,
}: {
  project: Project;
  flip: boolean;
  onOpen: () => void;
}) => (
  <article
    className={cn(
      cardBase,
      "reveal group overflow-hidden transition-colors duration-300 hover:border-lime/60 lg:grid lg:grid-cols-[1.25fr_1fr]",
      flip && "lg:grid-cols-[1fr_1.25fr]",
    )}
  >
    <div className={cn("overflow-hidden", flip && "lg:order-2")}>
      <img
        src={project.image}
        alt={`${project.title} app screens`}
        loading="lazy"
        className="aspect-[8/5] h-full w-full object-cover transition-transform duration-300 group-hover:scale-[1.03]"
      />
    </div>
    <div className="flex flex-col p-6 sm:p-9">
      <p className="font-mono text-xs text-lime">recent client</p>
      <h3 className="mt-2 font-display text-3xl font-bold sm:text-[40px] sm:leading-tight">
        {project.title}
      </h3>
      <p className="mt-4 text-lg font-medium leading-snug">{project.problem}</p>
      <p className="mt-3 leading-relaxed text-muted-foreground">{project.description}</p>
      <ul className="mb-7 mt-5 flex flex-wrap gap-2">
        {project.tech.map((tech) => (
          <Tag key={tech}>{tech}</Tag>
        ))}
      </ul>
      <ProjectActions project={project} onOpen={onOpen} />
    </div>
  </article>
);

const OfficeCard = ({ project, onOpen }: { project: Project; onOpen: () => void }) => (
  <article className={cn(cardBase, "reveal flex flex-col overflow-hidden")}>
    <img
      src={project.image}
      alt={`${project.title} app screens`}
      loading="lazy"
      className="aspect-[2/1] w-full object-cover object-top opacity-80"
    />
    <div className="flex flex-1 flex-col p-6">
      <h4 className="font-display text-xl font-bold">{project.title}</h4>
      <p className="mb-6 mt-2 text-[15px] leading-relaxed text-muted-foreground">
        {project.description}
      </p>
      <ProjectActions project={project} onOpen={onOpen} />
    </div>
  </article>
);

const ServiceTree = () => (
  <div className="mt-12">
    <p className="mx-auto w-fit rounded-2xl border border-lime bg-ink px-6 py-4 text-center font-display text-xl font-bold sm:text-2xl">
      What do you need solved?
    </p>
    <div aria-hidden="true" className="mx-auto h-8 w-0.5 bg-[#3A3A45]" />
    <ul className="tree-branches grid gap-10 lg:grid-cols-3 lg:gap-6">
      {serviceTree.map((branch) => {
        const tone = branchTones[branch.tone];
        return (
          <li key={branch.name} className="relative lg:pt-8">
            <div className={cn("rounded-2xl px-5 py-4 text-ink", tone.head)}>
              <h3 className="font-display text-2xl font-bold leading-tight">{branch.name}</h3>
              <p className="mt-0.5 text-sm">{branch.summary}</p>
            </div>
            <ol className="tree-leaves ml-5">
              {branch.services.map((service) => (
                <li key={service.title} className="relative pl-6 pt-4">
                  <a
                    href={whatsappAbout(service.title)}
                    {...external}
                    className={cn(
                      cardBase,
                      "group block p-5 transition-colors duration-200 hover:border-lime/60",
                    )}
                  >
                    <h4 className="font-display text-lg font-bold leading-tight">
                      {service.title}
                    </h4>
                    <p className="mt-3 leading-snug text-paper">“{service.problem}”</p>
                    <p className="mt-2 text-[15px] leading-snug text-muted-foreground">
                      {service.solution}
                    </p>
                    <p
                      className={cn(
                        "mt-4 flex items-center justify-between gap-3 font-mono text-sm font-semibold",
                        tone.price,
                      )}
                    >
                      {service.price}
                      <ArrowUpRight className="h-4 w-4 shrink-0 transition-transform group-hover:-translate-y-0.5 group-hover:translate-x-0.5" />
                      <span className="sr-only">Ask on WhatsApp</span>
                    </p>
                  </a>
                </li>
              ))}
            </ol>
          </li>
        );
      })}
    </ul>
    <p className="mt-8 text-muted-foreground">
      Each branch runs from the biggest job to the smallest. Prices are starting points, and
      yours depends on the work. Tap any job to ask me about it on WhatsApp.
    </p>
  </div>
);

const clientProjects = projects.filter((project) => project.kind === "client");
const officeProjects = projects.filter((project) => project.kind === "office");

const Index = () => {
  const [isMenuOpen, setIsMenuOpen] = useState(false);
  const [activeProject, setActiveProject] = useState<Project | null>(null);

  return (
    <div className="page-glow relative min-h-screen overflow-x-clip bg-ink text-paper">
      <header className="sticky top-0 z-40 border-b border-transparent bg-ink/85 backdrop-blur-md">
        <div className="shell flex items-center justify-between py-5">
          <a href="#home" className="flex items-center gap-3 font-display text-lg font-bold">
            <span className="grid h-11 w-11 place-items-center rounded-xl bg-lime text-2xl text-ink">
              D
            </span>
            Danies SDM
          </a>

          <nav aria-label="Main" className="hidden gap-9 text-[15px] text-muted-foreground lg:flex">
            {nav.map((item) => (
              <a key={item.href} href={item.href} className="transition-colors hover:text-lime">
                {item.label}
              </a>
            ))}
          </nav>

          <a
            href="#contact"
            className="hidden items-center gap-3 rounded-full border border-line px-5 py-2.5 text-sm transition-colors hover:border-lime lg:flex"
          >
            <span className="h-2 w-2 rounded-full bg-[#3DFF8A] shadow-[0_0_0_5px_rgba(61,255,138,.18)]" />
            Available for work
          </a>

          <button
            type="button"
            className="grid h-11 w-11 place-items-center rounded-xl border border-line lg:hidden"
            aria-label={isMenuOpen ? "Close menu" : "Open menu"}
            aria-expanded={isMenuOpen}
            aria-controls="mobile-menu"
            onClick={() => setIsMenuOpen(!isMenuOpen)}
          >
            {isMenuOpen ? <X className="h-5 w-5" /> : <Menu className="h-5 w-5" />}
          </button>
        </div>

        {isMenuOpen && (
          <nav
            id="mobile-menu"
            aria-label="Mobile"
            className="shell flex flex-col border-t border-line pb-5 pt-3 lg:hidden"
          >
            {nav.map((item) => (
              <a
                key={item.href}
                href={item.href}
                onClick={() => setIsMenuOpen(false)}
                className="py-3 font-display text-xl font-bold hover:text-lime"
              >
                {item.label}
              </a>
            ))}
          </nav>
        )}
      </header>

      <main>
        <section
          id="home"
          className="shell grid items-center gap-14 pb-16 pt-10 lg:grid-cols-[1.45fr_1fr] lg:gap-10 lg:pt-14"
        >
          <div className="animate-fade-in">
            <p className="mb-5 flex flex-wrap items-center gap-x-3 gap-y-1">
              <span lang="ta" className="font-tamil text-xl font-medium text-marigold">
                வணக்கம் 👋
              </span>
              <span className="font-mono text-sm text-muted-foreground">~/chennai $ whoami</span>
            </p>
            <h1 className="font-display text-[clamp(3rem,14vw,7rem)] font-bold leading-[0.94] tracking-[-0.04em] lg:text-[clamp(5rem,8vw,7.25rem)]">
              I build apps
              <br />
              people <span className="font-serif font-normal italic">actually</span>
              <br />
              <span className="text-lime">use.</span>
            </h1>
            <p className="mb-9 mt-8 max-w-xl text-lg leading-relaxed text-[#C9C5CE] sm:text-xl">
              I'm Danies, an app and web developer from Chennai. Tell me the problem, from one bug
              to a whole new business online, and I'll build the fix that solves it.
            </p>
            <div className="flex flex-col gap-3.5 sm:flex-row sm:flex-wrap">
              <a href={links.email} className={primaryButton}>
                Start a project <ArrowRight className="h-5 w-5" />
              </a>
              <a href={links.whatsapp} {...external} className={outlineButton}>
                <WhatsAppDot /> WhatsApp me (Chennai)
              </a>
            </div>
            <a
              href={links.resume}
              {...external}
              className="mt-6 inline-flex items-center gap-1 py-2 font-mono text-sm text-lime hover:underline"
            >
              view resume <ArrowUpRight className="h-4 w-4" />
            </a>
          </div>

          <div className="relative mx-auto h-[430px] w-full max-w-[490px] sm:h-[580px]">
            <div className="absolute inset-y-0 left-[6%] right-0 rounded-[2rem] border border-line bg-gradient-to-br from-[#1C1C25] to-[#121218]" />
            <Phone
              src="/projects/herb-aurora/01.webp"
              alt="Herb Aurora home screen"
              className="left-[10%] top-[6%] -rotate-6"
            />
            <Phone
              src="/projects/kolagalam/01.webp"
              alt="Kolagalam home screen"
              className="right-[1%] top-[11%] rotate-[7deg]"
            />
            <p className="absolute -top-3 right-0 rotate-[8deg] rounded-2xl bg-kanji px-4 py-3 font-display text-sm font-bold text-ink sm:top-5">
              ⭐ Recent clients
            </p>
            <p className="absolute bottom-6 left-0 -rotate-[5deg] rounded-2xl bg-paper px-4 py-3 text-sm font-semibold text-ink sm:bottom-14">
              📍 Based in Chennai, IST
            </p>
          </div>
        </section>

        <div
          aria-hidden="true"
          className="relative overflow-hidden border-y border-line py-5 font-display text-2xl font-bold text-[#5E5B66] sm:text-[34px] sm:leading-tight"
        >
          <div className="marquee flex w-max">
            {[0, 1].map((copy) => (
              <div key={copy} className="flex shrink-0">
                {marquee.map((item) => (
                  <span key={item} className="flex items-center whitespace-nowrap">
                    <span className="mx-6">{item}</span>
                    <span className="mx-2 text-lime">✦</span>
                  </span>
                ))}
              </div>
            ))}
          </div>
        </div>

        <section id="services" className="shell section">
          <SectionHeading accent="problem?" note="start from the problem, not the technology">
            What's the
          </SectionHeading>
          <ol className="mt-9 grid gap-6 sm:grid-cols-3">
            {steps.map((step, index) => (
              <li key={step.title} className="border-t border-line pt-5">
                <p className="font-display text-xl font-bold">
                  <span className="mr-2 text-lime">{index + 1}.</span>
                  {step.title}
                </p>
                <p className="mt-1.5 text-muted-foreground">{step.text}</p>
              </li>
            ))}
          </ol>
          <ServiceTree />
        </section>

        <section id="work" className="shell section">
          <SectionHeading accent="clients" note="real problems, real stores, real screens">
            Recent
          </SectionHeading>
          <div className="mt-9 grid gap-[18px]">
            {clientProjects.map((project, index) => (
              <ClientCard
                key={project.id}
                project={project}
                flip={index % 2 === 1}
                onOpen={() => setActiveProject(project)}
              />
            ))}
          </div>

          <h3 className="mt-16 font-display text-2xl font-bold">From my full-time jobs</h3>
          <p className="mt-2 text-muted-foreground">
            Products I've built as a full-time engineer.
          </p>
          <div className="mt-6 grid gap-[18px] md:grid-cols-2 lg:grid-cols-3">
            {officeProjects.map((project) => (
              <OfficeCard
                key={project.id}
                project={project}
                onOpen={() => setActiveProject(project)}
              />
            ))}
          </div>
        </section>

        <section id="about" className="shell section">
          <SectionHeading accent="me" note="based in Chennai, working worldwide">
            About
          </SectionHeading>
          <div className="mt-9 grid gap-[18px] lg:grid-cols-4">
            <div
              className={cn(
                cardBase,
                "reveal kolam space-y-5 p-7 pb-36 text-lg leading-relaxed text-[#C9C5CE] sm:p-9 sm:pb-36 lg:col-span-3 lg:row-span-2",
              )}
            >
              <p>
                I'm a mobile engineer with 4+ years of experience building iOS and Android apps
                used by 1M+ users. I'm currently a Sr. Software Engineer at{" "}
                <strong className="text-lime">Tech Mahindra</strong>, leading delivery of an NFC
                sensor app, after four years building the ABFRL Super App and brand apps.
              </p>
              <p>
                My expertise spans the entire mobile development lifecycle, from initial concept
                and design to deployment and maintenance. I'm particularly skilled in integrating
                complex APIs, implementing real-time features, and optimizing app performance for
                scale.
              </p>
            </div>
            <div className="contents">
              <div className={cn(cardBase, "reveal p-7")}>
                <p className="font-display text-5xl font-bold tracking-tight text-lime">4+</p>
                <p className="mt-2 text-muted-foreground">years of experience</p>
              </div>
              <div className={cn(cardBase, "reveal p-7")}>
                <p className="font-display text-5xl font-bold tracking-tight text-marigold">10+</p>
                <p className="mt-2 text-muted-foreground">mobile app projects</p>
              </div>
            </div>
          </div>
        </section>

        <section id="skills" className="shell section">
          <SectionHeading accent="with" note="the tools behind the apps">
            What I build
          </SectionHeading>
          <dl className="mt-9 border-t border-line">
            {Object.entries(skills).map(([category, names]) => (
              <div
                key={category}
                className="grid gap-4 border-b border-line py-6 md:grid-cols-[260px_1fr]"
              >
                <dt className="font-display text-xl font-bold">{category}</dt>
                <dd>
                  <ul className="flex flex-wrap gap-2">
                    {names.map((name) => (
                      <Tag key={name}>{name}</Tag>
                    ))}
                  </ul>
                </dd>
              </div>
            ))}
          </dl>
        </section>

        <section id="contact" className="shell section">
          <div className="reveal rounded-[28px] border border-line bg-[#121218] p-7 sm:p-10">
            <div className="flex flex-col justify-between gap-8 lg:flex-row lg:items-center">
              <h2 className="font-display text-[clamp(2.25rem,4vw,2.75rem)] font-bold leading-tight tracking-[-0.025em]">
                Tell me the problem. <span className="text-lime">Let's solve it.</span>
              </h2>
              <div className="flex flex-col gap-3.5 sm:flex-row">
                <a href={links.email} className={primaryButton}>
                  Start a project
                </a>
                <a href={links.whatsapp} {...external} className={outlineButton}>
                  <WhatsAppDot /> WhatsApp
                </a>
              </div>
            </div>
            <ul className="mt-9 flex flex-col gap-x-8 gap-y-1 border-t border-line pt-6 font-mono text-sm text-muted-foreground sm:flex-row sm:flex-wrap">
              <li>
                <a href={links.email} className="inline-flex items-center gap-2 py-2 hover:text-lime">
                  <Mail className="h-4 w-4" /> daniesm.work@gmail.com
                </a>
              </li>
              <li>
                <a
                  href={links.github}
                  {...external}
                  className="inline-flex items-center gap-2 py-2 hover:text-lime"
                >
                  <Github className="h-4 w-4" /> Danies24
                </a>
              </li>
              <li>
                <a
                  href={links.linkedin}
                  {...external}
                  className="inline-flex items-center gap-2 py-2 hover:text-lime"
                >
                  <Linkedin className="h-4 w-4" /> danies-sdm
                </a>
              </li>
            </ul>
          </div>
        </section>
      </main>

      <footer className="shell pb-28 pt-12 text-sm text-muted-foreground lg:pb-12">
        © {new Date().getFullYear()} Danies SDM. Built with React, Vite & Tailwind CSS.
      </footer>

      <a
        href={links.whatsapp}
        {...external}
        className="fixed bottom-5 right-5 z-30 inline-flex items-center gap-2 rounded-full bg-[#25D366] px-5 py-3.5 text-sm font-semibold text-ink shadow-[0_12px_32px_rgba(0,0,0,.5)] lg:hidden"
      >
        WhatsApp me
      </a>

      <Dialog
        open={activeProject !== null}
        onOpenChange={(open) => !open && setActiveProject(null)}
      >
        <DialogContent className="w-[calc(100%-2rem)] max-w-5xl rounded-card border-line bg-surface text-paper sm:rounded-card">
          <DialogHeader>
            <DialogTitle className="font-display text-2xl">{activeProject?.title}</DialogTitle>
            <DialogDescription>Scroll sideways to see each screen.</DialogDescription>
          </DialogHeader>
          <div
            tabIndex={0}
            role="region"
            aria-label={`${activeProject?.title ?? "Project"} screens`}
            className="flex min-w-0 snap-x gap-4 overflow-x-auto pb-4"
          >
            {activeProject?.screens.map((screen) => (
              <figure key={screen.src} className="shrink-0 snap-start">
                <img
                  src={screen.src}
                  alt={`${activeProject.title}: ${screen.label}`}
                  className="h-[60vh] w-auto rounded-xl border border-line"
                />
                <figcaption className="mt-2 text-center font-mono text-xs text-muted-foreground">
                  {screen.label}
                </figcaption>
              </figure>
            ))}
          </div>
        </DialogContent>
      </Dialog>
    </div>
  );
};

export default Index;
