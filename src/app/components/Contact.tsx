"use client";

import { useState } from "react";
import { FaEnvelope, FaPhone, FaMapMarkerAlt } from "react-icons/fa";
import { motion } from "framer-motion";
import { fadeInUp, fadeIn, slideInLeft, slideInRight } from "@/utils/animation";
import { useRef } from 'react';
import emailjs from '@emailjs/browser';
interface FormData {
  name: string;
  email: string;
  message: string;
}

type FormStatus = "idle" | "loading" | "success" | "error";

export default function Contact() {
  const [addname, setname]= useState("")
  const [addemail, setemail]= useState("")
  const [addmessage, setmessage]= useState("")
  const [success, setsuccess]= useState("")
 const namefun = (e: React.ChangeEvent<HTMLInputElement>) => {
  setname(e.target.value);
};

const emailfun = (e: React.ChangeEvent<HTMLInputElement>) => {
  setemail(e.target.value);
};

const messagefun = (e: React.ChangeEvent<HTMLTextAreaElement>) => {
  setmessage(e.target.value);
};

  

    const form = useRef<HTMLFormElement>(null);
    const sendEmail = (e: React.FormEvent<HTMLFormElement>) => {
    e.preventDefault();
  if (!form.current) {
      console.error("Form reference is null");
      return;
    }

    emailjs
      .sendForm('service_9uadw1g', 'template_82dwfgn', form.current, {
        publicKey: '5LIybO9NK0wu0IXbu',
      })
      .then(
        () => {
         setname('')
         setemail('')
         setmessage('')
         setsuccess(' Message sent successfully!')
        },
        (error) => {
          console.log('FAILED...', error.text);
        },
      );
  };

  const [formData, setFormData] = useState<FormData>({
    name: "",
    email: "",
    message: "",
  });
  const [status, setStatus] = useState<FormStatus>("idle");

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setStatus("loading");

    try {
      const response = await fetch("/api/contact", {
        method: "POST",
        headers: {
          "Content-Type": "application/json",
        },
        body: JSON.stringify(formData),
      });

      if (!response.ok) throw new Error("Failed to send message");

      setStatus("success");
      setFormData({ name: "", email: "", message: "" });
    } catch {
      setStatus("error");
    }
  };

  const handleChange = (
    e: React.ChangeEvent<HTMLInputElement | HTMLTextAreaElement>
  ) => {
    setFormData((prev) => ({
      ...prev,
      [e.target.name]: e.target.value,
    }));
  };

  return (
    <div className="container max-w-7xl mx-auto py-12">
      <motion.h1 className="text-4xl font-bold mb-8 text-center" {...fadeInUp}>
        Contact Me
      </motion.h1>

      <div className="grid grid-cols-1 md:grid-cols-2 gap-12">
        {/* Contact Information */}
        <motion.div className="space-y-8" {...slideInLeft}>
          <motion.div {...fadeInUp}>
            <h2 className="text-2xl font-semibold mb-4">Get in Touch</h2>
            <p className="text-secondary">
              I&apos;m always open to discussing new projects, creative ideas,
              or opportunities to be part of your visions.
            </p>
          </motion.div>

          <motion.div
            className="space-y-4"
            variants={fadeIn}
            initial="initial"
            animate="animate"
            whileInView="whileInView"
            viewport={{ once: false, amount: 0.3 }}
          >
            <motion.div
              className="flex items-center gap-4"
              variants={fadeInUp}
              whileHover={{ x: 10 }}
              transition={{ type: "spring", stiffness: 300 }}
              
            >
              <FaEnvelope className="h-6 w-6 text-orange-600" />
              <div>
                <h3 className="font-semibold">Email</h3>
                <a
                  href="mailto:your.email@example.com"
                  className="text-secondary hover:text-orange-600"
                >
                  jatinder12kumar12dev@gmail.com
                </a>
              </div>
            </motion.div>

            <motion.div
              className="flex items-center gap-4"
              variants={fadeInUp}
              whileHover={{ x: 10 }}
              transition={{ type: "spring", stiffness: 300 }}
            >
              <FaPhone className="h-6 w-6 text-orange-600" />
              <div>
                <h3 className="font-semibold">Phone</h3>
                <a
                  href="tel:+1234567890"
                  className="text-secondary hover:text-orange-600"
                >
                 +49 15560 938283 
                </a>
              </div>
            </motion.div>

            <motion.div
              className="flex items-center gap-4"
              variants={fadeInUp}
              whileHover={{ x: 10 }}
              transition={{ type: "spring", stiffness: 300 }}
            >
              <FaMapMarkerAlt className="h-6 w-6 text-orange-600" />
              <div>
                <h3 className="font-semibold">Location</h3>
                <p className="text-secondary">Frankfurt am Main, Germany</p>
              </div>
            </motion.div>
          </motion.div>
        </motion.div>

        {/* Contact Form */}
        <motion.div
          className="bg-white dark:bg-dark/50 p-6 rounded-lg shadow-md"
          {...slideInRight}
        >
          <motion.form
            onSubmit={sendEmail}
            className="space-y-6"
            variants={fadeIn}
            initial="initial"
            animate="animate"
              whileInView="whileInView"
            viewport={{ once: false, amount: 0.3 }}
            ref={form}
          >
            <motion.div variants={fadeInUp}>
              <label htmlFor="name" className="block text-sm font-medium mb-2">
                Name
              </label>
              <input
                type="text"
                id="name"
                name="name"
                value={addname}
                onChange={namefun}
                required
                className="w-full px-4 py-2 rounded-md border border-gray-300 dark:border-gray-700 bg-white dark:bg-dark focus:ring-2 focus:ring-orange-600 focus:border-transparent"
              />
            </motion.div>

            <motion.div variants={fadeInUp}>
              <label htmlFor="email" className="block text-sm font-medium mb-2">
                Email
              </label>
              <input
                type="email"
                id="email"
                name="email"
               
               
                value={addemail}
                onChange={emailfun}
                required
                className="w-full px-4 py-2 rounded-md border border-gray-300 dark:border-gray-700 bg-white dark:bg-dark focus:ring-2 focus:ring-primary focus:border-transparent"
              />
            </motion.div>

            <motion.div variants={fadeInUp}>
              <label
                htmlFor="message"
                className="block text-sm font-medium mb-2"
              >
                Message
              </label>
              <textarea
                id="message"
                name="message"
          
                required
                rows={4}
                 value={addmessage}
                onChange={messagefun}
                className="w-full px-4 py-2 rounded-md border border-gray-300 dark:border-gray-700 bg-white dark:bg-dark focus:ring-2 focus:ring-orange-600 focus:border-transparent"
              />
            </motion.div>

            <motion.button
              type="submit"
            
              className="w-full bg-orange-600 text-white font-semibold py-2 px-4 rounded-lg hover:bg-orange-700 transition duration-200"
              whileHover={{ scale: 1.02 }}
              whileTap={{ scale: 0.98 }}
            >
              Send Message
            </motion.button>

           
              <motion.p
                className="text-green-500 text-center"
                initial={{ opacity: 0, y: 10 }}
                animate={{ opacity: 1, y: 0 }}
              >
              {success}
              </motion.p>
            

         
            
          </motion.form>
        </motion.div>
      </div>
    </div>
  );
}
