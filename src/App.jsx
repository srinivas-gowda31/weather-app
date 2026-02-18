/**
 * App root: lazy-loaded Dashboard
 */

import { lazy, Suspense } from 'react';
import Loader from './components/Loader';

const Dashboard = lazy(() => import('./pages/Dashboard'));

export default function App() {
  return (
    <Suspense fallback={<Loader fullScreen />}>
      <Dashboard />
    </Suspense>
  );
}
