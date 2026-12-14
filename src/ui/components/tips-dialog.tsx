import { Button } from "@/components/ui/button";
import {
  AnchoredDialog,
  type DialogPlacement,
} from "@/components/anchored-dialog";
import { BrandIcon } from "@/components/brand-icon";
import { UsageTips } from "@/components/usage-tips";

export function TipsDialog({ placement }: { placement: DialogPlacement }) {
  return (
    <AnchoredDialog
      id="tips-dialog"
      aria-labelledby="tips-title"
      placement={placement}
    >
      <div className="about-heading">
        <div className="brand-mark">
          <BrandIcon />
        </div>
        <h2 id="tips-title">Before you start</h2>
      </div>
      <UsageTips />
      <p className="tips-later">
        You can find these tips again in <strong>About</strong>.
      </p>
      <div className="dialog-actions">
        <Button id="tips-close" onClick={placement.onClose}>
          Got it
        </Button>
      </div>
    </AnchoredDialog>
  );
}
