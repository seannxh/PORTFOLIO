import { affirm, education } from '../content'

export default function Experience() {
  return (
    <section id="experience" className="band">
      <h2>Experience</h2>
      <div className="split">
        <div className="job">
          <h3>{affirm.role}</h3>
          <p>{affirm.team}</p>
          <p className="quiet">{affirm.dates}</p>

          <h3 className="school">{education.school}</h3>
          <p>{education.program}</p>
          <p className="quiet">{education.text}</p>
        </div>

        <ul className="work">
          {affirm.work.map((item) => (
            <li key={item.title}>
              <h3>{item.title}</h3>
              <p>{item.text}</p>
            </li>
          ))}
        </ul>
      </div>
    </section>
  )
}
