import { createElement } from "react";
import type { LucideProps } from "lucide-react";

import { getItemTypeIcon } from "@/lib/item-types";

interface ItemTypeIconProps extends LucideProps {
  icon: string | undefined;
}

// Resolves a Lucide icon by its stored name (e.g. "Code") and renders it.
export function ItemTypeIcon({ icon, ...props }: ItemTypeIconProps) {
  return createElement(getItemTypeIcon(icon ?? "File"), props);
}
