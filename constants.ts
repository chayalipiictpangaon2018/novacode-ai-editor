
import { FileItem, AIAction } from './types';

export const INITIAL_FILES: FileItem[] = [
  {
    id: '1',
    name: 'App.tsx',
    language: 'typescript',
    content: `import React, { useState } from 'react';\n\nconst App = () => {\n  const [count, setCount] = useState(0);\n\n  return (\n    <div className="p-4 bg-slate-900 text-white min-h-screen">\n      <h1 className="text-3xl font-bold">Hello Gemini!</h1>\n      <p>Count is: {count}</p>\n      <button \n        onClick={() => setCount(prev => prev + 1)}\n        className="px-4 py-2 bg-blue-500 rounded hover:bg-blue-600 transition-colors"\n      >\n        Increment\n      </button>\n    </div>\n  );\n};\n\nexport default App;`,
    isOpen: true
  },
  {
    id: '2',
    name: 'utils.ts',
    language: 'typescript',
    content: `export const formatDate = (date: Date): string => {\n  return date.toLocaleDateString('en-US', {\n    month: 'short',\n    day: 'numeric',\n    year: 'numeric'\n  });\n};\n\nexport const debounce = (fn: Function, ms: number) => {\n  let timeoutId: ReturnType<typeof setTimeout>;\n  return function(this: any, ...args: any[]) {\n    clearTimeout(timeoutId);\n    timeoutId = setTimeout(() => fn.apply(this, args), ms);\n  };\n};`,
    isOpen: false
  },
  {
    id: '3',
    name: 'styles.css',
    language: 'css',
    content: `body {\n  margin: 0;\n  font-family: sans-serif;\n  -webkit-font-smoothing: antialiased;\n}\n\n.gradient-text {\n  background: linear-gradient(to right, #3b82f6, #8b5cf6);\n  -webkit-background-clip: text;\n  -webkit-text-fill-color: transparent;\n}`,
    isOpen: false
  }
];

export const AI_ACTIONS: AIAction[] = [
  {
    id: 'explain',
    label: 'Explain Code',
    prompt: 'Please explain this code segment in simple terms, highlighting its main logic and potential edge cases.',
    icon: 'Info'
  },
  {
    id: 'fix',
    label: 'Fix Bug',
    prompt: 'Find and fix potential bugs in this code. Provide the corrected code block and explain what was wrong.',
    icon: 'Bug'
  },
  {
    id: 'optimize',
    label: 'Optimize',
    prompt: 'Rewrite this code for better performance and readability. Explain the improvements made.',
    icon: 'Zap'
  },
  {
    id: 'test',
    label: 'Generate Tests',
    prompt: 'Generate comprehensive unit tests for this code using Jest and React Testing Library.',
    icon: 'ShieldCheck'
  }
];
