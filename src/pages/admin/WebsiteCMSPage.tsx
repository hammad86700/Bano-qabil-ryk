import React, { useState, useEffect } from 'react';
import {
  Globe,
  Save,
  CheckCircle,
  Sparkles,
  Phone,
  MapPin,
  Building,
} from 'lucide-react';
import { dbService } from '../../services/dbService';
import type { WebsiteContent } from '../../types/database';

export const WebsiteCMSPage: React.FC = () => {
  const [activeTab, setActiveTab] = useState<'hero' | 'about' | 'contact'>('hero');
  const [loading, setLoading] = useState(true);
  const [saving, setSaving] = useState(false);
  const [successMsg, setSuccessMsg] = useState('');

  // Hero Fields
  const [heroTitle, setHeroTitle] = useState('');
  const [heroSubtitle, setHeroSubtitle] = useState('');
  const [heroTag, setHeroTag] = useState('');

  // About Fields
  const [aboutTitle, setAboutTitle] = useState('');
  const [aboutSubtitle, setAboutSubtitle] = useState('');
  const [aboutMission, setAboutMission] = useState('');
  const [aboutVision, setAboutVision] = useState('');

  // Contact Fields
  const [contactAddress, setContactAddress] = useState('');
  const [contactPhone, setContactPhone] = useState('');
  const [contactWhatsapp, setContactWhatsapp] = useState('');
  const [contactEmail, setContactEmail] = useState('');
  const [contactTimings, setContactTimings] = useState('');

  useEffect(() => {
    loadCMS();
  }, []);

  const loadCMS = async () => {
    try {
      const all = await dbService.getAllWebsiteContent();
      const hero = all.hero_section;
      if (hero) {
        setHeroTitle(hero.title || '');
        setHeroSubtitle(hero.subtitle || '');
        setHeroTag((hero.body_content?.highlight_tag as string) || '');
      }

      const about = all.about_section;
      if (about) {
        setAboutTitle(about.title || '');
        setAboutSubtitle(about.subtitle || '');
        setAboutMission((about.body_content?.mission as string) || '');
        setAboutVision((about.body_content?.vision as string) || '');
      }

      const contact = all.contact_info;
      if (contact) {
        setContactAddress((contact.body_content?.address as string) || '');
        setContactPhone((contact.body_content?.phone as string) || '');
        setContactWhatsapp((contact.body_content?.whatsapp as string) || '');
        setContactEmail((contact.body_content?.email as string) || '');
        setContactTimings((contact.body_content?.timings as string) || '');
      }
    } finally {
      setLoading(false);
    }
  };

  const handleSave = async (e: React.FormEvent) => {
    e.preventDefault();
    setSaving(true);
    setSuccessMsg('');

    try {
      if (activeTab === 'hero') {
        await dbService.saveWebsiteContent('hero_section', {
          title: heroTitle,
          subtitle: heroSubtitle,
          body_content: { highlight_tag: heroTag, cta_primary: 'Explore IT Courses' },
        });
      } else if (activeTab === 'about') {
        await dbService.saveWebsiteContent('about_section', {
          title: aboutTitle,
          subtitle: aboutSubtitle,
          body_content: { mission: aboutMission, vision: aboutVision },
        });
      } else if (activeTab === 'contact') {
        await dbService.saveWebsiteContent('contact_info', {
          body_content: {
            address: contactAddress,
            phone: contactPhone,
            whatsapp: contactWhatsapp,
            email: contactEmail,
            timings: contactTimings,
          },
        });
      }
      setSuccessMsg('Website content successfully saved and synchronized!');
      setTimeout(() => setSuccessMsg(''), 4000);
    } finally {
      setSaving(false);
    }
  };

  return (
    <div className="space-y-6">
      <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4">
        <div>
          <h1 className="text-2xl font-bold text-slate-900 tracking-tight">
            Website Content Management System (CMS)
          </h1>
          <p className="text-xs text-slate-500">
            Edit and publish live changes to public pages without modifying source code.
          </p>
        </div>

        {successMsg && (
          <div className="inline-flex items-center gap-1.5 px-3 py-1.5 rounded-xl bg-emerald-50 text-emerald-800 text-xs font-bold border border-emerald-200">
            <CheckCircle className="w-4 h-4 text-emerald-600" />
            {successMsg}
          </div>
        )}
      </div>

      {/* Tabs */}
      <div className="bg-white p-1.5 rounded-2xl border border-slate-200 flex gap-2 w-fit text-xs font-semibold">
        <button
          onClick={() => setActiveTab('hero')}
          className={`px-4 py-2 rounded-xl transition-colors ${
            activeTab === 'hero' ? 'bg-emerald-600 text-white shadow-2xs' : 'text-slate-600 hover:bg-slate-100'
          }`}
        >
          Homepage Hero Banner
        </button>
        <button
          onClick={() => setActiveTab('about')}
          className={`px-4 py-2 rounded-xl transition-colors ${
            activeTab === 'about' ? 'bg-emerald-600 text-white shadow-2xs' : 'text-slate-600 hover:bg-slate-100'
          }`}
        >
          About Us Section
        </button>
        <button
          onClick={() => setActiveTab('contact')}
          className={`px-4 py-2 rounded-xl transition-colors ${
            activeTab === 'contact' ? 'bg-emerald-600 text-white shadow-2xs' : 'text-slate-600 hover:bg-slate-100'
          }`}
        >
          Campus Contact & Helpline
        </button>
      </div>

      {/* CMS Form Card */}
      <div className="bg-white rounded-2xl border border-slate-200 p-6 sm:p-8 shadow-xs">
        <form onSubmit={handleSave} className="space-y-5">
          {activeTab === 'hero' && (
            <div className="space-y-4">
              <h2 className="text-sm font-bold text-slate-900 border-b pb-2">
                Homepage Hero Headline & Highlights
              </h2>

              <div className="space-y-1">
                <label className="text-xs font-semibold text-slate-700">Main Heading *</label>
                <input
                  type="text"
                  required
                  value={heroTitle}
                  onChange={(e) => setHeroTitle(e.target.value)}
                  className="w-full px-3.5 py-2.5 text-xs sm:text-sm bg-slate-50 border border-slate-200 rounded-xl focus:outline-none focus:ring-2 focus:ring-emerald-500 text-slate-800 font-bold"
                />
              </div>

              <div className="space-y-1">
                <label className="text-xs font-semibold text-slate-700">Supporting Subtitle *</label>
                <textarea
                  rows={3}
                  required
                  value={heroSubtitle}
                  onChange={(e) => setHeroSubtitle(e.target.value)}
                  className="w-full px-3.5 py-2.5 text-xs sm:text-sm bg-slate-50 border border-slate-200 rounded-xl focus:outline-none focus:ring-2 focus:ring-emerald-500 text-slate-800"
                />
              </div>

              <div className="space-y-1">
                <label className="text-xs font-semibold text-slate-700">Badge Tagline</label>
                <input
                  type="text"
                  value={heroTag}
                  onChange={(e) => setHeroTag(e.target.value)}
                  className="w-full px-3.5 py-2.5 text-xs sm:text-sm bg-slate-50 border border-slate-200 rounded-xl text-slate-800"
                />
              </div>
            </div>
          )}

          {activeTab === 'about' && (
            <div className="space-y-4">
              <h2 className="text-sm font-bold text-slate-900 border-b pb-2">
                About Institute: Mission & Vision
              </h2>

              <div className="space-y-1">
                <label className="text-xs font-semibold text-slate-700">Section Title</label>
                <input
                  type="text"
                  value={aboutTitle}
                  onChange={(e) => setAboutTitle(e.target.value)}
                  className="w-full px-3.5 py-2.5 text-xs sm:text-sm bg-slate-50 border border-slate-200 rounded-xl text-slate-800"
                />
              </div>

              <div className="space-y-1">
                <label className="text-xs font-semibold text-slate-700">Our Mission *</label>
                <textarea
                  rows={3}
                  required
                  value={aboutMission}
                  onChange={(e) => setAboutMission(e.target.value)}
                  className="w-full px-3.5 py-2.5 text-xs sm:text-sm bg-slate-50 border border-slate-200 rounded-xl text-slate-800"
                />
              </div>

              <div className="space-y-1">
                <label className="text-xs font-semibold text-slate-700">Our Vision *</label>
                <textarea
                  rows={3}
                  required
                  value={aboutVision}
                  onChange={(e) => setAboutVision(e.target.value)}
                  className="w-full px-3.5 py-2.5 text-xs sm:text-sm bg-slate-50 border border-slate-200 rounded-xl text-slate-800"
                />
              </div>
            </div>
          )}

          {activeTab === 'contact' && (
            <div className="space-y-4">
              <h2 className="text-sm font-bold text-slate-900 border-b pb-2">
                Rahim Yar Khan Campuses Contact Information
              </h2>

              <div className="space-y-1">
                <label className="text-xs font-semibold text-slate-700">Official Campus Address *</label>
                <input
                  type="text"
                  required
                  value={contactAddress}
                  onChange={(e) => setContactAddress(e.target.value)}
                  className="w-full px-3.5 py-2.5 text-xs sm:text-sm bg-slate-50 border border-slate-200 rounded-xl text-slate-800"
                />
              </div>

              <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                <div className="space-y-1">
                  <label className="text-xs font-semibold text-slate-700">Helpline Telephone *</label>
                  <input
                    type="text"
                    required
                    value={contactPhone}
                    onChange={(e) => setContactPhone(e.target.value)}
                    className="w-full px-3.5 py-2.5 text-xs sm:text-sm bg-slate-50 border border-slate-200 rounded-xl text-slate-800"
                  />
                </div>

                <div className="space-y-1">
                  <label className="text-xs font-semibold text-slate-700">WhatsApp Helpline *</label>
                  <input
                    type="text"
                    required
                    value={contactWhatsapp}
                    onChange={(e) => setContactWhatsapp(e.target.value)}
                    className="w-full px-3.5 py-2.5 text-xs sm:text-sm bg-slate-50 border border-slate-200 rounded-xl text-slate-800"
                  />
                </div>
              </div>

              <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                <div className="space-y-1">
                  <label className="text-xs font-semibold text-slate-700">Official Email</label>
                  <input
                    type="email"
                    value={contactEmail}
                    onChange={(e) => setContactEmail(e.target.value)}
                    className="w-full px-3.5 py-2.5 text-xs sm:text-sm bg-slate-50 border border-slate-200 rounded-xl text-slate-800"
                  />
                </div>

                <div className="space-y-1">
                  <label className="text-xs font-semibold text-slate-700">Office Timings</label>
                  <input
                    type="text"
                    value={contactTimings}
                    onChange={(e) => setContactTimings(e.target.value)}
                    className="w-full px-3.5 py-2.5 text-xs sm:text-sm bg-slate-50 border border-slate-200 rounded-xl text-slate-800"
                  />
                </div>
              </div>
            </div>
          )}

          <div className="pt-4 border-t border-slate-100 flex items-center justify-end">
            <button
              type="submit"
              disabled={saving}
              className="inline-flex items-center gap-2 px-6 py-2.5 bg-emerald-600 hover:bg-emerald-700 text-white font-bold text-xs sm:text-sm rounded-xl transition-colors shadow-xs"
            >
              <Save className="w-4 h-4" />
              {saving ? 'Saving Changes...' : 'Publish Content Updates'}
            </button>
          </div>
        </form>
      </div>
    </div>
  );
};
