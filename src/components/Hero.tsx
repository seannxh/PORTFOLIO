import { intro, links } from '../content'
import photo from '../assets/sean.webp'
import photoSmall from '../assets/sean-small.webp'

export default function Hero() {
  return (
    <header className="hero">
      <div className="hero-text">
        <nav aria-label="Main">
          <img src="/rocket.png" alt="" width="44" height="44" />
          <a href="#experience">Experience</a>
          <a href="#projects">Projects</a>
          <a href="#contact">Contact</a>
        </nav>

        <div className="hero-body">
          <h1>{intro.name}</h1>
          <p className="lead">{intro.lead}</p>
          <p>{intro.now}</p>
          <div className="buttons">
            <a className="button main" href={links.resume} target="_blank" rel="noreferrer">
              View my resume
            </a>
            <a className="button" href={links.github}>GitHub</a>
            <a className="button" href={links.linkedin}>LinkedIn</a>
          </div>
        </div>

        <ul className="facts">
          {intro.facts.map((fact) => (
            <li key={fact}>{fact}</li>
          ))}
        </ul>
      </div>

      <img
        className="photo"
        src={photo}
        srcSet={`${photoSmall} 540w, ${photo} 900w`}
        sizes="(max-width: 760px) 100vw, 42vw"
        width="900"
        height="1200"
        alt="Sean Noh"
      />
    </header>
  )
}
