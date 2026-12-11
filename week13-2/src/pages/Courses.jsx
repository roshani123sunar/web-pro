import { Link, useParams } from 'react-router-dom'
import { courses } from '../data'
import NotFound from './NotFound'
const Tags = ({ c }) => <div className="row"><span>{c.category}</span><span className="tag">{c.type}</span></div>
export function Courses() {
  return (
    <>
      <div className="row heading"><h1>Courses</h1><span className="tag">{courses.length} courses</span></div>
      <div className="cards">
        {courses.map(c => (
          <article className="course" key={c.id}>
            <Tags c={c} />
            <h2>{c.title}</h2>
            <p>{c.about}</p>
            <div className="row"><span>{c.credits} credits</span><Link to={`/courses/${c.id}`}>View details</Link></div>
          </article>
        ))}
      </div>
    </>
  )
}
export function CourseDetail() {
  const { id } = useParams()
  const c = courses.find(x => x.id === Number(id))
  if (!c) return <NotFound />
  return (
    <article className="course detail">
      <Tags c={c} />
      <h1>{c.title}</h1>
      <p>{c.about}</p>
      <p>Credits: {c.credits}</p>
      <Link to="/courses">Back to courses</Link>
    </article>
  )
}
