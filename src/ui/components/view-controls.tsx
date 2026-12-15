import {
  ArrowDownAZ,
  ArrowDownZA,
  Layers,
  ListChecks,
  Search,
  ShieldCheck,
  ShieldMinus,
  SquareCheck,
  Trash2,
  type LucideIcon,
} from "lucide-react";
import { useRef } from "react";
import { Input } from "@/components/ui/input";
import { Select } from "@/components/ui/select";
import {
  usePanelState,
  type PanelStore,
  type ViewFilter,
  type ViewSort,
} from "@/lib/panel-store";
import { restartAnimation } from "@/lib/restart-animation";
import { useNudge } from "@/lib/use-nudge";

export const filterOptions: {
  value: ViewFilter;
  label: string;
  icon: LucideIcon;
}[] = [
  { value: "all", label: "All chats", icon: Layers },
  { value: "selected", label: "Selected", icon: SquareCheck },
  { value: "protected", label: "Protected", icon: ShieldCheck },
  { value: "unprotected", label: "Unprotected", icon: ShieldMinus },
  { value: "deleted", label: "Deleted", icon: Trash2 },
];

export const sortOptions: {
  value: ViewSort;
  label: string;
  icon: LucideIcon;
}[] = [
  { value: "sidebar", label: "Discovery order", icon: ListChecks },
  { value: "az", label: "Title A–Z", icon: ArrowDownAZ },
  { value: "za", label: "Title Z–A", icon: ArrowDownZA },
];

export function ViewControls({ store }: { store: PanelStore }) {
  const view = usePanelState(store, (state) => state.view);
  const locked = usePanelState(store, (state) => state.viewLocked);
  const filterNudge = usePanelState(store, (state) => state.filterNudge);
  const filterDots = usePanelState(store, (state) => state.filterDots);
  const filterRef = useRef<HTMLSelectElement>(null);
  useNudge(filterNudge, () => {
    if (filterRef.current) restartAnimation(filterRef.current, "shake");
  });
  return (
    <>
      <div className="search-wrap">
        <Search />
        <Input
          id="search"
          type="search"
          placeholder="Search chat titles"
          aria-label="Search chat titles"
          value={view.query}
          disabled={locked}
          onChange={(event) =>
            store.actions.changeView({ query: event.target.value })
          }
        />
      </div>
      <div className="row">
        <div className="field">
          <Select
            ref={filterRef}
            id="filter"
            aria-label="Show"
            fieldLabel="Show:"
            options={filterOptions.map((option) => ({
              ...option,
              dot: filterDots.includes(option.value),
            }))}
            value={view.filter}
            disabled={locked}
            onAnimationEnd={(event) =>
              event.currentTarget.classList.remove("shake")
            }
            onChange={(event) =>
              store.actions.changeView({
                filter: event.target.value as ViewFilter,
              })
            }
          />
        </div>
        <div className="field">
          <Select
            id="sort"
            aria-label="Sort by"
            fieldLabel="Sort:"
            options={sortOptions}
            value={view.sort}
            disabled={locked}
            onChange={(event) =>
              store.actions.changeView({ sort: event.target.value as ViewSort })
            }
          />
        </div>
      </div>
    </>
  );
}
