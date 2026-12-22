import React, { useMemo, useState } from 'react';
import { MessageSquare, Reply, Trash2 } from 'lucide-react';
import { useCMS } from '../store/cmsStore';

interface CommentSectionProps {
  docId: string;
  docTitle: string;
}

export const CommentSection: React.FC<CommentSectionProps> = ({ docId, docTitle }) => {
  const { state, adminUser, addComment, deleteComment } = useCMS();
  const [name, setName] = useState(adminUser?.name ?? '');
  const [email, setEmail] = useState(adminUser?.email ?? '');
  const [text, setText] = useState('');
  const [replyingTo, setReplyingTo] = useState<string | null>(null);
  const [replyText, setReplyText] = useState('');
  const [notice, setNotice] = useState<string | null>(null);

  // Critical spec visibility rule: ONLY approved comments (or admin-authored comments) appear publicly
  const visibleComments = useMemo(
    () =>
      state.comments
        .filter((c) => c.docId === docId && !c.parentId && (c.status === 'approved' || c.isAdminAuthor))
        .sort((a, b) => b.createdAt - a.createdAt),
    [state.comments, docId]
  );

  const getReplies = (parentId: string) =>
    state.comments
      .filter(
        (c) =>
          c.docId === docId && c.parentId === parentId && (c.status === 'approved' || c.isAdminAuthor)
      )
      .sort((a, b) => a.createdAt - b.createdAt);

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (!text.trim() || (!adminUser && (!name.trim() || !email.trim()))) return;
    const result = addComment({
      docId,
      docTitle,
      userName: adminUser ? adminUser.name : name,
      userEmail: adminUser ? adminUser.email : email,
      text,
    });
    setText('');
    if (result.status === 'pending') {
      setNotice('Your comment has been submitted and is pending administrator approval.');
    } else {
      setNotice('Your comment has been published.');
    }
  };

  const handleReplySubmit = (e: React.FormEvent, parentId: string) => {
    e.preventDefault();
    if (!replyText.trim() || (!adminUser && (!name.trim() || !email.trim()))) return;
    const result = addComment({
      docId,
      docTitle,
      parentId,
      userName: adminUser ? adminUser.name : name,
      userEmail: adminUser ? adminUser.email : email,
      text: replyText,
    });
    setReplyText('');
    setReplyingTo(null);
    if (result.status === 'pending') {
      setNotice('Your reply has been submitted and is pending administrator approval.');
    } else {
      setNotice('Your reply has been published.');
    }
  };

  return (
    <section className="mt-14 pt-12 border-t border-[#e4e2dc]">
      <div className="flex items-center gap-3 mb-8">
        <MessageSquare className="w-5 h-5 text-[#8f7250]" />
        <h2 className="font-serif text-3xl font-medium text-[#171921]">
          Scholarly Remarks ({visibleComments.length})
        </h2>
      </div>

      {notice && (
        <div
          role="status"
          className="mb-6 p-4 bg-[#f3f1ec] border border-[#d7c3aa] text-sm text-[#171921] flex items-center justify-between gap-4"
        >
          <span>{notice}</span>
          <button
            type="button"
            onClick={() => setNotice(null)}
            className="text-xs uppercase tracking-[0.14em] text-[#8f7250] hover:text-[#171921]"
          >
            Dismiss
          </button>
        </div>
      )}

      {/* Comment Submission Form */}
      <form onSubmit={handleSubmit} className="bg-[#f6f6f3] border border-[#e4e2dc] p-6 sm:p-8 mb-10 space-y-4">
        {!adminUser && (
          <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
            <div>
              <label className="block text-xs uppercase tracking-[0.14em] text-[#5a5d68] mb-1.5">
                Full Name
              </label>
              <input
                type="text"
                required
                value={name}
                onChange={(e) => setName(e.target.value)}
                placeholder="Dr. / Engr. Full Name"
                className="w-full px-3.5 py-2.5 bg-white border border-[#e4e2dc] text-sm focus:outline-none focus:border-[#b59876]"
              />
            </div>
            <div>
              <label className="block text-xs uppercase tracking-[0.14em] text-[#5a5d68] mb-1.5">
                Email Address
              </label>
              <input
                type="email"
                required
                value={email}
                onChange={(e) => setEmail(e.target.value)}
                placeholder="name@institution.org"
                className="w-full px-3.5 py-2.5 bg-white border border-[#e4e2dc] text-sm focus:outline-none focus:border-[#b59876]"
              />
            </div>
          </div>
        )}
        <div>
          <label className="block text-xs uppercase tracking-[0.14em] text-[#5a5d68] mb-1.5">
            {adminUser ? 'Post as Administrator' : 'Add a Comment'}
          </label>
          <textarea
            required
            rows={3}
            value={text}
            onChange={(e) => setText(e.target.value)}
            placeholder="Share a reflection or technical question..."
            className="w-full px-3.5 py-2.5 bg-white border border-[#e4e2dc] text-sm focus:outline-none focus:border-[#b59876]"
          />
        </div>
        <div className="flex flex-wrap items-center justify-between gap-4">
          <p className="text-xs text-[#5a5d68]">
            {adminUser
              ? 'Administrator comments publish immediately.'
              : 'All reader comments are reviewed prior to public display.'}
          </p>
          <button
            type="submit"
            className="px-6 py-2.5 bg-[#171921] text-white text-xs uppercase tracking-[0.16em] hover:bg-[#b59876] transition-colors"
          >
            Submit Comment
          </button>
        </div>
      </form>

      {/* Approved Comments Thread */}
      {visibleComments.length === 0 ? (
        <p className="text-sm text-[#5a5d68]">No approved remarks yet. Be the first to contribute.</p>
      ) : (
        <div className="space-y-6">
          {visibleComments.map((comment) => {
            const replies = getReplies(comment.id);
            return (
              <div key={comment.id} className="border-b border-[#e4e2dc] pb-6">
                <div className="flex items-start justify-between gap-4">
                  <div>
                    <p className="text-sm font-semibold text-[#171921]">
                      {comment.userName}
                      {comment.isAdminAuthor && (
                        <span className="ml-2 text-xs font-normal text-[#8f7250]">· Administrator</span>
                      )}
                    </p>
                    <p className="text-xs text-[#5a5d68] tabular-nums mt-0.5">{comment.date}</p>
                  </div>
                  <div className="flex items-center gap-3">
                    <button
                      type="button"
                      onClick={() =>
                        setReplyingTo((prev) => (prev === comment.id ? null : comment.id))
                      }
                      className="inline-flex items-center gap-1 text-xs text-[#5a5d68] hover:text-[#171921]"
                    >
                      <Reply className="w-3.5 h-3.5" />
                      <span>Reply</span>
                    </button>
                    {adminUser && (
                      <button
                        type="button"
                        onClick={() => deleteComment(comment.id)}
                        aria-label="Delete comment"
                        className="text-[#5a5d68] hover:text-red-700"
                      >
                        <Trash2 className="w-3.5 h-3.5" />
                      </button>
                    )}
                  </div>
                </div>
                <p className="mt-3 text-sm leading-relaxed text-[#3d404b]">{comment.text}</p>

                {replies.length > 0 && (
                  <div className="mt-5 pl-6 space-y-4 border-l border-[#e4e2dc]">
                    {replies.map((r) => (
                      <div key={r.id}>
                        <div className="flex items-center justify-between gap-2">
                          <p className="text-xs font-semibold text-[#171921]">
                            {r.userName}
                            {r.isAdminAuthor && (
                              <span className="ml-2 font-normal text-[#8f7250]">· Administrator</span>
                            )}{' '}
                            <span className="font-normal text-[#5a5d68] tabular-nums">· {r.date}</span>
                          </p>
                          {adminUser && (
                            <button
                              type="button"
                              onClick={() => deleteComment(r.id)}
                              aria-label="Delete reply"
                              className="text-[#5a5d68] hover:text-red-700"
                            >
                              <Trash2 className="w-3.5 h-3.5" />
                            </button>
                          )}
                        </div>
                        <p className="mt-1 text-sm text-[#454854] leading-relaxed">{r.text}</p>
                      </div>
                    ))}
                  </div>
                )}

                {replyingTo === comment.id && (
                  <form
                    onSubmit={(e) => handleReplySubmit(e, comment.id)}
                    className="mt-4 pl-6 space-y-3"
                  >
                    {!adminUser && (
                      <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
                        <input
                          type="text"
                          required
                          value={name}
                          onChange={(e) => setName(e.target.value)}
                          placeholder="Your name"
                          className="px-3 py-2 bg-white border border-[#e4e2dc] text-sm"
                        />
                        <input
                          type="email"
                          required
                          value={email}
                          onChange={(e) => setEmail(e.target.value)}
                          placeholder="Your email"
                          className="px-3 py-2 bg-white border border-[#e4e2dc] text-sm"
                        />
                      </div>
                    )}
                    <textarea
                      required
                      rows={2}
                      value={replyText}
                      onChange={(e) => setReplyText(e.target.value)}
                      placeholder="Write a reply..."
                      className="w-full px-3 py-2 bg-white border border-[#e4e2dc] text-sm"
                    />
                    <div className="flex gap-3">
                      <button
                        type="submit"
                        className="px-4 py-2 bg-[#171921] text-white text-xs uppercase tracking-[0.14em]"
                      >
                        Post Reply
                      </button>
                      <button
                        type="button"
                        onClick={() => setReplyingTo(null)}
                        className="px-4 py-2 text-xs text-[#5a5d68] hover:text-[#171921]"
                      >
                        Cancel
                      </button>
                    </div>
                  </form>
                )}
              </div>
            );
          })}
        </div>
      )}
    </section>
  );
};
