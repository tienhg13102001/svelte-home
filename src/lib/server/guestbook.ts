export interface Entry {
  id: number;
  name: string;
  message: string;
}

const entries: Entry[] = [{ id: 1, name: 'Svelte', message: 'Chào bạn!' }];

export function getEntries(): Entry[] {
  return entries;
}

export function addEntry(name: string, message: string) {
  entries.unshift({ id: Date.now(), name, message });
}

export function removeEntry(id: number) {
  const index = entries.findIndex((e) => e.id === id);
  if (index !== -1) entries.splice(index, 1);
}