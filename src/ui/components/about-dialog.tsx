import { Fragment } from "react";
import { ExternalLink, X } from "lucide-react";
import { Button } from "@/components/ui/button";
import {
  AnchoredDialog,
  type DialogPlacement,
} from "@/components/anchored-dialog";
import { BrandIcon } from "@/components/brand-icon";
import { UsageTips } from "@/components/usage-tips";
import { supportedSites } from "@/lib/supported-sites";

export function AboutDialog({ placement }: { placement: DialogPlacement }) {
  return (
    <AnchoredDialog
      id="about-dialog"
      aria-labelledby="about-title"
      placement={placement}
    >
      <div className="about-heading">
        <div className="brand-mark">
          <BrandIcon />
        </div>
        <h2 id="about-title">About ChatSweeper</h2>
        <Button
          id="about-close"
          variant="outline"
          size="icon"
          aria-label="Close About"
          onClick={placement.onClose}
        >
          <X />
        </Button>
      </div>
      <p className="about-tagline">Select. Manage. Keep or Sweep.</p>
      <p>
        Created by <strong>okmikaelaok</strong> © 2026
      </p>
      <p>
        Open source:{" "}
        <a
          href="https://www.gnu.org/licenses/gpl-3.0.html"
          target="_blank"
          rel="noopener noreferrer"
        >
          GPLv3 license
        </a>
        {" · "}
        <a
          className="about-source"
          href="https://github.com/okmikaelaok/chat-sweeper"
          target="_blank"
          rel="noopener noreferrer"
        >
          GitHub source
          <ExternalLink />
        </a>
      </p>
      <p className="supported-sites">
        Supported:{" "}
        {supportedSites.map(({ site, url }, index) => (
          <Fragment key={site}>
            {index > 0 && ", "}
            <a href={url} target="_blank" rel="noopener noreferrer">
              {site}
            </a>
          </Fragment>
        ))}
      </p>
      <p className="supported-browsers">
        Browsers: Chrome, Edge, Brave, Opera and other Chromium browsers.{" "}
        <a
          className="about-download"
          href="https://github.com/okmikaelaok/chat-sweeper/releases/latest"
          target="_blank"
          rel="noopener noreferrer"
        >
          Zip on GitHub
          <ExternalLink />
        </a>
      </p>
      <p>
        Privacy: Nothing leaves your browser.{" "}
        <a
          className="about-privacy"
          href="https://chatsweeper.com/privacy"
          target="_blank"
          rel="noopener noreferrer"
        >
          Privacy policy
          <ExternalLink />
        </a>
      </p>
      <div className="about-explanation">
        <h3>Tips</h3>
        <UsageTips />
      </div>
      <div className="about-explanation">
        <h3>Limitations</h3>
        <div className="limitations">
          <p>
            <strong>Login required:</strong> Log in first. Not in ChatGPT’s
            temporary chats.
          </p>
          <p>
            <strong>Saved in this browser:</strong> Protected chats and settings
            stay until you remove ChatSweeper, even if you clear cookies.
          </p>
          <p>
            <strong>English only:</strong> Set the site to English.
          </p>
          <p>
            <strong>Stay on the tab:</strong> Deleting stops if you switch tabs.
          </p>
          <p>
            <strong>No dates:</strong> Can’t sort chats by date.
          </p>
          <p>
            <strong>Site changes:</strong> A redesign may break ChatSweeper.
          </p>
        </div>
      </div>
    </AnchoredDialog>
  );
}
