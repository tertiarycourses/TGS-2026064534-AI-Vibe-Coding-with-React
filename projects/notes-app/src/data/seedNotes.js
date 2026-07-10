// Seeded into state only when localStorage is empty (the very first run). Once
// the user has any stored notes, useLocalStorage returns those instead and this
// array is never looked at again.
export const seedNotes = [
  {
    id: 'seed-1',
    title: 'Welcome to QuickNotes',
    body: 'Edit or delete this note, or add your own with the "New note" button. Everything you do is saved to your browser and survives a refresh.',
    tag: 'Getting started',
    createdAt: 1,
  },
  {
    id: 'seed-2',
    title: 'Groceries',
    body: 'Oat milk, coffee beans, spinach, pasta, tinned tomatoes.',
    tag: 'Errands',
    createdAt: 2,
  },
  {
    id: 'seed-3',
    title: 'Read up on useEffect cleanup',
    body: 'Why the returned function runs before the next effect, not only on unmount. The debounce here is the concrete example.',
    tag: 'Learning',
    createdAt: 3,
  },
  {
    id: 'seed-4',
    title: 'Try the search box',
    body: 'Type "use" and watch the list wait ~300ms before it filters. That pause is the useDebounce hook.',
    tag: 'Getting started',
    createdAt: 4,
  },
]
