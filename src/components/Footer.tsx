import React from 'react';
import { BrandLogo } from './BrandLogo';
import { FilterCategory, InfoTopic } from '../types';

interface FooterProps {
  onSelectCategory: (category: FilterCategory) => void;
  onOpenInfo: (topic: InfoTopic) => void;
}

/**
 * Simple monochrome #111111 footer featuring white Thrift Kicks branding,
 * social links, concise Shop navigation, and bottom legal bar.
 */
export const Footer: React.FC<FooterProps> = ({
  onSelectCategory,
  onOpenInfo,
}) => {
  return (
    <footer id="site-footer" className="w-full bg-[#111111] text-white">
      <div className="mx-auto max-w-[1200px] px-5 py-10 sm:px-6 sm:py-12 lg:px-8">
        {/* Top Row: Brand Left + Simple Shop Links Right */}
        <div className="flex flex-col gap-8 sm:flex-row sm:items-start sm:justify-between">
          {/* Brand Column */}
          <div className="flex flex-col items-start">
            <BrandLogo variant="light" />

            <p className="mt-4 max-w-[260px] text-[13px] sm:text-[14px] leading-[1.55] text-[#C8C8C8]">
              Step into greatness with Thrift Kicks. Premium sneakers, better style.
            </p>

            {/* Social Icons */}
            <div className="mt-5 flex items-center gap-4">
              {/* Instagram */}
              <a
                href="https://instagram.com/thriftkicks19"
                target="_blank"
                rel="noopener noreferrer"
                aria-label="Thrift Kicks on Instagram"
                className="text-white/90 transition-transform duration-150 hover:scale-110 hover:text-white"
              >
                <svg
                  width="20"
                  height="20"
                  viewBox="0 0 24 24"
                  fill="none"
                  stroke="currentColor"
                  strokeWidth="2"
                  strokeLinecap="round"
                  strokeLinejoin="round"
                  aria-hidden="true"
                >
                  <rect width="20" height="20" x="2" y="2" rx="5" ry="5" />
                  <path d="M16 11.37A4 4 0 1 1 12.63 8 4 4 0 0 1 16 11.37z" />
                  <line x1="17.5" x2="17.51" y1="6.5" y2="6.5" />
                </svg>
              </a>

              {/* Facebook */}
              <a
                href="https://facebook.com"
                target="_blank"
                rel="noopener noreferrer"
                aria-label="Thrift Kicks on Facebook"
                className="text-white/90 transition-transform duration-150 hover:scale-110 hover:text-white"
              >
                <svg
                  width="20"
                  height="20"
                  viewBox="0 0 24 24"
                  fill="currentColor"
                  aria-hidden="true"
                >
                  <path d="M14 13.5h2.5l1-4H14v-2c0-1.03 0-2 2-2h1.5V2.14c-.326-.043-1.557-.14-2.857-.14C11.928 2 10 3.657 10 6.7v2.8H7v4h3V22h4v-8.5Z" />
                </svg>
              </a>

              {/* YouTube */}
              <a
                href="https://youtube.com"
                target="_blank"
                rel="noopener noreferrer"
                aria-label="Thrift Kicks on YouTube"
                className="text-white/90 transition-transform duration-150 hover:scale-110 hover:text-white"
              >
                <svg
                  width="22"
                  height="20"
                  viewBox="0 0 24 24"
                  fill="currentColor"
                  aria-hidden="true"
                >
                  <path d="M23.498 6.186a3.016 3.016 0 0 0-2.122-2.136C19.505 3.545 12 3.545 12 3.545s-7.505 0-9.377.505A3.017 3.017 0 0 0 .502 6.186C0 8.07 0 12 0 12s0 3.93.502 5.814a3.016 3.016 0 0 0 2.122 2.136c1.871.505 9.376.505 9.376.505s7.505 0 9.377-.505a3.015 3.015 0 0 0 2.122-2.136C24 15.93 24 12 24 12s0-3.93-.502-5.814ZM9.545 15.568V8.432L15.818 12l-6.273 3.568Z" />
                </svg>
              </a>

              {/* TikTok */}
              <a
                href="https://tiktok.com"
                target="_blank"
                rel="noopener noreferrer"
                aria-label="Thrift Kicks on TikTok"
                className="text-white/90 transition-transform duration-150 hover:scale-110 hover:text-white"
              >
                <svg
                  width="18"
                  height="20"
                  viewBox="0 0 24 24"
                  fill="currentColor"
                  aria-hidden="true"
                >
                  <path d="M19.59 6.69a4.83 4.83 0 0 1-3.77-4.25V2h-3.45v13.67a2.89 2.89 0 0 1-2.88 2.5 2.89 2.89 0 0 1-2.89-2.89 2.89 2.89 0 0 1 2.89-2.89c.28 0 .54.04.79.1V9.01a6.27 6.27 0 0 0-.79-.05 6.34 6.34 0 0 0-6.34 6.34 6.34 6.34 0 0 0 6.34 6.34 6.34 6.34 0 0 0 6.34-6.34V8.71a8.18 8.18 0 0 0 4.76 1.52V6.79a4.82 4.82 0 0 1-1-.1Z" />
                </svg>
              </a>
            </div>
          </div>

          {/* Shop Links Column */}
          <div className="sm:border-l sm:border-white/20 sm:pl-8">
            <h3 className="text-[13px] sm:text-[15px] font-bold tracking-[0.01em] text-white">
              Shop
            </h3>
            <ul className="mt-3 space-y-2 text-[12px] sm:text-[13.5px] text-[#C8C8C8]">
              <li>
                <button
                  type="button"
                  onClick={() => onSelectCategory('new-in')}
                  className="cursor-pointer text-left transition-colors hover:text-white"
                >
                  New In
                </button>
              </li>
              <li>
                <button
                  type="button"
                  onClick={() => onSelectCategory('featured')}
                  className="cursor-pointer text-left transition-colors hover:text-white"
                >
                  Featured
                </button>
              </li>
              <li>
                <button
                  type="button"
                  onClick={() => onSelectCategory('winter-sale')}
                  className="cursor-pointer text-left transition-colors hover:text-white"
                >
                  Winter Sale
                </button>
              </li>
              <li>
                <button
                  type="button"
                  onClick={() => onSelectCategory('mens')}
                  className="cursor-pointer text-left transition-colors hover:text-white"
                >
                  Men&apos;s
                </button>
              </li>
              <li>
                <button
                  type="button"
                  onClick={() => onSelectCategory('womens')}
                  className="cursor-pointer text-left transition-colors hover:text-white"
                >
                  Women&apos;s
                </button>
              </li>
            </ul>
          </div>
        </div>

        {/* Thin Horizontal Divider Line */}
        <div className="my-7 sm:my-8 border-t border-white/20" />

        {/* Bottom Copyright & Policy Row */}
        <div className="flex flex-col items-start justify-between gap-3 text-[11.5px] sm:flex-row sm:items-center sm:text-[12.5px] text-[#C8C8C8]">
          <p>© 2025 Thrift Kicks. All rights reserved.</p>
          <div className="flex items-center gap-2.5">
            <button
              type="button"
              onClick={() => onOpenInfo('privacy')}
              className="cursor-pointer transition-colors hover:text-white"
            >
              Privacy Policy
            </button>
            <span aria-hidden="true" className="text-white/40">
              |
            </span>
            <button
              type="button"
              onClick={() => onOpenInfo('terms')}
              className="cursor-pointer transition-colors hover:text-white"
            >
              Terms of Service
            </button>
          </div>
        </div>
      </div>
    </footer>
  );
};
