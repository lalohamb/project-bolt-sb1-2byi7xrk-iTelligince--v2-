import { Mail, Send } from 'lucide-react';
import { useState } from 'react';

export default function ContactForm() {
  const [formData, setFormData] = useState({
    name: '',
    email: '',
    message: '',
  });

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    console.log('Form submitted:', formData);
  };

  const handleChange = (e: React.ChangeEvent<HTMLInputElement | HTMLTextAreaElement>) => {
    setFormData({
      ...formData,
      [e.target.name]: e.target.value,
    });
  };

  return (
    <section className="py-24 px-6 relative">
      <div className="absolute inset-0 bg-gradient-to-b from-black via-slate-950 to-black"></div>

      <div className="relative z-10 max-w-4xl mx-auto">
        <div className="text-center mb-12">
          <div className="flex items-center justify-center gap-3 mb-6">
            <Mail className="w-10 h-10 text-blue-400" />
            <h2 className="text-4xl md:text-5xl font-bold">
              <span className="bg-gradient-to-r from-blue-400 to-cyan-500 bg-clip-text text-transparent">
                Get in Touch
              </span>
            </h2>
          </div>
          <p className="text-xl text-gray-400">
            Questions about the story or themes? Reach out and let's talk mind and machine.
          </p>
        </div>

        <form onSubmit={handleSubmit} className="space-y-6">
          <div className="grid md:grid-cols-2 gap-6">
            <div>
              <label htmlFor="name" className="block text-sm font-semibold text-gray-300 mb-2">
                Your Name
              </label>
              <input
                type="text"
                id="name"
                name="name"
                value={formData.name}
                onChange={handleChange}
                placeholder="Enter name"
                className="w-full bg-slate-900 border border-slate-700 px-4 py-3 text-gray-200 placeholder-gray-500 focus:outline-none focus:border-blue-500 transition-colors"
              />
            </div>

            <div>
              <label htmlFor="email" className="block text-sm font-semibold text-gray-300 mb-2">
                Your Email*
              </label>
              <input
                type="email"
                id="email"
                name="email"
                value={formData.email}
                onChange={handleChange}
                placeholder="Enter email"
                required
                className="w-full bg-slate-900 border border-slate-700 px-4 py-3 text-gray-200 placeholder-gray-500 focus:outline-none focus:border-blue-500 transition-colors"
              />
            </div>
          </div>

          <div>
            <label htmlFor="message" className="block text-sm font-semibold text-gray-300 mb-2">
              Your Message*
            </label>
            <textarea
              id="message"
              name="message"
              value={formData.message}
              onChange={handleChange}
              placeholder="Write message"
              required
              rows={6}
              className="w-full bg-slate-900 border border-slate-700 px-4 py-3 text-gray-200 placeholder-gray-500 focus:outline-none focus:border-blue-500 transition-colors resize-none"
            ></textarea>
          </div>

          <button
            type="submit"
            className="w-full bg-blue-600 hover:bg-blue-500 py-4 font-semibold transition-all duration-300 flex items-center justify-center gap-3 text-lg"
          >
            <Send className="w-5 h-5" />
            <span>SEND</span>
          </button>
        </form>

        <div className="mt-16 text-center">
          <h3 className="text-2xl font-bold mb-6 text-gray-200">Connect</h3>
          <p className="text-gray-400 mb-8">Dive deeper into the mind's frontier.</p>

          <div className="max-w-md mx-auto">
            <div className="flex gap-3">
              <input
                type="text"
                placeholder="Your thoughts"
                className="flex-1 bg-slate-900 border border-slate-700 px-4 py-3 text-gray-200 placeholder-gray-500 focus:outline-none focus:border-blue-500 transition-colors"
              />
              <button className="bg-blue-600 hover:bg-blue-500 px-6 py-3 font-semibold transition-colors">
                SEND
              </button>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
