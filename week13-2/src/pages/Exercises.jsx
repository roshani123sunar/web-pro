import { Link, NavLink, Outlet, useParams, useNavigate } from 'react-router-dom'
export function Exercises() {
  return (
    <>
      <h1>Router exercises</h1>
      <nav>
        <NavLink to="/exercises" end>1. Link or anchor</NavLink>
        <NavLink to="products/42/reviews/7">2. URL parameters</NavLink>
        <NavLink to="redirect">3. Replace redirect</NavLink>
      </nav>
      <div className="card"><Outlet /></div>
      <p>4. Outlet: the box above is an &lt;Outlet /&gt;. The heading and tabs stay while the child route changes.</p>
    </>
  )
}
export function LinkDemo() {
  return <><p>Link changes the page without reloading, so state stays. A plain anchor reloads the whole app.</p><Link to="/about">Link to About</Link> | <a href="#/about" onClick={() => setTimeout(() => location.reload())}>Anchor with reload</a></>
}
export function Review() {
  const { productId, reviewId } = useParams()
  return <p>Product {productId}, review {reviewId}. Both come from useParams() as strings.</p>
}
export function Redirect() {
  const navigate = useNavigate()
  return <form onSubmit={e => { e.preventDefault(); navigate('/exercises/success', { replace: true }) }}><p>After submitting, Back will skip this form.</p><button>Submit</button></form>
}
export function Success() {
  return <p>Success! Press the browser Back button: this form is no longer in history.</p>
}
