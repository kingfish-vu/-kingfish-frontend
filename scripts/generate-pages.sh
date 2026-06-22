#!/bin/bash
# Generate all page stub files for the Xintra React project

BASE="/Users/tranthanhvu/xintra-kingfish/frontend/src/pages"

generate_page() {
  local dir="$1"
  local filename="$2"
  local title="$3"
  local breadcrumb="$4"
  
  mkdir -p "$BASE/$dir"
  
  cat > "$BASE/$dir/$filename.tsx" << EOF
import React from 'react';
import { Box, Typography } from '@mui/material';

const ${filename}: React.FC = () => {
  return (
    <Box sx={{ p: 3 }}>
      <Typography variant="h5" sx={{ fontWeight: 600, mb: 3 }}>
        ${title}
      </Typography>
      <Typography color="text.secondary">
        ${breadcrumb}
      </Typography>
    </Box>
  );
};

export default ${filename};
EOF
}

# Dashboards
for i in $(seq 2 16); do
  generate_page "dashboard" "Dashboard${i}Page" "Dashboard ${i}" "Home / Dashboard ${i}"
done
generate_page "dashboard" "DashboardPage" "Dashboard" "Home / Dashboard"

# Auth pages
generate_page "auth" "SignInBasicPage" "Sign In" "Auth / Sign In"
generate_page "auth" "SignInCoverPage" "Sign In Cover" "Auth / Sign In Cover"
generate_page "auth" "SignUpBasicPage" "Sign Up" "Auth / Sign Up"
generate_page "auth" "SignUpCoverPage" "Sign Up Cover" "Auth / Sign Up Cover"
generate_page "auth" "ResetPasswordBasicPage" "Reset Password" "Auth / Reset Password"
generate_page "auth" "ResetPasswordCoverPage" "Reset Password Cover" "Auth / Reset Password Cover"
generate_page "auth" "CreatePasswordBasicPage" "Create Password" "Auth / Create Password"
generate_page "auth" "CreatePasswordCoverPage" "Create Password Cover" "Auth / Create Password Cover"
generate_page "auth" "LockscreenBasicPage" "Lock Screen" "Auth / Lock Screen"
generate_page "auth" "LockscreenCoverPage" "Lock Screen Cover" "Auth / Lock Screen Cover"
generate_page "auth" "TwoStepBasicPage" "Two Step Verification" "Auth / Two Step"
generate_page "auth" "TwoStepCoverPage" "Two Step Cover" "Auth / Two Step Cover"

# Error pages
generate_page "error" "Error401Page" "401 Unauthorized" "Error / 401"
generate_page "error" "Error404Page" "404 Not Found" "Error / 404"
generate_page "error" "Error500Page" "500 Internal Server Error" "Error / 500"
generate_page "error" "ComingSoonPage" "Coming Soon" "Status / Coming Soon"
generate_page "error" "UnderMaintenancePage" "Under Maintenance" "Status / Maintenance"

# CRM
generate_page "crm" "ContactsPage" "CRM Contacts" "CRM / Contacts"
generate_page "crm" "CompaniesPage" "CRM Companies" "CRM / Companies"
generate_page "crm" "DealsPage" "CRM Deals" "CRM / Deals"
generate_page "crm" "LeadsPage" "CRM Leads" "CRM / Leads"

# E-commerce
generate_page "ecommerce" "ProductsPage" "Products" "E-commerce / Products"
generate_page "ecommerce" "ProductsListPage" "Products List" "E-commerce / Products List"
generate_page "ecommerce" "AddProductPage" "Add Product" "E-commerce / Add Product"
generate_page "ecommerce" "EditProductPage" "Edit Product" "E-commerce / Edit Product"
generate_page "ecommerce" "ProductDetailPage" "Product Detail" "E-commerce / Product Detail"
generate_page "ecommerce" "CartPage" "Shopping Cart" "E-commerce / Cart"
generate_page "ecommerce" "CheckoutPage" "Checkout" "E-commerce / Checkout"
generate_page "ecommerce" "WishlistPage" "Wishlist" "E-commerce / Wishlist"
generate_page "ecommerce" "OrdersPage" "Orders" "E-commerce / Orders"
generate_page "ecommerce" "OrderDetailPage" "Order Detail" "E-commerce / Order Detail"

# Invoices
generate_page "invoices" "InvoiceListPage" "Invoice List" "Invoices / List"
generate_page "invoices" "InvoiceDetailPage" "Invoice Detail" "Invoices / Detail"
generate_page "invoices" "InvoiceCreatePage" "Create Invoice" "Invoices / Create"

# Blog
generate_page "blog" "BlogPage" "Blog" "Pages / Blog"
generate_page "blog" "BlogDetailPage" "Blog Detail" "Pages / Blog / Detail"
generate_page "blog" "BlogCreatePage" "Create Blog" "Pages / Blog / Create"

# Projects
generate_page "projects" "ProjectsListPage" "Projects List" "Projects / List"
generate_page "projects" "ProjectsOverviewPage" "Project Overview" "Projects / Overview"
generate_page "projects" "ProjectsCreatePage" "Create Project" "Projects / Create"

# Tasks
generate_page "tasks" "TaskKanbanPage" "Kanban Board" "Tasks / Kanban"
generate_page "tasks" "TaskListPage" "Task List" "Tasks / List"
generate_page "tasks" "TaskDetailPage" "Task Detail" "Tasks / Detail"
generate_page "tasks" "TodoListPage" "To-Do List" "Tasks / To-Do"

# Jobs
generate_page "jobs" "JobSearchPage" "Job Search" "Jobs / Search"
generate_page "jobs" "JobDetailPage" "Job Detail" "Jobs / Detail"
generate_page "jobs" "JobPostPage" "Post Job" "Jobs / Post"
generate_page "jobs" "JobsListPage" "Jobs List" "Jobs / List"
generate_page "jobs" "JobCandidateSearchPage" "Candidate Search" "Jobs / Candidate Search"
generate_page "jobs" "JobCandidateDetailPage" "Candidate Detail" "Jobs / Candidate Detail"
generate_page "jobs" "JobCompanySearchPage" "Company Search" "Jobs / Company Search"

# Crypto
generate_page "crypto" "TransactionsPage" "Transactions" "Crypto / Transactions"
generate_page "crypto" "ExchangePage" "Exchange" "Crypto / Exchange"
generate_page "crypto" "BuySellPage" "Buy & Sell" "Crypto / Buy Sell"
generate_page "crypto" "MarketcapPage" "Market Cap" "Crypto / Market Cap"
generate_page "crypto" "WalletPage" "Wallet" "Crypto / Wallet"

# NFT
generate_page "nft" "MarketplacePage" "NFT Marketplace" "NFT / Marketplace"
generate_page "nft" "DetailPage" "NFT Detail" "NFT / Detail"
generate_page "nft" "CreatePage" "Create NFT" "NFT / Create"
generate_page "nft" "WalletPage" "NFT Wallet" "NFT / Wallet"
generate_page "nft" "LiveAuctionPage" "Live Auction" "NFT / Live Auction"

# Communication
generate_page "communication" "ChatPage" "Chat" "Apps / Chat"
generate_page "communication" "MailPage" "Mail" "Apps / Mail"
generate_page "communication" "MailSettingsPage" "Mail Settings" "Apps / Mail Settings"
generate_page "communication" "FileManagerPage" "File Manager" "Apps / File Manager"
generate_page "communication" "FullCalendarPage" "Calendar" "Apps / Calendar"

# Users
generate_page "users" "ProfilePage" "Profile" "Pages / Profile"
generate_page "users" "ProfileSettingsPage" "Profile Settings" "Pages / Profile Settings"
generate_page "users" "TeamPage" "Team" "Pages / Team"

# Misc
generate_page "misc" "PricingPage" "Pricing" "Pages / Pricing"
generate_page "misc" "FaqsPage" "FAQs" "Pages / FAQs"
generate_page "misc" "ReviewsPage" "Reviews" "Pages / Reviews"
generate_page "misc" "GalleryPage" "Gallery" "Pages / Gallery"
generate_page "misc" "SearchResultsPage" "Search Results" "Pages / Search Results"
generate_page "misc" "TermsPage" "Terms & Conditions" "Pages / Terms"
generate_page "misc" "TimelinePage" "Timeline" "Pages / Timeline"
generate_page "misc" "TourPage" "Tour" "Pages / Tour"
generate_page "misc" "WidgetsPage" "Widgets" "Pages / Widgets"
generate_page "misc" "EmptyPage" "Empty Page" "Pages / Empty"
generate_page "misc" "LandingPage" "Landing" "Pages / Landing"
generate_page "misc" "SweetAlertsPage" "Sweet Alerts" "Pages / Sweet Alerts"

# Charts
generate_page "charts" "ApexLineChartsPage" "Line Charts" "Charts / Apex / Line"
generate_page "charts" "ApexAreaChartsPage" "Area Charts" "Charts / Apex / Area"
generate_page "charts" "ApexColumnChartsPage" "Column Charts" "Charts / Apex / Column"
generate_page "charts" "ApexBarChartsPage" "Bar Charts" "Charts / Apex / Bar"
generate_page "charts" "ApexMixedChartsPage" "Mixed Charts" "Charts / Apex / Mixed"
generate_page "charts" "ApexRangeareaChartsPage" "Range Area Charts" "Charts / Apex / Range Area"
generate_page "charts" "ApexTimelineChartsPage" "Timeline Charts" "Charts / Apex / Timeline"
generate_page "charts" "ApexFunnelChartsPage" "Funnel Charts" "Charts / Apex / Funnel"
generate_page "charts" "ApexCandlestickChartsPage" "Candlestick Charts" "Charts / Apex / Candlestick"
generate_page "charts" "ApexBoxplotChartsPage" "Boxplot Charts" "Charts / Apex / Boxplot"
generate_page "charts" "ApexBubbleChartsPage" "Bubble Charts" "Charts / Apex / Bubble"
generate_page "charts" "ApexScatterChartsPage" "Scatter Charts" "Charts / Apex / Scatter"
generate_page "charts" "ApexHeatmapChartsPage" "Heatmap Charts" "Charts / Apex / Heatmap"
generate_page "charts" "ApexTreemapChartsPage" "Treemap Charts" "Charts / Apex / Treemap"
generate_page "charts" "ApexPieChartsPage" "Pie Charts" "Charts / Apex / Pie"
generate_page "charts" "ApexRadialbarChartsPage" "Radialbar Charts" "Charts / Apex / Radialbar"
generate_page "charts" "ApexRadarChartsPage" "Radar Charts" "Charts / Apex / Radar"
generate_page "charts" "ApexPolarareaChartsPage" "Polar Area Charts" "Charts / Apex / Polar Area"
generate_page "charts" "ApexSlopeChartsPage" "Slope Charts" "Charts / Apex / Slope"
generate_page "charts" "ChartjsChartsPage" "Chart.js Charts" "Charts / Chart.js"
generate_page "charts" "EchartsPage" "ECharts" "Charts / ECharts"

# Tables
generate_page "tables" "TablesPage" "Tables" "Tables / Basic"
generate_page "tables" "GridTablesPage" "Grid Tables" "Tables / Grid JS"
generate_page "tables" "DataTablesPage" "Data Tables" "Tables / Data Tables"

# Maps
generate_page "maps" "GoogleMapsPage" "Google Maps" "Maps / Google"
generate_page "maps" "LeafletMapsPage" "Leaflet Maps" "Maps / Leaflet"
generate_page "maps" "VectorMapsPage" "Vector Maps" "Maps / Vector"

# Icons
generate_page "icons" "IconsPage" "Icons" "Icons / Remix Icons"

# UI Elements
for page in AlertsPage BadgePage BreadcrumbPage ButtonsPage ButtonGroupPage CardsPage DropdownsPage ImagesFiguresPage ListGroupPage NavsTabsPage ObjectFitPage PaginationPage PopoversPage ProgressPage SpinnersPage ToastsPage TooltipsPage AccordionsPage DraggableCardsPage MediaPlayerPage ModalsPage NavbarPage OffcanvasPage RatingsPage RibbonsPage ScrollspyPage SkeletonPage SortableListPage SwiperjsPage AvatarsPage IndicatorsPage; do
  title=$(echo $page | sed 's/Page$//' | sed 's/\([A-Z]\)/ \1/g' | sed 's/^ //')
  generate_page "elements" "$page" "$title" "Elements / $title"
done

# Forms
for page in FormInputsPage FormSelectPage FormCheckRadiosPage FormSwitchPage FormInputGroupPage FormRangePage FormInputMasksPage FormFileUploadsPage FormDateTimePickersPage FormColorPickersPage FormAdvancedPage FormWizardPage FormValidationPage FormSelect2Page FormLayoutPage AdvancedSelectPage InputNumberPage PasswordsPage CountersPage QuillEditorPage; do
  title=$(echo $page | sed 's/Page$//' | sed 's/\([A-Z]\)/ \1/g' | sed 's/^ //')
  generate_page "forms" "$page" "$title" "Forms / $title"
done

# CSS Utilities
generate_page "utilities" "BordersPage" "Borders" "Utilities / Borders"
generate_page "utilities" "ColorsPage" "Colors" "Utilities / Colors"
generate_page "utilities" "ColumnsPage" "Columns" "Utilities / Columns"
generate_page "utilities" "CssGridPage" "CSS Grid" "Utilities / CSS Grid"
generate_page "utilities" "FlexPage" "Flexbox" "Utilities / Flex"

echo "✅ All page stubs generated!"
find "$BASE" -name "*.tsx" | wc -l
