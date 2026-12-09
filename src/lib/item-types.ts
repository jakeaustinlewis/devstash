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

export const ITEM_TYPE_BORDER_TOP_COLORS: Record<string, string> = {
  type_snippet: "border-t-type-snippet",
  type_prompt: "border-t-type-prompt",
  type_note: "border-t-type-note",
  type_command: "border-t-type-command",
  type_link: "border-t-type-link",
  type_file: "border-t-type-file",
  type_image: "border-t-type-image",
};

export const ITEM_TYPE_BORDER_LEFT_COLORS: Record<string, string> = {
  type_snippet: "border-l-type-snippet",
  type_prompt: "border-l-type-prompt",
  type_note: "border-l-type-note",
  type_command: "border-l-type-command",
  type_link: "border-l-type-link",
  type_file: "border-l-type-file",
  type_image: "border-l-type-image",
};

export function getItemTypeIcon(iconName: string): LucideIcon {
  return ITEM_TYPE_ICONS[iconName] ?? File;
}

export function getItemTypeTextColor(typeId: string | undefined): string {
  return (typeId && ITEM_TYPE_TEXT_COLORS[typeId]) || "text-muted-foreground";
}

export function getItemTypeBorderTopColor(typeId: string | undefined): string {
  return (typeId && ITEM_TYPE_BORDER_TOP_COLORS[typeId]) || "border-t-border";
}

export function getItemTypeBorderLeftColor(typeId: string | undefined): string {
  return (typeId && ITEM_TYPE_BORDER_LEFT_COLORS[typeId]) || "border-l-border";
}
