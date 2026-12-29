import React, { useState } from 'react';
import { Helmet } from 'react-helmet-async';
import { Building2, CheckCircle2, Mail, MapPin, MessageCircle, ShieldCheck } from 'lucide-react';
import { PageBanner } from '../components/PageBanner';
import { useCMS } from '../store/cmsStore';
import { OFFICIAL_WHATSAPP_NUMBER } from '../constants/siteConfig';
import { buildWhatsAppUrl } from '../components/FloatingWhatsApp';
import type { ContactMessage } from '../types';

export const Contact: React.FC = () => {
  const { state, addMessage } = useCMS();
  const { settings } = state;
  const whatsappNumber = settings.whatsappNumber || OFFICIAL_WHATSAPP_NUMBER;

  const [form, setForm] = useState({
    name: '',
    email: '',
    phone: '',
    inquiryType: 'Keynote Speaking' as ContactMessage['inquiryType'],
    preferredDate: '',
    subject: '',
    message: '',
  });
  const [submitted, setSubmitted] = useState(false);

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (!form.name.trim() || !form.email.trim() || !form.subject.trim() || !form.message.trim()) {
      return;
    }
    addMessage({
      name: form.name.trim(),
      email: form.email.trim(),
      phone: form.phone.trim() || undefined,
      inquiryType: form.inquiryType,
      preferredDate: form.preferredDate || undefined, // converted to dd/mm/yyyy inside store
      subject: form.subject.trim(),
      message: form.message.trim(),
    });
    setSubmitted(true);
    setForm({
      name: '',
      email: '',
      phone: '',
      inquiryType: 'Keynote Speaking',
      preferredDate: '',
      subject: '',
      message: '',
    });
  };

  return (
    <>
      <Helmet>
        <title>Contact | {settings.siteName}</title>
        <meta
          name="description"
          content="Official correspondence, keynote speaking invitations, engineering advisory, and academic collaboration enquiries."
        />
      </Helmet>

      <PageBanner
        kicker="Contact"
        title="Official Correspondence & Inquiries"
        subtitle="Direct channel for institutional invitations, keynote speaking engagements, engineering research collaboration, and media enquiries."
        imageUrl={settings.commandBannerUrl}
      />

      <section className="py-20 lg:py-28 bg-[#f6f6f3]">
        <div className="max-w-[1200px] mx-auto px-6 lg:px-10 grid grid-cols-1 lg:grid-cols-12 gap-12 lg:gap-16 items-start">
          {/* Inquiry Form */}
          <div className="lg:col-span-7 bg-white border border-[#e4e2dc] p-8 sm:p-10 lg:p-12">
            {submitted ? (
              <div className="py-12 text-center space-y-4">
                <CheckCircle2 className="w-12 h-12 text-[#8f7250] mx-auto" strokeWidth={1.5} />
                <h2 className="font-serif text-3xl font-medium text-[#171921]">
                  Correspondence Received
                </h2>
                <p className="text-sm text-[#5a5d68] max-w-md mx-auto leading-relaxed">
                  Thank you for reaching out. Your inquiry has been logged in the correspondence
                  register for review and response.
                </p>
                <button
                  type="button"
                  onClick={() => setSubmitted(false)}
                  className="mt-4 px-6 py-2.5 border border-[#171921] text-xs uppercase tracking-[0.16em] text-[#171921] hover:border-[#b59876] hover:text-[#8f7250]"
                >
                  Send Another Inquiry
                </button>
              </div>
            ) : (
              <>
                <p className="text-[11px] uppercase tracking-[0.2em] text-[#8f7250] mb-2">
                  Dispatch Form
                </p>
                <h2 className="font-serif text-3xl font-medium text-[#171921] mb-8">
                  Submit an Inquiry
                </h2>

                <form onSubmit={handleSubmit} className="space-y-5">
                  <div className="grid grid-cols-1 sm:grid-cols-2 gap-5">
                    <div>
                      <label className="block text-xs uppercase tracking-[0.14em] text-[#5a5d68] mb-2">
                        Full Name *
                      </label>
                      <input
                        type="text"
                        required
                        value={form.name}
                        onChange={(e) => setForm({ ...form, name: e.target.value })}
                        placeholder="Your full name and title"
                        className="w-full px-4 py-3 bg-[#f9f9f7] border border-[#e4e2dc] text-sm focus:outline-none focus:border-[#b59876]"
                      />
                    </div>
                    <div>
                      <label className="block text-xs uppercase tracking-[0.14em] text-[#5a5d68] mb-2">
                        Email Address *
                      </label>
                      <input
                        type="email"
                        required
                        value={form.email}
                        onChange={(e) => setForm({ ...form, email: e.target.value })}
                        placeholder="name@organisation.org"
                        className="w-full px-4 py-3 bg-[#f9f9f7] border border-[#e4e2dc] text-sm focus:outline-none focus:border-[#b59876]"
                      />
                    </div>
                  </div>

                  <div className="grid grid-cols-1 sm:grid-cols-2 gap-5">
                    <div>
                      <label className="block text-xs uppercase tracking-[0.14em] text-[#5a5d68] mb-2">
                        Phone Number
                      </label>
                      <input
                        type="tel"
                        value={form.phone}
                        onChange={(e) => setForm({ ...form, phone: e.target.value })}
                        placeholder="+234 ..."
                        className="w-full px-4 py-3 bg-[#f9f9f7] border border-[#e4e2dc] text-sm focus:outline-none focus:border-[#b59876]"
                      />
                    </div>
                    <div>
                      <label className="block text-xs uppercase tracking-[0.14em] text-[#5a5d68] mb-2">
                        Inquiry Category
                      </label>
                      <select
                        value={form.inquiryType}
                        onChange={(e) =>
                          setForm({
                            ...form,
                            inquiryType: e.target.value as ContactMessage['inquiryType'],
                          })
                        }
                        className="w-full px-4 py-3 bg-[#f9f9f7] border border-[#e4e2dc] text-sm focus:outline-none focus:border-[#b59876]"
                      >
                        <option value="Keynote Speaking">Keynote Speaking</option>
                        <option value="Official Protocol">Official Protocol</option>
                        <option value="Engineering & R&D Advisory">Engineering &amp; R&amp;D Advisory</option>
                        <option value="Academic Collaboration">Academic Collaboration</option>
                        <option value="Media & Press">Media &amp; Press</option>
                      </select>
                    </div>
                  </div>

                  <div className="grid grid-cols-1 sm:grid-cols-2 gap-5">
                    <div>
                      <label className="block text-xs uppercase tracking-[0.14em] text-[#5a5d68] mb-2">
                        Subject *
                      </label>
                      <input
                        type="text"
                        required
                        value={form.subject}
                        onChange={(e) => setForm({ ...form, subject: e.target.value })}
                        placeholder="Brief subject line"
                        className="w-full px-4 py-3 bg-[#f9f9f7] border border-[#e4e2dc] text-sm focus:outline-none focus:border-[#b59876]"
                      />
                    </div>
                    <div>
                      <label className="block text-xs uppercase tracking-[0.14em] text-[#5a5d68] mb-2">
                        Preferred Event Date (Optional)
                      </label>
                      <input
                        type="date"
                        value={form.preferredDate}
                        onChange={(e) => setForm({ ...form, preferredDate: e.target.value })}
                        className="w-full px-4 py-3 bg-[#f9f9f7] border border-[#e4e2dc] text-sm focus:outline-none focus:border-[#b59876]"
                      />
                    </div>
                  </div>

                  <div>
                    <label className="block text-xs uppercase tracking-[0.14em] text-[#5a5d68] mb-2">
                      Message *
                    </label>
                    <textarea
                      required
                      rows={5}
                      value={form.message}
                      onChange={(e) => setForm({ ...form, message: e.target.value })}
                      placeholder="Please include organisation details, purpose, and proposed timelines..."
                      className="w-full px-4 py-3 bg-[#f9f9f7] border border-[#e4e2dc] text-sm focus:outline-none focus:border-[#b59876]"
                    />
                  </div>

                  <button
                    type="submit"
                    className="w-full sm:w-auto px-10 py-3.5 bg-[#171921] text-white text-xs font-medium uppercase tracking-[0.18em] hover:bg-[#b59876] transition-colors"
                  >
                    Submit Correspondence
                  </button>
                </form>
              </>
            )}
          </div>

          {/* Correspondence Cards */}
          <aside className="lg:col-span-5 space-y-6">
            <div className="bg-[#161820] text-white p-8 sm:p-9">
              <Building2 className="w-5 h-5 text-[#c8ad8c] mb-4" strokeWidth={1.6} />
              <p className="text-xs uppercase tracking-[0.18em] text-[#c8ad8c] mb-1.5">
                Primary Institutional Base
              </p>
              <h3 className="font-serif text-2xl font-medium">
                National Defence College Nigeria
              </h3>
              <p className="text-sm text-white/75 mt-2 leading-relaxed">
                Office of the Director of Logistics (DOL), Herbert Macaulay Way, Central Business
                District, Abuja, FCT, Nigeria.
              </p>
            </div>

            <div className="bg-white border border-[#e4e2dc] p-8 space-y-5">
              <div className="flex items-start gap-4">
                <MapPin className="w-5 h-5 text-[#8f7250] shrink-0 mt-0.5" strokeWidth={1.6} />
                <div>
                  <p className="text-xs uppercase tracking-[0.14em] text-[#5a5d68]">
                    Hometown &amp; Heritage
                  </p>
                  <p className="text-sm text-[#171921] mt-1">{settings.hometownLocation}</p>
                </div>
              </div>
              <div className="flex items-start gap-4">
                <Mail className="w-5 h-5 text-[#8f7250] shrink-0 mt-0.5" strokeWidth={1.6} />
                <div>
                  <p className="text-xs uppercase tracking-[0.14em] text-[#5a5d68]">
                    Official Email
                  </p>
                  <a
                    href={`mailto:${settings.officialEmail}`}
                    className="text-sm text-[#171921] hover:text-[#8f7250] mt-1 inline-block break-all"
                  >
                    {settings.officialEmail}
                  </a>
                </div>
              </div>
              <div className="flex items-start gap-4">
                <MessageCircle className="w-5 h-5 text-[#8f7250] shrink-0 mt-0.5" strokeWidth={1.6} />
                <div>
                  <p className="text-xs uppercase tracking-[0.14em] text-[#5a5d68]">
                    WhatsApp
                  </p>
                  <a
                    href={buildWhatsAppUrl(whatsappNumber)}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="text-sm text-[#171921] hover:text-[#8f7250] mt-1 inline-block"
                  >
                    {whatsappNumber}
                  </a>
                </div>
              </div>
              <div className="flex items-start gap-4">
                <ShieldCheck className="w-5 h-5 text-[#8f7250] shrink-0 mt-0.5" strokeWidth={1.6} />
                <div>
                  <p className="text-xs uppercase tracking-[0.14em] text-[#5a5d68]">
                    Professional Engagement Areas
                  </p>
                  <p className="text-sm text-[#171921] mt-1 leading-relaxed">
                    Keynote Lectures · STEM Symposia · Defence R&amp;D Advisory · Academic
                    Mentorship &amp; External Examining
                  </p>
                </div>
              </div>
            </div>
          </aside>
        </div>
      </section>
    </>
  );
};
