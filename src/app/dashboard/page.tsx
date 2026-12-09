import { CollectionCard } from "@/components/dashboard/CollectionCard";
import { ItemCard } from "@/components/dashboard/ItemCard";
import { ItemRow } from "@/components/dashboard/ItemRow";
import { SectionHeader } from "@/components/dashboard/SectionHeader";
import { StatsCards } from "@/components/dashboard/StatsCards";
import {
  getDashboardStats,
  getPinnedItems,
  getRecentCollections,
  getRecentItems,
} from "@/lib/dashboard";

const RECENT_COLLECTIONS_LIMIT = 6;
const RECENT_ITEMS_LIMIT = 10;

export default function DashboardPage() {
  const stats = getDashboardStats();
  const recentCollections = getRecentCollections(RECENT_COLLECTIONS_LIMIT);
  const pinnedItems = getPinnedItems();
  const recentItems = getRecentItems(RECENT_ITEMS_LIMIT);

  return (
    <div className="mx-auto flex max-w-7xl flex-col gap-10">
      <StatsCards stats={stats} />

      <section>
        <SectionHeader title="Recent Collections" href="/collections" linkLabel="All collections" />
        <div className="grid gap-4 sm:grid-cols-2 xl:grid-cols-3">
          {recentCollections.map((collection) => (
            <CollectionCard key={collection.id} collection={collection} />
          ))}
        </div>
      </section>

      <section>
        <SectionHeader title="Pinned Items" count={pinnedItems.length} />
        {pinnedItems.length > 0 ? (
          <div className="grid gap-4 md:grid-cols-2 xl:grid-cols-3">
            {pinnedItems.map((item) => (
              <ItemCard key={item.id} item={item} />
            ))}
          </div>
        ) : (
          <p className="text-sm text-muted-foreground">No pinned items yet.</p>
        )}
      </section>

      <section>
        <SectionHeader title="Recent Items" />
        <ul className="divide-y divide-border overflow-hidden rounded-xl bg-card ring-1 ring-foreground/10">
          {recentItems.map((item) => (
            <ItemRow key={item.id} item={item} />
          ))}
        </ul>
      </section>
    </div>
  );
}
