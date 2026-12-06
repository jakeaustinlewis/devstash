"use client";
import { Plus, Search } from "lucide-react";

import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Kbd } from "@/components/ui/kbd";

export function TopBar() {
  return (
    <header className="flex h-16 shrink-0 items-center gap-4 border-b border-border px-6">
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
      <Button size="lg" className="h-10 px-4">
        <Plus data-icon="inline-start" />
        New item
      </Button>
    </header>
  );
}
