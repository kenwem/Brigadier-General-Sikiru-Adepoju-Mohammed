import React, { useState } from 'react';
import { Pencil, Plus, Trash2, X } from 'lucide-react';
import { useCMS } from '../../store/cmsStore';
import { SafeImage } from '../../components/SafeImage';
import { ASSET_PATHS } from '../../constants/siteConfig';
import type { GalleryCategory, GalleryItem } from '../../types';

export const AdminGallery: React.FC = () => {
  const { state, upsertGallery, deleteGallery } = useCMS();
  const [editing, setEditing] = useState<(Omit<GalleryItem, 'id'> & { id?: string }) | null>(null);

  const openNew = () =>
    setEditing({
      title: '',
      category: 'Military & Command',
      year: String(new Date().getFullYear()),
      location: 'Abuja, Nigeria',
      caption: '',
      credit: 'Editorial Archive',
      imageUrl: ASSET_PATHS.commandBanner,
      position: state.gallery.length + 1,
    });

  const handleSave = (e: React.FormEvent) => {
    e.preventDefault();
    if (!editing || !editing.title.trim()) return;
    upsertGallery(editing);
    setEditing(null);
  };

  return (
    <div className="space-y-6">
      <div className="flex justify-end">
        <button
          type="button"
          onClick={openNew}
          className="inline-flex items-center gap-2 px-5 py-2.5 bg-[#171921] text-white text-xs uppercase tracking-[0.16em] hover:bg-[#b59876]"
        >
          <Plus className="w-4 h-4" />
          <span>Add Plate</span>
        </button>
      </div>

      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6">
        {state.gallery.map((item) => (
          <div key={item.id} className="bg-white border border-[#e4e2dc] overflow-hidden flex flex-col">
            <div className="aspect-[4/3] bg-[#161820]">
              <SafeImage src={item.imageUrl} alt={item.title} className="w-full h-full object-cover object-top" />
            </div>
            <div className="p-5 flex-1 flex flex-col">
              <p className="text-xs text-[#8f7250]">
                #{item.position} · {item.category} · {item.year}
              </p>
              <h3 className="font-serif text-xl font-medium text-[#171921] mt-1">{item.title}</h3>
              <p className="text-xs text-[#5a5d68] mt-1.5 line-clamp-2 flex-1">{item.caption}</p>
              <div className="flex justify-end gap-2 mt-4 pt-3 border-t border-[#e4e2dc]">
                <button
                  type="button"
                  onClick={() => setEditing({ ...item })}
                  className="p-1.5 text-[#5a5d68] hover:text-[#171921]"
                  aria-label="Edit gallery plate"
                >
                  <Pencil className="w-4 h-4" />
                </button>
                <button
                  type="button"
                  onClick={() => deleteGallery(item.id)}
                  className="p-1.5 text-[#5a5d68] hover:text-red-700"
                  aria-label="Delete gallery plate"
                >
                  <Trash2 className="w-4 h-4" />
                </button>
              </div>
            </div>
          </div>
        ))}
      </div>

      {editing && (
        <div className="fixed inset-0 z-50 bg-black/60 flex items-center justify-center p-4">
          <form onSubmit={handleSave} className="bg-white max-w-lg w-full p-6 sm:p-8 space-y-4">
            <div className="flex items-center justify-between pb-3 border-b border-[#e4e2dc]">
              <h2 className="font-serif text-2xl">{editing.id ? 'Edit Plate' : 'Add Plate'}</h2>
              <button type="button" onClick={() => setEditing(null)}>
                <X className="w-5 h-5" />
              </button>
            </div>
            <input
              required
              placeholder="Title"
              value={editing.title}
              onChange={(e) => setEditing({ ...editing, title: e.target.value })}
              className="w-full px-3 py-2 border border-[#e4e2dc] text-sm"
            />
            <div className="grid grid-cols-2 gap-4">
              <select
                value={editing.category}
                onChange={(e) =>
                  setEditing({ ...editing, category: e.target.value as GalleryCategory })
                }
                className="px-3 py-2 border border-[#e4e2dc] text-sm"
              >
                <option value="Military & Command">Military &amp; Command</option>
                <option value="Defence Engineering">Defence Engineering</option>
                <option value="Academic & Keynotes">Academic &amp; Keynotes</option>
                <option value="Awards & Recognition">Awards &amp; Recognition</option>
              </select>
              <input
                placeholder="Year"
                value={editing.year}
                onChange={(e) => setEditing({ ...editing, year: e.target.value })}
                className="px-3 py-2 border border-[#e4e2dc] text-sm"
              />
            </div>
            <div className="grid grid-cols-2 gap-4">
              <input
                placeholder="Location"
                value={editing.location}
                onChange={(e) => setEditing({ ...editing, location: e.target.value })}
                className="px-3 py-2 border border-[#e4e2dc] text-sm"
              />
              <input
                type="number"
                placeholder="Position"
                value={editing.position}
                onChange={(e) => setEditing({ ...editing, position: Number(e.target.value) })}
                className="px-3 py-2 border border-[#e4e2dc] text-sm"
              />
            </div>
            <input
              required
              placeholder="Image URL"
              value={editing.imageUrl}
              onChange={(e) => setEditing({ ...editing, imageUrl: e.target.value })}
              className="w-full px-3 py-2 border border-[#e4e2dc] text-xs"
            />
            <input
              placeholder="Credit"
              value={editing.credit}
              onChange={(e) => setEditing({ ...editing, credit: e.target.value })}
              className="w-full px-3 py-2 border border-[#e4e2dc] text-sm"
            />
            <textarea
              rows={3}
              placeholder="Caption"
              value={editing.caption}
              onChange={(e) => setEditing({ ...editing, caption: e.target.value })}
              className="w-full px-3 py-2 border border-[#e4e2dc] text-sm"
            />
            <div className="flex justify-end gap-3 pt-2">
              <button
                type="button"
                onClick={() => setEditing(null)}
                className="px-5 py-2 border border-[#e4e2dc] text-xs uppercase tracking-[0.14em]"
              >
                Cancel
              </button>
              <button
                type="submit"
                className="px-5 py-2 bg-[#171921] text-white text-xs uppercase tracking-[0.14em]"
              >
                Save
              </button>
            </div>
          </form>
        </div>
      )}
    </div>
  );
};
