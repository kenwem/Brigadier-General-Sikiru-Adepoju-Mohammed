import React, { useMemo, useState } from 'react';
import { Check, Trash2 } from 'lucide-react';
import { useCMS } from '../../store/cmsStore';

export const CommentModeration: React.FC = () => {
  const { state, approveComment, deleteComment } = useCMS();
  const [filter, setFilter] = useState<'all' | 'pending' | 'approved'>('all');

  // Critical spec persistence rule: approved comments REMAIN visible under 'approved' and 'all' until deleted
  const filtered = useMemo(() => {
    const sorted = [...state.comments].sort((a, b) => b.createdAt - a.createdAt);
    if (filter === 'all') return sorted;
    return sorted.filter((c) => c.status === filter);
  }, [state.comments, filter]);

  return (
    <div className="space-y-6">
      <div className="flex flex-wrap gap-1.5 bg-white p-1 border border-[#e4e2dc] w-fit">
        {(['all', 'pending', 'approved'] as const).map((tab) => (
          <button
            key={tab}
            type="button"
            onClick={() => setFilter(tab)}
            className={`px-4 py-2 text-xs uppercase tracking-[0.14em] transition-colors ${
              filter === tab
                ? 'bg-[#171921] text-white'
                : 'text-[#5a5d68] hover:text-[#171921]'
            }`}
          >
            {tab}
          </button>
        ))}
      </div>

      <div className="bg-white border border-[#e4e2dc] divide-y divide-[#e4e2dc]">
        {filtered.length === 0 ? (
          <p className="p-10 text-center text-sm text-[#5a5d68]">
            No comments match this filter.
          </p>
        ) : (
          filtered.map((comment) => (
            <article key={comment.id} className="p-6 flex flex-col sm:flex-row sm:items-start justify-between gap-4">
              <div className="space-y-1.5">
                <p className="text-xs text-[#8f7250]">
                  {comment.status === 'pending' ? 'Pending Review' : 'Approved'} ·{' '}
                  <span className="tabular-nums">{comment.date}</span> · {comment.docTitle}
                </p>
                <p className="text-sm font-semibold text-[#171921]">
                  {comment.userName}{' '}
                  <span className="font-normal text-xs text-[#5a5d68]">({comment.userEmail})</span>
                </p>
                <p className="text-sm text-[#3d404b] leading-relaxed max-w-2xl">{comment.text}</p>
              </div>
              <div className="flex items-center gap-2 shrink-0">
                {comment.status === 'pending' && (
                  <button
                    type="button"
                    onClick={() => approveComment(comment.id)}
                    className="inline-flex items-center gap-1.5 px-3.5 py-2 bg-[#171921] text-white text-xs uppercase tracking-[0.12em] hover:bg-[#b59876]"
                  >
                    <Check className="w-3.5 h-3.5" />
                    <span>Approve</span>
                  </button>
                )}
                <button
                  type="button"
                  onClick={() => deleteComment(comment.id)}
                  className="inline-flex items-center gap-1.5 px-3.5 py-2 border border-[#e4e2dc] text-xs text-[#5a5d68] hover:text-red-700 hover:border-red-300"
                >
                  <Trash2 className="w-3.5 h-3.5" />
                  <span>Delete</span>
                </button>
              </div>
            </article>
          ))
        )}
      </div>
    </div>
  );
};
