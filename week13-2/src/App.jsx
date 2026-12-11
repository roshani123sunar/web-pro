import { Routes, Route } from 'react-router-dom'
import Layout from './Layout'
import Home from './pages/Home'
import About from './pages/About'
import Projects from './pages/Projects'
import ProjectDetail from './pages/ProjectDetail'
import Contact from './pages/Contact'
import { Courses, CourseDetail } from './pages/Courses'
import { Exercises, LinkDemo, Review, Redirect, Success } from './pages/Exercises'
import NotFound from './pages/NotFound'

export default function App() {
  return (
    <Routes>
      <Route path="/" element={<Layout />}>
        <Route index element={<Home />} />
        <Route path="about" element={<About />} />
        <Route path="projects" element={<Projects />} />
        <Route path="projects/:id" element={<ProjectDetail />} />
        <Route path="contact" element={<Contact />} />
        <Route path="courses" element={<Courses />} />
        <Route path="courses/:id" element={<CourseDetail />} />
        <Route path="exercises" element={<Exercises />}>
          <Route index element={<LinkDemo />} />
          <Route path="products/:productId/reviews/:reviewId" element={<Review />} />
          <Route path="redirect" element={<Redirect />} />
          <Route path="success" element={<Success />} />
        </Route>
        <Route path="*" element={<NotFound />} />
      </Route>
    </Routes>
  )
}
