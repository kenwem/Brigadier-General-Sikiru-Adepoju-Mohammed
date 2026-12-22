import React, { useState } from 'react';
import { Pencil, Plus, Trash2, X } from 'lucide-react';
import { useCMS } from '../../store/cmsStore';
import type { EndorsementItem } from '../../types';

export const AdminEndorsements: React.FC = () => {
  const { state, upsertEndorsement, deleteEndorsement } = useCMS();
  const [editing, setEditing] = useState<(Omit<EndorsementItem, 'id'> & { id?: string }) | null>(null);

  const openNew = () =>
    setEditing({
      author: '',
      role: '',
      location: '',
      text: '',
      position: state.endorsements.length + 1,
    });

  const handleSave = (e: React.FormEvent) => {
    e.preventDefault();
    if (!editing || !editing.author.trim() || !editing.text.trim()) return;
    upsertEndorsement(editing);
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
          <span>Add Citation</span>
        </button>
      </div>

      <div className="bg-white border border-[#e4e2dc] overflow-x-auto">
        <table className="w-full text-left border-collapse min-w-[640px]">
          <thead>
            <tr className="border-b border-[#e4e2dc] text-xs uppercase tracking-[0.12em] text-[#5a5d68]">
              <th className="p-4 font-medium">Pos</th>
              <th className="p-4 font-medium">Author</th>
              <th className="p-4 font-medium">Citation Excerpt</th>
              <th className="p-4 font-medium text-right">Actions</th>
            </tr>
          </thead>
          <tbody className="divide-y divide-[#e4e2dc] text-sm">
            {state.endorsements.map((item) => (
              <tr key={item.id}>
                <td className="p-4 font-mono text-xs tabular-nums text-[#5a5d68]">{item.position}</td>
                <td className="p-4">
                  <p className="font-medium text-[#171921]">{item.author}</p>
                  <p className="text-xs text-[#5a5d68]">{item.location}</p>
                </td>
                <td className="p-4 text-[#5a5d68] max-w-md truncate">{item.text}</td>
                <td className="p-4 text-right whitespace-nowrap">
                  <button
                    type="button"
                    onClick={() => setEditing({ ...item })}
                    className="p-2 text-[#5a5d68] hover:text-[#171921]"
                    aria-label="Edit citation"
                  >
                    <Pencil className="w-4 h-4" />
                  </button>
                  <button
                    type="button"
                    onClick={() => deleteEndorsement(item.id)}
                    className="p-2 text-[#5a5d68] hover:text-red-700"
                    aria-label="Delete citation"
                  >
                    <Trash2 className="w-4 h-4" />
                  </button>
                </td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>

      {editing && (
        <div className="fixed inset-0 z-50 bg-black/60 flex items-center justify-center p-4">
          <form onSubmit={handleSave} className="bg-white max-w-lg w-full p-6 sm:p-8 space-y-4">
            <div className="flex items-center justify-between pb-3 border-b border-[#e4e2dc]">
              <h2 className="font-serif text-2xl">{editing.id ? 'Edit Citation' : 'Add Citation'}</h2>
              <button type="button" onClick={() => setEditing(null)}>
                <X className="w-5 h-5" />
              </button>
            </div>
            <input
              required
              placeholder="Source / Author"
              value={editing.author}
              onChange={(e) => setEditing({ ...editing, author: e.target.value })}
              className="w-full px-3 py-2 border border-[#e4e2dc] text-sm"
            />
            <div className="grid grid-cols-2 gap-4">
              <input
                placeholder="Role / Publication"
                value={editing.role}
                onChange={(e) => setEditing({ ...editing, role: e.target.value })}
                className="px-3 py-2 border border-[#e4e2dc] text-sm"
              />
              <input
                placeholder="Location"
                value={editing.location}
                onChange={(e) => setEditing({ ...editing, location: e.target.value })}
                className="px-3 py-2 border border-[#e4e2dc] text-sm"
              />
            </div>
            <textarea
              required
              rows={4}
              placeholder="Citation text"
              value={editing.text}
              onChange={(e) => setEditing({ ...editing, text: e.target.value })}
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
