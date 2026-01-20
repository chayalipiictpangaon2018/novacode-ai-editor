
export interface FileItem {
  id: string;
  name: string;
  language: string;
  content: string;
  isOpen: boolean;
}

export interface ChatMessage {
  id: string;
  role: 'user' | 'assistant';
  content: string;
  timestamp: number;
}

export type SidebarTab = 'files' | 'search' | 'git' | 'debug' | 'extensions';

export interface AIAction {
  id: string;
  label: string;
  prompt: string;
  icon: string;
}
