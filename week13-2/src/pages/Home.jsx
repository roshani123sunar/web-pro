import { Link } from 'react-router-dom'
export default function Home() {
  return (
<section className="hero" id="home">
            <div className="container hero-inner">

                <div>
                    <div className="eyebrow">Hello, welcome to my little space</div>

                    <h1>Hi, I'm<br />Roshani Sunar.</h1>

                    <p>
                        I'm from Nepal and currently studying Computer
                        Engineering in South Korea. I enjoy learning,
                        discovering new places, and making memories
                        along the way.
                    </p>

                    <div className="hero-buttons">
                        <Link className="button" to="/about">Get to know me</Link>
                        <Link className="button secondary" to="/projects">My projects</Link>
                    </div>
                </div>

                <div className="photo-wrap">
                    <div className="photo-frame">
                        <img src="../profile.jpg"
                             alt="Roshani at a riverside night view in South Korea" />
                    </div>
                </div>

            </div>
        </section>
  )
}
