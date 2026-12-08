import Link from "next/link";
import { Folder, Settings2 } from "lucide-react";

import { Avatar, AvatarFallback } from "@/components/ui/avatar";
import {
  Sidebar,
  SidebarContent,
  SidebarFooter,
  SidebarGroup,
  SidebarGroupContent,
  SidebarGroupLabel,
  SidebarHeader,
  SidebarMenu,
  SidebarMenuBadge,
  SidebarMenuButton,
  SidebarMenuItem,
  SidebarTrigger,
} from "@/components/ui/sidebar";
import { getItemTypeIcon, getItemTypeTextColor } from "@/lib/item-types";
import {
  MOCK_COLLECTIONS,
  MOCK_ITEM_TYPES,
  MOCK_USER,
  type Collection,
} from "@/lib/mock-data";

const RECENT_COLLECTIONS_LIMIT = 5;

const favoriteCollections = MOCK_COLLECTIONS.filter((c) => c.isFavorite);
const recentCollections = [...MOCK_COLLECTIONS]
  .sort((a, b) => b.updatedAt.localeCompare(a.updatedAt))
  .slice(0, RECENT_COLLECTIONS_LIMIT);

function getInitials(name: string): string {
  return name
    .split(" ")
    .map((part) => part[0])
    .join("")
    .slice(0, 2)
    .toUpperCase();
}

interface CollectionGroupProps {
  label: string;
  collections: Collection[];
}

function CollectionGroup({ label, collections }: CollectionGroupProps) {
  return (
    <SidebarGroup>
      <SidebarGroupLabel>{label}</SidebarGroupLabel>
      <SidebarGroupContent>
        <SidebarMenu>
          {collections.map((collection) => (
            <SidebarMenuItem key={collection.id}>
              <SidebarMenuButton
                tooltip={collection.name}
                render={<Link href={`/collections/${collection.id}`} />}
              >
                <Folder className={getItemTypeTextColor(collection.typeIds[0])} />
                <span>{collection.name}</span>
              </SidebarMenuButton>
              <SidebarMenuBadge>{collection.itemCount}</SidebarMenuBadge>
            </SidebarMenuItem>
          ))}
        </SidebarMenu>
      </SidebarGroupContent>
    </SidebarGroup>
  );
}

export function AppSidebar() {
  return (
    <Sidebar collapsible="icon">
      <SidebarHeader className="flex-row items-center justify-between">
        <Link
          href="/dashboard"
          className="px-2 text-lg font-bold tracking-tight group-data-[collapsible=icon]:hidden"
        >
          devstash<span className="text-primary">.</span>
        </Link>
        <SidebarTrigger />
      </SidebarHeader>

      <SidebarContent>
        <SidebarGroup>
          <SidebarGroupLabel>Item Types</SidebarGroupLabel>
          <SidebarGroupContent>
            <SidebarMenu>
              {MOCK_ITEM_TYPES.map((type) => {
                const Icon = getItemTypeIcon(type.icon);
                return (
                  <SidebarMenuItem key={type.id}>
                    <SidebarMenuButton
                      tooltip={type.name}
                      render={<Link href={`/items/${type.slug}`} />}
                    >
                      <Icon className={getItemTypeTextColor(type.id)} />
                      <span>{type.name}</span>
                    </SidebarMenuButton>
                    <SidebarMenuBadge>{type.itemCount}</SidebarMenuBadge>
                  </SidebarMenuItem>
                );
              })}
            </SidebarMenu>
          </SidebarGroupContent>
        </SidebarGroup>

        <CollectionGroup label="Favorite Collections" collections={favoriteCollections} />
        <CollectionGroup label="Recent Collections" collections={recentCollections} />
      </SidebarContent>

      <SidebarFooter>
        <SidebarMenu>
          <SidebarMenuItem>
            <SidebarMenuButton size="lg" tooltip={MOCK_USER.name}>
              <Avatar className="size-8">
                <AvatarFallback>{getInitials(MOCK_USER.name)}</AvatarFallback>
              </Avatar>
              <div className="grid flex-1 text-left leading-tight">
                <span className="truncate text-sm font-medium">{MOCK_USER.name}</span>
                <span className="truncate text-xs text-muted-foreground">
                  {MOCK_USER.isPro ? "Pro plan" : "Free plan"}
                </span>
              </div>
              <Settings2 className="text-muted-foreground" />
            </SidebarMenuButton>
          </SidebarMenuItem>
        </SidebarMenu>
      </SidebarFooter>
    </Sidebar>
  );
}
