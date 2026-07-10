import Navbar from './components/Navbar'
import Hero from './components/Hero'
import Section from './components/Section'
import CourseGrid from './components/CourseGrid'
import Footer from './components/Footer'

// App is now a composition of small components instead of one long file.
// It reads like a table of contents for the page.
export default function App() {
  return (
    <>
      <Navbar />
      <Hero />
      <Section
        title="Course catalogue"
        subtitle="Six courses to take you from your first component to full-stack."
      >
        <CourseGrid />
      </Section>
      <Footer />
    </>
  )
}
