import React, { useState } from 'react';
import { Eye, Trash2, X } from 'lucide-react';
import { useCMS } from '../../store/cmsStore';
import type { ContactMessage } from '../../types';

export const AdminMessages: React.FC = () => {
  const { state, updateMessageStatus, deleteMessage } = useCMS();
  const [selected, setSelected] = useState<ContactMessage | null>(null);

  const openMessage = (msg: ContactMessage) => {
    setSelected(msg);
    if (msg.status === 'Unread') {
      updateMessageStatus(msg.id, 'Read');
    }
  };

  return (
    <div className="space-y-6">
      <div className="bg-white border border-[#e4e2dc] overflow-x-auto">
        <table className="w-full text-left border-collapse min-w-[720px]">
          <thead>
            <tr className="border-b border-[#e4e2dc] text-xs uppercase tracking-[0.12em] text-[#5a5d68]">
              <th className="p-4 font-medium">Sender</th>
              <th className="p-4 font-medium">Subject</th>
              <th className="p-4 font-medium">Date</th>
              <th className="p-4 font-medium">Status</th>
              <th className="p-4 font-medium text-right">Actions</th>
            </tr>
          </thead>
          <tbody className="divide-y divide-[#e4e2dc] text-sm">
            {state.messages.length === 0 ? (
              <tr>
                <td colSpan={5} className="p-10 text-center text-[#5a5d68]">
                  No correspondence records yet.
                </td>
              </tr>
            ) : (
              state.messages.map((msg) => (
                <tr key={msg.id}>
                  <td className="p-4">
                    <p className="font-medium text-[#171921]">{msg.name}</p>
                    <p className="text-xs text-[#5a5d68]">{msg.inquiryType}</p>
                  </td>
                  <td className="p-4 text-[#454854] max-w-xs truncate">{msg.subject}</td>
                  <td className="p-4 font-mono text-xs tabular-nums text-[#5a5d68]">{msg.date}</td>
                  <td className="p-4 text-xs font-medium">{msg.status}</td>
                  <td className="p-4 text-right whitespace-nowrap">
                    <button
                      type="button"
                      onClick={() => openMessage(msg)}
                      className="p-2 text-[#5a5d68] hover:text-[#171921]"
                      aria-label="View inquiry"
                    >
                      <Eye className="w-4 h-4" />
                    </button>
                    <button
                      type="button"
                      onClick={() => deleteMessage(msg.id)}
                      className="p-2 text-[#5a5d68] hover:text-red-700"
                      aria-label="Delete inquiry"
                    >
                      <Trash2 className="w-4 h-4" />
                    </button>
                  </td>
                </tr>
              ))
            )}
          </tbody>
        </table>
      </div>

      {selected && (
        <div className="fixed inset-0 z-50 bg-black/60 flex items-center justify-center p-4">
          <div className="bg-white max-w-lg w-full p-6 sm:p-8 space-y-5">
            <div className="flex items-start justify-between gap-4 pb-3 border-b border-[#e4e2dc]">
              <div>
                <p className="text-xs text-[#8f7250]">
                  {selected.inquiryType} · {selected.date}
                </p>
                <h2 className="font-serif text-2xl mt-1">{selected.subject}</h2>
              </div>
              <button type="button" onClick={() => setSelected(null)}>
                <X className="w-5 h-5" />
              </button>
            </div>
            <div className="text-xs text-[#5a5d68] space-y-1">
              <p>From: {selected.name}</p>
              <p>Email: {selected.email}</p>
              {selected.phone && <p>Phone: {selected.phone}</p>}
              {selected.preferredDate && <p>Preferred Date: {selected.preferredDate}</p>}
            </div>
            <p className="text-sm leading-relaxed text-[#171921] whitespace-pre-wrap bg-[#f6f6f3] p-4 border border-[#e4e2dc]">
              {selected.message}
            </p>
            <div className="flex items-center justify-between pt-2">
              <button
                type="button"
                onClick={() => {
                  updateMessageStatus(selected.id, 'Responded');
                  setSelected({ ...selected, status: 'Responded' });
                }}
                className="px-4 py-2 border border-[#171921] text-xs uppercase tracking-[0.14em]"
              >
                Mark Responded
              </button>
              <button
                type="button"
                onClick={() => setSelected(null)}
                className="px-4 py-2 bg-[#171921] text-white text-xs uppercase tracking-[0.14em]"
              >
                Close
              </button>
            </div>
          </div>
        </div>
      )}
    </div>
  );
};
