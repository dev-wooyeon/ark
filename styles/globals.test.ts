import fs from 'node:fs';
import path from 'node:path';
import { describe, expect, it } from 'vitest';

const globalsPath = path.resolve(process.cwd(), 'styles/globals.css');
const globalsContent = fs.readFileSync(globalsPath, 'utf8');
const mobileViewportPath = path.resolve(
  process.cwd(),
  'styles/viewport/mobile.css'
);
const mobileViewportContent = fs.readFileSync(mobileViewportPath, 'utf8');
const tabletViewportPath = path.resolve(
  process.cwd(),
  'styles/viewport/tablet.css'
);
const tabletViewportContent = fs.readFileSync(tabletViewportPath, 'utf8');
const tokensPath = path.resolve(process.cwd(), 'styles/tokens.css');
const tokensContent = fs.readFileSync(tokensPath, 'utf8');

describe('globals styles', () => {
  it('defines mobile navigation state variables at root', () => {
    expect(globalsContent).toContain(':root {');
    expect(globalsContent).toContain('--mobile-bottom-nav-height: 0px;');
    expect(globalsContent).toContain('--mobile-bottom-nav-offset: 0px;');
  });

  it('defines mobile-nav related z-index custom properties', () => {
    expect(tokensContent).toContain('--z-mobile-top-header');
    expect(tokensContent).toContain('--z-mobile-bottom-nav');
  });

  it('supports reduced motion preferences', () => {
    expect(globalsContent).toContain('@media (prefers-reduced-motion: reduce)');
    expect(globalsContent).toContain('animation-duration: 0.01ms !important');
  });

  it('keeps body color transitions scoped instead of animating every element', () => {
    expect(globalsContent).toContain(
      'background-color var(--duration-150) var(--ease-default)'
    );
    expect(globalsContent).not.toMatch(
      /\*,\s*\*::before,\s*\*::after\s*\{[^}]*transition-property:/
    );
  });

  it('uses Tossface-aware font stack for article prose', () => {
    expect(tokensContent).toContain('--font-sans-emoji:');
    expect(tokensContent).toContain("'Pretendard', 'Tossface Safe'");
    expect(globalsContent).toContain('.prose {');
    expect(globalsContent).toContain('font-family: var(--font-sans-emoji);');
  });

  it('uses mobile-readable prose sizing and spacing tokens', () => {
    expect(tokensContent).toContain('--text-meta: 0.75rem;');
    expect(tokensContent).toContain('--text-entry: 0.9375rem;');
    expect(tokensContent).toContain('--text-article-title: 1.625rem;');
    expect(tokensContent).toContain('--text-article-title-lg: 1.875rem;');
    expect(tokensContent).toContain('--leading-prose: 1.8;');
    expect(tokensContent).toContain('--text-reading: 1rem;');
    expect(globalsContent).toContain('font-size: var(--text-reading);');
    expect(globalsContent).toContain('line-height: var(--leading-prose);');
    expect(mobileViewportContent).toContain('@media (max-width: 767px)');
  });

  it('uses a compact single-column mobile shell and article entry scale', () => {
    expect(mobileViewportContent).toContain(
      "grid-template-areas:\n      'identity navigation'\n      'content content'\n      'footer footer';"
    );
    expect(globalsContent).toContain('.ark-article-title {');
    expect(globalsContent).toContain('font-size: var(--text-article-title);');
    expect(globalsContent).toContain('.ark-article-meta {');
    expect(globalsContent).toContain(
      '.prose h1 {\n  font-size: var(--text-prose-h1);'
    );
    expect(globalsContent).toContain(
      '.prose h3 {\n  font-size: var(--text-prose-h3);'
    );
  });

  it('loads the reference Latin typeface with Korean and emoji fallbacks', () => {
    expect(globalsContent).toContain("url('/fonts/OverusedGrotesk-VF.woff2')");
    expect(tokensContent).toContain("'Overused Grotesk', 'Pretendard', 'Tossface Safe'");
  });

  it('keeps inline code lighter than fenced code blocks', () => {
    expect(tokensContent).toContain('--color-code-inline-bg: #d8d8dc;');
    expect(tokensContent).toContain('--color-code-inline-fg: #52525b;');
    expect(tokensContent).toContain('--color-code-bg: #252525;');
    expect(globalsContent).toContain(
      '.prose :not(pre) > code {\n  background-color: var(--color-code-inline-bg);'
    );
  });

  it('keeps the desktop identity, content, and navigation columns together', () => {
    expect(globalsContent).toContain(
      'grid-template-columns: minmax(0, 2fr) minmax(0, 6fr) minmax(0, 4fr);'
    );
    expect(globalsContent).not.toContain(
      '@media (min-width: 768px) and (max-width: 1199px)'
    );
  });

  it('gives the active primary link a non-color state', () => {
    expect(globalsContent).toContain(
      ".ark-site-primary-link[aria-current='page']"
    );
    expect(globalsContent).toMatch(/\.ark-site-primary-link\[aria-current='page'\] \{\s*font-weight: var\(--font-medium\);/);
  });

  it('keeps intro and primary navigation at base size across viewports', () => {
    expect(tabletViewportContent).not.toContain('.ark-home-statement');
    expect(globalsContent).toMatch(/\.ark-site-primary-link \{[^}]*font-size: var\(--text-base\);[^}]*font-weight: var\(--font-normal\);/);
  });

  it('uses semantic surface tokens for article content', () => {
    expect(globalsContent).toContain('color: var(--color-text-secondary);');
    expect(globalsContent).toContain(
      'background-color: var(--color-bg-secondary);'
    );
    expect(globalsContent).toContain('border-radius: var(--radius-content);');
  });

  it('keeps wide article tables scrollable on mobile', () => {
    expect(mobileViewportContent).toMatch(
      /@media \(max-width: 767px\)[\s\S]*\.prose table \{[\s\S]*display: block;[\s\S]*overflow-x: auto;/
    );
  });

  it('defines high contrast color overrides', () => {
    expect(tokensContent).toContain('@media (prefers-contrast: more)');
    expect(globalsContent).toContain('@media (prefers-contrast: more)');
  });
});
