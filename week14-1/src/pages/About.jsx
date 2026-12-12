import useFetch from '../hooks/useFetch'
import { API, USER } from '../github'
import { Spinner, ErrorMessage } from '../Status'

function Profile() {
  const { data: user, loading, error } = useFetch(`${API}/users/${USER}`)
  if (loading) return <Spinner />
  if (error) return <ErrorMessage message={error} />
  return (
    <section><div className="container about-card">
      <img className="avatar" src={user.avatar_url} alt={`GitHub avatar of ${user.login}`} />
      <h2>{user.name || user.login}</h2>
      <p>{user.bio || 'No bio on GitHub yet.'}</p>
      <p>{user.followers} followers, {user.public_repos} public repositories</p>
      <a href={user.html_url}>View GitHub profile</a>
    </div></section>
  )
}

export default function About() {
  return (
<>
<Profile />
<section id="about">
            <div className="container">

                <div className="section-heading">
                    <div className="eyebrow">A little about me</div>
                    <h2>My Story</h2>
                </div>

                <div className="about-card">
                    <p>
                        I'm Roshani, originally from Nepal and currently
                        studying in South Korea. I love traveling,
                        exploring new places, taking photos, and spending
                        time with my friends. I believe every day is a
                        new chance to learn and grow.
                    </p>
                </div>

                <div className="hobby-grid">

                    <div className="small-card">
                        <div className="emoji">✈️</div>
                        <h3>Traveling</h3>
                        <p>Discovering new places and cultures.</p>
                    </div>

                    <div className="small-card">
                        <div className="emoji">📷</div>
                        <h3>Photography</h3>
                        <p>Capturing little moments and memories.</p>
                    </div>

                    <div className="small-card">
                        <div className="emoji">☕</div>
                        <h3>Time with friends</h3>
                        <p>Enjoying conversations and good memories.</p>
                    </div>

                </div>
            </div>
        </section>
<section className="dreams">
            <div className="container">

                <div className="section-heading">
                    <div className="eyebrow">Looking ahead</div>
                    <h2>My Dreams</h2>
                </div>

                <div className="dream-box">
                    I want to become independent, build a successful
                    career, support my family, and travel around the world.
                    I'm taking small steps every day to make these dreams
                    come true.
                </div>

            </div>
        </section>
<section id="education">
            <div className="container">

                <div className="section-heading">
                    <div className="eyebrow">What I'm learning</div>
                    <h2>Education</h2>
                </div>

                <div className="education-box">
                    <h3>Gachon University</h3>
                    <p>Computer Engineering</p>
                    <p>South Korea</p>
                </div>

            </div>
        </section>
<section id="skills">
            <div className="container">

                <div className="section-heading">
                    <div className="eyebrow">Things I'm developing</div>
                    <h2>My Skills</h2>
                    <p className="section-intro">
                        I'm building my knowledge step by step through
                        classes and practice.
                    </p>
                </div>

                <div className="skill-grid">
                    <div className="skill">HTML</div>
                    <div className="skill">CSS</div>
                    <div className="skill">Python</div>
                    <div className="skill">C++</div>
                    <div className="skill">Problem Solving</div>
                    <div className="skill">Communication</div>
                    <div className="skill">Teamwork</div>
                    <div className="skill">Willingness to Learn</div>
                </div>

            </div>
        </section>
</>
  )
}
