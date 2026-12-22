import React, { useState } from 'react';
import { Link, Navigate, useParams } from 'react-router-dom';
import { Helmet } from 'react-helmet-async';
import { ArrowLeft, Check, Copy, Share2 } from 'lucide-react';
import { useCMS } from '../store/cmsStore';
import { SafeImage } from '../components/SafeImage';
import { MarkdownRenderer } from '../components/MarkdownRenderer';
import { CommentSection } from '../components/CommentSection';

export const ResearchPost: React.FC = () => {
  const { slug } = useParams<{ slug: string }>();
  const { state } = useCMS();
  const [copied, setCopied] = useState(false);

  const post = state.publications.find((p) => p.slug === slug || p.id === slug);

  if (!post) {
    return <Navigate to="/education" replace />;
  }

  const shareUrl = typeof window !== 'undefined' ? window.location.href : '';
  const shareText = encodeURIComponent(post.title);
  const encodedUrl = encodeURIComponent(shareUrl);

  const handleCopyLink = async () => {
    try {
      await navigator.clipboard.writeText(shareUrl);
      setCopied(true);
      window.setTimeout(() => setCopied(false), 2000);
    } catch {
      // ignore clipboard errors
    }
  };

  return (
    <>
      <Helmet>
        <title>{post.metaTitle || `${post.title} | ${state.settings.shortName}`}</title>
        <meta name="description" content={post.metaDescription || post.excerpt} />
        <meta property="og:title" content={post.metaTitle || post.title} />
        <meta property="og:description" content={post.metaDescription || post.excerpt} />
        <meta property="og:type" content="article" />
        <meta property="og:image" content={post.image} />
      </Helmet>

      {/* Hero Cover */}
      <section className="relative h-[58vh] min-h-[420px] bg-[#161820] text-white flex items-end overflow-hidden">
        <SafeImage
          src={post.image}
          alt={post.title}
          className="absolute inset-0 w-full h-full object-cover opacity-35"
          fallbackTitle={post.title}
        />
        <div className="absolute inset-0 bg-gradient-to-t from-[#161820] via-[#161820]/65 to-[#161820]/40" />

        <div className="relative max-w-[960px] mx-auto px-6 lg:px-10 pb-14 w-full">
          <Link
            to="/education"
            className="inline-flex items-center gap-2 text-xs uppercase tracking-[0.18em] text-[#d7c3aa] hover:text-white mb-6"
          >
            <ArrowLeft className="w-3.5 h-3.5" />
            <span>Back to Education &amp; Research</span>
          </Link>
          <p className="text-xs text-white/70 mb-3">
            {post.category} · <span className="tabular-nums">{post.date}</span> · {post.venue}
          </p>
          <h1 className="font-serif text-[clamp(2.1rem,4.5vw,3.6rem)] font-medium leading-[1.1] text-white max-w-3xl">
            {post.title}
          </h1>
          <p className="mt-4 text-sm text-white/75">{post.author}</p>
        </div>
      </section>

      {/* Article Body */}
      <section className="bg-[#f6f6f3] pb-24">
        <div className="max-w-[960px] mx-auto px-6 lg:px-10 -mt-8 relative z-10">
          <article className="bg-white border border-[#e4e2dc] p-8 sm:p-12 lg:p-16">
            <p className="font-serif italic text-2xl leading-relaxed text-[#171921] pb-8 mb-8 border-b border-[#e4e2dc]">
              {post.excerpt}
            </p>

            <MarkdownRenderer content={post.content} />

            {/* Share Bar */}
            <div className="mt-12 pt-8 border-t border-[#e4e2dc] flex flex-wrap items-center justify-between gap-4">
              <div className="flex items-center gap-2 text-xs uppercase tracking-[0.16em] text-[#5a5d68]">
                <Share2 className="w-4 h-4 text-[#8f7250]" />
                <span>Share Monograph</span>
              </div>
              <div className="flex flex-wrap items-center gap-3 text-xs">
                <a
                  href={`https://wa.me/?text=${shareText}%20${encodedUrl}`}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="px-3.5 py-2 border border-[#e4e2dc] hover:border-[#b59876] text-[#171921]"
                >
                  WhatsApp
                </a>
                <a
                  href={`https://twitter.com/intent/tweet?text=${shareText}&url=${encodedUrl}`}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="px-3.5 py-2 border border-[#e4e2dc] hover:border-[#b59876] text-[#171921]"
                >
                  X
                </a>
                <a
                  href={`https://www.linkedin.com/sharing/share-offsite/?url=${encodedUrl}`}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="px-3.5 py-2 border border-[#e4e2dc] hover:border-[#b59876] text-[#171921]"
                >
                  LinkedIn
                </a>
                <button
                  type="button"
                  onClick={handleCopyLink}
                  className="inline-flex items-center gap-1.5 px-3.5 py-2 bg-[#171921] text-white hover:bg-[#b59876] transition-colors"
                >
                  {copied ? <Check className="w-3.5 h-3.5" /> : <Copy className="w-3.5 h-3.5" />}
                  <span>{copied ? 'Copied' : 'Copy Link'}</span>
                </button>
              </div>
            </div>

            {/* Moderated Comments */}
            <CommentSection docId={post.id} docTitle={post.title} />
          </article>
        </div>
      </section>
    </>
  );
};
