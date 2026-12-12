import React from 'react';
import { Link } from 'react-router-dom';
import { ChevronRight } from 'lucide-react';

interface PageBannerProps {
  title: string;
  subtitle?: string;
  breadcrumb: string;
}

export const PageBanner: React.FC<PageBannerProps> = ({ title, subtitle, breadcrumb }) => {
  return (
    <section className="bg-[#161618] text-white py-12 sm:py-16 border-b border-white/10">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 text-center">
        <div className="inline-flex items-center gap-2 text-xs font-semibold text-white/65 mb-3">
          <Link to="/" className="hover:text-[#FFB936] transition-colors">
            Home
          </Link>
          <ChevronRight className="w-3.5 h-3.5" aria-hidden="true" />
          <span className="text-[#FFB936]">{breadcrumb}</span>
        </div>
        <h1 className="font-display text-4xl sm:text-5xl font-extrabold uppercase tracking-tight text-white [text-wrap:balance]">
          {title}
        </h1>
        {subtitle && (
          <p className="mt-3 text-sm sm:text-base text-white/70 max-w-2xl mx-auto leading-relaxed">
            {subtitle}
          </p>
        )}
      </div>
    </section>
  );
};
