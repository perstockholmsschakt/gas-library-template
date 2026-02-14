/**
 * Genererar dist/stubs.js med tomma funktionsdeklarationer för varje
 * exporterad funktion i biblioteket, inklusive JSDoc-dokumentation.
 *
 * GAS-editorns statiska analys hittar bara top-level `function foo() {}`
 * och inte funktioner som tilldelas via globalThis i bundle.js.
 * Stubbarna gör att editorn känner igen funktionerna och ger intellisense
 * med dokumentation och parameternamn.
 *
 * Vid körning i GAS skrivs stubbarna över av de riktiga implementationerna
 * från bundle.js (som körs innan stubs.js pga. filnamnsordningen).
 */

import { readFileSync, writeFileSync } from 'fs';

const dts = readFileSync('dist/types/index.d.ts', 'utf-8');

// Steg 1: Extrahera JSDoc-block per funktionsnamn
const jsdocMap = new Map();
const jsdocPattern = /(\/\*\*[\s\S]*?\*\/)\s+export declare function (\w+)/g;
let m;
while ((m = jsdocPattern.exec(dts)) !== null) {
  jsdocMap.set(m[2], m[1]);
}

// Steg 2: Extrahera alla exporterade funktioner med parametrar
const fnPattern = /export declare function (\w+)\(([^)]*)\)/g;
const stubs = [];
const names = [];

while ((m = fnPattern.exec(dts)) !== null) {
  const [, name, rawParams] = m;
  names.push(name);

  // Extrahera parameternamn utan typer (t.ex. "name: string" → "name")
  const params = rawParams
    .split(',')
    .map((p) => p.trim().split(':')[0].trim().replace(/\?$/, ''))
    .filter(Boolean)
    .join(', ');

  const jsdoc = jsdocMap.get(name);
  stubs.push(jsdoc
    ? `${jsdoc}\nfunction ${name}(${params}) {}`
    : `function ${name}(${params}) {}`
  );
}

if (stubs.length === 0) {
  console.warn('Inga exporterade funktioner hittades i dist/types/index.d.ts');
  process.exit(1);
}

const output = [
  '// Stub-deklarationer för GAS-editorns intellisense.',
  '// Den verkliga implementationen finns i bundle.js.',
  '// Dessa funktioner skrivs över vid körning av bundle.js.',
// Filen heter _stubs.js (med underscore) så att GAS kör den FÖRE bundle.js',
// (GAS sorterar filer alfabetiskt och "_" < "b" i ASCII).',
  '',
  stubs.join('\n\n'),
  '',
].join('\n');

writeFileSync('dist/_stubs.js', output);
console.log(`Stubs genererade för: ${names.join(', ')}`);
