import { courses } from './data/courses'
import Navbar from './components/Navbar'
import Hero from './components/Hero'
import Section from './components/Section'
import CourseGrid from './components/CourseGrid'
import Footer from './components/Footer'

// App owns the data now and passes it down as a prop (one-way data flow, parent → child).
// CourseGrid no longer hardcodes anything — hand it any array of courses and it renders it.
export default function App() {
  return (
    <>
      <Navbar />
      <Hero />
      <Section
        title="Course catalogue"
        subtitle="Six courses to take you from your first component to full-stack."
      >
        <CourseGrid courses={courses} />
      </Section>
      <Footer />
    </>
  )
}
