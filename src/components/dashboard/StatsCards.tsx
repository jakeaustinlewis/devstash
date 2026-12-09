import { FolderOpen, Heart, Layers, Star, type LucideIcon } from "lucide-react";

import { Card } from "@/components/ui/card";
import type { DashboardStats } from "@/lib/dashboard";

interface StatsCardsProps {
  stats: DashboardStats;
}

interface Stat {
  label: string;
  value: number;
  icon: LucideIcon;
}

export function StatsCards({ stats }: StatsCardsProps) {
  const items: Stat[] = [
    { label: "Items", value: stats.items, icon: Layers },
    { label: "Collections", value: stats.collections, icon: FolderOpen },
    { label: "Favorite items", value: stats.favoriteItems, icon: Heart },
    { label: "Favorite collections", value: stats.favoriteCollections, icon: Star },
  ];

  return (
    <div className="grid grid-cols-2 gap-4 lg:grid-cols-4">
      {items.map(({ label, value, icon: Icon }) => (
        <Card key={label} className="flex-row items-center gap-4 px-4">
          <div className="flex size-10 shrink-0 items-center justify-center rounded-lg bg-primary/10 text-primary">
            <Icon className="size-5" />
          </div>
          <div className="min-w-0">
            <p className="text-2xl font-semibold tabular-nums">{value}</p>
            <p className="truncate text-xs text-muted-foreground">{label}</p>
          </div>
        </Card>
      ))}
    </div>
  );
}
