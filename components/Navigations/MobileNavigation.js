"use client";

import NavigationLinks from "./NavigationLinks";

const MobileNavigation = () => (
  <nav aria-label="Mobile primary" className="fixed bottom-8 w-full md:hidden z-50">
    <div className="container mx-auto">
      <div className="w-full bg-[rgba(255,255,255,0.15)] border border-[var(--primary-color)] backdrop-blur-lg h-16 rounded-full px-3 max-w-[360px] flex justify-between items-center shadow-lg shadow-[var(--shadow-color)] mx-auto">
        <NavigationLinks
          className="justify-between w-full"
          itemClassName="flex flex-1 justify-center"
          linkClassName="flex flex-col items-center gap-1 p-1 transition-colors"
          renderItem={(item) => (
            <>
              <item.icon size={20} aria-hidden="true" />
              <span className="text-[10px] leading-none">{item.name}</span>
            </>
          )}
          container="div"
          itemComponent="div"
        />
      </div>
    </div>
  </nav>
);

export default MobileNavigation;
