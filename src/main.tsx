import { StrictMode } from 'react';
import { createRoot } from 'react-dom/client';
import App from './App.tsx';
import './index.css';

// Listen for Google Maps quota/authentication failures and notify the React shell
const dispatchQuotaExceeded = () => {
  window.dispatchEvent(new CustomEvent('gmp-quota-exceeded'));
};

(window as unknown as Record<string, unknown>).gm_authFailure = dispatchQuotaExceeded;

const originalConsoleError = console.error;
console.error = (...args: unknown[]) => {
  const joined = args.map((item) => String(item ?? '')).join(' ');
  if (
    joined.includes('QuotaExceeded') ||
    joined.includes('OVER_QUERY_LIMIT') ||
    joined.includes('ApiProjectMapError') ||
    joined.includes('RefererNotAllowedMapError')
  ) {
    dispatchQuotaExceeded();
  }
  originalConsoleError.apply(console, args);
};

createRoot(document.getElementById('root')!).render(
  <StrictMode>
    <App />
  </StrictMode>
);
