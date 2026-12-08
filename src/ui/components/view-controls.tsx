import {
  ArrowDownAZ,
  ArrowDownZA,
  Layers,
  ListChecks,
  Search,
  ShieldCheck,
  ShieldOff,
  SquareCheck,
  Trash2,
  type LucideIcon,
} from "lucide-react";
import { Input } from "@/components/ui/input";
import { Select } from "@/components/ui/select";
import {
  usePanelState,
  type PanelStore,
  type ViewFilter,
  type ViewSort,
} from "@/lib/panel-store";

export const filterOptions: {
  value: ViewFilter;
  label: string;
  icon: LucideIcon;
}[] = [
  { value: "all", label: "All chats", icon: Layers },
  { value: "selected", label: "Selected", icon: SquareCheck },
  { value: "protected", label: "Protected", icon: ShieldCheck },
  { value: "unprotected", label: "Unprotected", icon: ShieldOff },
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
        <label className="field">
          <span>Show</span>
          <Select
            id="filter"
            aria-label="Show"
            options={filterOptions}
            value={view.filter}
            disabled={locked}
            onChange={(event) =>
              store.actions.changeView({
                filter: event.target.value as ViewFilter,
              })
            }
          />
        </label>
        <label className="field">
          <span>Sort by</span>
          <Select
            id="sort"
            aria-label="Sort by"
            options={sortOptions}
            value={view.sort}
            disabled={locked}
            onChange={(event) =>
              store.actions.changeView({ sort: event.target.value as ViewSort })
            }
          />
        </label>
      </div>
    </>
  );
}
