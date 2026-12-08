import {
  Code,
  File,
  Image,
  Link,
  Sparkles,
  StickyNote,
  Terminal,
  type LucideIcon,
} from "lucide-react";

export const ITEM_TYPE_ICONS: Record<string, LucideIcon> = {
  Code,
  File,
  Image,
  Link,
  Sparkles,
  StickyNote,
  Terminal,
};

// Full class names so Tailwind can detect them; colors are defined in globals.css.
export const ITEM_TYPE_TEXT_COLORS: Record<string, string> = {
  type_snippet: "text-type-snippet",
  type_prompt: "text-type-prompt",
  type_note: "text-type-note",
  type_command: "text-type-command",
  type_link: "text-type-link",
  type_file: "text-type-file",
  type_image: "text-type-image",
};

export function getItemTypeIcon(iconName: string): LucideIcon {
  return ITEM_TYPE_ICONS[iconName] ?? File;
}

export function getItemTypeTextColor(typeId: string | undefined): string {
  return (typeId && ITEM_TYPE_TEXT_COLORS[typeId]) || "text-muted-foreground";
}
