'use client';

import { forwardRef, HTMLAttributes } from 'react';
import { cn } from '@/lib/utils';
import { Copy, Check } from 'lucide-react';
import { useState, useCallback } from 'react';

export interface CodePanelProps extends HTMLAttributes<HTMLDivElement> {
  code: string;
  language?: string;
  lineNumbers?: boolean;
  highlightLine?: number;
  theme?: 'light' | 'dark';
  showCopyButton?: boolean;
  maxHeight?: string;
}

const languageColors: Record<string, string> = {
  javascript: '#F7DF1E',
  typescript: '#3178C6',
  python: '#3776AB',
  java: '#ED8B00',
  cpp: '#00599C',
  rust: '#CE422B',
  go: '#00ADD8',
};

// Allowlist of supported languages for security
const allowedLanguages = new Set(Object.keys(languageColors));

export const CodePanel = forwardRef<HTMLDivElement, CodePanelProps>(
  ({ className, code, language = 'text', lineNumbers = true, highlightLine, theme = 'light', showCopyButton = true, maxHeight = '400px', ...props }, ref) => {
    const [copied, setCopied] = useState(false);

    const handleCopy = useCallback(async () => {
      await navigator.clipboard.writeText(code);
      setCopied(true);
      setTimeout(() => setCopied(false), 2000);
    }, [code]);

    // Validate language against allowlist to prevent CSS injection
    const safeLanguage = allowedLanguages.has(language.toLowerCase()) ? language.toLowerCase() : 'text';
    const badgeColor = languageColors[safeLanguage] || 'var(--color-muted)';

    const lines = code.split('\n');

    return (
      <div
        ref={ref}
        className={cn(
          'relative rounded-lg border border-[var(--color-border-default)] bg-[var(--color-bg-elevated)] overflow-hidden',
          'font-mono',
          className
        )}
        style={{ maxHeight }}
        {...props}
      >
        {/* Header */}
        {(language || showCopyButton) && (
          <div className="flex items-center justify-between px-4 py-2 border-b border-[var(--color-border-default)] bg-[var(--color-paper-dark)]">
            <div className="flex items-center gap-2">
              {language && (
                <span
                  className="text-xs font-medium px-2 py-0.5 rounded text-white"
                  style={{ backgroundColor: badgeColor }}
                >
                  {language}
                </span>
              )}
            </div>
            {showCopyButton && (
              <button
                onClick={handleCopy}
                className="p-1.5 rounded text-[var(--color-text-secondary)] hover:text-[var(--color-text-primary)] hover:bg-[var(--color-border-default)] transition-colors"
                aria-label="Copy code"
              >
                {copied ? (
                  <Check className="w-4 h-4 text-[var(--color-accent)]" aria-hidden="true" />
                ) : (
                  <Copy className="w-4 h-4" aria-hidden="true" />
                )}
              </button>
            )}
          </div>
        )}

        {/* Code Content */}
        <div className="p-4 overflow-x-auto" style={{ fontSize: 'var(--text-code-sm)', lineHeight: 'var(--leading-code)' }}>
          <table className="w-full border-collapse">
            <tbody>
              {lines.map((line, index) => {
                const lineNumber = index + 1;
                const isHighlighted = highlightLine === lineNumber;

                return (
                  <tr key={lineNumber} className={cn(isHighlighted && 'bg-[var(--color-primary-bg)]')}>
                    {lineNumbers && (
                      <td
                        className={cn(
                          'w-10 text-right pr-4 select-none',
                          'text-[var(--color-text-muted)]',
                          isHighlighted && 'text-[var(--color-primary)] font-medium'
                        )}
                        style={{ userSelect: 'none' }}
                        aria-hidden="true"
                      >
                        {lineNumber}
                      </td>
                    )}
                    <td className="whitespace-pre-wrap">
                      <code
                        className={cn(
                          'block',
                          isHighlighted && 'bg-[var(--color-primary-bg)] px-1 -mx-1 rounded'
                        )}
                      >
                        {line || '\u00A0'}
                      </code>
                    </td>
                  </tr>
                );
              })}
            </tbody>
          </table>
        </div>

        {/* Highlight indicator */}
        {highlightLine && (
          <div
            className="absolute left-0 top-0 bottom-0 w-1 bg-[var(--color-primary)]"
            style={{
              top: `calc(60px + ${(highlightLine - 1) * 1.5 * 13}px)`,
              height: '1.5 * 13px',
            }}
            aria-hidden="true"
          />
        )}
      </div>
    );
  }
);

CodePanel.displayName = 'CodePanel';