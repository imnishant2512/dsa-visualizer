import * as monaco from 'monaco-editor';
import { loader } from '@monaco-editor/react';
// monaco-editor's `exports` map rewrites "./*" to "./esm/vs/*.js", so the
// worker entry points are addressed without the esm/vs prefix.
import editorWorker from 'monaco-editor/editor/editor.worker?worker';
import tsWorker from 'monaco-editor/language/typescript/ts.worker?worker';
import { MONACO_THEME } from './monacoTheme';

/*
 * `@monaco-editor/react` defaults to fetching the editor from
 * cdn.jsdelivr.net at runtime. That leaves the deployed app broken offline,
 * broken behind a strict CSP, and pinned to a *different* Monaco version than
 * the one in package-lock (the CDN default was 0.55.1 against 0.56.0 installed).
 *
 * Pointing the loader at the bundled copy makes the build self-contained. The
 * weight is paid for by lazy-loading this whole domain in the router, so the
 * editor is only downloaded when someone actually opens /ide.
 */
declare global {
  var MonacoEnvironment: monaco.Environment | undefined;
}

globalThis.MonacoEnvironment = {
  getWorker(_workerId: string, label: string) {
    // JavaScript is the only language we hand to the richer TypeScript worker;
    // the rest just need tokenization, which the core editor worker provides.
    if (label === 'typescript' || label === 'javascript') return new tsWorker();
    return new editorWorker();
  },
};

/*
 * The stock vs-dark theme is a cool blue-grey #1e1e1e box inside the warm
 * #201e1d page. Monaco cannot read CSS custom properties, so these are literal
 * copies of the tokens in src/shared/styles/variables.css. Change them together.
 */
monaco.editor.defineTheme(MONACO_THEME, {
  base: 'vs-dark',
  inherit: true,
  rules: [
    // Syntax colours are editor-only and have no token. Keywords use
    // --accent-soft and numbers --v-compare; strings reuse the IDE verdict's
    // pass green.
    { token: 'comment', foreground: '9c9897', fontStyle: 'italic' },
    { token: 'keyword', foreground: 'ff9783' },
    { token: 'string', foreground: '7ee0bd' },
    { token: 'number', foreground: 'f0e442' },
  ],
  colors: {
    'editor.background': '#191817', // --bg-sunken
    'editor.foreground': '#f3f2f2', // --text
    'editorLineNumber.foreground': '#8a8685',
    'editorLineNumber.activeForeground': '#f3f2f2', // --text
    'editor.lineHighlightBackground': '#2a2827', // --bg-raised
    'editor.selectionBackground': '#ec30134d', // --accent at 30%
    'editorCursor.foreground': '#ec3013', // --accent
    'editorIndentGuide.background1': '#2a2827', // --bg-raised
    'editorWidget.background': '#2a2827', // --bg-raised
    'editorWidget.border': '#f3f2f266', // --rule
  },
});

loader.config({ monaco });
