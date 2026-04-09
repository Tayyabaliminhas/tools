'use client';

import { useMemo, useState } from 'react';

function FieldLabel({ children }: { children: React.ReactNode }) {
  return <label className="text-sm font-semibold text-slate-700">{children}</label>;
}

function CopyButton({ value }: { value: string }) {
  const [copied, setCopied] = useState(false);

  async function copy() {
    if (!value) return;
    await navigator.clipboard.writeText(value);
    setCopied(true);
    setTimeout(() => setCopied(false), 1500);
  }

  return (
    <button type="button" onClick={copy} className="rounded-lg border border-slate-300 px-4 py-2 text-sm font-semibold text-slate-700 hover:bg-slate-100">
      {copied ? 'Copied' : 'Copy'}
    </button>
  );
}

export function WordCounterTool() {
  const [text, setText] = useState('');
  const words = text.trim() ? text.trim().split(/\s+/).length : 0;
  const characters = text.length;
  const charactersNoSpaces = text.replace(/\s/g, '').length;
  const sentences = text.trim() ? text.split(/[.!?]+/).filter((item) => item.trim()).length : 0;
  const paragraphs = text.trim() ? text.split(/\n+/).filter((item) => item.trim()).length : 0;
  const readingTime = Math.max(1, Math.ceil(words / 200));
  const speakingTime = Math.max(1, Math.ceil(words / 130));

  return (
    <div className="space-y-6">
      <textarea
        value={text}
        onChange={(event) => setText(event.target.value)}
        className="min-h-64 w-full rounded-lg border border-slate-300 p-4 text-slate-900 outline-none focus:border-cyan-500"
        placeholder="Paste or type your text here..."
      />
      <div className="grid gap-4 sm:grid-cols-3">
        {[
          ['Words', words],
          ['Characters', characters],
          ['No spaces', charactersNoSpaces],
          ['Sentences', sentences],
          ['Paragraphs', paragraphs],
          ['Reading time', `${readingTime} min`],
          ['Speaking time', `${speakingTime} min`],
        ].map(([label, value]) => (
          <div key={label} className="rounded-lg border border-slate-200 bg-slate-50 p-4">
            <p className="text-sm text-slate-500">{label}</p>
            <p className="mt-2 text-2xl font-bold text-slate-950">{value}</p>
          </div>
        ))}
      </div>
    </div>
  );
}

export function AgeCalculatorTool() {
  const [birthDate, setBirthDate] = useState('');
  const result = useMemo(() => {
    if (!birthDate) return null;
    const start = new Date(birthDate);
    const today = new Date();
    if (Number.isNaN(start.getTime()) || start > today) return null;
    let years = today.getFullYear() - start.getFullYear();
    let months = today.getMonth() - start.getMonth();
    let days = today.getDate() - start.getDate();
    if (days < 0) {
      months -= 1;
      days += new Date(today.getFullYear(), today.getMonth(), 0).getDate();
    }
    if (months < 0) {
      years -= 1;
      months += 12;
    }
    return { years, months, days };
  }, [birthDate]);

  return (
    <div className="space-y-6">
      <div className="grid gap-2">
        <FieldLabel>Date of birth</FieldLabel>
        <input type="date" value={birthDate} onChange={(event) => setBirthDate(event.target.value)} className="rounded-lg border border-slate-300 p-3 outline-none focus:border-cyan-500" />
      </div>
      <div className="rounded-lg border border-slate-200 bg-slate-50 p-6">
        {result ? (
          <p className="text-2xl font-bold text-slate-950">
            {result.years} years, {result.months} months, {result.days} days
          </p>
        ) : (
          <p className="text-slate-500">Choose a valid birth date to calculate age.</p>
        )}
      </div>
    </div>
  );
}

export function PasswordGeneratorTool() {
  const [length, setLength] = useState(16);
  const [password, setPassword] = useState('');
  const [uppercase, setUppercase] = useState(true);
  const [lowercase, setLowercase] = useState(true);
  const [numbers, setNumbers] = useState(true);
  const [symbols, setSymbols] = useState(true);

  function generate() {
    const chars = [
      uppercase ? 'ABCDEFGHJKLMNPQRSTUVWXYZ' : '',
      lowercase ? 'abcdefghijkmnopqrstuvwxyz' : '',
      numbers ? '23456789' : '',
      symbols ? '!@#$%^&*()_+-=' : '',
    ].join('') || 'abcdefghijkmnopqrstuvwxyz';
    const array = new Uint32Array(length);
    crypto.getRandomValues(array);
    setPassword(Array.from(array, (value) => chars[value % chars.length]).join(''));
  }

  return (
    <div className="space-y-6">
      <div className="grid gap-2">
        <FieldLabel>Password length: {length}</FieldLabel>
        <input type="range" min="8" max="64" value={length} onChange={(event) => setLength(Number(event.target.value))} />
      </div>
      <div className="grid gap-3 sm:grid-cols-4">
        {[
          ['Uppercase', uppercase, setUppercase],
          ['Lowercase', lowercase, setLowercase],
          ['Numbers', numbers, setNumbers],
          ['Symbols', symbols, setSymbols],
        ].map(([label, value, setter]) => (
          <label key={label as string} className="flex items-center gap-2 rounded-lg border border-slate-200 bg-slate-50 p-3 text-sm font-semibold text-slate-700">
            <input type="checkbox" checked={value as boolean} onChange={(event) => (setter as (next: boolean) => void)(event.target.checked)} />
            {label as string}
          </label>
        ))}
      </div>
      <button type="button" onClick={generate} className="rounded-lg bg-cyan-600 px-5 py-3 font-bold text-white hover:bg-cyan-700">Generate Password</button>
      <div className="flex flex-col gap-3 sm:flex-row">
        <input readOnly value={password} placeholder="Generated password" className="w-full rounded-lg border border-slate-300 p-3 font-mono text-slate-900" />
        <CopyButton value={password} />
      </div>
    </div>
  );
}

export function UnitConverterTool() {
  const [type, setType] = useState<'length' | 'weight' | 'temperature'>('length');
  const [value, setValue] = useState(1);
  const result = useMemo(() => {
    if (type === 'length') return `${value} meter = ${(value * 3.28084).toFixed(4)} feet = ${(value * 39.3701).toFixed(4)} inches`;
    if (type === 'weight') return `${value} kilogram = ${(value * 2.20462).toFixed(4)} pounds = ${(value * 35.274).toFixed(4)} ounces`;
    return `${value} Celsius = ${((value * 9) / 5 + 32).toFixed(2)} Fahrenheit = ${(value + 273.15).toFixed(2)} Kelvin`;
  }, [type, value]);

  return (
    <div className="space-y-6">
      <div className="grid gap-4 sm:grid-cols-2">
        <div className="grid gap-2">
          <FieldLabel>Convert</FieldLabel>
          <select value={type} onChange={(event) => setType(event.target.value as typeof type)} className="rounded-lg border border-slate-300 p-3">
            <option value="length">Length from meters</option>
            <option value="weight">Weight from kilograms</option>
            <option value="temperature">Temperature from Celsius</option>
          </select>
        </div>
        <div className="grid gap-2">
          <FieldLabel>Value</FieldLabel>
          <input type="number" value={value} onChange={(event) => setValue(Number(event.target.value))} className="rounded-lg border border-slate-300 p-3" />
        </div>
      </div>
      <div className="rounded-lg border border-slate-200 bg-slate-50 p-6 text-lg font-semibold text-slate-950">{result}</div>
    </div>
  );
}

export function RandomNumberTool() {
  const [min, setMin] = useState(1);
  const [max, setMax] = useState(100);
  const [count, setCount] = useState(1);
  const [result, setResult] = useState<number | null>(null);
  const [results, setResults] = useState<number[]>([]);

  function generate() {
    const lower = Math.min(min, max);
    const upper = Math.max(min, max);
    const nextResults = Array.from({ length: Math.max(1, Math.min(100, count)) }, () => Math.floor(Math.random() * (upper - lower + 1)) + lower);
    setResults(nextResults);
    setResult(nextResults[0] ?? null);
  }

  return (
    <div className="space-y-6">
      <div className="grid gap-4 sm:grid-cols-3">
        <input type="number" value={min} onChange={(event) => setMin(Number(event.target.value))} className="rounded-lg border border-slate-300 p-3" />
        <input type="number" value={max} onChange={(event) => setMax(Number(event.target.value))} className="rounded-lg border border-slate-300 p-3" />
        <input type="number" min="1" max="100" value={count} onChange={(event) => setCount(Number(event.target.value))} className="rounded-lg border border-slate-300 p-3" />
      </div>
      <button onClick={generate} className="rounded-lg bg-cyan-600 px-5 py-3 font-bold text-white hover:bg-cyan-700">Generate Number</button>
      <div className="rounded-lg border border-slate-200 bg-slate-50 p-6 text-4xl font-bold text-slate-950">{result ?? '-'}</div>
      {results.length > 1 ? (
        <div className="rounded-lg border border-slate-200 bg-slate-50 p-4 text-slate-900">{results.join(', ')}</div>
      ) : null}
    </div>
  );
}
