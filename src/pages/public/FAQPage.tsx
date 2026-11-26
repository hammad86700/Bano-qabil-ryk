import React, { useEffect, useState } from 'react';
import { Search, HelpCircle, ChevronDown } from 'lucide-react';
import { dbService } from '../../services/dbService';
import type { FAQ } from '../../types/database';

export const FAQPage: React.FC = () => {
  const [faqs, setFaqs] = useState<FAQ[]>([]);
  const [categories, setCategories] = useState<string[]>([
    'All',
    'Admissions',
    'Courses',
    'Eligibility',
    'Applications',
    'Tests',
    'Fees and deposits',
    'Classes',
    'Attendance',
    'Certificates',
    'Technical Support',
  ]);
  const [selectedCategory, setSelectedCategory] = useState('All');
  const [searchTerm, setSearchTerm] = useState('');

  useEffect(() => {
    const load = async () => {
      const data = await dbService.getAllFAQs();
      setFaqs(data);
    };
    load();
  }, []);

  const filtered = faqs.filter((f) => {
    const matchCat = selectedCategory === 'All' || f.category === selectedCategory;
    const matchSearch =
      f.question.toLowerCase().includes(searchTerm.toLowerCase()) ||
      f.answer.toLowerCase().includes(searchTerm.toLowerCase());
    return matchCat && matchSearch;
  });

  return (
    <div className="space-y-12 pb-24">
      {/* Banner */}
      <section className="bg-gradient-to-r from-slate-900 via-slate-800 to-slate-900 text-white py-14 px-4">
        <div className="max-w-7xl mx-auto text-center space-y-3">
          <span className="text-xs uppercase font-bold text-emerald-400 bg-emerald-950 px-3 py-1 rounded-full border border-emerald-800">
            Knowledge Base
          </span>
          <h1 className="text-3xl sm:text-5xl font-extrabold tracking-tight">
            Frequently Asked Questions
          </h1>
          <p className="text-slate-300 text-sm sm:text-base max-w-xl mx-auto">
            Find immediate answers regarding admissions, entry tests, course schedules, and certifications in Rahim Yar Khan.
          </p>
        </div>
      </section>

      {/* Search and Category Filter */}
      <section className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 space-y-4">
        <div className="relative">
          <Search className="w-4 h-4 text-slate-400 absolute left-3.5 top-3.5" />
          <input
            type="text"
            value={searchTerm}
            onChange={(e) => setSearchTerm(e.target.value)}
            placeholder="Search FAQs (e.g. fees, laptop, certificate, test pattern)..."
            className="w-full pl-10 pr-4 py-3 text-xs sm:text-sm bg-white dark:bg-slate-800 border border-slate-200 dark:border-slate-700 rounded-xl focus:outline-none focus:ring-2 focus:ring-emerald-500/20 text-slate-800 dark:text-slate-100 placeholder-slate-400 dark:placeholder-slate-500 shadow-2xs"
          />
        </div>

        {/* Categories Bar */}
        <div className="flex gap-2 overflow-x-auto pb-2 scrollbar-none">
          {categories.map((cat) => (
            <button
              key={cat}
              onClick={() => setSelectedCategory(cat)}
              className={`px-3.5 py-1.5 rounded-lg text-xs font-semibold whitespace-nowrap transition-colors ${
                selectedCategory === cat
                  ? 'bg-emerald-600 text-white shadow-2xs'
                  : 'bg-white dark:bg-slate-800 border border-slate-200 dark:border-slate-700 text-slate-700 dark:text-slate-300 hover:bg-slate-50 dark:hover:bg-slate-700'
              }`}
            >
              {cat}
            </button>
          ))}
        </div>
      </section>

      {/* Accordion FAQ Items */}
      <section className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="space-y-3">
          {filtered.length === 0 ? (
            <div className="text-center py-12 bg-white dark:bg-slate-900 rounded-2xl border border-slate-200 dark:border-slate-800 p-8 text-slate-500 dark:text-slate-400 text-sm">
              No frequently asked questions match your criteria. You can ask our floating <strong>Bano Qabil Assistant</strong> chatbot anytime!
            </div>
          ) : (
            filtered.map((item) => (
              <details
                key={item.id}
                className="group bg-white dark:bg-slate-900 rounded-xl border border-slate-200 dark:border-slate-800 p-4 transition-colors"
              >
                <summary className="flex items-center justify-between font-bold text-slate-800 dark:text-slate-100 cursor-pointer text-sm sm:text-base list-none">
                  <span className="flex items-center gap-2">
                    <span className="text-xs bg-slate-100 dark:bg-slate-800 text-slate-600 dark:text-slate-300 px-2 py-0.5 rounded font-medium">
                      {item.category}
                    </span>
                    {item.question}
                  </span>
                  <ChevronDown className="w-4 h-4 text-emerald-600 dark:text-emerald-400 transition-transform group-open:rotate-180 shrink-0 ml-2" />
                </summary>
                <p className="mt-3 text-xs sm:text-sm text-slate-600 dark:text-slate-300 leading-relaxed border-t border-slate-100 dark:border-slate-800 pt-3 whitespace-pre-line">
                  {item.answer}
                </p>
              </details>
            ))
          )}
        </div>
      </section>
    </div>
  );
};
