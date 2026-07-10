import Section from '../components/Section'
import Instructors from '../components/Instructors'

export default function AboutPage() {
  return (
    <>
      <Section id="about" title="About SkillForge">
        <p>
          SkillForge Academy teaches developers to ship real software by
          building it — not by watching. Every course is project-first, and our
          instructors have shipped the things they teach.
        </p>
      </Section>
      <Section title="Meet your instructors">
        <Instructors />
      </Section>
    </>
  )
}
