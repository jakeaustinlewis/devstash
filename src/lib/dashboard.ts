// Dashboard data selectors over mock data. Swap for Prisma queries once the database exists.
import {
  MOCK_COLLECTIONS,
  MOCK_ITEM_TYPES,
  MOCK_ITEMS,
  type Collection,
  type Item,
  type ItemType,
} from "@/lib/mock-data";

export interface DashboardStats {
  items: number;
  collections: number;
  favoriteItems: number;
  favoriteCollections: number;
}

export function getDashboardStats(): DashboardStats {
  return {
    items: MOCK_ITEMS.length,
    collections: MOCK_COLLECTIONS.length,
    favoriteItems: MOCK_ITEMS.filter((item) => item.isFavorite).length,
    favoriteCollections: MOCK_COLLECTIONS.filter((c) => c.isFavorite).length,
  };
}

export function getFavoriteCollections(): Collection[] {
  return MOCK_COLLECTIONS.filter((c) => c.isFavorite);
}

export function getRecentCollections(limit: number): Collection[] {
  return [...MOCK_COLLECTIONS]
    .sort((a, b) => b.updatedAt.localeCompare(a.updatedAt))
    .slice(0, limit);
}

export function getPinnedItems(): Item[] {
  return MOCK_ITEMS.filter((item) => item.isPinned);
}

export function getRecentItems(limit: number): Item[] {
  return [...MOCK_ITEMS]
    .sort((a, b) => b.createdAt.localeCompare(a.createdAt))
    .slice(0, limit);
}

export function getItemTypeById(id: string): ItemType | undefined {
  return MOCK_ITEM_TYPES.find((type) => type.id === id);
}

export function getCollectionById(id: string | null): Collection | undefined {
  return id ? MOCK_COLLECTIONS.find((c) => c.id === id) : undefined;
}

const dateFormatter = new Intl.DateTimeFormat("en-US", {
  month: "short",
  day: "numeric",
  year: "numeric",
  timeZone: "UTC",
});

export function formatDate(iso: string): string {
  return dateFormatter.format(new Date(iso));
}
