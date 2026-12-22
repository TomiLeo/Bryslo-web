"use client";

import { useEffect, useRef, useState } from "react";
import Image from "next/image";
import { ArrowUpRight, ExternalLink, X } from "lucide-react";
import { MOTOR_POINT_URL } from "@/lib/demo-sites";

interface Project {
  id: string;
  title: string;
  category: string;
  description: string;
  tags: string[];
  image: string;
  gallery: string[];
  liveUrl: string;
  webLinkLabel?: string;
}

const MOTOR_POINT_ID = "motor-point";

const PROJECTS: Project[] = [
  {
    id: MOTOR_POINT_ID,
    title: "Autoservis Motor Point",
    category: "Ukázkový koncept",
    description: "Řidič si prohlédne dílnu, zjistí orientační cenu opravy a vyzkouší si poptávku termínu.",
    tags: ["Autoservis", "Ukázka poptávky termínu"],
    image: "/motor-point/assets/brzdy.webp",
    gallery: ["/motor-point-nahled.webp"],
    liveUrl: MOTOR_POINT_URL,
    webLinkLabel: "Jít na web",
  },
  {
    id: "technologicky-playground",
    title: "Rezervace, mapy a galerie",
    category: "Ukázka funkcí",
    description: "Zákazník si prohlédne fotky, najde provozovnu na mapě a vybere si termín v kalendáři.",
    tags: ["Ukázka funkcí"],
    image: "/Bryslo_Playground.png",
    gallery: ["/Bryslo_Playground.png"],
    liveUrl: "https://bryslo-integrations-playground.vercel.app/",
  },
  {
    id: "apex-automation",
    title: "Apex Automation",
    category: "Automatizace",
    description: "Zájemce si na jedné stránce projde nabídku robotických systémů a najde kontakt na dodavatele.",
    tags: ["Průmysl", "Jednostránkový web"],
    image: "/Apex2.png",
    gallery: ["/Apex2.png"],
    liveUrl: "https://tomileo.github.io/Apex-Automations/",
  },
];

const cardStyle = "group flex w-full flex-col overflow-hidden rounded-2xl border border-white/10 bg-[#121215] text-left transition-colors hover:border-rose-400/60";
const previewSizes = "(min-width: 1280px) 380px, (min-width: 768px) 31vw, 92vw";

function CardText({ category, title, description, action }: Pick<Project, "category" | "title" | "description"> & { action: string }) {
  return (
    <span className="flex flex-1 flex-col items-start p-5 lg:p-6">
      <span className="text-xs font-medium text-zinc-400">{category}</span>
      <span className="mt-2 text-xl font-bold tracking-tight">{title}</span>
      <span className="mt-3 mb-5 text-sm leading-relaxed text-zinc-300">{description}</span>
      <span className="mt-auto flex items-center gap-1 text-sm font-semibold text-rose-300">
        {action}<ArrowUpRight size={16}/>
      </span>
    </span>
  );
}

export default function PortfolioSection() {
  const [activeModalProject, setActiveModalProject] = useState<Project | null>(null);
  const [selectedGalleryIdx, setSelectedGalleryIdx] = useState(0);
  const modalRef = useRef<HTMLDivElement>(null);
  const closeButtonRef = useRef<HTMLButtonElement>(null);
  const triggerRef = useRef<HTMLButtonElement | null>(null);

  useEffect(() => {
    if (!activeModalProject) return;

    const previousOverflow = document.body.style.overflow;
    document.body.style.overflow = "hidden";
    closeButtonRef.current?.focus();

    const handleKeyDown = (event: KeyboardEvent) => {
      if (event.key === "Escape") {
        setActiveModalProject(null);
        return;
      }

      if (event.key === "Tab" && modalRef.current) {
        const focusableElements = modalRef.current.querySelectorAll<HTMLElement>(
          'a[href], button:not([disabled]), [tabindex]:not([tabindex="-1"])',
        );
        const firstElement = focusableElements[0];
        const lastElement = focusableElements[focusableElements.length - 1];

        if (event.shiftKey && document.activeElement === firstElement) {
          event.preventDefault();
          lastElement?.focus();
        } else if (!event.shiftKey && document.activeElement === lastElement) {
          event.preventDefault();
          firstElement?.focus();
        }
      }
    };

    window.addEventListener("keydown", handleKeyDown);
    return () => {
      document.body.style.overflow = previousOverflow;
      window.removeEventListener("keydown", handleKeyDown);
      triggerRef.current?.focus();
    };
  }, [activeModalProject]);

  const openModal = (project: Project, trigger: HTMLButtonElement) => {
    triggerRef.current = trigger;
    setActiveModalProject(project);
    setSelectedGalleryIdx(0);
  };

  const closeModal = () => setActiveModalProject(null);

  return (
    <>
      <section id="portfolio" className="section bg-zinc-900/40">
        <div className="wrap">
          <p className="eyebrow">Portfolio</p>
          <h2 className="heading">Ukázky mé práce</h2>
          <div className="mt-8 grid gap-6 md:grid-cols-3">
            {PROJECTS.map((project) => (
              <button
                key={project.id}
                type="button"
                onClick={(event) => openModal(project, event.currentTarget)}
                aria-label={`Zobrazit detail projektu ${project.title}`}
                aria-haspopup="dialog"
                className={cardStyle}
              >
                {project.id === MOTOR_POINT_ID ? (
                  <span className="relative isolate flex aspect-video w-full flex-col justify-center overflow-hidden bg-black pl-[6%] text-white [container-type:inline-size]">
                    <Image src={project.image} alt="" fill sizes={previewSizes}
                      className="-z-20 object-cover object-[center_43%] transition-transform duration-500 motion-safe:group-hover:scale-105"/>
                    <span className="absolute inset-0 -z-10 bg-linear-to-r from-black/95 via-black/55 to-black/10"/>
                    <span className="text-[3.4cqw] font-black italic">MOTOR <span className="text-amber-400">POINT</span></span>
                    <span className="mt-[4cqw] text-[9cqw] leading-none font-extrabold tracking-tighter">
                      AUTOSERVIS<br/><span className="text-amber-400">VE ZLÍNĚ.</span>
                    </span>
                  </span>
                ) : (
                  <span className="relative block aspect-video w-full overflow-hidden bg-black">
                    <Image src={project.image} alt="" fill sizes={previewSizes}
                      className="object-cover transition-transform duration-500 motion-safe:group-hover:scale-105" />
                  </span>
                )}
                <CardText category={project.category} title={project.title}
                  description={project.description} action="Zobrazit detail" />
              </button>
            ))}
          </div>
        </div>
      </section>

      {activeModalProject && (
        <div
          onClick={closeModal}
          className="fixed inset-0 z-50 flex items-center justify-center bg-black/85 p-4 sm:p-6 backdrop-blur-sm animate-modal-fade-in"
        >
          <div
            ref={modalRef}
            role="dialog"
            aria-modal="true"
            aria-labelledby="portfolio-modal-title"
            tabIndex={-1}
            onClick={(event) => event.stopPropagation()}
            className="relative w-full max-w-4xl max-h-[calc(100dvh-2rem)] overflow-y-auto rounded-2xl border border-[#27272a] bg-[#121215] shadow-2xl p-4 sm:p-6"
          >
            <button
              ref={closeButtonRef}
              type="button"
              onClick={closeModal}
              aria-label="Zavřít"
              className="absolute top-3 right-3 rounded-xl bg-[#27272a]/50 p-2.5 text-[#a1a1aa] transition-colors hover:bg-[#3f3f46] hover:text-white sm:p-3"
            >
              <X size={26} />
            </button>

            <div className="flex flex-wrap gap-2 mb-2">
              <span className="rounded-md bg-[#e11d48]/10 text-rose-400 text-xs font-semibold px-2.5 py-1">
                {activeModalProject.category}
              </span>
            </div>
            <h2 id="portfolio-modal-title" className="pr-12 text-2xl sm:text-3xl font-bold text-white">
              {activeModalProject.title}
            </h2>
            <p className="mt-2 text-sm sm:text-base text-[#a1a1aa]">{activeModalProject.description}</p>

            <div className="relative mt-4 aspect-[16/9] max-h-[55dvh] w-full overflow-hidden rounded-xl border border-[#27272a] bg-black">
              <Image
                src={activeModalProject.gallery[selectedGalleryIdx]}
                alt={`Náhled webu ${activeModalProject.title}`}
                fill
                sizes="(min-width: 896px) 896px, 100vw"
                className="object-contain"
              />
            </div>

            {activeModalProject.gallery.length > 1 && (
              <div className="mt-4 flex gap-3 overflow-x-auto pb-2">
                {activeModalProject.gallery.map((image, galleryIdx) => (
                  <button
                    key={image}
                    type="button"
                    onClick={() => setSelectedGalleryIdx(galleryIdx)}
                    aria-label={`Zobrazit náhled ${galleryIdx + 1}: ${activeModalProject.title}`}
                    aria-pressed={selectedGalleryIdx === galleryIdx}
                    className={`relative h-16 w-24 shrink-0 rounded-lg overflow-hidden border-2 transition-all ${
                      selectedGalleryIdx === galleryIdx ? "border-[#e11d48] scale-105" : "border-[#27272a] opacity-60 hover:opacity-100"
                    }`}
                  >
                    <Image
                      src={image}
                      alt={`Miniatura webu ${activeModalProject.title}`}
                      fill
                      sizes="96px"
                      className="object-cover"
                    />
                  </button>
                ))}
              </div>
            )}

            <div className="mt-6 pt-6 border-t border-[#27272a] flex flex-col sm:flex-row items-center justify-between gap-4">
              <div className="flex flex-wrap gap-2">
                {activeModalProject.tags.map((tag) => (
                  <span key={tag} className="rounded-md border border-[#27272a] bg-[#18181b] px-2.5 py-1 text-xs text-[#a1a1aa]">
                    {tag}
                  </span>
                ))}
              </div>
              <a
                href={activeModalProject.liveUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center gap-2 rounded-xl bg-[#be123c] px-5 py-2.5 text-sm font-semibold text-white hover:bg-[#9f1239] transition-colors"
              >
                <span>{activeModalProject.webLinkLabel ?? "Prohlédnout živou ukázku"}</span>
                <ExternalLink size={16} />
              </a>
            </div>
          </div>
        </div>
      )}
    </>
  );
}
