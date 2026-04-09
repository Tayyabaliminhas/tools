export type ToolCategory = 'pdf' | 'content' | 'utility';

export interface ToolDefinition {
  title: string;
  description: string;
  href: string;
  category: ToolCategory;
  premium?: boolean;
}

export const toolCategories: Record<ToolCategory, { title: string; subtitle: string; href: string }> = {
  pdf: {
    title: 'PDF Tools',
    subtitle: 'Convert, compress, merge, and split PDF files from one workspace.',
    href: '/pdf',
  },
  content: {
    title: 'Content Tools',
    subtitle: 'Generate captions, titles, bios, blog ideas, and summaries faster.',
    href: '/content',
  },
  utility: {
    title: 'Utility Tools',
    subtitle: 'Use quick calculators, counters, generators, and converters.',
    href: '/utility',
  },
};

export const tools: ToolDefinition[] = [
  { title: 'Merge PDF', description: 'Combine multiple PDF files into one document.', href: '/pdf/merge', category: 'pdf' },
  { title: 'Compress PDF', description: 'Reduce PDF file size for faster sharing.', href: '/pdf/compress', category: 'pdf' },
  { title: 'JPG to PDF', description: 'Convert images into a clean PDF document.', href: '/pdf/jpg-to-pdf', category: 'pdf' },
  { title: 'Split PDF', description: 'Extract selected pages from a PDF file.', href: '/pdf/split', category: 'pdf' },
  { title: 'PDF to Word', description: 'Convert PDF files into editable Word documents.', href: '/pdf/to-word', category: 'pdf', premium: true },
  { title: 'Instagram Caption Generator', description: 'Create social captions quickly.', href: '/content/instagram-caption', category: 'content' },
  { title: 'YouTube Title Generator', description: 'Generate catchy titles for your videos.', href: '/content/youtube-title', category: 'content' },
  { title: 'Bio Generator', description: 'Write professional personal or business bios.', href: '/content/bio', category: 'content' },
  { title: 'Blog Idea Generator', description: 'Find fresh article topics in seconds.', href: '/content/blog-ideas', category: 'content' },
  { title: 'Text Summarizer', description: 'Compress long text into a short summary.', href: '/content/summarizer', category: 'content', premium: true },
  { title: 'Word Counter', description: 'Count words and characters quickly.', href: '/utility/word-counter', category: 'utility' },
  { title: 'Age Calculator', description: 'Calculate age from a birthdate.', href: '/utility/age-calculator', category: 'utility' },
  { title: 'Password Generator', description: 'Generate secure passwords with one click.', href: '/utility/password-generator', category: 'utility' },
  { title: 'Unit Converter', description: 'Convert common units like length and weight.', href: '/utility/unit-converter', category: 'utility' },
  { title: 'Random Number Generator', description: 'Create random numbers for any purpose.', href: '/utility/random-number', category: 'utility' },
];

export function getToolsByCategory(category: ToolCategory) {
  return tools.filter((tool) => tool.category === category);
}
