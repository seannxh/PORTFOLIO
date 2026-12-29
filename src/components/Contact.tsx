import { about, links } from '../content'

export default function Contact() {
  return (
    <footer id="contact" className="band">
      <h2>{about.title}</h2>
      <p className="lead">{about.text}</p>
      <p className="email">
        <a href={`mailto:${links.email}`}>{links.email}</a>
      </p>
      <div className="buttons">
        <a className="button main" href={links.resume} target="_blank" rel="noreferrer">
          View my resume
        </a>
        <a className="button" href={links.github}>GitHub</a>
        <a className="button" href={links.linkedin}>LinkedIn</a>
      </div>
    </footer>
  )
}
