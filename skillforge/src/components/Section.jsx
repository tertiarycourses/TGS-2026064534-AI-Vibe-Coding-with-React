// A thin layout wrapper: a centred container with an optional heading. Anything
// you nest inside <Section>...</Section> arrives as `children`.
export default function Section({ id, title, children }) {
  return (
    <section id={id} className="container">
      {title && <h2>{title}</h2>}
      {children}
    </section>
  )
}
