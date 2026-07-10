import CourseCard from './CourseCard'

// Six cards, hand-written. Every card is the same component with a different object.
// Notice how repetitive and error-prone this is — one typo per card, six chances to
// get a number wrong. Lab 3.3 deletes all of this and replaces it with courses.map().
export default function CourseGrid() {
  return (
    <div className="grid">
      <CourseCard
        course={{
          id: 1,
          emoji: '⚛️',
          title: 'React Fundamentals',
          category: 'Frontend',
          level: 'Beginner',
          price: 480,
          hours: 16,
          rating: 4.8,
          seats: 12,
          summary: 'Components, props and state — the three ideas the whole library is built on.',
        }}
      />
      <CourseCard
        course={{
          id: 2,
          emoji: '🪝',
          title: 'Mastering React Hooks',
          category: 'Frontend',
          level: 'Intermediate',
          price: 620,
          hours: 16,
          rating: 4.9,
          seats: 8,
          summary: 'useState, useEffect, useRef, useContext, useReducer and hooks you write yourself.',
        }}
      />
      <CourseCard
        course={{
          id: 3,
          emoji: '🗄️',
          title: 'Full Stack with Neon',
          category: 'Backend',
          level: 'Intermediate',
          price: 750,
          hours: 24,
          rating: 4.7,
          seats: 15,
          summary: 'Give your React app a real Postgres database, authentication and row-level security.',
        }}
      />
      <CourseCard
        course={{
          id: 4,
          emoji: '🤖',
          title: 'Vibe Coding with AI',
          category: 'AI',
          level: 'Beginner',
          price: 390,
          hours: 8,
          rating: 5.0,
          seats: 20,
          summary: 'Ship real software by prompting, reading and correcting an AI coding agent.',
        }}
      />
      <CourseCard
        course={{
          id: 5,
          emoji: '🧭',
          title: 'React Router In Depth',
          category: 'Frontend',
          level: 'Intermediate',
          price: 520,
          hours: 12,
          rating: 4.6,
          seats: 10,
          summary: 'Nested layouts, dynamic segments, search params and routes that guard themselves.',
        }}
      />
      <CourseCard
        course={{
          id: 6,
          emoji: '🧪',
          title: 'Testing React Apps',
          category: 'Quality',
          level: 'Advanced',
          price: 690,
          hours: 16,
          rating: 4.5,
          seats: 6,
          summary: 'Vitest and Testing Library: prove your components behave the way users expect.',
        }}
      />
    </div>
  )
}
