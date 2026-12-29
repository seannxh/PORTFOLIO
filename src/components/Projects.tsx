import type { ComponentType } from 'react'
import { alsoBuilding, earlier, projects, type ProjectId } from '../content'
import LedgerlyDemo from '../demos/LedgerlyDemo'
import CryptoDemo from '../demos/CryptoDemo'
import ReviewDemo from '../demos/ReviewDemo'
import DispatcherDemo from '../demos/DispatcherDemo'

const demos: Record<ProjectId, ComponentType> = {
  ledgerly: LedgerlyDemo,
  crypto: CryptoDemo,
  review: ReviewDemo,
  dispatcher: DispatcherDemo,
}

export default function Projects() {
  return (
    <section id="projects" className="band">
      <h2>Projects</h2>
      <p className="under">
        Each one has a small working piece you can try here. They use sample data and run only in your browser.
      </p>

      {projects.map((project) => {
        const Demo = demos[project.id]
        return (
          <article key={project.id} className="project">
            <div className="project-text">
              <h3>{project.name}</h3>
              <p>{project.what}</p>
              <p>
                <strong>{project.choice}</strong> {project.why}
              </p>
              <p className="quiet">{project.stack}</p>
              <p className="project-links">
                {project.links.map((link) => (
                  <a key={link.href} href={link.href}>{link.label}</a>
                ))}
              </p>
            </div>
            <div className={`demo ${project.id}`}>
              <Demo />
            </div>
          </article>
        )
      })}

      <div className="more">
        <div>
          <h3>Also building: {alsoBuilding.name}</h3>
          <p>{alsoBuilding.text}</p>
        </div>
        {earlier.map((item) => (
          <div key={item.name}>
            <h3>{item.name}</h3>
            <p>{item.text}</p>
            <p className="project-links">
              <a href={item.live}>Open</a>
              <a href={item.code}>Code</a>
            </p>
          </div>
        ))}
      </div>
    </section>
  )
}
