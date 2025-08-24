"use client";

import { useState } from 'react';
import TextArea from '@/components/TextArea';
import ResultCard from '@/components/ResultCard';

type CompanyKey = 'google' | 'amazon' | 'meta' | 'apple' | 'microsoft' | '';

export default function HomePage() {
  const [jobDescription, setJobDescription] = useState('');
  const [rawResume, setRawResume] = useState('');
  const [company, setCompany] = useState<CompanyKey>('');
  const [loading, setLoading] = useState(false);
  const [result, setResult] = useState('');
  const [error, setError] = useState<string | null>(null);

  async function onGenerate() {
    setLoading(true);
    setError(null);
    setResult('');
    try {
      const res = await fetch('/api/tailor', {
        method: 'POST',
        headers: { 'content-type': 'application/json' },
        body: JSON.stringify({
          jobDescription,
          rawResume,
          targetCompany: company || undefined
        })
      });
      const json = await res.json();
      if (!res.ok) throw new Error(json.error || 'Failed to generate');
      setResult(json.result);
    } catch (e: unknown) {
      setError(e instanceof Error ? e.message : 'Something went wrong');
    } finally {
      setLoading(false);
    }
  }

  const disabled = loading || jobDescription.length < 30 || rawResume.length < 30;

  return (
    <main className="space-y-6">
      <div className="grid grid-cols-1 gap-6 md:grid-cols-2">
        <TextArea
          label="Job Description"
          hint="Paste the exact JD from the big-tech role."
          rows={14}
          value={jobDescription}
          onChange={(e) => setJobDescription(e.target.value)}
        />
        <TextArea
          label="Your Resume (raw text)"
          hint="Paste your current resume content."
          rows={14}
          value={rawResume}
          onChange={(e) => setRawResume(e.target.value)}
        />
      </div>

      <div className="flex flex-wrap items-center gap-3">
        <select
          className="rounded-md border border-gray-300 bg-white p-2 shadow-sm focus:border-primary focus:outline-none"
          value={company}
          onChange={(e) => setCompany(e.target.value as CompanyKey)}
        >
          <option value="">No specific company</option>
          <option value="google">Google</option>
          <option value="amazon">Amazon</option>
          <option value="meta">Meta</option>
          <option value="apple">Apple</option>
          <option value="microsoft">Microsoft</option>
        </select>

        <button
          onClick={onGenerate}
          disabled={disabled}
          className="rounded-md bg-primary px-4 py-2 font-medium text-white hover:bg-primary-dark disabled:cursor-not-allowed disabled:opacity-50"
        >
          {loading ? 'Generating…' : 'Tailor Resume'}
        </button>
      </div>

      {error ? <div className="text-sm text-red-600">{error}</div> : null}
      {result ? <ResultCard title="Tailored Resume" content={result} /> : null}
    </main>
  );
}
