import React from 'react';
import type { BreadcrumbItem } from '../../../shared/types/common.types';

interface PageHeaderProps {
  actions?: React.ReactNode;
  title: string;
  breadcrumbs: BreadcrumbItem[];
}

const PageHeader: React.FC<PageHeaderProps> = ({ actions, title, breadcrumbs }) => {
  return (
    <div className="xn-page-header">
      <div>
        <h1 className="xn-page-header__title">{title}</h1>
        <nav aria-label="Breadcrumb">
          <ol className="xn-page-header__breadcrumbs">
            {breadcrumbs.map((item, index) => {
              const isLast = index === breadcrumbs.length - 1;
              return (
                <li className="xn-page-header__breadcrumb" key={`${item.label}-${index}`}>
                  {index > 0 && <i aria-hidden="true" className="ri-arrow-right-s-line" />}
                  {item.icon && <i aria-hidden="true" className={`ri-${item.icon}`} />}
                  {isLast || !item.path ? (
                    <span aria-current={isLast ? 'page' : undefined}>{item.label}</span>
                  ) : (
                    <a href={item.path}>{item.label}</a>
                  )}
                </li>
              );
            })}
          </ol>
        </nav>
      </div>
      {actions && <div className="xn-page-header__actions">{actions}</div>}
    </div>
  );
};

export default PageHeader;
