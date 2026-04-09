'use client';

import { useMemo, useState } from 'react';

type GeneratorKind = 'caption' | 'title' | 'bio' | 'blog';

const generatorLabels: Record<GeneratorKind, string> = {
  caption: 'Instagram caption',
  title: 'YouTube title',
  bio: 'Bio',
  blog: 'Blog idea',
};

function CopyButton({ value }: { value: string }) {
  const [copied, setCopied] = useState(false);

  async function copy() {
    await navigator.clipboard.writeText(value);
    setCopied(true);
    setTimeout(() => setCopied(false), 1500);
  }

  return (
    <button type="button" onClick={copy} className="rounded-lg border border-slate-300 px-3 py-2 text-xs font-bold text-slate-700 hover:bg-slate-100">
      {copied ? 'Copied' : 'Copy'}
    </button>
  );
}

function buildOutputs(kind: GeneratorKind, topic: string, tone: string) {
  const cleanTopic = topic.trim() || 'your topic';
  const cleanTone = tone.trim() || 'clear';

  if (kind === 'caption') {
    return [
      `${cleanTopic}: simple wins, real progress, and a little more momentum today.`,
      `Building around ${cleanTopic} with a ${cleanTone} voice. Save this for later.`,
      `A quick reminder for anyone working on ${cleanTopic}: keep it useful, keep it honest.`,
      `Behind every strong ${cleanTopic} result is one small decision repeated well.`,
      `If ${cleanTopic} matters to you, start with one clear next step today.`,
    ];
  }

  if (kind === 'title') {
    return [
      `${cleanTopic}: What You Need to Know Before You Start`,
      `I Tried ${cleanTopic} So You Do Not Have To`,
      `The ${cleanTone} Guide to ${cleanTopic}`,
      `Stop Guessing About ${cleanTopic}: Use This Simple Framework`,
      `${cleanTopic} Explained in a Way That Finally Makes Sense`,
    ];
  }

  if (kind === 'bio') {
    return [
      `${cleanTopic} specialist focused on practical results, clear communication, and reliable delivery.`,
      `Helping people with ${cleanTopic} through ${cleanTone} ideas, useful systems, and consistent execution.`,
      `${cleanTopic} creator turning complex work into simple, actionable steps.`,
      `I work with ${cleanTopic} to help people move from scattered ideas to confident execution.`,
      `${cleanTopic} professional sharing practical lessons, useful tools, and clear next steps.`,
    ];
  }

  return [
    `${cleanTopic} mistakes beginners should avoid`,
    `How to build a ${cleanTone} workflow for ${cleanTopic}`,
    `${cleanTopic} checklist: what to do before you publish`,
    `A beginner-friendly guide to ${cleanTopic}`,
    `What nobody tells you about ${cleanTopic}`,
  ];
}

export function ContentGeneratorTool({ kind }: { kind: GeneratorKind }) {
  const [topic, setTopic] = useState('');
  const [tone, setTone] = useState('friendly');
  const outputs = useMemo(() => buildOutputs(kind, topic, tone), [kind, topic, tone]);

  return (
    <div className="space-y-6">
      <div className="grid gap-4 sm:grid-cols-2">
        <div className="grid gap-2">
          <label className="text-sm font-semibold text-slate-700">Topic or niche</label>
          <input value={topic} onChange={(event) => setTopic(event.target.value)} className="rounded-lg border border-slate-300 p-3 outline-none focus:border-cyan-500" placeholder="Example: fitness coaching" />
        </div>
        <div className="grid gap-2">
          <label className="text-sm font-semibold text-slate-700">Tone</label>
          <select value={tone} onChange={(event) => setTone(event.target.value)} className="rounded-lg border border-slate-300 p-3 outline-none focus:border-cyan-500">
            <option value="friendly">Friendly</option>
            <option value="professional">Professional</option>
            <option value="bold">Bold</option>
            <option value="simple">Simple</option>
          </select>
        </div>
      </div>

      <div className="grid gap-3">
        {outputs.map((output, index) => (
          <div key={output} className="rounded-lg border border-slate-200 bg-slate-50 p-4">
            <div className="flex items-center justify-between gap-3">
              <p className="text-xs font-bold uppercase tracking-wide text-cyan-700">{generatorLabels[kind]} {index + 1}</p>
              <CopyButton value={output} />
            </div>
            <p className="mt-2 text-slate-900">{output}</p>
          </div>
        ))}
      </div>
    </div>
  );
}

export function TextSummarizerTool() {
  const [text, setText] = useState('');
  const summary = useMemo(() => {
    const sentences = text
      .replace(/\s+/g, ' ')
      .split(/(?<=[.!?])\s+/)
      .map((sentence) => sentence.trim())
      .filter(Boolean);

    if (!sentences.length) return '';
    return sentences.slice(0, Math.min(3, sentences.length)).join(' ');
  }, [text]);
  const words = text.trim() ? text.trim().split(/\s+/).length : 0;
  const summaryWords = summary.trim() ? summary.trim().split(/\s+/).length : 0;

  return (
    <div className="space-y-6">
      <textarea
        value={text}
        onChange={(event) => setText(event.target.value)}
        className="min-h-64 w-full rounded-lg border border-slate-300 p-4 text-slate-900 outline-none focus:border-cyan-500"
        placeholder="Paste long text here..."
      />
      <div className="rounded-lg border border-slate-200 bg-slate-50 p-5">
        <div className="flex items-center justify-between gap-3">
          <p className="text-sm font-bold uppercase tracking-wide text-cyan-700">Summary</p>
          <CopyButton value={summary} />
        </div>
        <p className="mt-3 leading-7 text-slate-900">{summary || 'Your summary will appear here.'}</p>
        <p className="mt-4 text-xs text-slate-500">Original: {words} words · Summary: {summaryWords} words</p>
      </div>
    </div>
  );
}
