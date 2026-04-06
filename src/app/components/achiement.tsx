"use client";

import { motion } from "framer-motion";
import {
  FaEnvelope,
  FaPhone,
  FaGlobe,
  FaMapMarkerAlt,
  FaStar,
  FaBrain,
  FaTools,
} from "react-icons/fa";

const cardHover = {
  whileHover: {
    scale: 1.03,
    rotate: [0, 1, -1, 0],
  },
  transition: {
    type: "spring",
    stiffness: 200,
    damping: 15,
  },
};

export default function AnimatedCards() {
  return (
    <>
      <motion.h2
        className="text-5xl font-bold mb-5 text-center"
        initial={{ opacity: 0, y: 70 }}
        whileInView={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.6, ease: "easeOut" }}
        viewport={{ amount: 0.5 }}
      >
        About Me
      </motion.h2>
      <motion.p
        className="text-xl text-gray-500  mb-5 text-center"
        initial={{ opacity: 0, y: 70 }}
        whileInView={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.6, ease: "easeOut" }}
        viewport={{ amount: 0.5 }}
      >
        Developing digital experiences with care, expertise, and clear purpose.
      </motion.p>
      <div className="grid grid-cols-1 lg:grid-cols-2 md:grid-cols-2  gap-10 p-10 mt-10">
        {/* Skills Card (Example 3rd Card) */}

        <div
          className=" bg-gradient-to-br from-white via-gray-100 to-purple-50 
            dark:from-gray-800 dark:via-gray-900 dark:to-gray-950 
            text-gray-800 dark:text-gray-100 
            shadow-lg dark:shadow-gray-800 
            rounded-2xl p-6 transition-colors duration-300"
        >
          <h1 className=" text-black dark:text-white text-lg font-semibold mb-4 flex items-center gap-2">
            👋 Hello, I’m Jatinder Kumar
          </h1>
          <h2>
            A passionate and motivated <b>software engineer</b> with a{" "}
            <b>Bachelor’s degree in Software Engineering,</b> currently pursuing
            my{" "}
            <b>
              Master’s in Computer Science at Frankfurt University of Applied
              Sciences, Germany.{" "}
            </b>{" "}
            I have <b> hands-on experience in web development,</b> including a
            practical internship where I worked on real-world projects using{" "}
            <b>modern technologies and Agile development methodologies.</b>
          </h2>
          <div className="border-t border-white/20 my-6"></div>
          <h2>
            I specialize in <b>full-stack software development</b> and enjoy
            building scalable, efficient, and user-focused applications. I focus
            on <b>creating intuitive interfaces</b>, developing robust{" "}
            <b>backend systems</b>, and delivering reliable, production-ready
            solutions. I am passionate about{" "}
            <b>
              writing clean, maintainable code and continuously improving
              performance and system quality
            </b>
            . My experience has strengthened my <b>problem-solving skills</b>{" "}
            and my ability to{" "}
            <b>work effectively in Agile, team-based environments</b>.
          </h2>
        </div>

        <div className="grid   gap-5 ">
          {/* Achievements Card */}
          <div
            className="className= bg-gradient-to-br from-white via-gray-100 to-purple-50 
            dark:from-gray-800 dark:via-gray-900 dark:to-gray-950 
            text-gray-800 dark:text-gray-100 
            shadow-lg dark:shadow-gray-800 
            rounded-2xl p-6 transition-colors duration-300"
          >
            <h3 className="text-xl dark:text-white font-semibold text-gray-800 mb-4">
              🏆 Achievements
            </h3>
            <ul className="space-y-2 text-sm text-gray-700">
              <li className="flex items-center gap-3 bg-gradient-to-br from-orange-50 via-orange-50 to-orange-50 shadow-lg rounded-2xl p-3 rounded-lg">
                <FaStar className="text-yellow-300" />
                <b>
                  High Grades in Final Year Project – Bahria University (2023)
                </b>
              </li>
              <li className="flex items-center gap-3 bg-gradient-to-br from-orange-50 via-orange-50 to-orange-50 shadow-lg rounded-2xl p-3 rounded-lg">
                <FaBrain className="text-purple-300" />
                <b>Best Intern Award – Bits Collision, Karachi (2022)</b>
              </li>
              <li className="flex items-center gap-3 bg-gradient-to-br from-orange-50 via-orange-50 to-orange-50 shadow-lg rounded-2xl p-3 rounded-lg">
                <FaBrain className="text-purple-300" />
                <b>
                  2nd Place – Bahria University Hackathon Coding Competition
                  (2023)
                </b>
              </li>
            </ul>
          </div>
          {/* Let's Connect Card */}
          <div
            className="bg-gradient-to-br from-white via-gray-100 to-purple-50 
            dark:from-gray-800 dark:via-gray-900 dark:to-gray-950 
            text-gray-800 dark:text-gray-100 
            shadow-lg dark:shadow-gray-800 
            rounded-2xl p-6 transition-colors duration-300"
          >
            <h3 className="text-xl font-semibold dark:text-white text-gray-800 mb-4">
              💬 Let&apos;s Connect
            </h3>
            <ul className="space-y-2 text-sm text-gray-700">
              <li className="flex items-center gap-3 bg-gradient-to-br from-pink-50 via-pink-50 to-pink-50 shadow-lg rounded-2xl  p-3 rounded-lg">
                <FaEnvelope className="text-orange-300" />
                jatinder12kumar12dev@gmail.com
              </li>
              <li className="flex items-center gap-3 bg-gradient-to-br from-pink-50 via-pink-50 to-pink-50 shadow-lg rounded-2xl p-3 rounded-lg">
                <FaPhone className="text-green-400" />
                +49 15560 938283
              </li>
              <li className="flex items-center gap-3 bg-gradient-to-br from-pink-50 via-pink-50 to-pink-50 shadow-lg rounded-2xl p-3 rounded-lg">
                <FaGlobe className="text-blue-300" />
                jatinderkumar.me
              </li>
              <li className="flex items-center gap-3 bg-gradient-to-br from-pink-50 via-pink-50 to-pink-50 shadow-lg rounded-2xl p-3 rounded-lg">
                <FaMapMarkerAlt className="text-pink-400" />
                Frankfurt, Germany
              </li>
            </ul>
          </div>
        </div>
      </div>
    </>
  );
}
