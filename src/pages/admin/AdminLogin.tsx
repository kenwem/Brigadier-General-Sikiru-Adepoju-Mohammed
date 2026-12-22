import React, { useEffect, useState } from 'react';
import { Link, useNavigate } from 'react-router-dom';
import { Helmet } from 'react-helmet-async';
import { ArrowLeft, Shield } from 'lucide-react';
import { useCMS } from '../../store/cmsStore';
import { SITE_ADMIN_EMAIL } from '../../constants/siteConfig';

export const AdminLogin: React.FC = () => {
  const { adminUser, signInAdmin } = useCMS();
  const navigate = useNavigate();
  const [email, setEmail] = useState(SITE_ADMIN_EMAIL);

  useEffect(() => {
    if (adminUser) {
      navigate('/admin', { replace: true });
    }
  }, [adminUser, navigate]);

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    signInAdmin(email);
    navigate('/admin', { replace: true });
  };

  return (
    <div className="min-h-screen bg-[#f6f6f3] flex flex-col items-center justify-center p-6">
      <Helmet>
        <title>Management Portal | Brigadier General S. A. Mohammed</title>
      </Helmet>

      <div className="w-full max-w-md bg-white border border-[#e4e2dc] overflow-hidden shadow-sm">
        <div className="bg-[#161820] text-white p-8 text-center">
          <Shield className="w-8 h-8 text-[#b59876] mx-auto mb-3" strokeWidth={1.5} />
          <h1 className="font-serif text-3xl font-medium">Management Portal</h1>
          <p className="text-xs uppercase tracking-[0.18em] text-[#c8ad8c] mt-1.5">
            Portfolio Content Archive
          </p>
        </div>

        <form onSubmit={handleSubmit} className="p-8 space-y-5">
          <p className="text-xs text-[#5a5d68] leading-relaxed bg-[#f6f6f3] border border-[#e4e2dc] p-3.5">
            This management portal persists changes directly in your browser storage while cloud
            database setup is skipped. Sign in to edit portfolio content locally.
          </p>

          <div>
            <label className="block text-xs uppercase tracking-[0.14em] text-[#5a5d68] mb-2">
              Administrator Email
            </label>
            <input
              type="email"
              required
              value={email}
              onChange={(e) => setEmail(e.target.value)}
              className="w-full px-4 py-3 bg-[#f9f9f7] border border-[#e4e2dc] text-sm focus:outline-none focus:border-[#b59876]"
            />
          </div>

          <button
            type="submit"
            className="w-full py-3.5 bg-[#171921] text-white text-xs font-medium uppercase tracking-[0.18em] hover:bg-[#b59876] transition-colors"
          >
            Enter Management Portal
          </button>

          <div className="pt-2 text-center">
            <Link
              to="/"
              className="inline-flex items-center gap-1.5 text-xs text-[#5a5d68] hover:text-[#171921]"
            >
              <ArrowLeft className="w-3.5 h-3.5" />
              <span>Return to Portfolio</span>
            </Link>
          </div>
        </form>
      </div>
    </div>
  );
};
