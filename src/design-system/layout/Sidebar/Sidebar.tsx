import React, { useState, useCallback } from 'react';
import { useLocation, useNavigate } from 'react-router-dom';
import { sidebarMenuData, type MenuItem, type MenuSection } from './sidebarMenuData';

// ─── Helpers ────────────────────────────────────────────────────────────────

function isPathActive(item: MenuItem, currentPath: string): boolean {
  if (item.path && (currentPath === item.path || currentPath.startsWith(item.path + '/'))) return true;
  if (item.children) {
    return item.children.some((child) => isPathActive(child, currentPath));
  }
  return false;
}

// ─── MenuItemComponent ──────────────────────────────────────────────────────

interface MenuItemProps {
  item: MenuItem;
  depth: number;
  openMenus: Set<string>;
  onToggle: (id: string) => void;
  currentPath: string;
}

const MenuItemComponent: React.FC<MenuItemProps> = ({
  item,
  depth,
  openMenus,
  onToggle,
  currentPath,
}) => {
  const navigate = useNavigate();
  const hasChildren = Boolean(item.children && item.children.length > 0);
  const isOpen = openMenus.has(item.id);
  const isActive = isPathActive(item, currentPath);

  const handleItemClick = useCallback(
    (e: React.MouseEvent) => {
      if (hasChildren) {
        e.preventDefault();
        onToggle(item.id);
      } else if (item.path) {
        navigate(item.path);
      }
    },
    [hasChildren, item.id, item.path, onToggle, navigate]
  );

  const liClasses = [
    'slide',
    hasChildren ? 'has-sub' : '',
    isOpen ? 'open' : '',
    isActive ? 'active' : '',
  ]
    .filter(Boolean)
    .join(' ');

  const aClasses = [
    'side-menu__item',
    isActive ? 'active' : '',
  ]
    .filter(Boolean)
    .join(' ');

  const arrowAngleClass = depth === 0 ? 'ri-arrow-right-s-line' : 'ri-arrow-down-s-line';

  return (
    <li className={liClasses}>
      <a href={item.path ?? '#'} className={aClasses} onClick={handleItemClick}>
        {item.icon && depth === 0 && (
          <i className={`side-menu__icon ri-${item.icon}`}></i>
        )}
        <span className="side-menu__label">{item.label}</span>
        {item.badge && (
          <span className={`badge bg-${item.badge.color} text-white ms-1`}>
            {item.badge.text}
          </span>
        )}
        {hasChildren && (
          <i className={`side-menu__angle ${arrowAngleClass}`}></i>
        )}
      </a>
      {hasChildren && item.children && (
        <ul className={`slide-menu child${depth + 1}`} style={{ display: isOpen ? 'block' : 'none' }}>
          {item.children.map((child) => (
            <MenuItemComponent
              key={child.id}
              item={child}
              depth={depth + 1}
              openMenus={openMenus}
              onToggle={onToggle}
              currentPath={currentPath}
            />
          ))}
        </ul>
      )}
    </li>
  );
};

// ─── Sidebar Component ──────────────────────────────────────────────────────

export interface SidebarProps {
  menuSections?: MenuSection[];
}

const Sidebar: React.FC<SidebarProps> = ({ menuSections = sidebarMenuData }) => {
  const location = useLocation();
  const [openMenus, setOpenMenus] = useState<Set<string>>(new Set());

  const handleToggle = useCallback((id: string) => {
    setOpenMenus((prev) => {
      const next = new Set(prev);
      if (next.has(id)) {
        next.delete(id);
      } else {
        next.add(id);
      }
      return next;
    });
  }, []);

  return (
    <aside className="app-sidebar" id="sidebar">
      {/* Brand Logos */}
      <div className="main-sidebar-header">
        <a href="/" className="header-logo">
          <img src="/assets/images/brand-logos/desktop-logo.png" alt="logo" className="desktop-logo" />
          <img src="/assets/images/brand-logos/toggle-logo.png" alt="logo" className="toggle-logo" />
          <img src="/assets/images/brand-logos/desktop-dark.png" alt="logo" className="desktop-dark" />
          <img src="/assets/images/brand-logos/toggle-dark.png" alt="logo" className="toggle-dark" />
          <img src="/assets/images/brand-logos/desktop-white.png" alt="logo" className="desktop-white" />
          <img src="/assets/images/brand-logos/toggle-white.png" alt="logo" className="toggle-white" />
        </a>
      </div>

      {/* Sidebar scrollable menu */}
      <div className="main-sidebar" id="sidebar-scroll">
        <nav className="main-menu-container nav nav-pills flex-column sub-open">
          <div className="slide-left" id="slide-left">
            <svg xmlns="http://www.w3.org/2000/svg" fill="#7b8191" width="24" height="24" viewBox="0 0 24 24">
              <path d="M13.293 6.293 7.586 12l5.707 5.707 1.414-1.414L10.414 12l4.293-4.293z"></path>
            </svg>
          </div>

          <ul className="main-menu">
            {menuSections.map((section) => (
              <React.Fragment key={section.title}>
                <li className="slide__category">
                  <span className="category-name">{section.title}</span>
                </li>
                {section.items.map((item) => (
                  <MenuItemComponent
                    key={item.id}
                    item={item}
                    depth={0}
                    openMenus={openMenus}
                    onToggle={handleToggle}
                    currentPath={location.pathname}
                  />
                ))}
              </React.Fragment>
            ))}
          </ul>

          <div className="slide-right" id="slide-right">
            <svg xmlns="http://www.w3.org/2000/svg" fill="#7b8191" width="24" height="24" viewBox="0 0 24 24">
              <path d="M10.707 17.707 16.414 12l-5.707-5.707-1.414 1.414L13.586 12l-4.293 4.293z"></path>
            </svg>
          </div>
        </nav>
      </div>
    </aside>
  );
};

export default Sidebar;
