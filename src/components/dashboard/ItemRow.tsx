import { Star } from "lucide-react";

import { ItemTypeIcon } from "@/components/dashboard/ItemTypeIcon";
import { formatDate, getCollectionById, getItemTypeById } from "@/lib/dashboard";
import { getItemTypeTextColor } from "@/lib/item-types";
import type { Item } from "@/lib/mock-data";
import { cn } from "@/lib/utils";

interface ItemRowProps {
  item: Item;
}

export function ItemRow({ item }: ItemRowProps) {
  const type = getItemTypeById(item.typeId);
  const collection = getCollectionById(item.collectionId);

  return (
    <li className="flex items-center gap-3 px-4 py-3 transition-colors hover:bg-accent/40">
      <ItemTypeIcon
        icon={type?.icon}
        aria-label={type?.name}
        className={cn("size-4 shrink-0", getItemTypeTextColor(item.typeId))}
      />
      <div className="min-w-0 flex-1">
        <p className="flex items-center gap-1.5 truncate text-sm font-medium">
          {item.title}
          {item.isFavorite && (
            <Star aria-label="Favorite" className="size-3.5 shrink-0 fill-primary text-primary" />
          )}
        </p>
        <p className="truncate text-xs text-muted-foreground">{item.description}</p>
      </div>
      <span className="hidden truncate text-xs text-muted-foreground sm:block">
        {collection?.name}
      </span>
      <span className="w-24 shrink-0 text-right text-xs text-muted-foreground">
        {formatDate(item.createdAt)}
      </span>
    </li>
  );
}
