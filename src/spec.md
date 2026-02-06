# Account Marketplace Application

## Overview
A dark-themed, gaming-inspired marketplace application where users can browse and purchase verified game accounts. The design should be sleek, modern, and fully responsive with a mobile-first approach across all pages.

## Design Theme
- Dark theme with deep blue/black base colors
- Electric purple or orange accent colors
- Gaming-inspired aesthetic similar to modern gaming websites
- Smooth hover animations and transitions
- Fully responsive design using Tailwind CSS
- Consistent navigation and footer across all pages

## Pages

### Home Page

#### Header
- Logo placeholder text on the left
- Navigation menu with links: Home, Browse Accounts, Seller Dashboard, Transaction History, Support
- Login button on the right
- Responsive navigation that collapses on mobile

#### Hero Section
- Full-width dark banner with background gradient
- Prominent search bar for finding accounts with live search functionality
- Search bar updates account listings dynamically as user types
- Call-to-action text: "Find and buy verified game accounts"
- Mobile-optimized layout with proper spacing

#### Game Category Cards Section
- Display 4 game category cards in a responsive grid
- Featured games: Mobile Legends, Free Fire, PUBG Mobile, and Genshin Impact
- Each card displays the game logo and title
- Cards are clickable and filter listings by selected game category
- Dark, premium gaming theme styling with hover glow effects
- Grid layout that adapts to screen size

#### Featured Listings Section
- Display account listings in card format with dynamic filtering
- Listings update in real-time based on search query and category selection
- Each card shows: Game Title, Rank, Price, "Verified Seller" badge
- "View Details" button that routes to Account Detail Page with account data
- "Buy Now" button that opens the purchase modal with account details
- Stylish card design with hover effects
- Grid layout that responds to different screen sizes

#### Trust Section
- Three-column layout with sections:
  - How It Works
  - Testimonials
  - 24/7 Support
- Simple, clean design that stacks on mobile

#### Footer
- Links to Terms of Service and Privacy Policy
- Social media icons
- Responsive layout

### Search Results Page

#### Header
- Same navigation as home page with consistent styling

#### Search and Filter Section
- Search bar for account queries with live search functionality
- Search updates listings dynamically as user types
- Filter options for game type, price range, rank, etc.
- Filters work in combination with search query
- Mobile-responsive filter layout

#### Listings Grid
- Display filtered account listings in card format
- Listings update in real-time based on search and filter criteria
- Each listing shows: Game logo, title, rank, price, seller verification status
- "View Details" button that routes to Account Detail Page with account data
- "Buy Now" button that opens the purchase modal with account details
- Responsive grid layout
- Hover effects consistent with site theme

#### Footer
- Same footer as home page

### Account Detail Page

#### Header
- Same navigation as home page with consistent styling

#### Main Content Layout
- Two-column layout on desktop, single column on mobile
- Left column: Image gallery and specifications
- Right column: Seller information and call-to-action buttons

#### Image Gallery Section
- Large main image preview area displaying account screenshots
- Row of clickable thumbnail images below main preview
- Thumbnails show additional screenshots (skins, emblems, gameplay)
- Smooth transitions when switching between images
- Responsive layout that stacks on mobile

#### Dynamic Specifications Section
- Clean table-style layout displaying account details dynamically from mock data:
  - Account Level
  - Rank
  - Win Rate
  - Total Heroes
  - Total Skins
  - Any additional specifications from the account's mock data
- Dark theme styling with proper contrast
- Mobile-responsive table design
- Specifications populate dynamically based on the selected account's data

#### Premium Assets Highlight Section
- Dedicated section showcasing premium features of the account
- Display premium assets dynamically from mock data (e.g., "Includes 3 Legendary Skins", "Max Level Emblems")
- Styled as highlight cards or badges with accent colors
- Responsive layout that adapts to mobile screens
- Premium styling consistent with gaming theme

#### Account Details Section
- Display login type information (e.g., Moonton Log, Full Access, Monsep)
- Show delivery time information (e.g., "Instant Delivery", "Under 1 hour")
- Clean, organized layout with proper spacing
- Information populates dynamically from account's mock data

#### Seller Information Box
- Compact side box positioned in right column
- Display seller name
- "Verified" badge with appropriate styling
- Clean, minimal design consistent with site theme

#### Call to Action Section
- Two prominent buttons positioned under or beside specifications:
  - "Buy Now" button (primary styling with accent colors) - opens purchase modal
  - "Chat with Seller" button (secondary accent styling)
- Buttons should be large and easily clickable
- Responsive positioning for mobile devices

#### Footer
- Same footer as home page

### Seller Dashboard Page

#### Header
- Same navigation as home page with consistent styling

#### Account Listing Form
- Form title: "Create Account Listing"
- Game Title field (dropdown or input)
- Price field (numeric input)
- Description field (text area)
- Submit button with consistent styling
- Form validation and responsive design

#### Footer
- Same footer as home page

### Transaction History Page

#### Header
- Same navigation as home page with consistent styling

#### Page Title Section
- Page title: "Transaction History"
- Professional dashboard-style layout with dark premium gaming theme
- Consistent typography and spacing with rest of site

#### Transaction List Section
- Display transaction entries in a clean, organized list format
- Each transaction entry includes:
  - Randomly generated Order ID (e.g., "#VB-10293")
  - Status Badge with color coding:
    - Green for "Completed" status
    - Yellow for "Pending" status
    - Red for "Canceled" status
  - Date & Time of the transaction
  - Item Summary with small game thumbnail and account title
- Professional card-based layout with hover effects
- Responsive design that adapts to mobile screens
- Dark theme styling consistent with site design
- Transaction cards with "Completed" status are clickable and trigger the Receipt Modal

#### Footer
- Same footer as home page

## Purchase Modal Component

### Modal Overlay
- Dark semi-transparent background overlay that covers the entire viewport
- Modal appears centered on screen with proper z-index layering
- Responsive design that adapts to mobile screens
- Smooth fade-in animation when opened and fade-out when closed
- Clicking outside the modal content area closes the modal

### Modal Content
- Simplified, clean design with dark theme styling consistent with site design
- Centered modal container with rounded corners and shadow effects
- Header section displaying the selected account's title and price dynamically
- Payment methods section with three payment options displayed as icons with labels:
  - Bank Transfer (using bank-transfer-icon.png)
  - E-Wallet (using e-wallet-icon.png)
  - QRIS (using qris-icon.png)
- Clear instruction text: "Please follow the steps to complete your secure transaction."
- Prominent Close button (X) in top-right corner with hover effects
- Proper spacing and typography consistent with site theme

### Modal Functionality
- Opens reliably when any "Buy Now" button is clicked across all pages (HomePage, SearchResultsPage, AccountDetailPage)
- Displays the specific selected account's title and price passed from the triggering button
- Closes when Close button is clicked or when clicking outside the modal content area
- Prevents background scrolling when modal is open
- Fully responsive across all device sizes with appropriate scaling
- Smooth open and close animations with proper timing
- Proper state management to handle modal visibility and selected account data

## Receipt Modal Component

### Modal Overlay
- Dark semi-transparent background overlay that covers the entire viewport
- Modal appears centered on screen with proper z-index layering
- Responsive design that adapts to mobile screens
- Smooth fade-in animation when opened and fade-out when closed
- Clicking outside the modal content area closes the modal
- Focus trapping to maintain accessibility

### Modal Content
- Dark, premium gaming design consistent with site theme
- Centered modal container with rounded corners and shadow effects
- Header section displaying "Receipt" title and order details
- Order Details section showing:
  - Game name from the selected transaction
  - Price from the selected transaction
- Account Credentials section displaying:
  - Login Email field with mock credential data
  - Password field with mock credential data
  - Small copy icons next to each credential field for easy copying using `navigator.clipboard.writeText`
- Prominent Close button (X) in top-right corner with hover effects
- Proper spacing and typography consistent with site theme

### Modal Functionality
- Opens when user clicks on a transaction card with "Completed" status
- Displays the specific selected transaction's game name and price
- Shows mock account credentials (login email and password)
- Copy functionality for credentials using browser clipboard API
- Closes when Close button is clicked or when clicking outside the modal content area
- Prevents background scrolling when modal is open
- Fully responsive across all device sizes with appropriate scaling
- Smooth open and close animations with proper timing
- Proper state management to handle modal visibility and selected transaction data

## Search and Filter Functionality
- Implement case-insensitive search that matches game title, rank, and keywords
- Search works across all account listings using existing mock data
- Filter results update dynamically as user types in search bar
- Category selection filters listings by specific game
- Search and filters work seamlessly on both desktop and mobile
- Maintain existing dummy account data for testing purposes
- Search functionality works consistently across Home Page and Search Results Page

## Mock Data Enhancement
- Extend mock data in `frontend/src/lib/mockData.ts` to include additional fields for each account:
  - `specifications` object containing dynamic account details (Rank, Win Rate, Total Heroes, Total Skins, etc.)
  - `premiumAssets` array containing premium features (e.g., "Includes 3 Legendary Skins", "Max Level Emblems")
  - `loginType` string indicating account access type (e.g., "Moonton Log", "Full Access", "Monsep")
  - `deliveryTime` string indicating delivery timeframe (e.g., "Instant Delivery", "Under 1 hour")
- All account detail pages must populate these fields dynamically based on the selected account's mock data entry
- Create mock transaction data with sample transactions covering all status types (Completed, Pending, Canceled)
- Transaction mock data should include Order ID, status, date/time, and item details with game thumbnails
- Add mock account credentials (login email and password) to completed transaction data for receipt display

## Technical Requirements
- Built with React and TypeScript
- Styled with Tailwind CSS
- Mobile-first responsive design
- Smooth animations for hover states and transitions
- Client-side routing between pages with route parameters for account details
- Live search and filtering functionality using client-side logic
- Simplified modal component with reliable state management and event handling
- Modal must work consistently across all pages and device sizes
- Dynamic content rendering based on enhanced mock data structure
- Receipt modal with proper focus trapping and clipboard functionality
- No backend integration required - all pages use static mock data with dynamic filtering and content population
