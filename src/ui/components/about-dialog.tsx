import { ExternalLink, X } from "lucide-react";
import { Button } from "@/components/ui/button";
import {
  AnchoredDialog,
  type DialogPlacement,
} from "@/components/anchored-dialog";
import { BrandIcon } from "@/components/brand-icon";

export function AboutDialog({ placement }: { placement?: DialogPlacement }) {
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
          onClick={placement?.onClose}
        >
          <X />
        </Button>
      </div>
      <p className="about-tagline">Select. Manage. Keep or Sweep.</p>
      <p>
        Created by <strong>Mikaela Marie Punzalan</strong>
        <br />© 2026 Mikaela Marie Punzalan
      </p>
      <p>
        Free and open source under the{" "}
        <a
          href="https://www.gnu.org/licenses/gpl-3.0.html"
          target="_blank"
          rel="noopener noreferrer"
        >
          GNU General Public License v3 (GPLv3)
        </a>
        .
      </p>
      <a
        className="about-source"
        href="https://github.com/okmikaelaok/chat-sweeper"
        target="_blank"
        rel="noopener noreferrer"
      >
        View source on GitHub
        <ExternalLink />
      </a>
      <div className="about-explanation">
        <h3>Keep chats with Protect</h3>
        <p>
          <strong>Protect</strong> saves your choice locally across reloads and
          prevents ChatSweeper from deleting the chat. Find protected chats with
          Show → Protected.
        </p>
        <p>
          Protecting a selected chat deselects it. Protection applies only to
          ChatSweeper; it does not prevent manual deletion on Gemini or ChatGPT.
        </p>
      </div>
      <div className="about-explanation">
        <h3>Find deleted chats</h3>
        <p>
          After deleting, choose <strong>Show → Deleted</strong> to see the
          chats ChatSweeper deleted in this tab. The list is kept until you
          reload the page; <strong>Clear list</strong> empties it sooner.
        </p>
      </div>
    </AnchoredDialog>
  );
}
