import { RouterProvider, createRouter, createRootRoute, createRoute } from '@tanstack/react-router';
import { HomePage } from './pages/HomePage';
import { SearchResultsPage } from './pages/SearchResultsPage';
import { SellerDashboardPage } from './pages/SellerDashboardPage';
import { AccountDetailPage } from './pages/AccountDetailPage';
import { TransactionHistoryPage } from './pages/TransactionHistoryPage';
import { Layout } from './components/Layout';

const rootRoute = createRootRoute({
  component: Layout,
});

const indexRoute = createRoute({
  getParentRoute: () => rootRoute,
  path: '/',
  component: HomePage,
});

const searchRoute = createRoute({
  getParentRoute: () => rootRoute,
  path: '/browse',
  component: SearchResultsPage,
});

const dashboardRoute = createRoute({
  getParentRoute: () => rootRoute,
  path: '/seller-dashboard',
  component: SellerDashboardPage,
});

const transactionHistoryRoute = createRoute({
  getParentRoute: () => rootRoute,
  path: '/transaction-history',
  component: TransactionHistoryPage,
});

const accountDetailRoute = createRoute({
  getParentRoute: () => rootRoute,
  path: '/account/$accountId',
  component: AccountDetailPage,
});

const routeTree = rootRoute.addChildren([
  indexRoute,
  searchRoute,
  dashboardRoute,
  transactionHistoryRoute,
  accountDetailRoute,
]);

const router = createRouter({ routeTree });

declare module '@tanstack/react-router' {
  interface Register {
    router: typeof router;
  }
}

function App() {
  return <RouterProvider router={router} />;
}

export default App;
