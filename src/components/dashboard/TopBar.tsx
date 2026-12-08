"use client";
import { Plus, Search } from "lucide-react";

import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Kbd } from "@/components/ui/kbd";
import { SidebarTrigger } from "@/components/ui/sidebar";

export function TopBar() {
  return (
    <header className="flex h-16 shrink-0 items-center gap-2 border-b border-border px-4 md:gap-4 md:px-6">
      <SidebarTrigger className="md:hidden" />
      <div className="relative mx-auto w-full max-w-xl">
        <Search
          aria-hidden="true"
          className="pointer-events-none absolute top-1/2 left-3 size-4 -translate-y-1/2 text-muted-foreground"
        />
        <Input
          type="search"
          placeholder="Search your stash..."
          aria-label="Search your stash"
          className="h-10 pr-12 pl-9"
        />
        <Kbd className="absolute top-1/2 right-3 -translate-y-1/2">⌘K</Kbd>
      </div>
      <Button size="lg" className="h-10 px-3 sm:px-4" aria-label="New item">
        <Plus data-icon="inline-start" />
        <span className="hidden sm:inline">New item</span>
      </Button>
    </header>
  );
}
