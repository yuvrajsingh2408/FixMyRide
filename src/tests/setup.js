import { afterEach } from 'vitest';
import { cleanup } from '@testing-library/react';
import '@testing-library/jest-dom';

// Clean up DOM mounting between tests
afterEach(() => {
  cleanup();
});
