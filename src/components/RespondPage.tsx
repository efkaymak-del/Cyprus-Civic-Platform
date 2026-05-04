import React, { useState } from 'react';
import { useLanguage } from '../context/LanguageContext';
import { MessageSquarePlus, Send, Quote } from 'lucide-react';
import { motion, AnimatePresence } from 'motion/react';

export const RespondPage: React.FC = () => {
  const { t } = useLanguage();
  const [response, setResponse] = useState('');
  const [isSubmitted, setIsSubmitted] = useState(false);

  const prompts = [
    {
      id: 'p1',
      question: 'What would you need to feel safe in a reunified Cyprus?',
    },
    {
      id: 'p2',
      question: 'If you had to choose between the right of return and financial compensation, which matters more to you and why?',
    }
  ];

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (response.trim()) {
      setIsSubmitted(true);
      // In real scenario, save to Firestore
    }
  };

  return (
    <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 py-16">
      <header className="mb-12">
        <h1 className="text-4xl font-serif italic text-stone-900 mb-4">{t('common.respond')}</h1>
        <p className="text-stone-500 leading-relaxed max-w-2xl font-sans">
          Your voice as a citizen is essential. Respond to these rotating dilemmas to contribute to the collective understanding of community concerns.
        </p>
      </header>

      <div className="space-y-12">
        {!isSubmitted ? (
          <motion.form 
            initial={{ opacity: 0, y: 10 }}
            animate={{ opacity: 1, y: 0 }}
            onSubmit={handleSubmit}
            className="bg-white border border-black/5 p-8 shadow-sm"
          >
            <div className="flex items-center gap-2 mb-6">
              <MessageSquarePlus className="text-copper w-5 h-5" />
              <span className="text-[10px] font-bold uppercase tracking-widest text-stone-400">Current Prompt</span>
            </div>
            
            <h2 className="text-2xl font-serif leading-tight text-stone-900 mb-8">
              {prompts[0].question}
            </h2>

            <textarea
              value={response}
              onChange={(e) => setResponse(e.target.value)}
              placeholder="Write your response here..."
              className="w-full h-48 p-4 border border-black/10 rounded-sm focus:ring-1 focus:ring-copper focus:border-copper text-stone-700 leading-relaxed mb-6 font-sans bg-canvas/30"
            />

            <div className="flex justify-end">
              <button
                type="submit"
                disabled={!response.trim()}
                className="flex items-center gap-2 bg-copper text-white px-8 py-3 font-bold hover:bg-copper/90 transition-colors disabled:opacity-50 text-xs uppercase tracking-widest"
              >
                Submit Voice
                <Send size={14} />
              </button>
            </div>
          </motion.form>
        ) : (
          <motion.div 
            initial={{ opacity: 0, scale: 0.95 }}
            animate={{ opacity: 1, scale: 1 }}
            className="bg-green-50 border border-green-100 p-12 text-center"
          >
            <h2 className="text-2xl font-medium text-green-900 mb-4">Thank you for sharing your view.</h2>
            <p className="text-green-800/70 mb-8">Your response has been anonymized and added to the community pool.</p>
            <button 
              onClick={() => setIsSubmitted(false)}
              className="text-green-900 font-medium border-b border-green-900 pb-1"
            >
              Respond to another prompt
            </button>
          </motion.div>
        )}

        <section className="pt-12 border-t border-stone-200">
          <h3 className="text-sm font-semibold uppercase tracking-wider text-stone-400 mb-8">Recent Citizens' Voices</h3>
          <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
            {[
              { text: "Security isn't just about soldiers, it's about the rule of law and equal treatment under the constitution.", community: "GC", lang: "en" },
              { text: "Political equality is the foundation of any partnership. Without it, the state cannot survive.", community: "TC", lang: "en" }
            ].map((v, i) => (
              <div key={i} className="p-6 bg-stone-50 border-l-4 border-stone-200 italic text-stone-600 text-sm">
                 <Quote className="w-4 h-4 text-stone-300 mb-2" />
                 <p className="leading-relaxed">"{v.text}"</p>
                 <div className="mt-4 flex justify-between items-center opacity-60">
                    <span className="text-[10px] font-bold">{v.community} | {v.lang.toUpperCase()}</span>
                 </div>
              </div>
            ))}
          </div>
        </section>
      </div>
    </div>
  );
};
