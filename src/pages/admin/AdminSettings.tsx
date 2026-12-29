import React, { useState } from 'react';
import { RotateCcw, Save } from 'lucide-react';
import { useCMS } from '../../store/cmsStore';
import type { QuickFactIcon, SiteSettings } from '../../types';

export const AdminSettings: React.FC = () => {
  const { state, updateSettings, resetAllData } = useCMS();
  const [form, setForm] = useState<SiteSettings>(state.settings);
  const [savedMsg, setSavedMsg] = useState('');

  const handleSave = (e: React.FormEvent) => {
    e.preventDefault();
    updateSettings(form);
    setSavedMsg('Settings saved locally and applied immediately.');
    window.setTimeout(() => setSavedMsg(''), 3000);
  };

  const updateFact = (id: string, key: 'title' | 'desc' | 'icon', value: string) => {
    setForm((prev) => ({
      ...prev,
      aboutFacts: prev.aboutFacts.map((f) => (f.id === id ? { ...f, [key]: value } : f)),
    }));
  };

  const handleReset = () => {
    resetAllData();
    window.location.reload();
  };

  return (
    <form onSubmit={handleSave} className="space-y-8">
      {savedMsg && (
        <div className="p-4 bg-[#f3f1ec] border border-[#d7c3aa] text-sm text-[#171921]">
          {savedMsg}
        </div>
      )}

      <section className="bg-white border border-[#e4e2dc] p-6 sm:p-8 space-y-5">
        <h2 className="font-serif text-2xl text-[#171921] pb-3 border-b border-[#e4e2dc]">
          Hero Identity &amp; Typography
        </h2>
        <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
          <input
            value={form.heroRoleLine1}
            onChange={(e) => setForm({ ...form, heroRoleLine1: e.target.value })}
            placeholder="Hero line 1"
            className="px-3 py-2.5 border border-[#e4e2dc] text-sm"
          />
          <input
            value={form.heroRoleLine2}
            onChange={(e) => setForm({ ...form, heroRoleLine2: e.target.value })}
            placeholder="Hero line 2"
            className="px-3 py-2.5 border border-[#e4e2dc] text-sm"
          />
          <input
            value={form.heroRoleLine3}
            onChange={(e) => setForm({ ...form, heroRoleLine3: e.target.value })}
            placeholder="Hero line 3"
            className="px-3 py-2.5 border border-[#e4e2dc] text-sm"
          />
        </div>
        <textarea
          rows={3}
          value={form.heroSubtitle}
          onChange={(e) => setForm({ ...form, heroSubtitle: e.target.value })}
          className="w-full px-3 py-2.5 border border-[#e4e2dc] text-sm"
        />
        <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
          <input
            value={form.officialEmail}
            onChange={(e) => setForm({ ...form, officialEmail: e.target.value })}
            placeholder="Official email"
            className="px-3 py-2.5 border border-[#e4e2dc] text-sm"
          />
          <input
            value={form.whatsappNumber || ''}
            onChange={(e) => setForm({ ...form, whatsappNumber: e.target.value })}
            placeholder="WhatsApp number (+234...)"
            className="px-3 py-2.5 border border-[#e4e2dc] text-sm"
          />
          <input
            value={form.primaryLocation}
            onChange={(e) => setForm({ ...form, primaryLocation: e.target.value })}
            placeholder="Primary institutional address"
            className="px-3 py-2.5 border border-[#e4e2dc] text-sm"
          />
        </div>
      </section>

      <section className="bg-white border border-[#e4e2dc] p-6 sm:p-8 space-y-5">
        <h2 className="font-serif text-2xl text-[#171921] pb-3 border-b border-[#e4e2dc]">
          Biography Quick Facts
        </h2>
        <div className="space-y-4">
          {form.aboutFacts.map((fact) => (
            <div key={fact.id} className="grid grid-cols-1 md:grid-cols-12 gap-3 items-center">
              <select
                value={fact.icon}
                onChange={(e) => updateFact(fact.id, 'icon', e.target.value as QuickFactIcon)}
                className="md:col-span-2 px-3 py-2 border border-[#e4e2dc] text-xs"
              >
                <option value="ShieldCheck">Shield</option>
                <option value="Building2">Building</option>
                <option value="GraduationCap">Graduation</option>
                <option value="Award">Award</option>
                <option value="Compass">Compass</option>
                <option value="BookOpen">Book</option>
              </select>
              <input
                value={fact.title}
                onChange={(e) => updateFact(fact.id, 'title', e.target.value)}
                className="md:col-span-4 px-3 py-2 border border-[#e4e2dc] text-sm"
              />
              <input
                value={fact.desc}
                onChange={(e) => updateFact(fact.id, 'desc', e.target.value)}
                className="md:col-span-6 px-3 py-2 border border-[#e4e2dc] text-sm"
              />
            </div>
          ))}
        </div>
      </section>

      <div className="flex flex-wrap items-center justify-between gap-4">
        <button
          type="button"
          onClick={handleReset}
          className="inline-flex items-center gap-2 px-5 py-2.5 border border-[#e4e2dc] text-xs uppercase tracking-[0.14em] text-[#5a5d68] hover:text-red-700 hover:border-red-300"
        >
          <RotateCcw className="w-3.5 h-3.5" />
          <span>Restore Defaults</span>
        </button>

        <button
          type="submit"
          className="inline-flex items-center gap-2 px-7 py-3 bg-[#171921] text-white text-xs font-medium uppercase tracking-[0.18em] hover:bg-[#b59876] transition-colors"
        >
          <Save className="w-4 h-4" />
          <span>Save Settings</span>
        </button>
      </div>
    </form>
  );
};
