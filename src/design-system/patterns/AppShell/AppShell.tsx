import React from 'react';
import { Outlet } from 'react-router-dom';
import { Sidebar } from '../../layout/Sidebar';
import type { MenuSection } from '../../layout/Sidebar';
import { Header } from '../../layout/Header';

export interface AppShellProps {
  menuSections?: MenuSection[];
}

const AppShell: React.FC<AppShellProps> = ({ menuSections }) => {
  return (
    <>
      {/* Page Wrapper */}
      <div className="page">
        {/* Header comes BEFORE sidebar in the original */}
        <Header />
        {/* Sidebar */}
        <Sidebar menuSections={menuSections} />
        {/* Main Content */}
        <div className="main-content app-content">
          <div className="container-fluid">
            <Outlet />
          </div>
        </div>
        {/* Footer */}
        <footer className="footer mt-auto py-3 bg-white text-center">
          <div className="container">
            <span className="text-muted">Copyright © 2024 <a href="#" className="text-primary fw-medium">Xintra</a>. Designed with <span className="bi bi-heart-fill text-danger"></span> by <a href="#"><span className="fw-medium text-primary">Spruko</span></a> All rights reserved.</span>
          </div>
        </footer>
      </div>
      {/* Responsive Overlay for mobile sidebar */}
      <div id="responsive-overlay"></div>
    </>
  );
};

export default AppShell;
