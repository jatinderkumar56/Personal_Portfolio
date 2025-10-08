"use client";

import { projects } from "@/content/project";
import Image from "next/image";
import { FaGithub, FaExternalLinkAlt } from "react-icons/fa";
import { motion } from "framer-motion";
import { cardHoverSmall, fadeInUp, staggerContainer } from "@/utils/animation";

export default function Projects() {
  return (
    <>
     <motion.h2
          className="text-5xl font-bold mb-5 mt-15 text-center"
          initial={{ opacity: 0, y: 70 }}
          whileInView={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6, ease: "easeOut" }}
          viewport={{ amount: 0.5 }}
        >
          Featured Project
        </motion.h2>
        <motion.p 
         className="text-xl  text-gray-500  mb-10 text-center"
          initial={{ opacity: 0, y: 70 }}
          whileInView={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6, ease: "easeOut" }}
          viewport={{ amount: 0.5 }}>A showcase of my recent projects in web development and AI, combining <br className="hidden md:block"></br> learning and innovation through practical, hands-on work.</motion.p>
    <div className="flex flex-wrap ">
    <div className="max-w-xl mx-auto my-10 px-4">
    <div className="rounded-3xl w-full overflow-hidden shadow-xl bg-gradient-to-br from-blue-100 to-white dark:from-gray-900 dark:to-gray-800 transition-colors duration-300">
  {/* Header Section */}
  <div className="p-6 bg-gradient-to-r from-blue-500 via-sky-500 to-cyan-500 text-white">
    <div className="flex flex-wrap gap-2 mb-4 text-sm font-medium">
      <span className="bg-white/20 px-2 py-1 rounded-full">Web Application</span>
      <span className="bg-yellow-400 text-black px-2 py-1 rounded-full">★ MERN</span>
      <span className="bg-green-500 px-2 py-1 rounded-full">🟢 Live</span>
      <span className="bg-white/20 px-2 py-1 rounded-full">Full Stack App</span>
    </div>
    <h2 className="text-2xl font-bold">TRENDYNEST – Full-Stack E-commerce Web Application</h2>
    
    <p className="mt-2 text-sm text-white/80">
      TRENDYNEST is a full-featured e-commerce platform built using the MERN stack. The application allows users to register, log in securely, browse and search products, filter by attributes like color, size, and price, and manage their shopping cart. Admin functionality is included to manage products (Create, Read, Update, Delete). Payments are securely processed using Stripe, and order details are stored and tracked efficiently.
    </p>
    <button
      onClick={() => window.open("https://online-shop-1-lb06.onrender.com")}
     className="mt-4 bg-white text-blue-600 font-semibold px-4 py-2 rounded-full hover:bg-blue-100">
      🎬 Live Demo
    </button>
     
  </div>

  {/* Features and Deliverables Section */}
  <div className="p-6">
    {/* Key Features */}
    <div>
      <h3 className="font-semibold text-lg mb-2 flex items-center gap-2">
        🧩 Key Features
      </h3>
      <ul className="space-y-2 text-sm text-gray-600 dark:text-gray-300 list-disc list-inside">
        <li>Responsive UI for desktop and mobile</li>
        <li>Login & Signup with JWT-based authentication</li>
        <li>Role-based access for admin and regular users</li>
        <li>Product search and Filters by color, size, and price range</li>
        <li>Quantity management and subtotal calculation</li>
      
        <li>Redux for global state management</li>
        <li>Proper error handling and status responses</li>
        <li>Save order details, delivery address collection in database storage</li>
       <li>Admin Panel which Create, edit, delete, and update products and users</li>
      </ul>
    </div>
  </div>

  {/* Tech Stack */}
   <div className="border-t border-white/20 my-6"></div>
  <div className="p-6 pt-0">
    <h4 className="font-semibold mb-2 text-gray-700 dark:text-gray-200">🧪 Technology Stack</h4>
    <div className="flex flex-wrap gap-2 text-sm">
      {[
        "React.js", "Node.js", "Express.js", "Tailwind CSS / CSS3","Material UI",
        "MongoDB (with Mongoose)", "Postman", "Stripe Payment","Cloudinary", "Redux DevTools", "JWT Authentication"
      ].map((tech, index) => (
        <span
          key={index}
          className="bg-gray-200 dark:bg-gray-700 text-gray-800 dark:text-gray-100 px-3 py-1 rounded-full"
        >
          {tech}
        </span>
      ))}
    </div>
  </div>
</div>
</div>
{/* //////////////// */}
  <div className="max-w-xl mx-auto my-10 px-4">
    <div className="rounded-3xl w-full overflow-hidden shadow-xl bg-gradient-to-br from-blue-100 to-white dark:from-gray-900 dark:to-gray-800 transition-colors duration-300">
  {/* Header Section */}
  <div className="p-6 bg-gradient-to-r from-green-600 via-green-400 to-green-500 text-white">
    <div className="flex flex-wrap gap-2 mb-4 text-sm font-medium">
      <span className="bg-white/20 px-2 py-1 rounded-full">Web Application</span>
      <span className="bg-yellow-400 text-black px-2 py-1 rounded-full">★ Featured</span>
      <span className="bg-green-500 px-2 py-1 rounded-full">🟢 Live</span>
      <span className="bg-white/20 px-2 py-1 rounded-full">BlogCode</span>
    </div>
    <h2 className="text-2xl font-bold">BlogCode – Full-Stack Blog Application</h2>
    
    <p className="mt-2 text-sm text-white/80">
      BlogCode is a modern, full-stack blog platform built with Next.js 15 and TypeScript. It enables users to register and authenticate via social providers like Google or GitHub using Clerk. Authenticated users can read blogs, interact through likes and comments, view author profiles, and manage their own blog posts via a personalized dashboard. The application features type-safe form validation, server-side rendering, and a clean, responsive UI.
    </p>
    <button 
     onClick={() => window.open("https://blog-app-wajf.vercel.app/")}
    className="mt-4 bg-white text-blue-600 font-semibold px-4 py-2 rounded-full hover:bg-blue-100">
      🎬 Live Demo
    </button>
  </div>

  {/* Features and Deliverables Section */}
  <div className="p-6">
    {/* Key Features */}
    <div>
      <h3 className="font-semibold text-lg mb-2 flex items-center gap-2">
        🧩 Key Features
      </h3>
      <ul className="space-y-2 text-sm text-gray-600 dark:text-gray-300 list-disc list-inside">
        <li>Responsive layout for both mobile and desktop</li>
        <li>Social login/signup via Google, GitHub, etc. using Clerk</li>
        <li>View all blog content rendering, blog like and comment on blog posts</li>
        <li>Dashboard UI with user-specific blog management</li>
        <li>Real-time updates and form validation with Zod</li>
        <li>Create, update, delete, and read your own blog posts</li>
        <li>Blogs and users stored in PostgreSQL using Prisma ORM</li>
        <li>Server Components and App Router (Next.js 15)</li>
        <li>Type safety with TypeScript and Zod</li>
      </ul>
    </div>
  </div>
 <div className="border-t border-white/20 my-6"></div>
  {/* Tech Stack */}
  <div className="p-6 pt-0">
    <h4 className="font-semibold mb-2 text-gray-700 dark:text-gray-200">🧪 Technology Stack</h4>
    <div className="flex flex-wrap gap-2 text-sm">
      {[
        "Next.js 15", "Next.js API Routes", "React 19", "TypeScript","Shadcn", "Prisma ORM",
        " PostgreSQL", "Git", "Tailwind CSS", " Zod Validation","Vercel", "Clerk Authentication"
      ].map((tech, index) => (
        <span
          key={index}
          className="bg-gray-200 dark:bg-gray-700 text-gray-800 dark:text-gray-100 px-3 py-1 rounded-full"
        >
          {tech}
        </span>
      ))}
    </div>
  </div>
</div>
</div>
{/* ///////////////// */}
 <div className="max-w-xl mx-auto my-10 px-4">
    <div className="rounded-3xl w-full overflow-hidden shadow-xl bg-gradient-to-br from-blue-100 to-white dark:from-gray-900 dark:to-gray-800 transition-colors duration-300">
  {/* Header Section */}
  <div className="p-6 bg-gradient-to-r from-orange-600 via-orange-400 to-orange-600 text-white">
    <div className="flex flex-wrap gap-2 mb-4 text-sm font-medium">
      <span className="bg-white/20 px-2 py-1 rounded-full">Web Board</span>
      <span className="bg-yellow-400 text-black px-2 py-1 rounded-full">★ Responsive</span>
      <span className="bg-green-500 px-2 py-1 rounded-full">🟢 Live</span>
      <span className="bg-white/20 px-2 py-1 rounded-full">Dashboard</span>
    </div>
    <h2 className="text-2xl font-bold">Admin Dashboard – Business Management Web Application</h2>
   
    <p className="mt-2 text-sm text-white/80">
      Admin Dashboard is a fully responsive, real-time management interface built with React.js and Material UI, designed to help administrators manage users, products, sales, and internal operations efficiently. The dashboard provides insightful analytics, data visualizations, and control over all key entities including users, transactions, and staff. The interface is clean, intuitive, and feature-rich, empowering admins to make informed decisions and perform critical operations with ease.
    </p>
    <button 
     onClick={() => window.open("https://my-dashboard-vmgg.vercel.app/")}
    className="mt-4 bg-white text-blue-600 font-semibold px-4 py-2 rounded-full hover:bg-blue-100">
      🎬 Live Demo
    </button>
  </div>

  {/* Features and Deliverables Section */}
  <div className=" p-6">
    {/* Key Features */}
    <div>
      <h3 className="font-semibold text-lg mb-2 flex items-center gap-2">
        🧩 Key Features
      </h3>
      <ul className="space-y-2 text-sm text-gray-600 dark:text-gray-300 list-disc list-inside">
        <li>Clean UI with Material UI components and responsive design</li>
        <li>Create, update, delete, and view user details</li>
        <li>Monitor latest registered users and activity logs</li>
        <li>Track new joiners and recent transactions</li>
        <li>Product detail view with pricing, stock, and category info</li>
        <li>Monthly active users graph</li>
        <li>Admin dashboard KPIs and metrics displayed with charts and tables</li>
        <li>Visual representation via dynamic charts</li>
        <li>Components for emails, feedback messages, and internal alerts</li>
        <li>Dashboard navigation sidebar, modals, and forms</li>
      </ul>
    </div>
  </div>
 <div className="border-t border-white/20 my-6"></div>
  {/* Tech Stack */}
  <div className="p-6 pt-0">
    <h4 className="font-semibold mb-2 text-gray-700 dark:text-gray-200">🧪 Technology Stack</h4>
    <div className="flex flex-wrap gap-2 text-sm">
      {[
        "React.js", "CSS", "Material UI", "React Router", "React Icons",
        "Chart.js", "React state"
      ].map((tech, index) => (
        <span
          key={index}
          className="bg-gray-200 dark:bg-gray-700 text-gray-800 dark:text-gray-100 px-3 py-1 rounded-full"
        >
          {tech}
        </span>
      ))}
    </div>
  </div>
</div>
</div>
{/* ///////////// */}
 <div className="max-w-xl mx-auto my-10 px-4">
    <div className="rounded-3xl w-full overflow-hidden shadow-xl bg-gradient-to-br from-blue-100 to-white dark:from-gray-900 dark:to-gray-800 transition-colors duration-300">
  {/* Header Section */}
  <div className="p-6 bg-gradient-to-r from-pink-600 via-red-500 to-red-400 text-white">
    <div className="flex flex-wrap gap-2 mb-4 text-sm font-medium">
      <span className="bg-white/20 px-2 py-1 rounded-full">Web App</span>
      <span className="bg-yellow-400 text-black px-2 py-1 rounded-full">★ Interface</span>
      <span className="bg-green-500 px-2 py-1 rounded-full">🟢 Live</span>
      <span className="bg-white/20 px-2 py-1 rounded-full">Clone</span>
    </div>
    <h2 className="text-2xl font-bold">MiClone – E-commerce Frontend UI</h2>
  
    <p className="mt-2 text-sm text-white/80">
     MiClone is a frontend-only clone of Xiaomi developed using modern web technologies. The project replicates the design, layout, and UI interactions of the original site, showcasing proficiency in building responsive, pixel-perfect interfaces and structuring component-based architecture.
    </p>
    <button 
     onClick={() => window.open("https://my-clone-six.vercel.app/")}
    className="mt-4 bg-white text-blue-600 font-semibold px-4 py-2 rounded-full hover:bg-blue-100">
      🎬 Live Demo
    </button>
  </div>

  {/* Features and Deliverables Section */}
  <div className=" p-6">
    {/* Key Features */}
    <div>
      <h3 className="font-semibold text-lg mb-2 flex items-center gap-2">
        🧩 Key Features
      </h3>
      <ul className="space-y-2 text-sm text-gray-600 dark:text-gray-300 list-disc list-inside">
        <li>Optimized for desktop, tablet, and mobile views</li>
        <li>Flexible layout using CSS Grid/Flexbox</li>
        <li>Accurate reproduction of product cards, headers, footers, and navigation bar</li>
        <li>Smooth hover effects, buttons, and interactive elements</li>
        <li>Reusable react components and clean code organization for scalability</li>
        <li>styled using CSS  and consistent design patterns</li>
        <li>Simulated multi-page navigation using React Router</li>
      </ul>
    </div>
  </div>
 <div className="border-t border-white/20 my-6"></div>
  {/* Tech Stack */}
  <div className="p-6 pt-0">
    <h4 className="font-semibold mb-2 text-gray-700 dark:text-gray-200">🧪 Technology Stack</h4>
    <div className="flex flex-wrap gap-2 text-sm">
      {[
        "React.js", "CSS3", "Express.js", " React Router", "React Icons",
        "Material UI", "Vercel"
      ].map((tech, index) => (
        <span
          key={index}
          className="bg-gray-200 dark:bg-gray-700 text-gray-800 dark:text-gray-100 px-3 py-1 rounded-full"
        >
          {tech}
        </span>
      ))}
    </div>
  </div>
</div>
</div>
</div>
</>
  );
}
