// Mock data for the dashboard UI. Replace with database queries later.

export interface User {
  id: string;
  name: string;
  email: string;
  image: string | null;
  isPro: boolean;
}

export interface ItemType {
  id: string;
  name: string;
  slug: string; // used in /items/[slug]
  icon: string; // Lucide icon name
  color: string;
  isSystem: boolean;
  itemCount: number;
}

export interface Collection {
  id: string;
  name: string;
  description: string;
  isFavorite: boolean;
  itemCount: number;
  typeIds: string[]; // types in the collection, most used first
  updatedAt: string;
}

export interface Item {
  id: string;
  title: string;
  description: string;
  contentType: "text" | "file";
  content: string | null;
  url: string | null;
  language: string | null;
  isFavorite: boolean;
  isPinned: boolean;
  typeId: string;
  collectionId: string | null;
  tags: string[];
  createdAt: string;
}

export const MOCK_USER: User = {
  id: "user_1",
  name: "John Doe",
  email: "demo@devstash.io",
  image: null,
  isPro: false,
};

export const MOCK_ITEM_TYPES: ItemType[] = [
  { id: "type_snippet", name: "Snippets", slug: "snippets", icon: "Code", color: "#3b82f6", isSystem: true, itemCount: 24 },
  { id: "type_prompt", name: "Prompts", slug: "prompts", icon: "Sparkles", color: "#8b5cf6", isSystem: true, itemCount: 18 },
  { id: "type_command", name: "Commands", slug: "commands", icon: "Terminal", color: "#f97316", isSystem: true, itemCount: 15 },
  { id: "type_note", name: "Notes", slug: "notes", icon: "StickyNote", color: "#fde047", isSystem: true, itemCount: 12 },
  { id: "type_file", name: "Files", slug: "files", icon: "File", color: "#6b7280", isSystem: true, itemCount: 5 },
  { id: "type_image", name: "Images", slug: "images", icon: "Image", color: "#ec4899", isSystem: true, itemCount: 3 },
  { id: "type_link", name: "Links", slug: "links", icon: "Link", color: "#10b981", isSystem: true, itemCount: 8 },
];

export const MOCK_COLLECTIONS: Collection[] = [
  {
    id: "col_react_patterns",
    name: "React Patterns",
    description: "Common React patterns and hooks",
    isFavorite: true,
    itemCount: 12,
    typeIds: ["type_snippet", "type_note", "type_link"],
    updatedAt: "2026-01-15T00:00:00Z",
  },
  {
    id: "col_python_snippets",
    name: "Python Snippets",
    description: "Useful Python code snippets",
    isFavorite: false,
    itemCount: 8,
    typeIds: ["type_snippet", "type_note"],
    updatedAt: "2026-01-14T00:00:00Z",
  },
  {
    id: "col_context_files",
    name: "Context Files",
    description: "AI context files for projects",
    isFavorite: true,
    itemCount: 5,
    typeIds: ["type_file", "type_note"],
    updatedAt: "2026-01-13T00:00:00Z",
  },
  {
    id: "col_interview_prep",
    name: "Interview Prep",
    description: "Technical interview preparation",
    isFavorite: false,
    itemCount: 24,
    typeIds: ["type_note", "type_snippet", "type_link", "type_prompt"],
    updatedAt: "2026-01-12T00:00:00Z",
  },
  {
    id: "col_git_commands",
    name: "Git Commands",
    description: "Frequently used git commands",
    isFavorite: true,
    itemCount: 15,
    typeIds: ["type_command", "type_note"],
    updatedAt: "2026-01-11T00:00:00Z",
  },
  {
    id: "col_ai_prompts",
    name: "AI Prompts",
    description: "Curated AI prompts for coding",
    isFavorite: false,
    itemCount: 18,
    typeIds: ["type_prompt", "type_snippet", "type_note"],
    updatedAt: "2026-01-10T00:00:00Z",
  },
];

export const MOCK_ITEMS: Item[] = [
  {
    id: "item_use_auth",
    title: "useAuth Hook",
    description: "Custom authentication hook for React applications",
    contentType: "text",
    content: `export function useAuth() {
  const context = useContext(AuthContext);
  if (!context) throw new Error("useAuth must be used within AuthProvider");
  return context;
}`,
    url: null,
    language: "typescript",
    isFavorite: true,
    isPinned: true,
    typeId: "type_snippet",
    collectionId: "col_react_patterns",
    tags: ["react", "auth", "hooks"],
    createdAt: "2026-01-15T00:00:00Z",
  },
  {
    id: "item_api_error_handling",
    title: "API Error Handling Pattern",
    description: "Fetch wrapper with exponential backoff retry logic",
    contentType: "text",
    content: `export async function fetchWithRetry(url: string, retries = 3): Promise<Response> {
  for (let attempt = 0; attempt < retries; attempt++) {
    const res = await fetch(url);
    if (res.ok) return res;
    await new Promise((r) => setTimeout(r, 2 ** attempt * 1000));
  }
  throw new Error("Request failed");
}`,
    url: null,
    language: "typescript",
    isFavorite: false,
    isPinned: true,
    typeId: "type_snippet",
    collectionId: "col_react_patterns",
    tags: ["api", "error-handling", "fetch"],
    createdAt: "2026-01-12T00:00:00Z",
  },
  {
    id: "item_git_undo_commit",
    title: "Undo Last Commit",
    description: "Undo the last commit but keep changes staged",
    contentType: "text",
    content: "git reset --soft HEAD~1",
    url: null,
    language: "bash",
    isFavorite: false,
    isPinned: false,
    typeId: "type_command",
    collectionId: "col_git_commands",
    tags: ["git"],
    createdAt: "2026-01-11T00:00:00Z",
  },
  {
    id: "item_code_review_prompt",
    title: "Code Review Prompt",
    description: "Ask an AI to review code for bugs and readability",
    contentType: "text",
    content: "Review this code for bugs, edge cases and readability. Suggest specific fixes.",
    url: null,
    language: null,
    isFavorite: true,
    isPinned: false,
    typeId: "type_prompt",
    collectionId: "col_ai_prompts",
    tags: ["ai", "review"],
    createdAt: "2026-01-10T00:00:00Z",
  },
  {
    id: "item_react_docs",
    title: "React Docs",
    description: "Official React documentation",
    contentType: "text",
    content: null,
    url: "https://react.dev",
    language: null,
    isFavorite: false,
    isPinned: false,
    typeId: "type_link",
    collectionId: "col_react_patterns",
    tags: ["react", "docs"],
    createdAt: "2026-01-09T00:00:00Z",
  },
];
