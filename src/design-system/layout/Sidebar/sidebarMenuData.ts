export interface MenuItem {
  id: string;
  label: string;
  icon?: string;
  path?: string;
  badge?: { text: string; color: string };
  children?: MenuItem[];
}

export interface MenuSection {
  title: string;
  items: MenuItem[];
}

export const sidebarMenuData: MenuSection[] = [
  // ─── MAIN ───────────────────────────────────────────────────────────────
  {
    title: 'MAIN',
    items: [
      {
        id: 'dashboards',
        label: 'Dashboards',
        icon: 'home-8-line',
        badge: { text: '16', color: 'primary' },
        children: [
          { id: 'dash-sales', label: 'Sales', path: '/dashboard/sales' },
          { id: 'dash-analytics', label: 'Analytics', path: '/dashboard/analytics' },
          { id: 'dash-ecommerce', label: 'Ecommerce', path: '/dashboard/ecommerce' },
          { id: 'dash-crm', label: 'CRM', path: '/dashboard/crm' },
          { id: 'dash-crypto', label: 'Crypto', path: '/dashboard/crypto' },
          { id: 'dash-jobs', label: 'Jobs', path: '/dashboard/jobs' },
          { id: 'dash-nft', label: 'NFT', path: '/dashboard/nft' },
          { id: 'dash-projects', label: 'Projects', path: '/dashboard/projects' },
          { id: 'dash-hrm', label: 'HRM', path: '/dashboard/hrm' },
          { id: 'dash-medical', label: 'Medical', path: '/dashboard/medical' },
          { id: 'dash-courses', label: 'Courses', path: '/dashboard/courses' },
          { id: 'dash-social', label: 'Social Media', path: '/dashboard/social-media' },
          { id: 'dash-stocks', label: 'Stocks', path: '/dashboard/stocks' },
          { id: 'dash-personal', label: 'Personal', path: '/dashboard/personal' },
          { id: 'dash-school', label: 'School', path: '/dashboard/school' },
          { id: 'dash-pos', label: 'POS System', path: '/dashboard/pos' },
        ],
      },
    ],
  },

  // ─── WEB APPS ───────────────────────────────────────────────────────────
  {
    title: 'WEB APPS',
    items: [
      {
        id: 'chat',
        label: 'Chat',
        icon: 'message-3-line',
        path: '/apps/chat',
      },
      {
        id: 'mail',
        label: 'Mail',
        icon: 'mail-line',
        path: '/apps/mail',
      },
      {
        id: 'file-manager',
        label: 'File Manager',
        icon: 'folder-2-line',
        path: '/apps/file-manager',
      },
      {
        id: 'calendar',
        label: 'Calendar',
        icon: 'calendar-line',
        path: '/apps/calendar',
      },
      {
        id: 'tasks',
        label: 'Tasks',
        icon: 'task-line',
        children: [
          { id: 'tasks-kanban', label: 'Kanban Board', path: '/apps/tasks/kanban' },
          { id: 'tasks-list', label: 'List View', path: '/apps/tasks/list' },
          { id: 'tasks-details', label: 'Task Details', path: '/apps/tasks/details' },
        ],
      },
      {
        id: 'todo-list',
        label: 'To-do List',
        icon: 'todo-line',
        path: '/apps/todo',
      },
    ],
  },

  // ─── PAGES ──────────────────────────────────────────────────────────────
  {
    title: 'PAGES',
    items: [
      {
        id: 'authentication',
        label: 'Authentication',
        icon: 'lock-line',
        children: [
          {
            id: 'auth-sign-in',
            label: 'Sign In',
            children: [
              { id: 'auth-sign-in-basic', label: 'Basic', path: '/auth/sign-in/basic' },
              { id: 'auth-sign-in-cover', label: 'Cover', path: '/auth/sign-in/cover' },
            ],
          },
          {
            id: 'auth-sign-up',
            label: 'Sign Up',
            children: [
              { id: 'auth-sign-up-basic', label: 'Basic', path: '/auth/sign-up/basic' },
              { id: 'auth-sign-up-cover', label: 'Cover', path: '/auth/sign-up/cover' },
            ],
          },
          {
            id: 'auth-forgot-password',
            label: 'Forgot Password',
            children: [
              { id: 'auth-forgot-basic', label: 'Basic', path: '/auth/forgot-password/basic' },
              { id: 'auth-forgot-cover', label: 'Cover', path: '/auth/forgot-password/cover' },
            ],
          },
          {
            id: 'auth-reset-password',
            label: 'Reset Password',
            children: [
              { id: 'auth-reset-basic', label: 'Basic', path: '/auth/reset-password/basic' },
              { id: 'auth-reset-cover', label: 'Cover', path: '/auth/reset-password/cover' },
            ],
          },
          {
            id: 'auth-lockscreen',
            label: 'Lock Screen',
            children: [
              { id: 'auth-lock-basic', label: 'Basic', path: '/auth/lock-screen/basic' },
              { id: 'auth-lock-cover', label: 'Cover', path: '/auth/lock-screen/cover' },
            ],
          },
          {
            id: 'auth-two-step',
            label: 'Two-Step Verification',
            children: [
              { id: 'auth-two-step-basic', label: 'Basic', path: '/auth/two-step/basic' },
              { id: 'auth-two-step-cover', label: 'Cover', path: '/auth/two-step/cover' },
            ],
          },
          { id: 'auth-under-maintenance', label: 'Under Maintenance', path: '/auth/under-maintenance' },
          {
            id: 'auth-404',
            label: '404 Error',
            children: [
              { id: 'auth-404-basic', label: 'Basic', path: '/auth/404/basic' },
              { id: 'auth-404-cover', label: 'Cover', path: '/auth/404/cover' },
            ],
          },
          {
            id: 'auth-500',
            label: '500 Error',
            children: [
              { id: 'auth-500-basic', label: 'Basic', path: '/auth/500/basic' },
              { id: 'auth-500-cover', label: 'Cover', path: '/auth/500/cover' },
            ],
          },
        ],
      },
      {
        id: 'blog',
        label: 'Blog',
        icon: 'blogger-line',
        children: [
          { id: 'blog-list', label: 'Blog', path: '/pages/blog' },
          { id: 'blog-details', label: 'Blog Details', path: '/pages/blog/details' },
          { id: 'blog-create', label: 'Create Blog', path: '/pages/blog/create' },
        ],
      },
      {
        id: 'invoice',
        label: 'Invoice',
        icon: 'bill-line',
        children: [
          { id: 'invoice-list', label: 'Invoice List', path: '/pages/invoice/list' },
          { id: 'invoice-details', label: 'Invoice Details', path: '/pages/invoice/details' },
          { id: 'invoice-create', label: 'Create Invoice', path: '/pages/invoice/create' },
        ],
      },
      {
        id: 'empty',
        label: 'Empty',
        icon: 'file-line',
        path: '/pages/empty',
      },
      {
        id: 'faq',
        label: "FAQ's",
        icon: 'question-line',
        path: '/pages/faq',
      },
      {
        id: 'landing',
        label: 'Landing Page',
        icon: 'rocket-line',
        path: '/pages/landing',
      },
      {
        id: 'pricing',
        label: 'Pricing',
        icon: 'price-tag-3-line',
        path: '/pages/pricing',
      },
      {
        id: 'profile',
        label: 'Profile',
        icon: 'user-line',
        path: '/pages/profile',
      },
      {
        id: 'reviews',
        label: 'Reviews',
        icon: 'star-line',
        path: '/pages/reviews',
      },
      {
        id: 'search-results',
        label: 'Search Results',
        icon: 'search-line',
        path: '/pages/search-results',
      },
      {
        id: 'team',
        label: 'Team',
        icon: 'team-line',
        path: '/pages/team',
      },
      {
        id: 'terms',
        label: 'Terms & Conditions',
        icon: 'file-list-3-line',
        path: '/pages/terms',
      },
      {
        id: 'timeline',
        label: 'Timeline',
        icon: 'time-line',
        path: '/pages/timeline',
      },
      {
        id: 'tour',
        label: 'Tour',
        icon: 'guide-line',
        path: '/pages/tour',
      },
      {
        id: 'widgets',
        label: 'Widgets',
        icon: 'layout-grid-line',
        path: '/pages/widgets',
      },
    ],
  },

  // ─── E-COMMERCE ─────────────────────────────────────────────────────────
  {
    title: 'E-COMMERCE',
    items: [
      {
        id: 'ecommerce',
        label: 'E-Commerce',
        icon: 'shopping-bag-3-line',
        children: [
          { id: 'ecom-products', label: 'Products', path: '/ecommerce/products' },
          { id: 'ecom-product-details', label: 'Product Details', path: '/ecommerce/product-details' },
          { id: 'ecom-cart', label: 'Cart', path: '/ecommerce/cart' },
          { id: 'ecom-wishlist', label: 'Wishlist', path: '/ecommerce/wishlist' },
          { id: 'ecom-checkout', label: 'Checkout', path: '/ecommerce/checkout' },
          { id: 'ecom-orders', label: 'Orders', path: '/ecommerce/orders' },
        ],
      },
    ],
  },

  // ─── CRM ────────────────────────────────────────────────────────────────
  {
    title: 'CRM',
    items: [
      {
        id: 'crm',
        label: 'CRM',
        icon: 'contacts-book-line',
        children: [
          { id: 'crm-contacts', label: 'Contacts', path: '/crm/contacts' },
          { id: 'crm-companies', label: 'Companies', path: '/crm/companies' },
          { id: 'crm-deals', label: 'Deals', path: '/crm/deals' },
          { id: 'crm-leads', label: 'Leads', path: '/crm/leads' },
        ],
      },
    ],
  },

  // ─── CRYPTO ─────────────────────────────────────────────────────────────
  {
    title: 'CRYPTO',
    items: [
      {
        id: 'crypto',
        label: 'Crypto',
        icon: 'bit-coin-line',
        children: [
          { id: 'crypto-transactions', label: 'Transactions', path: '/crypto/transactions' },
          { id: 'crypto-exchange', label: 'Exchange', path: '/crypto/exchange' },
          { id: 'crypto-buy-sell', label: 'Buy & Sell', path: '/crypto/buy-sell' },
          { id: 'crypto-marketcap', label: 'Marketcap', path: '/crypto/marketcap' },
          { id: 'crypto-wallet', label: 'Wallet', path: '/crypto/wallet' },
        ],
      },
    ],
  },

  // ─── NFT ────────────────────────────────────────────────────────────────
  {
    title: 'NFT',
    items: [
      {
        id: 'nft',
        label: 'NFT',
        icon: 'landscape-line',
        children: [
          { id: 'nft-marketplace', label: 'Marketplace', path: '/nft/marketplace' },
          { id: 'nft-details', label: 'NFT Details', path: '/nft/details' },
          { id: 'nft-create', label: 'Create NFT', path: '/nft/create' },
          { id: 'nft-wallet', label: 'Wallet Integration', path: '/nft/wallet' },
          { id: 'nft-live-auction', label: 'Live Auction', path: '/nft/live-auction' },
        ],
      },
    ],
  },

  // ─── JOBS ───────────────────────────────────────────────────────────────
  {
    title: 'JOBS',
    items: [
      {
        id: 'jobs',
        label: 'Jobs',
        icon: 'briefcase-line',
        children: [
          { id: 'jobs-search', label: 'Job Search', path: '/jobs/search' },
          { id: 'jobs-candidate-search', label: 'Candidate Search', path: '/jobs/candidate-search' },
          { id: 'jobs-company-search', label: 'Company Search', path: '/jobs/company-search' },
          { id: 'jobs-details', label: 'Job Details', path: '/jobs/details' },
          { id: 'jobs-post', label: 'Job Post', path: '/jobs/post' },
          { id: 'jobs-list', label: 'Jobs List', path: '/jobs/list' },
          { id: 'jobs-candidate-details', label: 'Candidate Details', path: '/jobs/candidate-details' },
        ],
      },
    ],
  },

  // ─── PROJECTS ───────────────────────────────────────────────────────────
  {
    title: 'PROJECTS',
    items: [
      {
        id: 'projects',
        label: 'Projects',
        icon: 'stack-line',
        children: [
          { id: 'projects-list', label: 'Project List', path: '/projects/list' },
          { id: 'projects-overview', label: 'Project Overview', path: '/projects/overview' },
          { id: 'projects-create', label: 'Create Project', path: '/projects/create' },
        ],
      },
    ],
  },

  // ─── ELEMENTS (UI Components) ───────────────────────────────────────────
  {
    title: 'ELEMENTS',
    items: [
      {
        id: 'elements',
        label: 'Ui Elements',
        icon: 'briefcase-4-line',
        children: [
          { id: 'el-alerts', label: 'Alerts', path: '/elements/alerts' },
          { id: 'el-badge', label: 'Badge', path: '/elements/badge' },
          { id: 'el-breadcrumb', label: 'Breadcrumb', path: '/elements/breadcrumb' },
          { id: 'el-buttons', label: 'Buttons', path: '/elements/buttons' },
          { id: 'el-button-group', label: 'Button Group', path: '/elements/button-group' },
          { id: 'el-cards', label: 'Cards', path: '/elements/cards' },
          { id: 'el-dropdowns', label: 'Dropdowns', path: '/elements/dropdowns' },
          { id: 'el-images', label: 'Images & Figures', path: '/elements/images-figures' },
          { id: 'el-list-group', label: 'List Group', path: '/elements/list-group' },
          { id: 'el-nav-tabs', label: 'Navigation & Tabs', path: '/elements/nav-tabs' },
          { id: 'el-object-fit', label: 'Object Fit', path: '/elements/object-fit' },
          { id: 'el-pagination', label: 'Pagination', path: '/elements/pagination' },
          { id: 'el-popovers', label: 'Popovers', path: '/elements/popovers' },
          { id: 'el-progress', label: 'Progress', path: '/elements/progress' },
          { id: 'el-spinners', label: 'Spinners', path: '/elements/spinners' },
          { id: 'el-toasts', label: 'Toasts', path: '/elements/toasts' },
          { id: 'el-tooltips', label: 'Tooltips', path: '/elements/tooltips' },
          { id: 'el-accordion', label: 'Accordion & Collapse', path: '/elements/accordion' },
          { id: 'el-draggable-cards', label: 'Draggable Cards', path: '/elements/draggable-cards' },
          { id: 'el-media-player', label: 'Media Player', path: '/elements/media-player' },
          { id: 'el-modals', label: 'Modals & Closes', path: '/elements/modals' },
          { id: 'el-navbar', label: 'Navbar', path: '/elements/navbar' },
          { id: 'el-offcanvas', label: 'Off Canvas', path: '/elements/offcanvas' },
          { id: 'el-ratings', label: 'Ratings', path: '/elements/ratings' },
          { id: 'el-ribbons', label: 'Ribbons', path: '/elements/ribbons' },
          { id: 'el-scrollspy', label: 'Scrollspy', path: '/elements/scrollspy' },
          { id: 'el-skeleton', label: 'Skeleton', path: '/elements/skeleton' },
          { id: 'el-sortable', label: 'Sortable List', path: '/elements/sortable' },
          { id: 'el-swiper', label: 'Swiper', path: '/elements/swiper' },
          { id: 'el-tour', label: 'Tour', path: '/elements/tour' },
          { id: 'el-avatars', label: 'Avatars', path: '/elements/avatars' },
        ],
      },
    ],
  },

  // ─── FORMS ──────────────────────────────────────────────────────────────
  {
    title: 'FORMS',
    items: [
      {
        id: 'forms',
        label: 'Forms',
        icon: 'file-text-line',
        children: [
          {
            id: 'forms-elements',
            label: 'Form Elements',
            children: [
              { id: 'forms-inputs', label: 'Inputs', path: '/forms/inputs' },
              { id: 'forms-checks-radios', label: 'Checks & Radios', path: '/forms/checks-radios' },
              { id: 'forms-input-group', label: 'Input Group', path: '/forms/input-group' },
              { id: 'forms-select', label: 'Form Select', path: '/forms/select' },
              { id: 'forms-range', label: 'Range Slider', path: '/forms/range' },
              { id: 'forms-input-masks', label: 'Input Masks', path: '/forms/input-masks' },
              { id: 'forms-file-uploads', label: 'File Uploads', path: '/forms/file-uploads' },
              { id: 'forms-date-time', label: 'Date & Time Picker', path: '/forms/date-time-picker' },
              { id: 'forms-color-picker', label: 'Color Picker', path: '/forms/color-picker' },
            ],
          },
          { id: 'forms-floating-labels', label: 'Floating Labels', path: '/forms/floating-labels' },
          { id: 'forms-layout', label: 'Form Layouts', path: '/forms/layouts' },
          {
            id: 'forms-editors',
            label: 'Form Editors',
            children: [
              { id: 'forms-quill', label: 'Quill Editor', path: '/forms/editors/quill' },
            ],
          },
          { id: 'forms-validation', label: 'Validation', path: '/forms/validation' },
          { id: 'forms-select2', label: 'Select2', path: '/forms/select2' },
        ],
      },
    ],
  },

  // ─── CHARTS ─────────────────────────────────────────────────────────────
  {
    title: 'CHARTS',
    items: [
      {
        id: 'charts',
        label: 'Charts',
        icon: 'pie-chart-2-line',
        children: [
          {
            id: 'charts-apex',
            label: 'Apex Charts',
            children: [
              { id: 'chart-apex-line', label: 'Line Charts', path: '/charts/apex/line' },
              { id: 'chart-apex-area', label: 'Area Charts', path: '/charts/apex/area' },
              { id: 'chart-apex-column', label: 'Column Charts', path: '/charts/apex/column' },
              { id: 'chart-apex-bar', label: 'Bar Charts', path: '/charts/apex/bar' },
              { id: 'chart-apex-mixed', label: 'Mixed Charts', path: '/charts/apex/mixed' },
              { id: 'chart-apex-timeline', label: 'Timeline Charts', path: '/charts/apex/timeline' },
              { id: 'chart-apex-candlestick', label: 'Candlestick', path: '/charts/apex/candlestick' },
              { id: 'chart-apex-boxplot', label: 'Boxplot', path: '/charts/apex/boxplot' },
              { id: 'chart-apex-bubble', label: 'Bubble Charts', path: '/charts/apex/bubble' },
              { id: 'chart-apex-scatter', label: 'Scatter Charts', path: '/charts/apex/scatter' },
              { id: 'chart-apex-heatmap', label: 'Heatmap Charts', path: '/charts/apex/heatmap' },
              { id: 'chart-apex-treemap', label: 'Treemap Charts', path: '/charts/apex/treemap' },
              { id: 'chart-apex-pie', label: 'Pie Charts', path: '/charts/apex/pie' },
              { id: 'chart-apex-radialbar', label: 'Radialbar Charts', path: '/charts/apex/radialbar' },
              { id: 'chart-apex-radar', label: 'Radar Charts', path: '/charts/apex/radar' },
              { id: 'chart-apex-polar', label: 'Polar Area', path: '/charts/apex/polar' },
            ],
          },
          {
            id: 'charts-chartjs',
            label: 'ChartJs',
            children: [
              { id: 'chart-chartjs-all', label: 'ChartJs', path: '/charts/chartjs' },
            ],
          },
        ],
      },
    ],
  },

  // ─── TABLES ─────────────────────────────────────────────────────────────
  {
    title: 'TABLES',
    items: [
      {
        id: 'tables',
        label: 'Tables',
        icon: 'table-line',
        children: [
          { id: 'tables-basic', label: 'Tables', path: '/tables/basic' },
          { id: 'tables-gridjs', label: 'Grid JS', path: '/tables/gridjs' },
          { id: 'tables-datatables', label: 'Data Tables', path: '/tables/datatables' },
        ],
      },
    ],
  },

  // ─── MAPS ──────────────────────────────────────────────────────────────
  {
    title: 'MAPS',
    items: [
      {
        id: 'maps',
        label: 'Maps',
        icon: 'map-pin-line',
        children: [
          { id: 'maps-google', label: 'Google Maps', path: '/maps/google' },
          { id: 'maps-leaflet', label: 'Leaflet Maps', path: '/maps/leaflet' },
          { id: 'maps-vector', label: 'Vector Maps', path: '/maps/vector' },
        ],
      },
    ],
  },

  // ─── ICONS ──────────────────────────────────────────────────────────────
  {
    title: 'ICONS',
    items: [
      {
        id: 'icons',
        label: 'Icons',
        icon: 'pantone-line',
        children: [
          { id: 'icons-remix', label: 'Remix Icons', path: '/icons/remix' },
        ],
      },
    ],
  },

  // ─── UTILITIES ──────────────────────────────────────────────────────────
  {
    title: 'UTILITIES',
    items: [
      {
        id: 'utilities',
        label: 'Utilities',
        icon: 'settings-5-line',
        children: [
          { id: 'util-borders', label: 'Borders', path: '/utilities/borders' },
          { id: 'util-colors', label: 'Colors', path: '/utilities/colors' },
          { id: 'util-columns', label: 'Columns', path: '/utilities/columns' },
          { id: 'util-css-grid', label: 'CSS Grid', path: '/utilities/css-grid' },
          { id: 'util-flex', label: 'Flex', path: '/utilities/flex' },
        ],
      },
    ],
  },
];
