import { NavLink, Outlet } from 'react-router-dom'
export default function Layout({ links, title }) {
  return (
    <>
      <header><nav className="container"><div className="logo">{title}</div><div className="nav-links">{links.map(([to, text]) => <NavLink key={to} to={to} end={to === '/'}>{text}</NavLink>)}</div></nav></header>
      <main><Outlet /></main>
      <footer>Roshani Sunar · <a href="../">Week 13-2</a> · <a href="../../../">Home</a></footer>
    </>
  )
}
