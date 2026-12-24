"use client";

import SocialLinks from "./social-links";

const BottomBar = () => {
  return (
    <>
      {/* Bottom Right - Social Links & Disclaimer - Always visible on desktop, hidden on mobile */}
      <div className="page-enter [--in-delay:1s] [--in-x:20px] fixed bottom-3 sm:bottom-6 right-3 sm:right-6 z-30 hidden sm:flex flex-col items-end gap-3">
        {/* Social Links */}
        <SocialLinks />

        {/* Medical Disclaimer */}
        <p className="text-[10px] sm:text-xs text-gray-400 dark:text-gray-500">
          Not medical advice.
        </p>
      </div>
    </>
  );
};

export default BottomBar;