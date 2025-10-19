import React, { useState } from 'react';
import MailIcon from './icons/MailIcon';
import LinkedInIcon from './icons/LinkedInIcon';

const Contact: React.FC = () => {
  const [formData, setFormData] = useState({ name: '', email: '', message: '' });
  const [formStatus, setFormStatus] = useState<'idle' | 'sending' | 'success' | 'error'>('idle');

  const handleChange = (e: React.ChangeEvent<HTMLInputElement | HTMLTextAreaElement>) => {
    const { id, value } = e.target;
    setFormData((prevData) => ({ ...prevData, [id]: value }));
  };

  const handleSubmit = (e: React.FormEvent<HTMLFormElement>) => {
    e.preventDefault();
    setFormStatus('sending');
    // Simulate a network request
    setTimeout(() => {
      setFormStatus('success');
      setFormData({ name: '', email: '', message: '' });
      setTimeout(() => setFormStatus('idle'), 3000); // Reset status after 3 seconds
    }, 1500);
  };

  return (
    <section id="contact" className="py-20 md:py-32 bg-[#0D0D0D] relative overflow-hidden">
      <div className="absolute inset-0 bg-gradient-to-t from-[#E63329]/10 via-transparent to-transparent z-0"></div>
      <div className="container mx-auto px-6 z-10 relative">
        <div className="text-center mb-16">
          <h2 className="text-3xl md:text-4xl font-bold text-white">Get In <span className="text-transparent bg-clip-text bg-gradient-to-r from-[#E63329] to-[#F0554A]">Touch</span></h2>
          <p className="mt-4 text-lg text-gray-400">Have a question or want to work together? Let's connect.</p>
        </div>

        <div className="max-w-4xl mx-auto flex flex-col md:flex-row gap-12">
          <div className="md:w-1/2">
            <div className="space-y-6">
              <div className="flex items-start p-4 rounded-lg bg-gray-900/50">
                 <MailIcon className="text-[#ED6B63] h-6 w-6 mt-1 mr-4" />
                <div>
                  <h3 className="text-lg font-semibold text-white">Email</h3>
                  <a href="mailto:aniket1305singh@gmail.com" className="text-gray-300 hover:text-[#ED6B63] transition-colors">aniket1305singh@gmail.com</a>
                </div>
              </div>
               <div className="flex items-start p-4 rounded-lg bg-gray-900/50">
                 <LinkedInIcon className="text-[#ED6B63] h-6 w-6 mt-1 mr-4" />
                <div>
                  <h3 className="text-lg font-semibold text-white">LinkedIn</h3>
                  <a href="https://linkedin.com" target="_blank" rel="noopener noreferrer" className="text-gray-300 hover:text-[#ED6B63] transition-colors">linkedin.com/in/aniketsingh</a>
                </div>
              </div>
              <div className="p-4 rounded-lg bg-gray-900/50">
                <h3 className="text-lg font-semibold text-white">Location</h3>
                <p className="text-gray-300">Serampore, Hooghly</p>
              </div>
               <a href="https://drive.google.com/file/d/1oIGZ7ad_V_ApKYZq_1CYemZ-9NJwyNwr/view?usp=sharing" target="_blank" rel="noopener noreferrer" className="inline-block mt-6 w-full text-center px-6 py-3 font-semibold text-white bg-gray-800 border border-gray-700 rounded-full hover:bg-gray-700 transition-colors">
                Download Resume
              </a>
            </div>
          </div>
          <div className="md:w-1/2 p-8 rounded-xl bg-gray-900/50 border border-gray-800">
            <form onSubmit={handleSubmit}>
              <div className="mb-5">
                <label htmlFor="name" className="block mb-2 text-sm font-medium text-gray-300">Your Name</label>
                <input type="text" id="name" value={formData.name} onChange={handleChange} className="bg-gray-800 border border-gray-700 text-white text-sm rounded-lg focus:ring-[#E63329] focus:border-[#E63329] block w-full p-2.5" placeholder="John Doe" required />
              </div>
              <div className="mb-5">
                <label htmlFor="email" className="block mb-2 text-sm font-medium text-gray-300">Your Email</label>
                <input type="email" id="email" value={formData.email} onChange={handleChange} className="bg-gray-800 border border-gray-700 text-white text-sm rounded-lg focus:ring-[#E63329] focus:border-[#E63329] block w-full p-2.5" placeholder="name@example.com" required />
              </div>
              <div className="mb-5">
                <label htmlFor="message" className="block mb-2 text-sm font-medium text-gray-300">Message</label>
                <textarea id="message" rows={4} value={formData.message} onChange={handleChange} className="bg-gray-800 border border-gray-700 text-white text-sm rounded-lg focus:ring-[#E63329] focus:border-[#E63329] block w-full p-2.5" placeholder="Your message..."></textarea>
              </div>
              <button type="submit" disabled={formStatus === 'sending'} className="w-full px-8 py-3 text-lg font-semibold text-white bg-[#E63329] rounded-full shadow-lg shadow-[#E63329]/20 hover:bg-[#D02B23] transition-all duration-300 disabled:opacity-50 disabled:cursor-not-allowed">
                {formStatus === 'sending' ? 'Sending...' : 'Send Message'}
              </button>
              {formStatus === 'success' && (
                <p className="text-center mt-4 text-green-400">Message sent successfully!</p>
              )}
            </form>
          </div>
        </div>
      </div>
    </section>
  );
};

export default Contact;