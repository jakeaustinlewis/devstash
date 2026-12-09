import Link from "next/link";
import { Star } from "lucide-react";

import { ItemTypeIcon } from "@/components/dashboard/ItemTypeIcon";
import { Card } from "@/components/ui/card";
import { getItemTypeById } from "@/lib/dashboard";
import { getItemTypeBorderTopColor, getItemTypeTextColor } from "@/lib/item-types";
import type { Collection } from "@/lib/mock-data";
import { cn } from "@/lib/utils";

interface CollectionCardProps {
  collection: Collection;
}

export function CollectionCard({ collection }: CollectionCardProps) {
  const dominantTypeId = collection.typeIds[0];

  return (
    <Link href={`/collections/${collection.id}`} className="group block rounded-xl">
      <Card
        className={cn(
          "h-full gap-3 border-t-2 px-4 transition-colors group-hover:bg-accent/40",
          getItemTypeBorderTopColor(dominantTypeId)
        )}
      >
        <div className="flex items-start justify-between gap-2">
          <h3 className="font-medium">{collection.name}</h3>
          {collection.isFavorite && (
            <Star aria-label="Favorite" className="size-4 shrink-0 fill-primary text-primary" />
          )}
        </div>
        <p className="line-clamp-2 text-muted-foreground">{collection.description}</p>
        <div className="mt-auto flex items-center justify-between pt-2">
          <div className="flex items-center gap-1.5">
            {collection.typeIds.map((typeId) => {
              const type = getItemTypeById(typeId);
              if (!type) return null;
              return (
                <ItemTypeIcon
                  key={typeId}
                  icon={type.icon}
                  aria-label={type.name}
                  className={cn("size-4", getItemTypeTextColor(typeId))}
                />
              );
            })}
          </div>
          <span className="text-xs text-muted-foreground">{collection.itemCount} items</span>
        </div>
      </Card>
    </Link>
  );
}
