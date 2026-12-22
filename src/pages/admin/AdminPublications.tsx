import React, { useState } from 'react';
import { Pencil, Plus, Trash2, X } from 'lucide-react';
import { useCMS } from '../../store/cmsStore';
import { MarkdownRenderer } from '../../components/MarkdownRenderer';
import { formatDateDDMMYYYY, slugify } from '../../utils/formatters';
import type { PublicationCategory, ResearchPublication } from '../../types';
import { ASSET_PATHS } from '../../constants/siteConfig';

const EMPTY_FORM: Omit<ResearchPublication, 'id'> & { id?: string } = {
  title: '',
  slug: '',
  category: 'Corrosion Engineering',
  author: 'Brig. Gen. Sikiru Adepoju Mohammed (PhD)',
  date: formatDateDDMMYYYY(new Date()),
  year: String(new Date().getFullYear()),
  venue: '',
  excerpt: '',
  content: '',
  image: ASSET_PATHS.labImage,
  status: 'Draft',
  featured: false,
  metaTitle: '',
  metaDescription: '',
  position: 1,
};

export const AdminPublications: React.FC = () => {
  const { state, upsertPublication, deletePublication } = useCMS();
  const [search, setSearch] = useState('');
  const [editorOpen, setEditorOpen] = useState(false);
  const [tab, setTab] = useState<'content' | 'seo' | 'preview'>('content');
  const [form, setForm] = useState<Omit<ResearchPublication, 'id'> & { id?: string }>(EMPTY_FORM);

  const items = state.publications
    .filter((p) => p.title.toLowerCase().includes(search.toLowerCase()))
    .sort((a, b) => a.position - b.position);

  const openNew = () => {
    setForm({ ...EMPTY_FORM, position: state.publications.length + 1 });
    setTab('content');
    setEditorOpen(true);
  };

  const openEdit = (pub: ResearchPublication) => {
    setForm({ ...pub });
    setTab('content');
    setEditorOpen(true);
  };

  const handleSave = (e: React.FormEvent) => {
    e.preventDefault();
    if (!form.title.trim()) return;
    upsertPublication({
      ...form,
      slug: slugify(form.slug || form.title),
      date: formatDateDDMMYYYY(form.date || new Date()),
    });
    setEditorOpen(false);
  };

  if (editorOpen) {
    return (
      <form onSubmit={handleSave} className="bg-white border border-[#e4e2dc]">
        {/* Full-screen Editor Top Bar */}
        <div className="px-6 py-4 bg-[#161820] text-white flex flex-wrap items-center justify-between gap-4">
          <div className="flex items-center gap-4">
            <button
              type="button"
              onClick={() => setEditorOpen(false)}
              className="text-xs uppercase tracking-[0.14em] text-white/75 hover:text-white inline-flex items-center gap-1"
            >
              <X className="w-4 h-4" />
              <span>Back</span>
            </button>
            <h2 className="font-serif text-xl">{form.id ? 'Edit Monograph' : 'New Monograph'}</h2>
          </div>

          <div className="flex items-center gap-3">
            {(['content', 'seo', 'preview'] as const).map((t) => (
              <button
                key={t}
                type="button"
                onClick={() => setTab(t)}
                className={`px-3 py-1.5 text-xs uppercase tracking-[0.12em] ${
                  tab === t ? 'bg-[#b59876] text-white' : 'text-white/70 hover:text-white'
                }`}
              >
                {t}
              </button>
            ))}
            <button
              type="submit"
              className="px-5 py-2 bg-white text-[#171921] text-xs font-semibold uppercase tracking-[0.14em] hover:bg-[#d7c3aa]"
            >
              Save
            </button>
          </div>
        </div>

        <div className="p-6 lg:p-8 grid grid-cols-1 lg:grid-cols-12 gap-8">
          <div className="lg:col-span-8 space-y-5">
            {tab === 'content' && (
              <>
                <div>
                  <label className="block text-xs uppercase tracking-[0.14em] text-[#5a5d68] mb-1.5">
                    Title *
                  </label>
                  <input
                    required
                    type="text"
                    value={form.title}
                    onChange={(e) => {
                      const nextTitle = e.target.value;
                      setForm((prev) => ({
                        ...prev,
                        title: nextTitle,
                        slug: prev.id ? prev.slug : slugify(nextTitle),
                      }));
                    }}
                    className="w-full px-4 py-2.5 border border-[#e4e2dc] text-sm"
                  />
                </div>

                <div>
                  <label className="block text-xs uppercase tracking-[0.14em] text-[#5a5d68] mb-1.5">
                    Slug (URL)
                  </label>
                  <input
                    type="text"
                    value={form.slug}
                    onChange={(e) => setForm({ ...form, slug: slugify(e.target.value) })}
                    className="w-full px-4 py-2.5 border border-[#e4e2dc] text-sm font-mono"
                  />
                </div>

                <div>
                  <label className="block text-xs uppercase tracking-[0.14em] text-[#5a5d68] mb-1.5">
                    Excerpt / Abstract
                  </label>
                  <textarea
                    rows={2}
                    value={form.excerpt}
                    onChange={(e) => setForm({ ...form, excerpt: e.target.value })}
                    className="w-full px-4 py-2.5 border border-[#e4e2dc] text-sm"
                  />
                </div>

                <div>
                  <label className="block text-xs uppercase tracking-[0.14em] text-[#5a5d68] mb-1.5">
                    Content (Markdown)
                  </label>
                  <textarea
                    rows={14}
                    value={form.content}
                    onChange={(e) => setForm({ ...form, content: e.target.value })}
                    className="w-full px-4 py-3 bg-[#161820] text-[#f4f3ef] font-mono text-xs leading-relaxed border border-[#161820]"
                  />
                </div>
              </>
            )}

            {tab === 'seo' && (
              <div className="space-y-5">
                <div>
                  <label className="block text-xs uppercase tracking-[0.14em] text-[#5a5d68] mb-1.5">
                    Meta Title
                  </label>
                  <input
                    type="text"
                    value={form.metaTitle ?? ''}
                    onChange={(e) => setForm({ ...form, metaTitle: e.target.value })}
                    className="w-full px-4 py-2.5 border border-[#e4e2dc] text-sm"
                  />
                </div>
                <div>
                  <label className="block text-xs uppercase tracking-[0.14em] text-[#5a5d68] mb-1.5">
                    Meta Description
                  </label>
                  <textarea
                    rows={4}
                    value={form.metaDescription ?? ''}
                    onChange={(e) => setForm({ ...form, metaDescription: e.target.value })}
                    className="w-full px-4 py-2.5 border border-[#e4e2dc] text-sm"
                  />
                </div>
              </div>
            )}

            {tab === 'preview' && (
              <div className="border border-[#e4e2dc] p-8 bg-[#f6f6f3]">
                <h1 className="font-serif text-4xl font-medium text-[#171921] mb-4">
                  {form.title || 'Untitled Monograph'}
                </h1>
                <p className="font-serif italic text-xl text-[#454854] mb-6">{form.excerpt}</p>
                <MarkdownRenderer content={form.content} />
              </div>
            )}
          </div>

          {/* Right Sidebar */}
          <div className="lg:col-span-4 space-y-5">
            <div className="bg-[#f6f6f3] border border-[#e4e2dc] p-5 space-y-4">
              <h3 className="text-xs uppercase tracking-[0.16em] text-[#8f7250] font-semibold">
                Publishing
              </h3>
              <div>
                <label className="block text-xs text-[#5a5d68] mb-1">Status</label>
                <select
                  value={form.status}
                  onChange={(e) =>
                    setForm({ ...form, status: e.target.value as 'Published' | 'Draft' })
                  }
                  className="w-full px-3 py-2 bg-white border border-[#e4e2dc] text-sm"
                >
                  <option value="Draft">Draft</option>
                  <option value="Published">Published</option>
                </select>
              </div>
              <div>
                <label className="block text-xs text-[#5a5d68] mb-1">Date (dd/mm/yyyy)</label>
                <input
                  type="text"
                  value={form.date}
                  onChange={(e) => setForm({ ...form, date: e.target.value })}
                  className="w-full px-3 py-2 bg-white border border-[#e4e2dc] text-sm font-mono tabular-nums"
                />
              </div>
              <div>
                <label className="block text-xs text-[#5a5d68] mb-1">Category</label>
                <select
                  value={form.category}
                  onChange={(e) =>
                    setForm({ ...form, category: e.target.value as PublicationCategory })
                  }
                  className="w-full px-3 py-2 bg-white border border-[#e4e2dc] text-sm"
                >
                  <option value="Corrosion Engineering">Corrosion Engineering</option>
                  <option value="Defence Technology">Defence Technology</option>
                  <option value="Keynote & STEM">Keynote &amp; STEM</option>
                  <option value="Additive Manufacturing">Additive Manufacturing</option>
                </select>
              </div>
              <div>
                <label className="block text-xs text-[#5a5d68] mb-1">Venue / Journal</label>
                <input
                  type="text"
                  value={form.venue}
                  onChange={(e) => setForm({ ...form, venue: e.target.value })}
                  className="w-full px-3 py-2 bg-white border border-[#e4e2dc] text-sm"
                />
              </div>
              <div>
                <label className="block text-xs text-[#5a5d68] mb-1">Image URL</label>
                <input
                  type="text"
                  value={form.image}
                  onChange={(e) => setForm({ ...form, image: e.target.value })}
                  className="w-full px-3 py-2 bg-white border border-[#e4e2dc] text-xs"
                />
              </div>
              <div>
                <label className="block text-xs text-[#5a5d68] mb-1">Position</label>
                <input
                  type="number"
                  value={form.position}
                  onChange={(e) => setForm({ ...form, position: Number(e.target.value) })}
                  className="w-full px-3 py-2 bg-white border border-[#e4e2dc] text-sm tabular-nums"
                />
              </div>
            </div>
          </div>
        </div>
      </form>
    );
  }

  return (
    <div className="space-y-6">
      <div className="flex flex-wrap items-center justify-between gap-4">
        <input
          type="text"
          value={search}
          onChange={(e) => setSearch(e.target.value)}
          placeholder="Search monographs..."
          className="px-4 py-2.5 bg-white border border-[#e4e2dc] text-sm w-64"
        />
        <button
          type="button"
          onClick={openNew}
          className="inline-flex items-center gap-2 px-5 py-2.5 bg-[#171921] text-white text-xs uppercase tracking-[0.16em] hover:bg-[#b59876] transition-colors"
        >
          <Plus className="w-4 h-4" />
          <span>New Monograph</span>
        </button>
      </div>

      <div className="bg-white border border-[#e4e2dc] overflow-x-auto">
        <table className="w-full text-left border-collapse min-w-[700px]">
          <thead>
            <tr className="border-b border-[#e4e2dc] text-xs uppercase tracking-[0.12em] text-[#5a5d68]">
              <th className="p-4 font-medium">Pos</th>
              <th className="p-4 font-medium">Title</th>
              <th className="p-4 font-medium">Category</th>
              <th className="p-4 font-medium">Date</th>
              <th className="p-4 font-medium">Status</th>
              <th className="p-4 font-medium text-right">Actions</th>
            </tr>
          </thead>
          <tbody className="divide-y divide-[#e4e2dc] text-sm">
            {items.map((pub) => (
              <tr key={pub.id}>
                <td className="p-4 font-mono text-xs tabular-nums text-[#5a5d68]">
                  {pub.position}
                </td>
                <td className="p-4 font-medium text-[#171921] max-w-sm truncate">{pub.title}</td>
                <td className="p-4 text-[#5a5d68]">{pub.category}</td>
                <td className="p-4 font-mono text-xs tabular-nums text-[#5a5d68]">{pub.date}</td>
                <td className="p-4 text-xs">{pub.status}</td>
                <td className="p-4 text-right whitespace-nowrap">
                  <button
                    type="button"
                    onClick={() => openEdit(pub)}
                    className="p-2 text-[#5a5d68] hover:text-[#171921]"
                    aria-label="Edit monograph"
                  >
                    <Pencil className="w-4 h-4" />
                  </button>
                  <button
                    type="button"
                    onClick={() => deletePublication(pub.id)}
                    className="p-2 text-[#5a5d68] hover:text-red-700"
                    aria-label="Delete monograph"
                  >
                    <Trash2 className="w-4 h-4" />
                  </button>
                </td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>
    </div>
  );
};
