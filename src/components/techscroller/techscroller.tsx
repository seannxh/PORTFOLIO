import React from 'react';
import { IonIcon } from '@ionic/react';
import {
  browsersOutline,
  buildOutline,
  cloudOutline,
  codeSlashOutline,
  flaskOutline,
  layersOutline,
  serverOutline,
  sparklesOutline,
} from 'ionicons/icons';
import './techscroller.css';

const groups: { title: string; icon: string; items: string[] }[] = [
  {
    title: "Languages",
    icon: codeSlashOutline,
    items: ["TypeScript", "JavaScript", "Kotlin", "Java", "Python", "SQL", "HTML5", "CSS3"],
  },
  {
    title: "Frontend",
    icon: browsersOutline,
    items: ["React", "Tailwind CSS", "TanStack Query", "Recharts", "Bootstrap", "Vite"],
  },
  {
    title: "Backend",
    icon: serverOutline,
    items: ["Spring Boot", "Spring Security", "FastAPI", "Django", "Flask", "Node.js", "Express.js", "REST APIs", "OAuth 2.0", "JWT"],
  },
  {
    title: "AI",
    icon: sparklesOutline,
    items: ["Claude API", "OpenAI API", "AI agents", "AI evals", "Prompt engineering", "Structured outputs", "Cursor"],
  },
  {
    title: "Databases",
    icon: layersOutline,
    items: ["PostgreSQL", "MySQL", "MongoDB", "Redis", "Snowflake"],
  },
  {
    title: "Cloud & DevOps",
    icon: cloudOutline,
    items: ["AWS", "Docker", "Nginx", "GitHub Actions", "CI/CD"],
  },
  {
    title: "Testing & Monitoring",
    icon: flaskOutline,
    items: ["Playwright", "JUnit", "Mockito", "Jest", "Vitest", "pytest", "Selenium", "Chronosphere"],
  },
  {
    title: "Tools",
    icon: buildOutline,
    items: ["Git", "GitHub", "Postman", "Maven", "Gradle", "ESLint", "Prettier"],
  },
];

const TechScroller: React.FC = () => {
  return (
    <section id="skills" className="py-16 px-6 max-w-6xl mx-auto my-10">
      {/* Title */}
      <div className="text-center mb-12">
        <h1 className="text-3xl font-bold text-purple-800 mb-4">
          Technologies I Use
        </h1>
        <p className="text-lg text-white opacity-80 max-w-3xl mx-auto">
          These are some of the tools and technologies I work with to build
          robust, scalable, and user-friendly applications.
        </p>
      </div>

      {/* Groups */}
      <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
        {groups.map((group) => (
          <div key={group.title} className="tech-group">
            <h2 className="flex items-center gap-3 text-xl font-semibold text-white mb-4">
              <IonIcon icon={group.icon} aria-hidden="true" />
              {group.title}
            </h2>
            <ul className="flex flex-wrap gap-3">
              {group.items.map((item) => (
                <li key={item} className="tech-item">{item}</li>
              ))}
            </ul>
          </div>
        ))}
      </div>
    </section>
  );
};

export default TechScroller;
