// A layout component. It knows nothing about courses — it only knows how to frame
// a titled block of content. Whatever you nest between <Section>...</Section> arrives
// as the special `children` prop and gets rendered where {children} appears.
// This is "composition over configuration": pass content in, don't add more props.
export default function Section({ title, subtitle, children }) {
  return (
    <section className="container" id="catalogue">
      <h2>{title}</h2>
      {subtitle && <p className="muted">{subtitle}</p>}
      {children}
    </section>
  )
}
