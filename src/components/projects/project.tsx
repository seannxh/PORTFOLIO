import freelance from '../../../public/freelance.png'
import wordle from '../../../public/wordle.png'
import bank from '../../../public/bank.png'
import ledgerly from '../../../public/ledgerly.webp'
import codeReviewer from '../../../public/codereviewer.webp'
import sweepbook from '../../../public/sweepbook.webp'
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

      <div className="bg-white/10 border border-white/20 rounded-lg p-4 text-white text-sm max-w-md mx-auto mb-20">
        <p className="font-semibold text-yellow-200 mb-1">Demo Credentials:</p>
        <p>
          <span className="font-medium">Username:</span> user@testing.com
        </p>
        <p>
          <span className="font-medium">Password:</span> User123!
        </p>
      </div>

      {/* Projects Grid */}
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-12">
        {[
          {
            title: 'Wordle',
            image: wordle,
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
            description: "An expense tracker with receipt scanning, budgets, and an AI chat that drafts expenses for you to confirm. Built with React, Spring Boot, and MySQL.",
            liveLink: 'https://ledgerly-tracker-seven.vercel.app',
            repoLink: 'https://github.com/seannxh/ExpenseTrackerFE',
          },
          {
            title: "AI Code Reviewer",
            image: codeReviewer,
            description: "A GitHub App that reviews pull requests with Claude and comments on the lines that need a fix. Built with React, Spring Boot, and PostgreSQL.",
            liveLink: 'https://aicodereviewfe.vercel.app',
            repoLink: 'https://github.com/seannxh/aicodereviewfe',
          },
          {
            title: "Sweepbook",
            image: sweepbook,
            description: "Bookkeeping for cleaning companies, being made for an actual client. Tracks pay periods, supply orders, and profit by building. Built with React, Kotlin, and Spring Boot.",
            liveLink: 'https://sweepbook-web-snx.onrender.com',
          }
        ].map((project, index) => (
          <div key={index} className="w-50 flex flex-col items-center text-center rounded-lg shadow-lg hover:shadow-2xl transition">
            <h2 className="text-xl font-semibold text-purple-800 mb-4">{project.title}</h2>
            <img src={project.image} alt={project.title} className="w-full h-40 object-cover p-6 rounded-lg mb-4" />
            <p className="text-white opacity-80 mb-4 p-6 mt-4">{project.description}</p>
            <div className="flex gap-5 mb-6">
              <a href={project.liveLink} target="_blank" rel="noopener noreferrer" className="bg-purple-800 text-white px-4 py-2 rounded-full hover:bg-purple-600 transition">
                Live
              </a>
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
