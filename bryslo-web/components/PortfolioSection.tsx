"use client";

import { useEffect, useRef, useState } from "react";
import Image from "next/image";
import { ChevronDown, ExternalLink, X } from "lucide-react";

interface Project {
  id: string;
  title: string;
  category: string;
  description: string;
  tags: string[];
  image: string;
  gallery: string[];
  liveUrl: string;
}

const PROJECTS: Project[] = [
  {
    id: "technologicky-playground",
    title: "Technologický Playground & Integrace",
    category: "Bonusové funkce",
    description: "Interaktivní testovací web demonstrující pokročilé funkce: Google Mapy, dynamické napojení na Google Sheets, rezervační kalendář, Lightbox fotogalerie a přepínání Dark/Light módu.",
    tags: ["Bonusové funkce"],
    image: "/Bryslo_Playground.png",
    gallery: ["/Bryslo_Playground.png"],
    liveUrl: "https://bryslo-integrations-playground.vercel.app/",
  },
  {
    id: "apex-automation",
    title: "Apex Automation – Robotické systémy",
    category: "Automatizace",
    description: "Futuristická dark-mode one-page prezentace pro dodavatele průmyslových a robotických technologií. Zaměřeno na bleskovou rychlost načtení, moderní vizuál a čistý kód.",
    tags: ["One-Page", "Tech Dark UI", "Živá ukázka"],
    image: "/Apex2.png",
    gallery: ["/Apex2.png"],
    liveUrl: "https://tomileo.github.io/Apex-Automations/",
  },
];

export default function PortfolioSection() {
  const [showAllProjects, setShowAllProjects] = useState(false);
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
      <section id="portfolio" className="relative z-10 py-24 border-t border-[#27272a]/60 bg-[#0c0c0e]">
        <div className="mx-auto max-w-7xl px-6 sm:px-8">
          <div className="text-center max-w-2xl mx-auto">
            <p className="text-xs uppercase tracking-widest text-[#e11d48] font-bold">Portfolio</p>
            <h2 className="mt-3 text-3xl sm:text-4xl font-bold tracking-tight text-white">
              Ukázky mé práce
            </h2>
            <p className="mt-3 text-sm text-[#a1a1aa]">
              Klikněte na projekt pro detailní náhled.
            </p>
          </div>

          <div className="mt-16 flex flex-wrap justify-center gap-8">
            {(showAllProjects ? PROJECTS : PROJECTS.slice(0, 2)).map((project) => (
              <button
                key={project.id}
                type="button"
                onClick={(event) => openModal(project, event.currentTarget)}
                aria-label={`Zobrazit detail projektu ${project.title}`}
                className="group w-full max-w-lg cursor-pointer overflow-hidden rounded-2xl border border-[#27272a] bg-[#121215] text-left transition-all duration-300 hover:-translate-y-1.5 hover:border-[#e11d48]/60 shadow-lg focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#e11d48] focus-visible:ring-offset-2 focus-visible:ring-offset-[#09090b] md:w-[calc(50%-1rem)]"
              >
                <span className="relative block h-64 sm:h-72 w-full overflow-hidden bg-black">
                  <Image
                    src={project.image}
                    alt={`Náhled webu ${project.title}`}
                    fill
                    sizes="(min-width: 768px) 50vw, 100vw"
                    className="object-cover transition-transform duration-500 group-hover:scale-105"
                  />
                  <span className="absolute inset-0 bg-gradient-to-t from-[#121215] via-transparent to-transparent opacity-80" />
                </span>

                <span className="block p-6 sm:p-8">
                  <span className="mb-3 flex flex-wrap gap-2">
                    {project.tags.map((tag) => (
                      <span key={tag} className="rounded-md border border-[#27272a] bg-[#18181b] px-2.5 py-1 text-xs text-[#a1a1aa]">
                        {tag}
                      </span>
                    ))}
                  </span>
                  <span className="block text-xl font-bold text-white transition-colors group-hover:text-[#e11d48]">
                    {project.title}
                  </span>
                  <span className="mt-2 block text-sm text-[#a1a1aa] line-clamp-2">
                    {project.description}
                  </span>
                </span>
              </button>
            ))}
          </div>

          {PROJECTS.length > 2 && (
            <div className="mt-12 text-center">
              <button
                type="button"
                onClick={() => setShowAllProjects(!showAllProjects)}
                className="inline-flex items-center gap-2 rounded-xl border border-[#27272a] bg-[#18181b] px-6 py-3.5 text-sm font-semibold text-white transition-all duration-300 hover:border-[#3f3f46] hover:bg-[#27272a] active:scale-95"
              >
                <span>{showAllProjects ? "Skrýt další ukázky" : "Zobrazit více ukázek"}</span>
                <ChevronDown
                  size={18}
                  className={`transition-transform duration-300 ${showAllProjects ? "rotate-180" : ""}`}
                />
              </button>
            </div>
          )}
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
              <span className="rounded-md bg-[#e11d48]/10 text-[#e11d48] text-xs font-semibold px-2.5 py-1">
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
                <span>Otevřít aktivní web</span>
                <ExternalLink size={16} />
              </a>
            </div>
          </div>
        </div>
      )}
    </>
  );
}
