import React from "react";
import { renderToStaticMarkup } from "react-dom/server";
import { readFileSync } from "node:fs";
import {
  Search,
  X,
  ShieldCheck,
  Trash2,
  Moon,
  ExternalLink,
  MessageSquare,
  ChevronLeft,
  ChevronRight,
  Info,
  Maximize2,
  Download,
} from "lucide-react";
import { Button } from "../src/ui/components/ui/button";
import { AboutDialog } from "../src/ui/components/about-dialog";
import { BrandIcon } from "../src/ui/components/brand-icon";
import { ThemeControl } from "../src/ui/components/theme-control";

const { version } = JSON.parse(readFileSync("package.json", "utf8")) as {
  version: string;
};
const gallery = [
  {
    file: "full-gemini-chatsweeper.png",
    caption: "Gemini",
    alt: "ChatSweeper beside a Gemini chat, deleting chats with deleted, protected and skipped rows",
    width: 2560,
    height: 1440,
  },
  {
    file: "full-chatgpt-chatsweeper.png",
    caption: "ChatGPT",
    alt: "ChatSweeper beside a ChatGPT chat, deleting chats with the open chat highlighted",
    width: 2560,
    height: 1440,
  },
  {
    file: "full-chatsweeper-deleted-chats.png",
    caption: "Deleted view",
    alt: "ChatSweeper's Deleted view on ChatGPT, listing crossed-out deleted chats and a Clear list button",
    width: 2560,
    height: 1440,
  },
  {
    file: "panel-chatsweeper-chatgpt.png",
    caption: "Open chat",
    alt: "ChatSweeper panel on ChatGPT with selected, protected and the open chat highlighted by its eye button",
    width: 504,
    height: 1320,
  },
  {
    file: "panel-chatsweeper-gemini.png",
    caption: "Gemini panel",
    alt: "ChatSweeper panel on Gemini with selected, protected and the open chat highlighted",
    width: 504,
    height: 1320,
  },
  {
    file: "settings.png",
    caption: "Settings",
    alt: "ChatSweeper Settings with Confirm before deleting, Open panel on load and Chats per page",
    width: 504,
    height: 1320,
  },
  {
    file: "confirm-del.png",
    caption: "Confirm delete",
    alt: "ChatSweeper asking to confirm before deleting 12 chats on Gemini",
    width: 504,
    height: 1320,
  },
  {
    file: "search-chatgpt.png",
    caption: "Search",
    alt: "Searching chat titles for sun in ChatSweeper on ChatGPT",
    width: 504,
    height: 1320,
  },
  {
    file: "search-gemini.png",
    caption: "Search on Gemini",
    alt: "Searching chat titles for why in ChatSweeper on Gemini",
    width: 504,
    height: 1320,
  },
  {
    file: "show-selected.png",
    caption: "Show selected",
    alt: "ChatSweeper Show dropdown filtering to selected chats",
    width: 504,
    height: 1320,
  },
  {
    file: "show-protected.png",
    caption: "Show protected",
    alt: "ChatSweeper Show dropdown filtering to protected chats",
    width: 504,
    height: 1320,
  },
  {
    file: "show-unprotected.png",
    caption: "Show unprotected",
    alt: "ChatSweeper Show dropdown filtering to unprotected chats on Gemini",
    width: 504,
    height: 1320,
  },
  {
    file: "sortby.png",
    caption: "Sort by",
    alt: "ChatSweeper Sort by dropdown with discovery order and title A–Z and Z–A",
    width: 504,
    height: 1320,
  },
];

function Start() {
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
          <ThemeControl />
          <Button id="about" variant="outline">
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
              <span className="welcome-version">v{version}</span>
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
              {[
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
              ].map(({ site, url, description }) => (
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
                    Open {site}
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
        >
          {gallery.map(({ file, caption, alt, width, height }, index) => (
            <button
              type="button"
              className="carousel-slide"
              key={file}
              data-caption={caption}
              style={{ aspectRatio: `${width} / ${height}` }}
              data-position={
                index === 1
                  ? "current"
                  : index === 0
                    ? "previous"
                    : index === 2
                      ? "next"
                      : "hidden"
              }
              hidden={index > 2}
              aria-label={`${index === 1 ? "Expand" : "Show"} ${caption} screenshot`}
              aria-current={index === 1 ? "true" : undefined}
            >
              <img
                src={`assets/previews/${file}`}
                alt={alt}
                width={width}
                height={height}
                decoding="async"
              />
            </button>
          ))}
        </div>
        <div className="carousel-controls">
          <Button
            id="carousel-previous"
            variant="outline"
            size="icon"
            aria-label="Previous screenshot"
          >
            <ChevronLeft />
          </Button>
          <p id="carousel-caption" aria-live="polite" aria-atomic="true">
            {gallery[1].caption} · 2 of {gallery.length}
          </p>
          <Button
            id="carousel-next"
            variant="outline"
            size="icon"
            aria-label="Next screenshot"
          >
            <ChevronRight />
          </Button>
          <Button id="carousel-expand" variant="outline">
            <Maximize2 />
            Expand
          </Button>
        </div>
      </section>
      <dialog
        id="screenshot-dialog"
        className="screenshot-dialog"
        aria-labelledby="screenshot-title"
      >
        <div className="screenshot-dialog-heading">
          <h2 id="screenshot-title">ChatGPT</h2>
          <Button
            id="screenshot-close"
            variant="outline"
            size="icon"
            aria-label="Close screenshot"
          >
            <X />
          </Button>
        </div>
        <img
          id="screenshot-image"
          src="assets/previews/chatgpt-chatsweeper-deleting.png"
          alt="ChatSweeper showing deleted, deleting and protected chats on ChatGPT"
          width="1920"
          height="1200"
        />
      </dialog>
      <AboutDialog />
    </main>
  );
}
export const startMarkup = renderToStaticMarkup(<Start />);
