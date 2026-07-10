// Static team data. In a bigger app this would come from a table too, but it
// is fine to hardcode content that never changes at runtime.
const instructors = [
  {
    id: 1,
    name: 'Dr. Maya Chen',
    emoji: '👩‍🏫',
    bio: 'Ex-Meta engineer. Teaches React and frontend architecture.',
  },
  {
    id: 2,
    name: 'Samuel Okafor',
    emoji: '👨‍💻',
    bio: 'Backend and databases. Built payment systems at scale.',
  },
  {
    id: 3,
    name: 'Aisha Rahman',
    emoji: '🤖',
    bio: 'AI practitioner. Ships LLM features and teaches vibe coding.',
  },
]

export default function Instructors() {
  return (
    <div className="grid">
      {instructors.map((person) => (
        <article key={person.id} className="card">
          <div style={{ fontSize: '2.5rem' }}>{person.emoji}</div>
          <h3>{person.name}</h3>
          <p className="muted">{person.bio}</p>
        </article>
      ))}
    </div>
  )
}
