import React, { useEffect } from 'react';
import { AnimatePresence, motion } from 'motion/react';
import { X } from 'lucide-react';
import { COMPANY_INFO } from '../../data/siteContent';

export type LegalDocType = 'privacy' | 'terms' | null;

interface LegalModalProps {
  docType: LegalDocType;
  onClose: () => void;
}

export const LegalModal: React.FC<LegalModalProps> = ({ docType, onClose }) => {
  useEffect(() => {
    if (!docType) return;
    const handleKeyDown = (e: KeyboardEvent) => {
      if (e.key === 'Escape') onClose();
    };
    window.addEventListener('keydown', handleKeyDown);
    return () => window.removeEventListener('keydown', handleKeyDown);
  }, [docType, onClose]);

  return (
    <AnimatePresence>
      {docType && (
        <motion.div
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          exit={{ opacity: 0 }}
          transition={{ duration: 0.2 }}
          className="fixed inset-0 z-50 flex items-center justify-center bg-[#06010A]/85 backdrop-blur-md p-4"
          onClick={onClose}
          role="dialog"
          aria-modal="true"
          aria-labelledby="legal-modal-title"
        >
          <motion.div
            initial={{ opacity: 0, scale: 0.96, y: 12 }}
            animate={{ opacity: 1, scale: 1, y: 0 }}
            exit={{ opacity: 0, scale: 0.96, y: 12 }}
            transition={{ duration: 0.25, ease: [0.16, 1, 0.3, 1] }}
            className="nuvique-card w-full max-w-2xl rounded-2xl p-6 sm:p-8 shadow-2xl"
            onClick={(e) => e.stopPropagation()}
          >
            <div className="flex items-start justify-between gap-4 border-b border-white/10 pb-4">
              <div>
                <p className="text-xs font-medium text-[#D8B4FE]">
                  {COMPANY_INFO.companyName} · Legal Notice
                </p>
                <h3
                  id="legal-modal-title"
                  className="mt-1 text-xl sm:text-2xl font-bold text-white"
                >
                  {docType === 'privacy' ? 'Privacy Policy' : 'Terms and Conditions'}
                </h3>
              </div>
              <button
                type="button"
                onClick={onClose}
                className="flex h-10 w-10 items-center justify-center rounded-xl border border-white/10 bg-white/5 text-[#A69BB3] transition-colors hover:bg-white/10 hover:text-white focus:outline-none focus-visible:ring-2 focus-visible:ring-[#C084FC]"
                aria-label="Close legal dialog"
              >
                <X className="h-5 w-5" />
              </button>
            </div>

            <div className="mt-5 max-h-[60vh] overflow-y-auto pr-1 space-y-4 text-sm text-[#A69BB3] leading-relaxed">
              {docType === 'privacy' ? (
                <>
                  <p>
                    <strong className="text-white">1. Overview:</strong>{' '}
                    {COMPANY_INFO.companyName} ({COMPANY_INFO.offices.sriLanka.legalName} and{' '}
                    {COMPANY_INFO.offices.usa.legalName}) respects your privacy and handles
                    submitted inquiry details solely for responding to platform and business
                    communications.
                  </p>
                  <p>
                    <strong className="text-white">2. Information Collected on This Website:</strong>{' '}
                    When you submit an inquiry through the contact form, fields such as your full
                    name, email address, company name, subject, and message are validated in the
                    browser. Unless a live form relay endpoint is connected, submissions are not
                    transmitted to external servers.
                  </p>
                  <p>
                    <strong className="text-white">3. Data Usage &amp; Retention:</strong> Approved
                    inquiries sent to NuVique Labs are used exclusively for customer onboarding,
                    technical discussions, and support correspondence.
                  </p>
                  <p>
                    <strong className="text-white">4. Contact for Privacy Inquiries:</strong> Reach
                    our Sri Lanka office at {COMPANY_INFO.offices.sriLanka.phone} or our USA office
                    at {COMPANY_INFO.offices.usa.phone}.
                  </p>
                </>
              ) : (
                <>
                  <p>
                    <strong className="text-white">1. Scope of Website:</strong> This website
                    presents public product and corporate information for NuVique Labs (
                    {COMPANY_INFO.website}), founded on {COMPANY_INFO.foundedDate} by{' '}
                    {COMPANY_INFO.founder}.
                  </p>
                  <p>
                    <strong className="text-white">2. Platform Capabilities &amp; Scope:</strong>{' '}
                    NuVique Labs is a centralized data engineering and pipeline management platform
                    focused on organizing data sources, configuring pipeline definitions, tracking
                    execution records, and monitoring data quality. Distributed processing engines
                    and external infrastructure orchestration are outside the initial platform
                    scope.
                  </p>
                  <p>
                    <strong className="text-white">3. Pricing &amp; Proposals:</strong> Pricing tiers
                    shown on this landing website represent proposed placeholder structures and are
                    subject to formal commercial confirmation.
                  </p>
                  <p>
                    <strong className="text-white">4. Intellectual Property:</strong> All visual
                    assets, copy, and brand marks belong to {COMPANY_INFO.companyName}. © 2026
                    NuVique Labs. All Rights Reserved.
                  </p>
                </>
              )}
            </div>

            <div className="mt-6 flex justify-end border-t border-white/10 pt-4">
              <button
                type="button"
                onClick={onClose}
                className="rounded-full border border-white/15 bg-white/5 px-5 py-2 text-sm font-medium text-white transition-colors hover:bg-white/10 focus:outline-none focus-visible:ring-2 focus-visible:ring-[#C084FC]"
              >
                Close
              </button>
            </div>
          </motion.div>
        </motion.div>
      )}
    </AnimatePresence>
  );
};
