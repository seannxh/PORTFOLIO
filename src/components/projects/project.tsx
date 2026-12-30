import ledgerly from '../../../public/ledgerly.webp'
import codeReviewer from '../../../public/codereviewer.webp'
import sweepbook from '../../../public/sweepbook.webp'
import dispatcher from '../../../public/dispatcher.webp'
import DemoClip from '../democlip/democlip'
import React from 'react';

const Projects: React.FC = () => {
  return (
    <section id="projects" className="py-16 px-6 max-w-6xl mx-auto my-10 mt-[10rem]">
      {/* Projects Title */}
      <div className="text-center mb-12">
        <h1 className="text-4xl font-bold text-purple-800 mb-4">My Recent Projects</h1>
        <p className="text-lg text-white opacity-80 max-w-3xl mx-auto">
           A collection of full-stack projects that highlight my skills in building
            scalable apps, solving problems, and creating smooth user experiences.
        </p>
      </div>

      {/* Projects Grid */}
      <div className="grid grid-cols-1 md:grid-cols-2 gap-12 max-w-4xl mx-auto">
        {[
          {
            title: "Sweepbook",
            image: sweepbook,
            clip: 'clips/sweepbook.mp4',
            description: "Bookkeeping for cleaning companies, being made for an actual client. Tracks pay periods, supply orders, and profit by building. Built with React, Kotlin, and Spring Boot.",
            liveLink: 'https://sweepbook-web-snx.onrender.com',
            demoLink: 'https://sweepbook-web-snx.onrender.com/#/signin',
          },
          {
            title: "AI Home Repair Dispatcher",
            image: dispatcher,
            clip: 'clips/dispatcher.mp4',
            description: "An AI agent that works like the front desk of a home repair company. It prices the job, finds open plumbers and holds a visit, and only the homeowner's tap books it. Passed 78 of 79 practice cases (99%) on Claude Haiku 5.5, with 9 of 9 emergencies caught, then 24 of 25 final cases (96%) it was never tuned on. The live link is a practice demo with made-up plumbers, answered by real Claude up to a small daily budget, then by scripted answers. Built with Python, FastAPI, and React.",
            liveLink: 'https://home-repair-dispatcher-snx.onrender.com',
            liveLabel: 'Practice demo',
            repoLink: 'https://github.com/seannxh/home-repair-dispatcher',
          },
          {
            title: "AI Code Reviewer",
            image: codeReviewer,
            clip: 'clips/codereviewer.mp4',
            description: "A GitHub App that reviews pull requests with Claude and comments on the lines that need a fix. Built with React, Spring Boot, and PostgreSQL.",
            liveLink: 'https://aicodereviewfe.vercel.app',
            demoLink: 'https://aicodereviewfe.vercel.app/demo/dashboard',
            repoLink: 'https://github.com/seannxh/aicodereviewfe',
          },
          {
            title: "Ledgerly",
            image: ledgerly,
            clip: 'clips/ledgerly.mp4',
            description: "An expense tracker with receipt scanning, budgets, and an AI chat that drafts expenses for you to confirm. Built with React, Spring Boot, and MySQL.",
            liveLink: 'https://ledgerly-tracker-seven.vercel.app',
            demoLink: 'https://ledgerly-tracker-seven.vercel.app/demo',
            repoLink: 'https://github.com/seannxh/ExpenseTrackerFE',
          },
        ].map((project, index) => (
          <div key={index} className="w-50 flex flex-col items-center text-center rounded-lg shadow-lg hover:shadow-2xl transition">
            <h2 className="text-xl font-semibold text-purple-800 mb-4">{project.title}</h2>
            <DemoClip title={project.title} image={project.image} clip={project.clip} />
            <p className="text-white opacity-80 mb-4 p-6 mt-4">{project.description}</p>
            <div className="flex gap-5 mb-6 mt-auto">
              {project.liveLink && (
                <a href={project.liveLink} target="_blank" rel="noopener noreferrer" className="bg-purple-800 text-white px-4 py-2 whitespace-nowrap rounded-full hover:bg-purple-600 transition">
                  {project.liveLabel ?? 'Live'}
                </a>
              )}
              {project.demoLink && (
                <a href={project.demoLink} target="_blank" rel="noopener noreferrer" className="bg-purple-800 text-white px-4 py-2 rounded-full hover:bg-purple-600 transition">
                  Demo
                </a>
              )}
              {project.repoLink && (
                <a href={project.repoLink} target="_blank" rel="noopener noreferrer" className="bg-purple-800 text-white px-4 py-2 rounded-full hover:bg-purple-600 transition">
                  GitHub
                </a>
              )}
            </div>
          </div>
        ))}
      </div>
    </section>
  );
};

export default Projects;
