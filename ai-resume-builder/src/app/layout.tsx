export const metadata = {
  title: 'AI Resume Builder for Big Tech',
  description: 'Tailor your resume to big tech job descriptions using AI.'
};

import './globals.css';
import type { ReactNode } from 'react';

export default function RootLayout({ children }: { children: ReactNode }) {
  return (
    <html lang="en">
      <body>
        <div className="container-max py-8">
          <header className="mb-8">
            <h1 className="text-2xl font-semibold">AI Resume Builder — Big Tech Focus</h1>
            <p className="text-gray-600 mt-1">Optimize for FAANG+ rubrics and ATS parsing.</p>
          </header>
          {children}
        </div>
      </body>
    </html>
  );
}
