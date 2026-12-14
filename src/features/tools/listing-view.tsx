import { FilterChip } from '@/components/ui/filter-chip';

export type ListingView = 'grid' | 'list';

/** Shared by the tools index and a section page. The markup is the same control in both. */
export function ListingViewToggle({
  view,
  onView,
}: {
  view: ListingView;
  onView: (view: ListingView) => void;
}) {
  return (
    <div
      role="group"
      aria-label="Vista del listado"
      className="inline-flex w-fit rounded-full bg-foreground/[0.06] p-1"
    >
      <FilterChip pressed={view === 'grid'} onSelect={() => onView('grid')}>
        Rejilla
      </FilterChip>
      <FilterChip pressed={view === 'list'} onSelect={() => onView('list')}>
        Listado
      </FilterChip>
    </div>
  );
}
