"use client"
import React, { useState } from 'react'
import { motion } from 'motion/react';
import { contactSchema } from '../lib/contact';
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
  const [status, setStatus] = useState('Send Message');
  const sending = status === 'Sending...';

  async function handleSubmit(event: React.FormEvent<HTMLFormElement>) {
    event.preventDefault();
    if (sending) return;
    const form = event.currentTarget;
    const result = contactSchema.safeParse(Object.fromEntries(new FormData(form)));
    if (!result.success) {
      const issue = result.error.issues[0];
      setStatus(`${String(issue.path[0])}: ${issue.message}`);
      return;
    }
    setStatus('Sending...');
    try {
      const response = await fetch('/api/contact', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify(result.data),
        signal: AbortSignal.timeout(15000),
      });
      if (!response.ok || !(await response.json()).success) {
        setStatus(response.status === 429 ? 'Please try again in a minute.' : 'Could not send. Please retry.');
        return;
      }
      form.reset();
      setStatus('Message sent!');
    } catch {
      setStatus('Could not confirm delivery. Please check your connection.');
    }
  }

  return (
    <section id="contact" className="scroll-mt-20 py-8 mb-4 bg-gray-100">
      <div className="container-narrow">
        <h2 className="text-3xl md:text-4xl font-bold text-center mb-12">
          Get In Touch
        </h2>
        
        <div className="flex flex-col gap-4 lg:flex-row lg:gap-12 justify-center px-4 sm:px-8">
          {/* Contact Info */}
          <motion.div
            initial={{ opacity: 0, y: 50 }}
            whileInView={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.1, duration: 0.6 }}
            className="flex flex-1 min-w-0 justify-center space-y-8 items-center">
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
                  aria-label="GitHub"
                  href="https://github.com/programmer765" 
                  target="_blank" 
                  rel="noopener noreferrer"
                  className="p-3 rounded-lg border transition-all duration-fast hover:bg-gray-800 hover:text-white"
                >
                  <Github className="w-5 h-5" />
                </a>
                <a 
                  aria-label="LinkedIn"
                  href="https://www.linkedin.com/in/aviprit-shah-5bb23a190/" 
                  target="_blank" 
                  rel="noopener noreferrer"
                  className="p-3 rounded-lg border  transition-all duration-fast hover:bg-blue-700 hover:text-white"
                >
                  <Linkedin className="w-5 h-5 " />
                </a>
                <a 
                  aria-label="Email Aviprit"
                  href="mailto:avipritshah15@gmail.com"
                  className="p-3 rounded-lg border transition-all duration-fast hover:bg-red-600 hover:text-white"
                >
                  <Mail className="w-5 h-5" />
                </a>
                <a 
                  aria-label="X"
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
            className='border border-gray-300 rounded-lg p-4 sm:p-6 bg-white mt-4 min-w-0 w-full lg:max-w-xl mx-auto'
          >
            <form onSubmit={handleSubmit} onChange={() => setStatus('Send Message')}>
              <fieldset disabled={sending} className="space-y-4 min-w-0">
              <div className='grid sm:grid-cols-2 gap-4'>
                <div className='flex-1 pr-0.5'>
                  <label htmlFor="name" className="block text-sm font-medium">
                    Name
                  </label>
                  <input
                    type="text"
                    id="name" name="name" maxLength={100}
                    required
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
                    id="email" name="email" maxLength={254}
                    required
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
                  id="subject" name="subject" maxLength={100}
                  required
                  className="mt-1 block w-full border border-gray-300 rounded-md p-2 focus:outline-none focus:ring-1"
                  placeholder="Your Subject"
                />
              </div>
              <div>
                <label htmlFor="message" className="block text-sm font-medium text-text-secondary">
                  Message
                </label>
                <textarea
                  id="message" name="message" maxLength={1000}
                  rows={4}
                  className="mt-1 block w-full border border-gray-300 rounded-md p-2 focus:outline-none focus:ring-1"
                  placeholder="Your Message"
                  required
                />
              </div>
              <button
                type="submit"
                disabled={sending}
                className="px-4 py-2 border rounded-md hover:bg-gray-800 hover:text-white disabled:cursor-wait disabled:opacity-60"
              >
                {sending ? 'Sending...' : 'Send Message'}
              </button>
              </fieldset>
              <p role="status" className="mt-2 text-sm">{status !== 'Send Message' && status}</p>
            </form>
          </motion.div>
        </div>
      </div>
    </section>
  )
}

export default Contact