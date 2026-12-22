import React, { useState } from 'react';
import { Pencil, Plus, Trash2, X } from 'lucide-react';
import { useCMS } from '../../store/cmsStore';
import type { CareerCategory, CareerMilestone } from '../../types';

export const AdminCareer: React.FC = () => {
  const { state, upsertCareer, deleteCareer } = useCMS();
  const [editing, setEditing] = useState<(Omit<CareerMilestone, 'id'> & { id?: string }) | null>(null);
  const [highlightsText, setHighlightsText] = useState('');

  const openNew = () => {
    setEditing({
      period: '',
      title: '',
      institution: '',
      location: '',
      category: 'Command & Logistics',
      summary: '',
      highlights: [],
      position: state.career.length + 1,
    });
    setHighlightsText('');
  };

  const openEdit = (item: CareerMilestone) => {
    setEditing({ ...item });
    setHighlightsText(item.highlights.join('\n'));
  };

  const handleSave = (e: React.FormEvent) => {
    e.preventDefault();
    if (!editing || !editing.title.trim()) return;
    upsertCareer({
      ...editing,
      highlights: highlightsText
        .split('\n')
        .map((s) => s.trim())
        .filter(Boolean),
    });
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
          <span>Add Milestone</span>
        </button>
      </div>

      <div className="bg-white border border-[#e4e2dc] overflow-x-auto">
        <table className="w-full text-left border-collapse min-w-[680px]">
          <thead>
            <tr className="border-b border-[#e4e2dc] text-xs uppercase tracking-[0.12em] text-[#5a5d68]">
              <th className="p-4 font-medium">Pos</th>
              <th className="p-4 font-medium">Period</th>
              <th className="p-4 font-medium">Appointment</th>
              <th className="p-4 font-medium">Category</th>
              <th className="p-4 font-medium text-right">Actions</th>
            </tr>
          </thead>
          <tbody className="divide-y divide-[#e4e2dc] text-sm">
            {state.career.map((item) => (
              <tr key={item.id}>
                <td className="p-4 font-mono text-xs tabular-nums text-[#5a5d68]">{item.position}</td>
                <td className="p-4 font-mono text-xs tabular-nums text-[#8f7250]">{item.period}</td>
                <td className="p-4">
                  <p className="font-medium text-[#171921]">{item.title}</p>
                  <p className="text-xs text-[#5a5d68]">{item.institution}</p>
                </td>
                <td className="p-4 text-[#5a5d68]">{item.category}</td>
                <td className="p-4 text-right whitespace-nowrap">
                  <button
                    type="button"
                    onClick={() => openEdit(item)}
                    className="p-2 text-[#5a5d68] hover:text-[#171921]"
                    aria-label="Edit milestone"
                  >
                    <Pencil className="w-4 h-4" />
                  </button>
                  <button
                    type="button"
                    onClick={() => deleteCareer(item.id)}
                    className="p-2 text-[#5a5d68] hover:text-red-700"
                    aria-label="Delete milestone"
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
          <form
            onSubmit={handleSave}
            className="bg-white max-w-xl w-full p-6 sm:p-8 space-y-4 max-h-[90vh] overflow-y-auto"
          >
            <div className="flex items-center justify-between pb-3 border-b border-[#e4e2dc]">
              <h2 className="font-serif text-2xl">{editing.id ? 'Edit Milestone' : 'Add Milestone'}</h2>
              <button type="button" onClick={() => setEditing(null)}>
                <X className="w-5 h-5" />
              </button>
            </div>
            <div className="grid grid-cols-2 gap-4">
              <input
                required
                placeholder="Period"
                value={editing.period}
                onChange={(e) => setEditing({ ...editing, period: e.target.value })}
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
              placeholder="Appointment title"
              value={editing.title}
              onChange={(e) => setEditing({ ...editing, title: e.target.value })}
              className="w-full px-3 py-2 border border-[#e4e2dc] text-sm"
            />
            <div className="grid grid-cols-2 gap-4">
              <input
                required
                placeholder="Institution"
                value={editing.institution}
                onChange={(e) => setEditing({ ...editing, institution: e.target.value })}
                className="px-3 py-2 border border-[#e4e2dc] text-sm"
              />
              <input
                placeholder="Location"
                value={editing.location}
                onChange={(e) => setEditing({ ...editing, location: e.target.value })}
                className="px-3 py-2 border border-[#e4e2dc] text-sm"
              />
            </div>
            <select
              value={editing.category}
              onChange={(e) =>
                setEditing({ ...editing, category: e.target.value as CareerCategory })
              }
              className="w-full px-3 py-2 border border-[#e4e2dc] text-sm"
            >
              <option value="Command & Logistics">Command &amp; Logistics</option>
              <option value="Defence R&D">Defence R&amp;D</option>
              <option value="Military Education">Military Education</option>
              <option value="International Assignment">International Assignment</option>
            </select>
            <textarea
              rows={3}
              placeholder="Summary"
              value={editing.summary}
              onChange={(e) => setEditing({ ...editing, summary: e.target.value })}
              className="w-full px-3 py-2 border border-[#e4e2dc] text-sm"
            />
            <textarea
              rows={4}
              placeholder="Highlights (one per line)"
              value={highlightsText}
              onChange={(e) => setHighlightsText(e.target.value)}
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
