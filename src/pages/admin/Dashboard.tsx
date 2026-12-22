import React, { useMemo } from 'react';
import { Link } from 'react-router-dom';
import { Award, Briefcase, FileText, Image, Mail } from 'lucide-react';
import { useCMS } from '../../store/cmsStore';
import { formatRelativeTime } from '../../utils/formatters';

export const Dashboard: React.FC = () => {
  const { state, clearedAt, clearActivity } = useCMS();

  const metrics = [
    {
      label: 'Unread Inquiries',
      value: state.messages.filter((m) => m.status === 'Unread').length,
      icon: Mail,
      to: '/admin/messages',
    },
    {
      label: 'Career Milestones',
      value: state.career.length,
      icon: Briefcase,
      to: '/admin/career',
    },
    {
      label: 'Gallery Plates',
      value: state.gallery.length,
      icon: Image,
      to: '/admin/gallery',
    },
    {
      label: 'Published Research',
      value: state.publications.filter((p) => p.status === 'Published').length,
      icon: FileText,
      to: '/admin/publications',
    },
    {
      label: 'Honours & Awards',
      value: state.honours.length,
      icon: Award,
      to: '/admin/honours',
    },
  ];

  const recentActivity = useMemo(
    () =>
      state.activity
        .filter((a) => a.createdAt > clearedAt)
        .sort((a, b) => b.createdAt - a.createdAt)
        .slice(0, 8),
    [state.activity, clearedAt]
  );

  return (
    <div className="space-y-8">
      {/* 5 Metric Cards in 3-col desktop grid per spec §9.3 */}
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-5">
        {metrics.map(({ label, value, icon: Icon, to }) => (
          <Link
            key={label}
            to={to}
            className="bg-white border border-[#e4e2dc] p-6 hover:border-[#b59876] transition-colors flex items-start justify-between"
          >
            <div>
              <p className="text-xs uppercase tracking-[0.14em] text-[#5a5d68]">{label}</p>
              <p className="font-serif text-4xl font-semibold text-[#171921] mt-2 tabular-nums">
                {value}
              </p>
            </div>
            <Icon className="w-5 h-5 text-[#8f7250]" strokeWidth={1.6} />
          </Link>
        ))}
      </div>

      {/* Live Recent Activity Feed with Clear All */}
      <section className="bg-white border border-[#e4e2dc] p-6 sm:p-8">
        <div className="flex items-center justify-between gap-4 pb-5 border-b border-[#e4e2dc]">
          <div>
            <h2 className="font-serif text-2xl font-medium text-[#171921]">Recent Activity</h2>
            <p className="text-xs text-[#5a5d68] mt-0.5">
              Latest updates across correspondence, publications, comments, and archive edits
            </p>
          </div>
          {recentActivity.length > 0 && (
            <button
              type="button"
              onClick={clearActivity}
              className="px-4 py-2 border border-[#e4e2dc] text-xs uppercase tracking-[0.14em] text-[#5a5d68] hover:text-[#171921] hover:border-[#171921] transition-colors"
            >
              Clear All
            </button>
          )}
        </div>

        {recentActivity.length === 0 ? (
          <p className="py-10 text-sm text-[#5a5d68] text-center">No recent activity recorded.</p>
        ) : (
          <ul className="divide-y divide-[#e4e2dc]">
            {recentActivity.map((item) => (
              <li
                key={item.id}
                className="py-4 flex flex-col sm:flex-row sm:items-center justify-between gap-2 text-sm"
              >
                <span className="text-[#171921]">{item.description}</span>
                <span className="text-xs font-mono text-[#5a5d68] tabular-nums shrink-0">
                  {formatRelativeTime(item.createdAt)}
                </span>
              </li>
            ))}
          </ul>
        )}
      </section>
    </div>
  );
};
