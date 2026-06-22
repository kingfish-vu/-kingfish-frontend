import React, { useCallback } from 'react';
import { useThemeStore } from '../../../shared/stores/themeStore';

const Header: React.FC = () => {
  const { mode, toggled, setToggled, toggleDarkMode } = useThemeStore();

  const handleToggleClick = useCallback(() => {
    // Toggle the sidebar state
    const nextToggled = toggled === 'open' ? 'close' : 'open';
    setToggled(nextToggled);
  }, [toggled, setToggled]);

  const handleFullscreenClick = useCallback(() => {
    if (!document.fullscreenElement) {
      document.documentElement.requestFullscreen().catch((err) => {
        console.error('Error attempting to enable fullscreen:', err);
      });
    } else {
      document.exitFullscreen().catch((err) => {
        console.error('Error attempting to exit fullscreen:', err);
      });
    }
  }, []);

  return (
    <header className="app-header sticky" id="header">
      <div className="main-header-container container-fluid">
        {/* Header Left */}
        <div className="header-content-left">
          {/* Logo Area (small logo for vertical toggled state) */}
          <div className="header-element mx-lg-0">
            <a
              aria-label="Hide Sidebar"
              className="sidemenu-toggle header-link animated-arrow hor-toggle horizontal-navtoggle"
              href="javascript:void(0);"
              onClick={handleToggleClick}
            >
              <span></span>
            </a>
          </div>

          {/* Search bar */}
          <div className="header-element header-search md:!block !hidden my-auto auto-complete-search">
            <input
              type="text"
              className="header-search-bar form-control"
              id="header-search"
              placeholder="Search anything here ..."
              autoComplete="off"
            />
            <a aria-label="anchor" href="javascript:void(0);" className="header-search-icon border-0">
              <i className="ri-search-line"></i>
            </a>
          </div>
        </div>

        {/* Header Right */}
        <ul className="header-content-right flex items-center mb-0 list-none gap-2">
          {/* Light/Dark Toggle */}
          <li className="header-element header-theme-mode hidden !items-center sm:block md:!px-[0.5rem] px-2">
            <a
              aria-label="anchor"
              className="flex group flex-shrink-0 justify-center items-center gap-2 rounded-full font-medium transition-all text-xs text-textmuted dark:text-textmuted/50"
              href="javascript:void(0);"
              onClick={toggleDarkMode}
            >
              {mode === 'light' ? (
                <svg xmlns="http://www.w3.org/2000/svg" className="w-6 h-6 header-link-icon" fill="none" viewBox="0 0 24 24" strokeWidth="1.5" stroke="currentColor">
                  <path strokeLinecap="round" strokeLinejoin="round" d="M21.752 15.002A9.72 9.72 0 0 1 18 15.75c-5.385 0-9.75-4.365-9.75-9.75 0-1.33.266-2.597.748-3.752A9.753 9.753 0 0 0 3 11.25C3 16.635 7.365 21 12.75 21a9.753 9.753 0 0 0 9.002-5.998Z" />
                </svg>
              ) : (
                <svg xmlns="http://www.w3.org/2000/svg" className="w-6 h-6 header-link-icon" fill="none" viewBox="0 0 24 24" strokeWidth="1.5" stroke="currentColor">
                  <path strokeLinecap="round" strokeLinejoin="round" d="M12 3v2.25m6.364.386-1.591 1.591M21 12h-2.25m-.386 6.364-1.591-1.591M12 18.75V21m-4.773-4.227-1.591 1.591M5.25 12H3m4.227-4.773L5.636 5.636M15.75 12a3.75 3.75 0 1 1-7.5 0 3.75 3.75 0 0 1 7.5 0Z" />
                </svg>
              )}
            </a>
          </li>

          {/* Fullscreen Toggle */}
          <li className="header-element header-fullscreen hidden !items-center sm:block md:!px-[0.5rem] px-2">
            <a
              aria-label="anchor"
              className="flex group flex-shrink-0 justify-center items-center gap-2 rounded-full font-medium transition-all text-xs text-textmuted dark:text-textmuted/50"
              href="javascript:void(0);"
              onClick={handleFullscreenClick}
            >
              <svg xmlns="http://www.w3.org/2000/svg" className="w-6 h-6 header-link-icon" fill="none" viewBox="0 0 24 24" strokeWidth="1.5" stroke="currentColor">
                <path strokeLinecap="round" strokeLinejoin="round" d="M3.75 3.75v4.5m0-4.5h4.5m-4.5 0L9 9M3.75 20.25v-4.5m0 4.5h4.5m-4.5 0L9 15M20.25 3.75v4.5m0-4.5h-4.5m4.5 0L15 9M20.25 20.25v-4.5m0 4.5h-4.5m4.5 0-5.25-5.25" />
              </svg>
            </a>
          </li>

          {/* User Profile */}
          <li className="header-element header-profile md:!px-[0.5rem] px-2">
            <a href="javascript:void(0);" className="header-link dropdown-toggle" id="mainHeaderProfile" data-bs-toggle="dropdown" aria-expanded="false">
              <div className="flex items-center">
                <div className="me-2 leading-none">
                  <img src="/assets/images/faces/9.jpg" alt="img" width="32" height="32" className="rounded-full" />
                </div>
                <div className="text-start md:block hidden">
                  <p className="font-semibold mb-0 leading-none text-xs">Mr. Henry</p>
                  <span className="text-[0.625rem] text-textmuted dark:text-textmuted/50">UI/UX Designer</span>
                </div>
              </div>
            </a>
          </li>
        </ul>
      </div>
    </header>
  );
};

export default Header;
