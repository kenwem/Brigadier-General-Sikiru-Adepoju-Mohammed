import React, { useState } from 'react';
import { Pencil, Plus, Trash2, X } from 'lucide-react';
import { useCMS } from '../../store/cmsStore';
import type { HonourAward, HonourType } from '../../types';

export const AdminHonours: React.FC = () => {
  const { state, upsertHonour, deleteHonour } = useCMS();
  const [editing, setEditing] = useState<(Omit<HonourAward, 'id'> & { id?: string }) | null>(null);

  const openNew = () =>
    setEditing({
      year: String(new Date().getFullYear()),
      title: '',
      conferringBody: '',
      type: 'Academic Award',
      location: '',
      description: '',
      impactNote: '',
      position: state.honours.length + 1,
    });

  const handleSave = (e: React.FormEvent) => {
    e.preventDefault();
    if (!editing || !editing.title.trim()) return;
    upsertHonour(editing);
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
          <span>Add Honour</span>
        </button>
      </div>

      <div className="bg-white border border-[#e4e2dc] overflow-x-auto">
        <table className="w-full text-left border-collapse min-w-[680px]">
          <thead>
            <tr className="border-b border-[#e4e2dc] text-xs uppercase tracking-[0.12em] text-[#5a5d68]">
              <th className="p-4 font-medium">Year</th>
              <th className="p-4 font-medium">Award / Honour</th>
              <th className="p-4 font-medium">Type</th>
              <th className="p-4 font-medium text-right">Actions</th>
            </tr>
          </thead>
          <tbody className="divide-y divide-[#e4e2dc] text-sm">
            {state.honours.map((item) => (
              <tr key={item.id}>
                <td className="p-4 font-mono text-xs tabular-nums text-[#8f7250]">{item.year}</td>
                <td className="p-4">
                  <p className="font-medium text-[#171921]">{item.title}</p>
                  <p className="text-xs text-[#5a5d68]">{item.conferringBody}</p>
                </td>
                <td className="p-4 text-xs text-[#5a5d68]">{item.type}</td>
                <td className="p-4 text-right whitespace-nowrap">
                  <button
                    type="button"
                    onClick={() => setEditing({ ...item })}
                    className="p-2 text-[#5a5d68] hover:text-[#171921]"
                    aria-label="Edit honour"
                  >
                    <Pencil className="w-4 h-4" />
                  </button>
                  <button
                    type="button"
                    onClick={() => deleteHonour(item.id)}
                    className="p-2 text-[#5a5d68] hover:text-red-700"
                    aria-label="Delete honour"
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
              <h2 className="font-serif text-2xl">{editing.id ? 'Edit Honour' : 'Add Honour'}</h2>
              <button type="button" onClick={() => setEditing(null)}>
                <X className="w-5 h-5" />
              </button>
            </div>
            <div className="grid grid-cols-2 gap-4">
              <input
                required
                placeholder="Year"
                value={editing.year}
                onChange={(e) => setEditing({ ...editing, year: e.target.value })}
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
              placeholder="Title"
              value={editing.title}
              onChange={(e) => setEditing({ ...editing, title: e.target.value })}
              className="w-full px-3 py-2 border border-[#e4e2dc] text-sm"
            />
            <input
              required
              placeholder="Conferring body"
              value={editing.conferringBody}
              onChange={(e) => setEditing({ ...editing, conferringBody: e.target.value })}
              className="w-full px-3 py-2 border border-[#e4e2dc] text-sm"
            />
            <div className="grid grid-cols-2 gap-4">
              <select
                value={editing.type}
                onChange={(e) => setEditing({ ...editing, type: e.target.value as HonourType })}
                className="px-3 py-2 border border-[#e4e2dc] text-sm"
              >
                <option value="Academic Award">Academic Award</option>
                <option value="Military Commendation">Military Commendation</option>
                <option value="Global Alumni Award">Global Alumni Award</option>
                <option value="Professional Fellowship">Professional Fellowship</option>
              </select>
              <input
                placeholder="Location"
                value={editing.location}
                onChange={(e) => setEditing({ ...editing, location: e.target.value })}
                className="px-3 py-2 border border-[#e4e2dc] text-sm"
              />
            </div>
            <textarea
              rows={3}
              placeholder="Description"
              value={editing.description}
              onChange={(e) => setEditing({ ...editing, description: e.target.value })}
              className="w-full px-3 py-2 border border-[#e4e2dc] text-sm"
            />
            <input
              placeholder="Community / impact note (optional)"
              value={editing.impactNote ?? ''}
              onChange={(e) => setEditing({ ...editing, impactNote: e.target.value })}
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
