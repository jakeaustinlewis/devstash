import { Pin, Star } from "lucide-react";

import { ItemTypeIcon } from "@/components/dashboard/ItemTypeIcon";
import { Badge } from "@/components/ui/badge";
import { Card } from "@/components/ui/card";
import { formatDate, getCollectionById, getItemTypeById } from "@/lib/dashboard";
import { getItemTypeBorderLeftColor, getItemTypeTextColor } from "@/lib/item-types";
import type { Item } from "@/lib/mock-data";
import { cn } from "@/lib/utils";

interface ItemCardProps {
  item: Item;
}

export function ItemCard({ item }: ItemCardProps) {
  const type = getItemTypeById(item.typeId);
  const collection = getCollectionById(item.collectionId);
  const preview = item.url ?? item.content?.split("\n")[0];

  return (
    <Card
      className={cn(
        "h-full gap-3 border-l-2 px-4 transition-colors hover:bg-accent/40",
        getItemTypeBorderLeftColor(item.typeId)
      )}
    >
      <div className="flex items-center justify-between gap-2">
        <span
          className={cn(
            "flex items-center gap-1.5 text-xs font-medium",
            getItemTypeTextColor(item.typeId)
          )}
        >
          <ItemTypeIcon icon={type?.icon} className="size-4" />
          {type?.name.replace(/s$/, "")}
        </span>
        <span className="flex items-center gap-1.5 text-muted-foreground">
          {item.isPinned && <Pin aria-label="Pinned" className="size-4" />}
          {item.isFavorite && (
            <Star aria-label="Favorite" className="size-4 fill-primary text-primary" />
          )}
        </span>
      </div>
      <div>
        <h3 className="font-medium">{item.title}</h3>
        <p className="mt-1 line-clamp-2 text-muted-foreground">{item.description}</p>
      </div>
      {preview && (
        <p className="truncate rounded-md border border-border bg-muted/40 px-3 py-2 font-mono text-xs text-muted-foreground">
          {preview}
        </p>
      )}
      {item.tags.length > 0 && (
        <div className="flex flex-wrap gap-1">
          {item.tags.map((tag) => (
            <Badge key={tag} variant="secondary">
              {tag}
            </Badge>
          ))}
        </div>
      )}
      <div className="mt-auto flex items-center justify-between border-t border-border pt-3 text-xs text-muted-foreground">
        <span className="truncate">{collection?.name ?? "No collection"}</span>
        <span className="shrink-0">{formatDate(item.createdAt)}</span>
      </div>
    </Card>
  );
}
