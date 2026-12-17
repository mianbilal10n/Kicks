import React, { useEffect } from 'react';
import { X } from 'lucide-react';
import { InfoTopic } from '../types';

interface InfoModalProps {
  topic: InfoTopic | null;
  onClose: () => void;
}

const TOPIC_CONTENT: Record<
  InfoTopic,
  { title: string; subtitle: string; body: string[] }
> = {
  contact: {
    title: 'Contact Us',
    subtitle: 'Direct sneaker concierge & sizing support',
    body: [
      'Email our authentication and order specialists anytime at support@thriftkicks.com or message us on Instagram @thriftkicks19.',
      'Studio hours: Monday – Saturday, 9:00 AM – 7:00 PM EST. Average response time is under 2 hours.',
    ],
  },
  shipping: {
    title: 'Shipping Info',
    subtitle: 'Verified dispatch & tracked delivery',
    body: [
      'Every pair undergoes multi-point authenticity inspection before leaving our warehouse within 24 business hours.',
      'Complimentary standard shipping on orders PKR 42,000 and above. Express 2-day air is available at checkout.',
    ],
  },
  returns: {
    title: 'Returns & Exchanges',
    subtitle: '14-day unworn guarantee',
    body: [
      'Return or exchange any unworn pair with original box and Thrift Kicks tamper tag intact within 14 days of delivery.',
      'Size exchanges ship immediately once your return label is scanned in transit.',
    ],
  },
  faqs: {
    title: 'Frequently Asked Questions',
    subtitle: 'Authentication, sizing, and condition standards',
    body: [
      'Are all sneakers authentic? Yes — every pair is physically inspected under UV, stitch, and box-label verification prior to listing.',
      'How do I pick my size? Our listings use standard US sizing; check each model modal for fit notes from US 6 to US 13.',
    ],
  },
  'track-order': {
    title: 'Track Order',
    subtitle: 'Live milestone updates',
    body: [
      'Once your order is confirmed, tracking updates automatically move through Authentication Passed → Packed → In Transit → Delivered.',
      'Check your confirmation email or reach out to support@thriftkicks.com with your TK order number.',
    ],
  },
  'our-story': {
    title: 'Our Story',
    subtitle: 'Curated monochrome streetwear since day one',
    body: [
      'Thrift Kicks was founded for collectors who value clean silhouettes, verified provenance, and accessible resale pricing.',
      'From Panda Dunks to archival Jordan highs, every drop is hand-selected to elevate your daily rotation.',
    ],
  },
  blog: {
    title: 'The Thrift Kicks Journal',
    subtitle: 'Rotation guides & sneaker care',
    body: [
      'Explore leather conditioning tips, silhouette histories, and seasonal monochrome styling notes curated by our editorial team.',
    ],
  },
  careers: {
    title: 'Careers',
    subtitle: 'Join the Thrift Kicks team',
    body: [
      'We are always looking for detail-obsessed sneaker authenticators, studio photographers, and customer experience leads.',
    ],
  },
  press: {
    title: 'Press',
    subtitle: 'Media & brand inquiries',
    body: [
      'For editorial pulls, lookbook photography, and partnership requests, reach our communications desk at press@thriftkicks.com.',
    ],
  },
  privacy: {
    title: 'Privacy Policy',
    subtitle: 'Data protection & security',
    body: [
      'Thrift Kicks collects only the information needed to fulfill orders, verify accounts, and deliver requested drop updates. We never sell personal data.',
    ],
  },
  terms: {
    title: 'Terms of Service',
    subtitle: 'Marketplace guidelines',
    body: [
      'All prices are listed in PKR. Orders are subject to inventory verification and authentication approval prior to dispatch.',
    ],
  },
};

/**
 * Clean monochrome modal for Customer Care, About, Contact, and Policy links.
 */
export const InfoModal: React.FC<InfoModalProps> = ({ topic, onClose }) => {
  useEffect(() => {
    if (!topic) return;
    const handleKeyDown = (e: KeyboardEvent) => {
      if (e.key === 'Escape') onClose();
    };
    window.addEventListener('keydown', handleKeyDown);
    return () => window.removeEventListener('keydown', handleKeyDown);
  }, [topic, onClose]);

  if (!topic) return null;
  const content = TOPIC_CONTENT[topic];

  return (
    <div
      className="fixed inset-0 z-50 flex items-center justify-center p-4"
      role="dialog"
      aria-modal="true"
      aria-label={content.title}
    >
      <div
        className="fixed inset-0 bg-black/45 backdrop-blur-[2px]"
        onClick={onClose}
      />
      <div className="relative z-10 w-full max-w-[460px] rounded-[24px] bg-white p-6 sm:p-7 shadow-2xl">
        <button
          type="button"
          onClick={onClose}
          aria-label="Close modal"
          className="absolute right-4 top-4 flex h-9 w-9 cursor-pointer items-center justify-center rounded-full bg-[#F4F4F4] text-[#111111] transition-transform duration-150 hover:scale-[1.03]"
        >
          <X className="h-4 w-4" />
        </button>

        <p className="text-xs font-medium text-[#8A8A8A]">{content.subtitle}</p>
        <h2 className="mt-1 text-[24px] font-extrabold tracking-[-0.025em] text-[#111111]">
          {content.title}
        </h2>

        <div className="mt-4 space-y-3 text-sm leading-relaxed text-[#444444]">
          {content.body.map((paragraph, idx) => (
            <p key={idx}>{paragraph}</p>
          ))}
        </div>

        <button
          type="button"
          onClick={onClose}
          className="mt-6 w-full cursor-pointer rounded-full bg-[#111111] py-3 text-sm font-semibold text-white transition-transform duration-150 hover:scale-[1.02]"
        >
          Done
        </button>
      </div>
    </div>
  );
};
