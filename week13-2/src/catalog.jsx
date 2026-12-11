import { createRoot } from 'react-dom/client'
import { HashRouter, Routes, Route, Link } from 'react-router-dom'
import Layout from './Layout'
import NotFound from './pages/NotFound'
import './catalog.css'
import { Courses, CourseDetail } from './pages/Courses'
const links = [['/', 'Home'], ['/courses', 'Courses'], ['/about', 'About']]
const Home = () => (
  <div className="hero">
    <h1>Find your next course</h1>
    <p>Browse this semester’s classes and open one to see its details.</p>
    <Link className="pill" to="/courses">Browse courses</Link>
  </div>
)
createRoot(document.getElementById('root')).render(
  <HashRouter>
    <Routes>
      <Route element={<Layout links={links} title="Course Catalog" />}>
        <Route index element={<Home />} />
        <Route path="courses" element={<Courses />} />
        <Route path="courses/:id" element={<CourseDetail />} />
        <Route path="about" element={<><h1>About this catalog</h1><p>A React Router practice app by Roshani.</p></>} />
        <Route path="*" element={<NotFound />} />
      </Route>
    </Routes>
  </HashRouter>
)
