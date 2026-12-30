import freelance from '../../../public/freelance.png'
import wordle from '../../../public/wordle.png'
import bank from '../../../public/bank.png'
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
        <h1 className="text-4xl font-bold text-purple-800 mb-4">Projects</h1>
        <p className="text-lg text-white opacity-80 max-w-3xl mx-auto">
           A collection of full-stack projects that highlight my skills in building
            scalable apps, solving problems, and creating smooth user experiences.
        </p>
      </div>

      {/* Projects Grid */}
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-12">
        {[
          {
            title: 'Wordle',
            image: wordle,
            clip: '/clips/wordle.mp4',
            description: 'A word-guessing game with color hints and an on-screen keyboard. Built with plain JavaScript, HTML, and CSS.',
            liveLink: 'https://wordle-3sov.onrender.com',
            repoLink: 'https://github.com/seannxh/WORDLE',
          },
          {
            title: 'Financial Stone Inc.',
            image: bank,
            description: 'A practice banking app with sign-up, deposits, transfers, and transaction history. Built with React, Django REST Framework, and PostgreSQL.',
            liveLink: 'https://bankapp-4gry.onrender.com/',
            repoLink: 'https://github.com/seannxh/BANKAPP',
          },
          {
            title: "Restaurant Website",
            image: freelance,
            description: 'A responsive restaurant site with a menu that admins can edit, built with two other developers. Uses React, Node.js, Express, and MongoDB.',
            liveLink: 'https://ferestraunt-gvvc.onrender.com/home',
            repoLink: 'https://github.com/seannxh/DACFEWEBSITE',
          },
          {
            title: "Ledgerly",
            image: ledgerly,
            clip: '/clips/ledgerly.mp4',
            description: "An expense tracker with receipt scanning, budgets, and an AI chat that drafts expenses for you to confirm. Built with React, Spring Boot, and MySQL.",
            liveLink: 'https://ledgerly-tracker-seven.vercel.app',
            repoLink: 'https://github.com/seannxh/ExpenseTrackerFE',
          },
          {
            title: "AI Code Reviewer",
            image: codeReviewer,
            clip: '/clips/codereviewer.mp4',
            description: "A GitHub App that reviews pull requests with Claude and comments on the lines that need a fix. Built with React, Spring Boot, and PostgreSQL.",
            liveLink: 'https://aicodereviewfe.vercel.app',
            repoLink: 'https://github.com/seannxh/aicodereviewfe',
          },
          {
            title: "AI Home Repair Dispatcher",
            image: dispatcher,
            clip: '/clips/dispatcher.mp4',
            description: "An AI agent that works like the front desk of a home repair company. It prices the job, finds open plumbers and holds a visit, and only the homeowner's tap books it. Passed 73 of 79 practice cases (92%) on Claude Haiku 5.5, with 9 of 9 emergencies caught. All plumbers and homeowners are made up. Built with Python, FastAPI, and React.",
            repoLink: 'https://github.com/seannxh/home-repair-dispatcher',
          },
          {
            title: "Sweepbook",
            image: sweepbook,
            clip: '/clips/sweepbook.mp4',
            description: "Bookkeeping for cleaning companies, being made for an actual client. Tracks pay periods, supply orders, and profit by building. Built with React, Kotlin, and Spring Boot.",
            liveLink: 'https://sweepbook-web-snx.onrender.com',
          }
        ].map((project, index) => (
          <div key={index} className="w-50 flex flex-col items-center text-center rounded-lg shadow-lg hover:shadow-2xl transition">
            <h2 className="text-xl font-semibold text-purple-800 mb-4">{project.title}</h2>
            <DemoClip title={project.title} image={project.image} clip={project.clip} />
            <p className="text-white opacity-80 mb-4 p-6 mt-4">{project.description}</p>
            <div className="flex gap-5 mb-6">
              {project.liveLink && (
                <a href={project.liveLink} target="_blank" rel="noopener noreferrer" className="bg-purple-800 text-white px-4 py-2 rounded-full hover:bg-purple-600 transition">
                  Live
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
