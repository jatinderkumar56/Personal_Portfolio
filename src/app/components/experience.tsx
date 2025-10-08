// import React from 'react'

// const experience = () => {
//   return (
//      <main className="bg-[#0f172a] min-h-screen text-white">
      
//     </main>
//   )
// }

// export default experience
'use client'

import { motion } from 'framer-motion'
import { FaStar, FaShieldAlt } from 'react-icons/fa'
import { HiCode } from 'react-icons/hi'

const experienceData = [
  {
    role: 'Software Engineer Intern',
    company: 'Bits Collision',
    period: 'Jun 2021 — Feb 2022',
    description:
      'As a Software Engineering Intern at Bits Collision, I contributed to full-stack development across frontend, backend, and database systems. I actively participated in Agile processes, collaborated with cross-functional teams, and applied core software engineering principles to build and improve web applications.',
    skills: ['Software Engineer, Web Developer'],
    icon: <HiCode className="text-white text-xl" />,
    color: 'bg-blue-600',
    tagIcon: <FaStar className="text-green-500" />,
  },
  {
    role: 'MERN Stack Developer Intern',
    company: 'Tafsol Technologies ',
    period: ' July 2022 — Sep 2022',
    description:
      'As a MERN Stack Developer Intern, I was responsible for developing and deploying web applications using the MERN stack. I worked on building responsive user interfaces, integrating third-party APIs, and managing backend logic and database design.',
    skills: ['MERN Stack Developer, Backend Developer'],
    icon: <FaShieldAlt className="text-white text-xl" />,
    color: 'bg-green-600',
    tagIcon: <FaShieldAlt className="text-blue-500" />,
  },
  {
    role: 'Full Stack Engineer',
    company: 'Tafsol Technologies ',
    period: 'Dec 2022 — Jan 2024',
    description:
      'As a Full Stack Software Developer at Tafsol, I worked as part of a collaborative team to design and develop cross-platform web applications. I was involved in the complete software development lifecycle, from planning and development to testing and deployment. My responsibilities included building scalable frontend interfaces, implementing backend logic, managing databases, and ensuring seamless integration across systems. ',
    skills: ['Full Stack Developer, Software Engineer'],
    icon: <FaShieldAlt className="text-white text-xl" />,
    color: 'bg-green-600',
    tagIcon: <FaShieldAlt className="text-blue-500" />,
  },
]

export default function ExperienceCards() {
  return (
       <main className=" min-h-screen ">
        <>
      <motion.h2
          className="text-5xl font-bold mb-1 text-center"
          initial={{ opacity: 0, y: 70 }}
          whileInView={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6, ease: "easeOut" }}
          viewport={{ amount: 0.5 }}
        >
          Experience
        </motion.h2>
        <motion.p 
        className="text-xl   text-gray-500  text-center"
          initial={{ opacity: 0, y: 70 }}
          whileInView={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6, ease: "easeOut" }}
          viewport={{ amount: 0.5 }}
        > The story of my professional growth and the difference I’ve made in various areas.</motion.p>
        </>

    <section className="py-20">
      <div className="container mx-auto px-4 max-w-7xl grid grid-cols-1 md:grid-cols-3 gap-8">
        {experienceData.map((exp, index) => (
          <motion.div
            key={index}
            whileHover={{ scale: 1.03 }}
            whileTap={{ scale: 0.97 }}
            transition={{ type: 'spring', stiffness: 300 }}
            className={` flex flex-col justify-between rounded-2xl border border-white/10 p-6 bg-gradient-to-br from-white/5 to-white/0 backdrop-blur-lg shadow-xl`}
          >
            <div className="flex items-center gap-4 mb-4">
                
              <div className={`p-3 rounded-xl ${exp.color}`}>
                {exp.icon}
              </div>
              
              <div>
                <h3 className="text-lg font-semibold  text-gray-700  dark:text-white">{exp.role}</h3>
                <p className="text-sm text-gray-400">{exp.company}</p>
                <p className="text-sm text-gray-500">{exp.period}</p>
              </div>
            </div>
             <p className="text-sm text-gray-900    dark:text-white mb-4">{exp.description}</p>
           
            <div className="flex  items-center justify-between  gap-2 text-sm">
              {exp.skills.map((skill, i) => (
                <span
                  key={i}
                  className="flex items-center font-bold gap-1 px-3 py-1 rounded-full bg-white/10 text-gray-700  dark:text-white"
                >
                  {exp.tagIcon} {skill}
                </span>
              ))}
            </div>
          </motion.div>
        ))}
      </div>
    </section>
    </main>
  )
}
