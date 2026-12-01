"use client";

import React from "react";
import { COMPANY_INFO } from "@/data/company";
import { useCookieConsent } from "@/context/CookieConsentContext";

const BUTTON_BASE_CLASS =
  "group relative flex items-center justify-center w-[62px] h-[62px] sm:w-[68px] sm:h-[68px] rounded-full border border-black/5 hover:scale-[1.06] hover:-translate-y-0.5 active:scale-95 transition-all duration-300 ease-out focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-offset-2";

const TOOLTIP_CLASS =
  "hidden sm:flex items-center pointer-events-none absolute right-full mr-3 top-1/2 -translate-y-1/2 whitespace-nowrap rounded-xl bg-white/95 backdrop-blur-md px-3.5 py-2 text-xs font-semibold text-[#172334] border border-black/5 shadow-[0_8px_24px_rgba(0,0,0,0.14)] opacity-0 translate-x-2 group-hover:opacity-100 group-hover:translate-x-0 group-focus-visible:opacity-100 group-focus-visible:translate-x-0 transition-all duration-200";

export const FloatingReviewButtons: React.FC = () => {
  const { isOpen: isCookieBannerOpen, showPrivacyModal } = useCookieConsent();
  const { googleWriteReviewUrl, tripadvisorWriteReviewUrl } = COMPANY_INFO.reviews;
  const facebookUrl = COMPANY_INFO.socials.facebook;

  // Yield cleanly when the privacy modal is open, or on narrow mobile viewports while the full-width cookie banner is visible
  const visibilityClass = showPrivacyModal
    ? "opacity-0 pointer-events-none"
    : isCookieBannerOpen
      ? "opacity-0 pointer-events-none sm:opacity-100 sm:pointer-events-auto"
      : "opacity-100 pointer-events-auto";

  return (
    <nav
      aria-label="Social and Customer Review Links"
      className={`fixed right-[21px] sm:right-[20px] bottom-[92px] sm:bottom-[96px] z-[45] flex flex-col items-center gap-3 transition-opacity duration-200 ${visibilityClass}`}
    >
      {/* 1. Facebook Floating Button */}
      {facebookUrl && (
        <a
          href={facebookUrl}
          target="_blank"
          rel="noopener noreferrer"
          aria-label="Follow us on Facebook"
          className={`${BUTTON_BASE_CLASS} bg-[#1877F2] shadow-[0_8px_24px_rgba(24,119,242,0.28)] hover:shadow-[0_12px_30px_rgba(24,119,242,0.42)] focus-visible:ring-[#1877F2]`}
        >
          <span role="tooltip" className={TOOLTIP_CLASS}>
            Follow us on Facebook
          </span>

          {/* Official Facebook f Logo */}
          <svg
            viewBox="0 0 24 24"
            className="w-7 h-7 sm:w-8 sm:h-8 text-white fill-current"
            aria-hidden="true"
          >
            <path d="M13.5 21.5v-8.2h2.75l.41-3.2H13.5V8.05c0-.93.26-1.56 1.59-1.56h1.7V3.63c-.29-.04-1.3-.13-2.47-.13-2.44 0-4.12 1.49-4.12 4.23v2.37H7.44v3.2h2.76v8.2h3.3z" />
          </svg>
        </a>
      )}

      {/* 2. Google Reviews Floating Button */}
      {googleWriteReviewUrl && (
        <a
          href={googleWriteReviewUrl}
          target="_blank"
          rel="noopener noreferrer"
          aria-label="Review us on Google"
          className={`${BUTTON_BASE_CLASS} bg-white shadow-[0_8px_24px_rgba(0,0,0,0.14)] hover:shadow-[0_12px_30px_rgba(0,0,0,0.20)] focus-visible:ring-[#4285F4]`}
        >
          <span role="tooltip" className={TOOLTIP_CLASS}>
            Review us on Google
          </span>

          {/* Official Multicolour Google G Logo */}
          <svg
            viewBox="0 0 24 24"
            className="w-7 h-7 sm:w-8 sm:h-8"
            aria-hidden="true"
          >
            <path
              fill="#4285F4"
              d="M22.56 12.25c0-.78-.07-1.53-.2-2.25H12v4.26h5.92c-.26 1.37-1.04 2.53-2.21 3.31v2.77h3.57c2.08-1.92 3.28-4.74 3.28-8.09z"
            />
            <path
              fill="#34A853"
              d="M12 23c2.97 0 5.46-.98 7.28-2.66l-3.57-2.77c-.98.66-2.23 1.06-3.71 1.06-2.86 0-5.29-1.93-6.16-4.53H2.18v2.84C3.99 20.53 7.7 23 12 23z"
            />
            <path
              fill="#FBBC05"
              d="M5.84 14.09c-.22-.66-.35-1.36-.35-2.09s.13-1.43.35-2.09V7.07H2.18C1.43 8.55 1 10.22 1 12s.43 3.45 1.18 4.93l2.85-2.22.81-.62z"
            />
            <path
              fill="#EA4335"
              d="M12 5.38c1.62 0 3.06.56 4.21 1.64l3.15-3.15C17.45 2.09 14.97 1 12 1 7.7 1 3.99 3.47 2.18 7.07l3.66 2.84c.87-2.6 3.3-4.53 6.16-4.53z"
            />
          </svg>
        </a>
      )}

      {/* 3. Tripadvisor Reviews Floating Button */}
      {tripadvisorWriteReviewUrl && (
        <a
          href={tripadvisorWriteReviewUrl}
          target="_blank"
          rel="noopener noreferrer"
          aria-label="Review us on Tripadvisor"
          className={`${BUTTON_BASE_CLASS} bg-[#34E0A1] shadow-[0_8px_24px_rgba(0,0,0,0.16)] hover:shadow-[0_12px_30px_rgba(52,224,161,0.38)] focus-visible:ring-[#00AA6C]`}
        >
          <span role="tooltip" className={TOOLTIP_CLASS}>
            Review us on Tripadvisor
          </span>

          {/* Official Tripadvisor Owl Logo */}
          <svg
            viewBox="0 0 48 32"
            className="w-9 h-6 sm:w-10 sm:h-7 text-black"
            aria-hidden="true"
          >
            <path
              d="M4.2 10.6L8.2 12.2M43.8 10.6L39.8 12.2M6.8 12.8C12 6.8 36 6.8 41.2 12.8"
              fill="none"
              stroke="currentColor"
              strokeWidth="2.4"
              strokeLinecap="round"
              strokeLinejoin="round"
            />
            <circle
              cx="14"
              cy="18.2"
              r="7"
              fill="none"
              stroke="currentColor"
              strokeWidth="2.4"
            />
            <circle
              cx="34"
              cy="18.2"
              r="7"
              fill="none"
              stroke="currentColor"
              strokeWidth="2.4"
            />
            <circle cx="14" cy="18.2" r="2.6" fill="currentColor" />
            <circle cx="34" cy="18.2" r="2.6" fill="currentColor" />
            <path
              d="M21.2 15.8C22.8 17 25.2 17 26.8 15.8L24 23.4Z"
              fill="currentColor"
            />
          </svg>
        </a>
      )}
    </nav>
  );
};
