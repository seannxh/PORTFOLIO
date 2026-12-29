import { skills } from '../content'

export default function Skills() {
  return (
    <section id="skills" className="band">
      <h2>What I work with</h2>
      <dl className="skills">
        {skills.map((skill) => (
          <div key={skill.group}>
            <dt>{skill.group}</dt>
            <dd>{skill.items}</dd>
          </div>
        ))}
      </dl>
    </section>
  )
}
