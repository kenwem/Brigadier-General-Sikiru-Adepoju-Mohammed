import React, { useState } from 'react';
import { Pencil, Plus, Trash2, X } from 'lucide-react';
import { useCMS } from '../../store/cmsStore';
import type { EducationCredential } from '../../types';

export const AdminEducation: React.FC = () => {
  const { state, upsertEducation, deleteEducation } = useCMS();
  const [editing, setEditing] = useState<(Omit<EducationCredential, 'id'> & { id?: string }) | null>(null);

  const openNew = () =>
    setEditing({
      qualification: '',
      field: '',
      institution: '',
      country: '',
      category: 'Academic Degree',
      yearLabel: '',
      details: '',
      position: state.education.length + 1,
    });

  const handleSave = (e: React.FormEvent) => {
    e.preventDefault();
    if (!editing || !editing.qualification.trim()) return;
    upsertEducation(editing);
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
          <span>Add Credential</span>
        </button>
      </div>

      <div className="bg-white border border-[#e4e2dc] overflow-x-auto">
        <table className="w-full text-left border-collapse min-w-[680px]">
          <thead>
            <tr className="border-b border-[#e4e2dc] text-xs uppercase tracking-[0.12em] text-[#5a5d68]">
              <th className="p-4 font-medium">Pos</th>
              <th className="p-4 font-medium">Qualification</th>
              <th className="p-4 font-medium">Institution</th>
              <th className="p-4 font-medium">Type</th>
              <th className="p-4 font-medium text-right">Actions</th>
            </tr>
          </thead>
          <tbody className="divide-y divide-[#e4e2dc] text-sm">
            {state.education.map((item) => (
              <tr key={item.id}>
                <td className="p-4 font-mono text-xs tabular-nums text-[#5a5d68]">{item.position}</td>
                <td className="p-4 font-medium text-[#171921]">
                  {item.qualification}
                  <span className="block text-xs font-normal text-[#5a5d68]">{item.field}</span>
                </td>
                <td className="p-4 text-[#5a5d68]">
                  {item.institution} ({item.country})
                </td>
                <td className="p-4 text-xs text-[#5a5d68]">{item.category}</td>
                <td className="p-4 text-right whitespace-nowrap">
                  <button
                    type="button"
                    onClick={() => setEditing({ ...item })}
                    className="p-2 text-[#5a5d68] hover:text-[#171921]"
                    aria-label="Edit credential"
                  >
                    <Pencil className="w-4 h-4" />
                  </button>
                  <button
                    type="button"
                    onClick={() => deleteEducation(item.id)}
                    className="p-2 text-[#5a5d68] hover:text-red-700"
                    aria-label="Delete credential"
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
              <h2 className="font-serif text-2xl">{editing.id ? 'Edit Credential' : 'Add Credential'}</h2>
              <button type="button" onClick={() => setEditing(null)}>
                <X className="w-5 h-5" />
              </button>
            </div>
            <input
              required
              placeholder="Qualification (e.g. PhD)"
              value={editing.qualification}
              onChange={(e) => setEditing({ ...editing, qualification: e.target.value })}
              className="w-full px-3 py-2 border border-[#e4e2dc] text-sm"
            />
            <input
              required
              placeholder="Field / Discipline"
              value={editing.field}
              onChange={(e) => setEditing({ ...editing, field: e.target.value })}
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
                placeholder="Country"
                value={editing.country}
                onChange={(e) => setEditing({ ...editing, country: e.target.value })}
                className="px-3 py-2 border border-[#e4e2dc] text-sm"
              />
            </div>
            <div className="grid grid-cols-3 gap-4">
              <select
                value={editing.category}
                onChange={(e) =>
                  setEditing({
                    ...editing,
                    category: e.target.value as EducationCredential['category'],
                  })
                }
                className="col-span-2 px-3 py-2 border border-[#e4e2dc] text-sm"
              >
                <option value="Academic Degree">Academic Degree</option>
                <option value="Professional Qualification">Professional Qualification</option>
              </select>
              <input
                type="number"
                placeholder="Pos"
                value={editing.position}
                onChange={(e) => setEditing({ ...editing, position: Number(e.target.value) })}
                className="px-3 py-2 border border-[#e4e2dc] text-sm"
              />
            </div>
            <input
              placeholder="Year / Status label"
              value={editing.yearLabel}
              onChange={(e) => setEditing({ ...editing, yearLabel: e.target.value })}
              className="w-full px-3 py-2 border border-[#e4e2dc] text-sm"
            />
            <textarea
              rows={3}
              placeholder="Details"
              value={editing.details}
              onChange={(e) => setEditing({ ...editing, details: e.target.value })}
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
