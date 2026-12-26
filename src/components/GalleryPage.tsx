import React, { useEffect, useRef, useState } from "react";
import { Link } from "react-router-dom";
import "../stylesheets/gallery.css";

const CDN = "https://cdn.prod.website-files.com/6a017aab5e6bd1ba8a0e742e";
type Project = {
  slug: string;
  variant?: string;
  driveId: string;
  name: string;
  width: number;
  height: number;
};

const GALLERY_VIDEOS: ReadonlyArray<{
  id: string;
  width: number;
  height: number;
  variant?: string;
}> = [
  {
    id: "1IuvsSjh7ig_aBuK-cAgvTKjEVwLDAY8T",
    width: 1080,
    height: 1920,
    variant: "w-variant-0ad676cc-9d49-5d4b-30df-dd27f0de633d",
  },
  {
    id: "1tV99oHtb8Az5AO3aH6iPzReUaGbfHlE0",
    width: 1280,
    height: 720,
    variant: "w-variant-4caaf0cc-c190-4663-6652-95a01f6e701d",
  },
  {
    id: "1TD4Jg-K-T2u2cbXkv_hxdkCltJlusCUo",
    width: 1080,
    height: 1920,
    variant: "w-variant-0ad676cc-9d49-5d4b-30df-dd27f0de633d",
  },
  {
    id: "1-96I8HWodwp_1Ij4YGmO3jrYgxNVYA9G",
    width: 1080,
    height: 1920,
    variant: "w-variant-0ad676cc-9d49-5d4b-30df-dd27f0de633d",
  },
  {
    id: "1OG4jzqYISLX2fNGWb2czmeZrZhG9rCzt",
    width: 1080,
    height: 1920,
    variant: "w-variant-0ad676cc-9d49-5d4b-30df-dd27f0de633d",
  },
  {
    id: "1pAYcMWMQCRk70P2Cm0WeIHnCUglwuMS0",
    width: 1080,
    height: 1920,
    variant: "w-variant-0ad676cc-9d49-5d4b-30df-dd27f0de633d",
  },
  {
    id: "1hWyJ4cq2-QfYGJ4OQUHHWeNDKGRVMmBr",
    width: 1080,
    height: 1920,
    variant: "w-variant-0ad676cc-9d49-5d4b-30df-dd27f0de633d",
  },
  {
    id: "1Qh4fOgzLkePJE-y58-IaQZ1H-WTUWfu6",
    width: 1080,
    height: 1920,
    variant: "w-variant-0ad676cc-9d49-5d4b-30df-dd27f0de633d",
  },
  {
    id: "17ieZuoYYtXe48puYS4i96xycwi0jtt_0",
    width: 1080,
    height: 1920,
    variant: "w-variant-0ad676cc-9d49-5d4b-30df-dd27f0de633d",
  },
  {
    id: "17tdqX72flkNaH-YbzW8lnnEMJIB3zfqQ",
    width: 1080,
    height: 1920,
    variant: "w-variant-0ad676cc-9d49-5d4b-30df-dd27f0de633d",
  },
  {
    id: "1ZGIGji_6BUtDP6U6_XYCKZCFxnxLTm3p",
    width: 1080,
    height: 1920,
    variant: "w-variant-0ad676cc-9d49-5d4b-30df-dd27f0de633d",
  },
  {
    id: "1yaU0SRPgBzBn3P1SFW470JnnEyRzk0LN",
    width: 1280,
    height: 720,
    variant: "w-variant-4caaf0cc-c190-4663-6652-95a01f6e701d",
  },
  {
    id: "1zfczpoM5XmB7p8Hp_9MsJFx5vBJ0VoDG",
    width: 1280,
    height: 480,
    variant: "w-variant-2c2717e7-e577-3385-0191-cd4bca0914a0",
  },
  {
    id: "1MW2UcYLIVScUd_T5PwlxPl8dSPw3WMQz",
    width: 1280,
    height: 480,
    variant: "w-variant-2c2717e7-e577-3385-0191-cd4bca0914a0",
  },
  {
    id: "1KOzNQuVeGz5eLyJd57UBvBfWWUP3qcCX",
    width: 1920,
    height: 1080,
    variant: "w-variant-4caaf0cc-c190-4663-6652-95a01f6e701d",
  },
  {
    id: "1eHiBN6VnnMFGTdoI4R-k6_3xa_qYd1yZ",
    width: 1280,
    height: 960,
    variant: "w-variant-49c442d0-a965-d844-8598-9fcd3eb4b747",
  },
];

const PROJECTS: Project[] = GALLERY_VIDEOS.map((item, index) => ({
  slug: `skyp-film-${index + 1}`,
  driveId: item.id,
  name: ``,
  width: item.width,
  height: item.height,
  variant: item.variant,
}));

const CORNER_VARIANTS = [
  "",
  " w-variant-184d5821-e27e-4abc-3885-0c4d5f7ac467",
  " w-variant-63d23aba-50cc-94f6-ccbc-3a304f1f9855",
  " w-variant-dc7e8987-a344-b981-5809-84a480bbcb55",
];

function ArrowIcon() {
  return (
    <svg
      xmlns="http://www.w3.org/2000/svg"
      width="100%"
      viewBox="0 0 20 20"
      fill="none"
      className="u-svg"
    >
      <path
        d="M4.16663 10H15.8333"
        stroke="currentColor"
        strokeWidth="1.5"
        strokeLinecap="round"
        strokeLinejoin="round"
      />
      <path
        d="M10 4.16602L15.8333 9.99935L10 15.8327"
        stroke="currentColor"
        strokeWidth="1.5"
        strokeLinecap="round"
        strokeLinejoin="round"
      />
    </svg>
  );
}

function ProjectItem({ p, onOpen }: { p: Project; onOpen: (slug: string) => void }) {
  const v = p.variant ? ` ${p.variant}` : "";
  const poster = `https://drive.google.com/thumbnail?id=${p.driveId}&sz=w1280`;

  return (
    <div role="listitem" className="projects_item_wrap w-dyn-item">
      <div
        role="button"
        tabIndex={0}
        aria-label={`Watch ${p.name}`}
        onClick={() => onOpen(p.slug)}
        onKeyDown={(e) => {
          if (e.key === "Enter" || e.key === " ") {
            e.preventDefault();
            onOpen(p.slug);
          }
        }}
        className="projects_item"
      >
        <div className={`projects_item_outer${v}`}>
          <div
            className="projects_item_visual_wrap"
            style={{ aspectRatio: `${p.width} / ${p.height}` }}
          >
            <span className="projects_video_placeholder">{p.name}</span>
            <img
              src={poster}
              loading="lazy"
              decoding="async"
              referrerPolicy="no-referrer"
              alt=""
              onError={(e) => {
                e.currentTarget.style.display = "none";
              }}
              className="u-cover"
            />
            <div className="projects_item_visual_gradient" />
            <span className="projects_video_play" aria-hidden="true">
              ▶
            </span>
            <span className="projects_video_caption">{p.name}</span>
          </div>
          <div className="projects_item_corners">
            <div data-stroke="corner" className="g_corner_wrap">
              {CORNER_VARIANTS.map((cv, i) => (
                <div
                  key={i}
                  style={
                    {
                      "--corner-size": "var(--corner--large)",
                    } as React.CSSProperties
                  }
                  className={`g_corner_item${cv}`}
                >
                  <div className={`g_corner_el${cv}`} />
                </div>
              ))}
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}

function ProjectPreviewDialog({
  project,
  onClose,
  onPrev,
  onNext,
}: {
  project: Project | null;
  onClose: () => void;
  onPrev: () => void;
  onNext: () => void;
}) {
  const dialogRef = useRef<HTMLDialogElement>(null);
  const v = project?.variant ? ` ${project.variant}` : "";
  const poster = project
    ? `https://drive.google.com/thumbnail?id=${project.driveId}&sz=w1280`
    : "";

  useEffect(() => {
    const dialog = dialogRef.current;
    if (project && dialog && !dialog.open) dialog.showModal();
    if (!project && dialog?.open) dialog.close();
  }, [project]);

  useEffect(() => {
    if (!project) return;
    const onKeyDown = (e: KeyboardEvent) => {
      if (e.key === "ArrowLeft") {
        e.preventDefault();
        onPrev();
      } else if (e.key === "ArrowRight") {
        e.preventDefault();
        onNext();
      }
    };
    window.addEventListener("keydown", onKeyDown);
    return () => window.removeEventListener("keydown", onKeyDown);
  }, [project, onPrev, onNext]);

  return (
    <dialog
      ref={dialogRef}
      onCancel={(e) => {
        e.preventDefault();
        onClose();
      }}
      onClose={onClose}
      className="project_dialog"
    >
      <div className="project_dialog_inner">
        <div onClick={onClose} className="project_dialog_backdrop" />
        <button
          type="button"
          onClick={(e) => {
            e.stopPropagation();
            onPrev();
          }}
          aria-label="Previous video"
          className="project_dialog_nav_btn is-prev"
        >
          <span className="project_dialog_nav_arrow">
            <ArrowIcon />
          </span>
        </button>
        <div className="project_dialog_content is-fit">
          <button
            type="button"
            onClick={onClose}
            aria-label="Close project preview"
            className="modal_close_btn"
          >
            ×
          </button>
          {project && (
            <div data-modal-scroll="" className="project_dialog_scroll">
              <div className="project_dialog_slot">
                <div className="project_dialog_visuals_wrap">
                  <div className="project_dialog_thumbnail_wrap">
                    <img
                      loading="lazy"
                      decoding="async"
                      referrerPolicy="no-referrer"
                      src={poster}
                      alt=""
                      className="project_dialog_thumbnail_img"
                    />
                  </div>
                  <div className={`project_dialog_video_wrap${v}`}>
                    <iframe
                      key={project.driveId}
                      src={`https://drive.google.com/file/d/${project.driveId}/preview`}
                      // title={project.name}
                      allow="autoplay; fullscreen"
                      allowFullScreen
                      className="project_dialog_video"
                    />
                  </div>
                  <div className="project_dialog_visual_overlay is-top" />
                  <div className="project_dialog_visual_overlay" />
                </div>
                <div className="project_dialog_info_wrap">
                  <div className="project_dialog_info_name u-text-style-display u-text-trim-on u-mix-blend-difference u-margin-bottom-6">
                    {project.name}
                  </div>
                  <div
                    data-button=" "
                    data-trigger="hover focus"
                    data-hover-btn-40="true"
                    className="button_main_wrap"
                  >
                    <div
                      data-button-icon="left"
                      className="button_main_icon_wrap"
                    >
                      <div className="button_main_icon">
                        <ArrowIcon />
                      </div>
                    </div>
                    <div className="button_main_element">
                      {/* <div aria-hidden="true" className="button_main_text">
                        Projec
                      </div> */}
                    </div>
                    <div className="clickable_wrap u-cover-absolute">
                      <Link
                        aria-label=""
                        to="/contact"
                        className="clickable_link w-inline-block"
                      />
                    </div>
                    <div
                      data-button-icon="right"
                      className="button_main_icon_wrap"
                    >
                      <div className="button_main_icon">
                        <ArrowIcon />
                      </div>
                    </div>
                  </div>
                </div>
              </div>
            </div>
          )}
        </div>
        <button
          type="button"
          onClick={(e) => {
            e.stopPropagation();
            onNext();
          }}
          aria-label="Next video"
          className="project_dialog_nav_btn is-next"
        >
          <span className="project_dialog_nav_arrow">
            <ArrowIcon />
          </span>
        </button>
      </div>
    </dialog>
  );
}

type GalleryBand =
  | { kind: "split"; left: Project; center: Project[]; right: Project }
  | { kind: "parallel"; items: [Project, Project, Project] };

const GALLERY_BANDS: GalleryBand[] = [
  {
    kind: "split",
    left: PROJECTS[0],
    center: [PROJECTS[12], PROJECTS[15]],
    right: PROJECTS[2],
  },
  {
    kind: "parallel",
    items: [PROJECTS[3], PROJECTS[4], PROJECTS[5]],
  },
  {
    kind: "split",
    left: PROJECTS[6],
    center: [PROJECTS[11], PROJECTS[13], PROJECTS[14]],
    right: PROJECTS[7],
  },
  {
    kind: "parallel",
    items: [PROJECTS[8], PROJECTS[9], PROJECTS[10]],
  },
];

const DISPLAY_PROJECTS: Project[] = GALLERY_BANDS.flatMap((band) =>
  band.kind === "split" ? [band.left, ...band.center, band.right] : band.items,
);

function GalleryPage() {
  const [activeIndex, setActiveIndex] = useState<number | null>(null);
  const openBySlug = (slug: string) => {
    const idx = DISPLAY_PROJECTS.findIndex((item) => item.slug === slug);
    setActiveIndex(idx >= 0 ? idx : 0);
  };
  const stepPreview = (delta: number) => {
    setActiveIndex((prev) =>
      prev === null
        ? null
        : (prev + delta + DISPLAY_PROJECTS.length) % DISPLAY_PROJECTS.length,
    );
  };

  return (
    <main className="page_main">
      <section className="project_hero_wrap u-section">
        <div className="project_hero_contain u-container">
          <div className="project_hero_bg_wrap">
            <img
              src="/gallery/optimized/Copper-lit%20underground%20crowd%20and%20DJ%20booth.png"
              loading="eager"
              alt="Copper-lit underground crowd and DJ booth."
              className="u-cover"
            />
            <div className="hero_bg_overlay">
              <img
                src={`${CDN}/6a0196a62884cff5bf3ce82a_Rectangle%2013.png`}
                loading="lazy"
                alt="Man in a suit speaking and gesturing with hands in a bright office space."
                sizes="(max-width: 1920px) 100vw, 1920px"
                srcSet={`${CDN}/6a0196a62884cff5bf3ce82a_Rectangle%2013-p-500.avif 500w, ${CDN}/6a0196a62884cff5bf3ce82a_Rectangle%2013-p-800.avif 800w, ${CDN}/6a0196a62884cff5bf3ce82a_Rectangle%2013-p-1080.png 1080w, ${CDN}/6a0196a62884cff5bf3ce82a_Rectangle%2013.png 1440w`}
                className="u-cover"
              />
            </div>
            <div className="hero_bg_texture">
              <img
                src={`${CDN}/6a0196f662a60379cd3fce15_texture.avif`}
                loading="lazy"
                alt="Black and white pixelated abstract pattern with grid and dot texture over a light background."
                sizes="(max-width: 1920px) 100vw, 1920px"
                srcSet={`${CDN}/6a0196f662a60379cd3fce15_texture-p-500.png 500w, ${CDN}/6a0196f662a60379cd3fce15_texture-p-800.png 800w, ${CDN}/6a0196f662a60379cd3fce15_texture-p-1080.png 1080w, ${CDN}/6a0196f662a60379cd3fce15_texture.avif 1440w`}
                className="u-cover"
              />
            </div>
            <div className="hero_bg_blur_wrap">
              <div className="progressive-blur">
                {[1, 2, 3, 4, 5].map((n) => (
                  <div key={n} className={`progressive-blur__layer is--${n}`} />
                ))}
              </div>
            </div>
            <div className="project_hero_bg_gradient" />
          </div>
          <div className="project_hero_layout">
            <div className="project_hero_head_wrap">
              <h1 className="project_hero_heading u-text-style-display u-mix-blend-difference">
                Recent <br />
                work
              </h1>
              <div
                data-number="60"
                className="c-paragraph w-richtext u-rich-text u-color-faded u-secondary-family u-line-height-2 u-letter-spacing-loose-2"
              >
                <p>Some of our favourite recent projects</p>
              </div>
            </div>
          </div>
        </div>
        <div className="hero_overlay">
          <img
            src={`${CDN}/6a326684e20ccff14d1f110b_615341e4ea439979f5325bf20556ac98_texture.avif`}
            loading="eager"
            sizes="(max-width: 2880px) 100vw, 2880px"
            srcSet={`${CDN}/6a326684e20ccff14d1f110b_615341e4ea439979f5325bf20556ac98_texture-p-500.avif 500w, ${CDN}/6a326684e20ccff14d1f110b_615341e4ea439979f5325bf20556ac98_texture-p-800.png 800w, ${CDN}/6a326684e20ccff14d1f110b_615341e4ea439979f5325bf20556ac98_texture-p-1080.avif 1080w, ${CDN}/6a326684e20ccff14d1f110b_615341e4ea439979f5325bf20556ac98_texture-p-1600.avif 1600w, ${CDN}/6a326684e20ccff14d1f110b_615341e4ea439979f5325bf20556ac98_texture.avif 2880w`}
            alt=""
            className="hero_overlay-img"
          />
        </div>
      </section>
      <section className="projects_wrap u-section">
        <div className="u-embed-css w-embed" />
        <div className="projects_contain u-container">
          <div className="projects_layout">
            <div className="projects_list_wrap w-dyn-list">
              <div role="list" className="projects_list w-dyn-items">
                {GALLERY_BANDS.map((band, bandIdx) =>
                  band.kind === "split" ? (
                    <div
                      key={bandIdx}
                      className={
                        bandIdx === 0
                          ? "projects_band is-split is-first"
                          : "projects_band is-split"
                      }
                    >
                      <ProjectItem p={band.left} onOpen={openBySlug} />
                      <div className="projects_band_stack">
                        {band.center.map((p) => (
                          <ProjectItem key={p.slug} p={p} onOpen={openBySlug} />
                        ))}
                      </div>
                      <ProjectItem p={band.right} onOpen={openBySlug} />
                    </div>
                  ) : (
                    <div key={bandIdx} className="projects_band is-parallel">
                      {band.items.map((p) => (
                        <ProjectItem key={p.slug} p={p} onOpen={openBySlug} />
                      ))}
                    </div>
                  ),
                )}
              </div>
            </div>
          </div>
        </div>
        <div className="u-embed-js w-embed w-script" />
      </section>
      <ProjectPreviewDialog
        project={activeIndex === null ? null : DISPLAY_PROJECTS[activeIndex]}
        onClose={() => setActiveIndex(null)}
        onPrev={() => stepPreview(-1)}
        onNext={() => stepPreview(1)}
      />
    </main>
  );
}

export default GalleryPage;
