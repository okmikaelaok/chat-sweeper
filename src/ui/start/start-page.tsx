import { useRef, useState, type MouseEvent } from "react";
import {
  ChevronLeft,
  ChevronRight,
  Download,
  ExternalLink,
  Info,
  Maximize2,
  MessageSquare,
  Moon,
  Search,
  ShieldCheck,
  Trash2,
  X,
} from "lucide-react";
import { AboutDialog } from "@/components/about-dialog";
import { AnchoredDialog } from "@/components/anchored-dialog";
import { BrandIcon } from "@/components/brand-icon";
import { ThemeControl } from "@/components/theme-control";
import { Button } from "@/components/ui/button";
import type { ThemeStore } from "@/lib/theme-store";
import { gallery } from "./gallery";

const sites = [
  {
    site: "ChatGPT",
    url: "https://chatgpt.com/",
    description: "Make room for your next idea.",
  },
  {
    site: "Gemini",
    url: "https://gemini.google.com/app",
    description: "Give your chat history a fresh start.",
  },
];

function slidePosition(index: number, selected: number) {
  const offset = (index - selected + gallery.length) % gallery.length;
  if (offset === 0) return "current";
  if (offset === 1) return "next";
  if (offset === gallery.length - 1) return "previous";
  return "hidden";
}

function clickedBackdrop(event: MouseEvent<HTMLDialogElement>) {
  if (event.target !== event.currentTarget) return false;
  const bounds = event.currentTarget.getBoundingClientRect();
  return (
    event.clientX < bounds.left ||
    event.clientX > bounds.right ||
    event.clientY < bounds.top ||
    event.clientY > bounds.bottom
  );
}

type StartPageProps = {
  version: string;
  theme: ThemeStore;
};

export function StartPage({ version, theme }: StartPageProps) {
  const [selected, setSelected] = useState(1);
  const [expanded, setExpanded] = useState(false);
  const [aboutOpen, setAboutOpen] = useState(false);
  const aboutRef = useRef<HTMLButtonElement>(null);
  const current = gallery[selected];
  const select = (index: number) =>
    setSelected((index + gallery.length) % gallery.length);

  return (
    <main className="welcome">
      <header className="welcome-top">
        <a
          className="wordmark"
          href="https://github.com/okmikaelaok/chat-sweeper"
          target="_blank"
          rel="noreferrer"
        >
          <BrandIcon />
          ChatSweeper
        </a>
        <ul className="welcome-pills" aria-label="Project and privacy details">
          <li>
            <a
              href="https://github.com/okmikaelaok/chat-sweeper"
              target="_blank"
              rel="noopener noreferrer"
            >
              Open source
              <ExternalLink />
            </a>
          </li>
          <li>
            <a href="LICENSE" target="_blank" rel="noopener noreferrer">
              GPLv3
              <ExternalLink />
            </a>
          </li>
          <li>No private API calls</li>
          <li title="No ChatSweeper account is needed. Sign in to ChatGPT or Gemini as usual.">
            No login required
          </li>
          <li title="No analytics or remote data collection. Protected chat IDs and theme preferences stay in local extension storage.">
            No data collection
          </li>
          <li>Chats remain in ChatGPT and Gemini</li>
        </ul>
        <div className="welcome-tools">
          <ThemeControl store={theme} />
          <Button
            ref={aboutRef}
            id="about"
            variant="outline"
            onClick={() => setAboutOpen(true)}
          >
            <Info />
            About
          </Button>
        </div>
      </header>

      <section className="welcome-body" aria-labelledby="welcome-title">
        <div className="welcome-hero">
          <div className="welcome-intro">
            <img
              className="welcome-icon"
              src="assets/chat-sweeper-icon.png"
              alt="ChatSweeper"
              width="128"
              height="128"
            />
            <p className="welcome-subtitle">Select. Manage. Keep or Sweep.</p>
            <h1 id="welcome-title">Select and manage your chat space.</h1>
            <p className="welcome-description">
              Open a site to search, protect and clear your chats.
            </p>
            <div className="welcome-download">
              <span className="welcome-version">{`v${version}`}</span>
              <a
                className="welcome-download-button"
                href="https://github.com/okmikaelaok/chat-sweeper/releases/latest"
              >
                <Download />
                Download now
              </a>
            </div>
            <p className="welcome-download-note">
              Extract the ZIP, then choose Load unpacked in chrome://extensions.
            </p>
            <div className="site-cards">
              {sites.map(({ site, url, description }) => (
                <a
                  className="site-card"
                  href={url}
                  key={site}
                  aria-label={`Open ${site}`}
                >
                  <div className="site-card-top">
                    <span className="site-card-icon">
                      <MessageSquare />
                    </span>
                    <ExternalLink className="site-card-arrow" />
                  </div>
                  <h2>{site}</h2>
                  <p>{description}</p>
                  <span className="site-card-action">
                    {`Open ${site}`}
                    <ChevronRight />
                  </span>
                </a>
              ))}
            </div>
            <p className="welcome-instruction">
              Once you're there, open the sidebar and click the{" "}
              <strong>ChatSweeper</strong> corner button.
            </p>
            <div className="feature-strip">
              <span>
                <Search />
                Search and filter
              </span>
              <span>
                <ShieldCheck />
                Protect chats
              </span>
              <span>
                <Trash2 />
                Delete selected chats
              </span>
            </div>
          </div>
          <div className="welcome-panel-hero">
            <span className="welcome-panel-badge">
              <Moon />
              Dark Mode
            </span>
            <a
              className="welcome-panel-preview"
              href="assets/previews/panel-hero.png"
              target="_blank"
              rel="noopener noreferrer"
              aria-label="View the ChatSweeper panel full size"
            >
              <img
                src="assets/previews/panel-hero.png"
                alt="ChatSweeper panel deleting chats on ChatGPT, with deleted, deleting and protected rows"
                width="504"
                height="1320"
                decoding="async"
              />
            </a>
          </div>
        </div>
      </section>
      <section
        className="welcome-gallery"
        aria-labelledby="gallery-title"
        aria-roledescription="carousel"
      >
        <h2 id="gallery-title" className="sr-only">
          ChatSweeper in action
        </h2>
        <div
          id="screenshot-carousel"
          className="carousel-stage"
          tabIndex={0}
          aria-label="Screenshots. Use left and right arrow keys to browse."
          onKeyDown={(event) => {
            if (event.key !== "ArrowLeft" && event.key !== "ArrowRight") return;
            event.preventDefault();
            select(selected + (event.key === "ArrowRight" ? 1 : -1));
          }}
        >
          {gallery.map(({ file, caption, alt, width, height }, index) => {
            const position = slidePosition(index, selected);
            return (
              <button
                type="button"
                className="carousel-slide"
                key={file}
                data-caption={caption}
                style={{ aspectRatio: `${width} / ${height}` }}
                data-position={position}
                hidden={position === "hidden"}
                aria-label={`${position === "current" ? "Expand" : "Show"} ${caption} screenshot`}
                aria-current={position === "current" ? "true" : undefined}
                onClick={() =>
                  position === "current" ? setExpanded(true) : select(index)
                }
              >
                <img
                  src={`assets/previews/${file}`}
                  alt={alt}
                  width={width}
                  height={height}
                  decoding="async"
                />
              </button>
            );
          })}
        </div>
        <div className="carousel-controls">
          <Button
            id="carousel-previous"
            variant="outline"
            size="icon"
            aria-label="Previous screenshot"
            onClick={() => select(selected - 1)}
          >
            <ChevronLeft />
          </Button>
          <p id="carousel-caption" aria-live="polite" aria-atomic="true">
            {`${current.caption} · ${selected + 1} of ${gallery.length}`}
          </p>
          <Button
            id="carousel-next"
            variant="outline"
            size="icon"
            aria-label="Next screenshot"
            onClick={() => select(selected + 1)}
          >
            <ChevronRight />
          </Button>
          <Button
            id="carousel-expand"
            variant="outline"
            onClick={() => setExpanded(true)}
          >
            <Maximize2 />
            Expand
          </Button>
        </div>
      </section>
      <AnchoredDialog
        id="screenshot-dialog"
        className="screenshot-dialog"
        aria-labelledby="screenshot-title"
        placement={{ open: expanded, onClose: () => setExpanded(false) }}
        onClick={(event) => {
          if (clickedBackdrop(event)) setExpanded(false);
        }}
      >
        <div className="screenshot-dialog-heading">
          <h2 id="screenshot-title">{current.caption}</h2>
          <Button
            id="screenshot-close"
            variant="outline"
            size="icon"
            aria-label="Close screenshot"
            onClick={() => setExpanded(false)}
          >
            <X />
          </Button>
        </div>
        <img
          id="screenshot-image"
          src={`assets/previews/${current.file}`}
          alt={current.alt}
          width={current.width}
          height={current.height}
        />
      </AnchoredDialog>
      <AboutDialog
        placement={{
          open: aboutOpen,
          anchor: aboutRef,
          onClose: () => setAboutOpen(false),
        }}
      />
    </main>
  );
}
