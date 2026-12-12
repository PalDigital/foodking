import React, { useEffect, useState } from 'react';
import { ArrowUp, CheckCircle2 } from 'lucide-react';
import { useStore } from '../context/StoreContext';

export const BackToTop: React.FC = () => {
  const [visible, setVisible] = useState(false);
  const { toast } = useStore();

  useEffect(() => {
    const onScroll = () => setVisible(window.scrollY > 420);
    window.addEventListener('scroll', onScroll, { passive: true });
    return () => window.removeEventListener('scroll', onScroll);
  }, []);

  return (
    <>
      {/* Live Feedback Toast */}
      {toast && (
        <div
          role="status"
          aria-live="polite"
          className="fixed bottom-5 left-4 sm:left-6 z-50 flex items-center gap-2.5 px-4 py-3 rounded-xl bg-[#161618] text-white text-sm font-medium shadow-xl border border-white/10"
        >
          <CheckCircle2 className="w-4 h-4 text-[#FFB936] shrink-0" aria-hidden="true" />
          <span>{toast.text}</span>
        </div>
      )}

      {/* Back To Top Button */}
      {visible && (
        <button
          type="button"
          onClick={() => window.scrollTo({ top: 0, behavior: 'smooth' })}
          aria-label="Back to top"
          className="fixed bottom-5 right-4 sm:right-6 z-40 w-11 h-11 rounded-xl bg-[#D12525] hover:bg-[#B01C1C] text-white shadow-lg flex items-center justify-center transition-transform hover:-translate-y-0.5 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#D12525] focus-visible:ring-offset-2"
        >
          <ArrowUp className="w-5 h-5" aria-hidden="true" />
        </button>
      )}
    </>
  );
};
