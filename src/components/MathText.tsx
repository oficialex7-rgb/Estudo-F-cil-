import React, { useMemo } from 'react';
import katex from 'katex';

function renderLatex(latex: string, displayMode: boolean): string {
  try {
    return katex.renderToString(latex, {
      displayMode,
      throwOnError: false,
      trust: false,
      strict: false
    });
  } catch {
    return latex;
  }
}

export const MathBlock: React.FC<{ latex: string; className?: string }> = ({ latex, className = '' }) => {
  const html = useMemo(() => renderLatex(latex, true), [latex]);
  return (
    <div
      className={`overflow-x-auto py-1 text-slate-900 dark:text-slate-100 ${className}`}
      dangerouslySetInnerHTML={{ __html: html }}
    />
  );
};

type Segment =
  | { type: 'text'; value: string }
  | { type: 'bold'; value: string }
  | { type: 'math-inline'; value: string }
  | { type: 'math-block'; value: string };

function tokenize(input: string): Segment[] {
  const segments: Segment[] = [];
  let i = 0;

  while (i < input.length) {
    // Display math $$...$$
    if (input[i] === '$' && input[i + 1] === '$') {
      const end = input.indexOf('$$', i + 2);
      if (end !== -1) {
        segments.push({ type: 'math-block', value: input.slice(i + 2, end).trim() });
        i = end + 2;
        continue;
      }
    }

    // Inline math $...$ (skip currency like R$ 100 or "$ ")
    if (input[i] === '$') {
      const prevChar = i > 0 ? input[i - 1] : '';
      const nextChar = input[i + 1] || '';
      const isCurrency = prevChar === 'R' || nextChar === ' ' || nextChar === '';
      if (!isCurrency) {
        let end = -1;
        for (let j = i + 1; j < input.length; j++) {
          if (input[j] === '$' && input[j - 1] !== '\\') {
            end = j;
            break;
          }
        }
        if (end !== -1 && end > i + 1) {
          const content = input.slice(i + 1, end);
          // Heuristic: skip if it spans currency words like "100 e R$"
          if (!content.includes(' R$')) {
            segments.push({ type: 'math-inline', value: content });
            i = end + 1;
            continue;
          }
        }
      }
    }

    // Bold **...**
    if (input[i] === '*' && input[i + 1] === '*') {
      const end = input.indexOf('**', i + 2);
      if (end !== -1) {
        segments.push({ type: 'bold', value: input.slice(i + 2, end) });
        i = end + 2;
        continue;
      }
    }

    // Accumulate plain text
    let next = i + 1;
    while (next < input.length && input[next] !== '$' && !(input[next] === '*' && input[next + 1] === '*')) {
      next++;
    }
    segments.push({ type: 'text', value: input.slice(i, next) });
    i = next;
  }

  return segments;
}

export const MathText: React.FC<{ text: string; className?: string }> = ({ text, className = '' }) => {
  const segments = useMemo(() => tokenize(text || ''), [text]);

  return (
    <span className={className}>
      {segments.map((seg, idx) => {
        if (seg.type === 'math-block') {
          return (
            <span
              key={idx}
              className="block my-2 overflow-x-auto"
              dangerouslySetInnerHTML={{ __html: renderLatex(seg.value, true) }}
            />
          );
        }
        if (seg.type === 'math-inline') {
          return (
            <span
              key={idx}
              className="inline-block align-middle mx-0.5"
              dangerouslySetInnerHTML={{ __html: renderLatex(seg.value, false) }}
            />
          );
        }
        if (seg.type === 'bold') {
          return (
            <strong key={idx} className="font-bold text-slate-900 dark:text-white">
              {seg.value}
            </strong>
          );
        }
        return <React.Fragment key={idx}>{seg.value}</React.Fragment>;
      })}
    </span>
  );
};
