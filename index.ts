/// <reference types="vite/client" />

// A language is a folder next to this file; nothing has to be listed here.
const files = import.meta.glob<Record<string, string>>('./*/*.json', {
  eager: true,
  import: 'default',
});

export const resources: Record<string, Record<string, Record<string, string>>> = {};
for (const [path, strings] of Object.entries(files)) {
  const [, language, file] = path.split('/');
  (resources[language] ??= {})[file.replace('.json', '')] = strings;
}

export const namespaces = Object.keys(resources.en);
