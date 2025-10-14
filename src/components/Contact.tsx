"use client"
import React, { useState } from 'react'
import { motion } from 'motion/react';
import { z } from 'zod';
import 
{
  LuMapPin as MapPin,
  LuMail as Mail,
  LuGithub as Github,
  LuLinkedin as Linkedin,
} from "react-icons/lu";

import 
{ 
  FaXTwitter as Twitter 
} from "react-icons/fa6";

const Contact = () => {
  const emailSchema = z.email();
  const nameSchema = z.string().min(2).max(100);
  const subjectSchema = z.string().min(2).max(100);
  const messageSchema = z.string().min(2).max(1000);
  const statusOptions = ['Send Message', 'Sending...', 'Message Sent!', 'Error! Try Again.'] as const;

  const [email, setEmail] = useState<z.infer<typeof emailSchema>>('');
  const [name, setName] = useState<z.infer<typeof nameSchema>>('');
  const [subject, setSubject] = useState<z.infer<typeof subjectSchema>>('');
  const [message, setMessage] = useState<z.infer<typeof messageSchema>>('');
  const [status, setStatus] = useState<typeof statusOptions[number]>('Send Message');

  const isEmailValid = emailSchema.safeParse(email).success;
  const isNameValid = nameSchema.safeParse(name).success;
  const isSubjectValid = subjectSchema.safeParse(subject).success;
  const isMessageValid = messageSchema.safeParse(message).success;
  const isValidState = isEmailValid && isNameValid && isSubjectValid && isMessageValid && status === 'Send Message';

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setStatus('Sending...');
    
    setEmail('');
    setName('');
    setSubject('');
    setMessage('');

    const res = await fetch('/api/contact', {
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify({ name, email, subject, message }),
    });
    const data = await res.json();

    if (data.success) {
      setStatus('Message Sent!');
    } else {
      setStatus('Error! Try Again.');
    }

    setTimeout(() => setStatus('Send Message'), 3000);
    
  }

  const handleChange = (e: React.ChangeEvent<HTMLInputElement | HTMLTextAreaElement>) => {

    const { id, value } = e.target;

    if(id === 'email') setEmail(value);
    if(id === 'name') setName(value);
    if(id === 'subject') setSubject(value);
    if(id === 'message') setMessage(value);
  }

  return (
    <section id="contact" className="scroll-mt-20 py-8 mb-4 bg-gray-100">
      <div className="container-narrow">
        <h2 className="text-3xl md:text-4xl font-bold text-center mb-12">
          Get In Touch
        </h2>
        
        <div className="flex flex-col gap-4 md:flex-row md:gap-12 justify-center px-32">
          {/* Contact Info */}
          <motion.div
            initial={{ opacity: 0, y: 50 }}
            whileInView={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.1, duration: 0.6 }}
            className="flex justify-center space-y-8 items-center">
            <div>
              <div>
                <h3 className="text-xl font-semibold mb-4">
                  Let&apos;s work together
                </h3>
                <p className="py-2 pb-4 leading-relaxed">
                  I&apos;m always open to discussing new opportunities, interesting projects, 
                  or just having a chat about technology and development. Feel free to reach out!
                </p>
              </div>
              
              <div className="space-y-4">
                <div className="flex items-center gap-3">
                  <Mail className="w-5 h-5 text-accent" />
                  <a 
                    href="mailto:avipritshah15@gmail.com"
                    className=" transition-colors duration-fast"
                  >
                    avipritshah15@gmail.com
                  </a>
                </div>
                
                <div className="flex items-center gap-3">
                  <MapPin className="w-5 h-5 text-accent" />
                  <span className="">Kolkata, India</span>
                </div>
              </div>
              
              <div className="flex py-3 pt-4 gap-4">
                <a 
                  href="https://github.com/programmer765" 
                  target="_blank" 
                  rel="noopener noreferrer"
                  className="p-3 rounded-lg border transition-all duration-fast hover:bg-gray-800 hover:text-white"
                >
                  <Github className="w-5 h-5" />
                </a>
                <a 
                  href="https://www.linkedin.com/in/aviprit-shah-5bb23a190/" 
                  target="_blank" 
                  rel="noopener noreferrer"
                  className="p-3 rounded-lg border  transition-all duration-fast hover:bg-blue-700 hover:text-white"
                >
                  <Linkedin className="w-5 h-5 " />
                </a>
                <a 
                  href="mailto:avipritshah15@gmail.com"
                  className="p-3 rounded-lg border transition-all duration-fast hover:bg-red-600 hover:text-white"
                >
                  <Mail className="w-5 h-5" />
                </a>
                <a 
                  href="https://x.com/AvipritS"
                  target='_blank'
                  className="p-3 rounded-lg border transition-all duration-fast group hover:bg-black hover:text-white"
                >
                  <Twitter className="w-5 h-5" />
                </a>
              </div>
            </div>
          </motion.div>
          
          {/* Contact Form */}
          <motion.div
            initial={{ opacity: 0, y: 50 }}
            whileInView={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.2, duration: 0.6 }}
            className='border border-gray-300 rounded-lg p-6 bg-white mt-12 min-w-xl mx-auto'
          >
            <form className="space-y-4">
              <div className='flex '>
                <div className='flex-1 pr-0.5'>
                  <label htmlFor="name" className="block text-sm font-medium">
                    Name
                  </label>
                  <input
                    type="text"
                    id="name"
                    required
                    onChange={handleChange}
                    value={name}
                    className="mt-1 block w-full border border-gray-300 rounded-md p-2 focus:outline-none focus:ring-1"
                    placeholder="Your Name"
                    />
                </div>
                <div className='flex-1 pl-0.5'>
                  <label htmlFor="email" className="block text-sm font-medium text-text-secondary">
                    Email
                  </label>
                  <input
                    type="email"
                    id="email"
                    required
                    onChange={handleChange}
                    value={email}
                    className="mt-1 block w-full border border-gray-300 rounded-md p-2 focus:outline-none focus:ring-1"
                    placeholder="Your Email"
                    />
                </div>
              </div>
              <div>
                <label htmlFor="subject" className="block text-sm font-medium text-text-secondary">
                  Subject
                </label>
                <input
                  type="text"
                  id="subject"
                  required
                  onChange={handleChange}
                  value={subject}
                  className="mt-1 block w-full border border-gray-300 rounded-md p-2 focus:outline-none focus:ring-1"
                  placeholder="Your Subject"
                />
              </div>
              <div>
                <label htmlFor="message" className="block text-sm font-medium text-text-secondary">
                  Message
                </label>
                <textarea
                  id="message"
                  rows={4}
                  onChange={handleChange}
                  value={message}
                  className="mt-1 block w-full border border-gray-300 rounded-md p-2 focus:outline-none focus:ring-1"
                  placeholder="Your Message"
                  required
                />
              </div>
              <button
                type="submit"
                onClick={(e) => handleSubmit(e)}
                className={`inline-flex items-center justify-center px-4 py-2 border border-transparent rounded-md shadow-sm text-sm font-medium text-black focus:outline-none ${isValidState ? 'hover:bg-gray-800 hover:cursor-pointer hover:text-white' : 'bg-gray-200 cursor-not-allowed'} transition-colors duration-200`}
              >
                {status}
              </button>
            </form>
          </motion.div>
        </div>
      </div>
    </section>
  )
}

export default Contact