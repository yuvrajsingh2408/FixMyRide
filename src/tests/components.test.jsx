import React from 'react';
import { describe, test, expect, vi } from 'vitest';
import { render, screen, fireEvent } from '@testing-library/react';
import '@testing-library/jest-dom';

// Import our components
import ErrorBoundary from '../components/common/ErrorBoundary';
import OfflineNotifier from '../components/common/OfflineNotifier';
import VirtualTable from '../components/common/VirtualTable';
import { SkeletonPulse, TextSkeleton } from '../components/common/Skeleton';

// A component that throws an error for ErrorBoundary testing
const BuggyComponent = () => {
  throw new Error('Test crash event');
};

describe('FixMyRide Frontend Unit Tests', () => {
  
  // 1. Skeleton Checks
  test('SkeletonPulse renders correctly with animation class', () => {
    const { container } = render(<SkeletonPulse className="w-10 h-10" />);
    expect(container.firstChild).toHaveClass('animate-pulse');
    expect(container.firstChild).toHaveClass('bg-slate-700/50');
  });

  test('TextSkeleton renders lines matching configuration', () => {
    const { container } = render(<TextSkeleton lines={4} />);
    expect(container.firstChild.childNodes.length).toBe(4);
  });

  // 2. Error Boundary Checks
  test('ErrorBoundary renders error page on component crash', () => {
    // Disable console.error print to keep test terminal output clean
    const consoleSpy = vi.spyOn(console, 'error').mockImplementation(() => {});

    render(
      <ErrorBoundary>
        <BuggyComponent />
      </ErrorBoundary>
    );

    expect(screen.getByText('System Interruption')).toBeInTheDocument();
    expect(screen.getByText(/Test crash event/)).toBeInTheDocument();
    expect(screen.getByRole('button', { name: /Reload and return to homepage/i })).toBeInTheDocument();

    consoleSpy.mockRestore();
  });

  // 3. Offline Notifier Checks
  test('OfflineNotifier does not display banner when online', () => {
    Object.defineProperty(navigator, 'onLine', {
      value: true,
      configurable: true
    });

    const { container } = render(<OfflineNotifier />);
    expect(container.firstChild).toBeNull();
  });

  test('OfflineNotifier displays alert banner when offline', () => {
    Object.defineProperty(navigator, 'onLine', {
      value: false,
      configurable: true
    });

    render(<OfflineNotifier />);
    expect(screen.getByText('Offline Mode Detected')).toBeInTheDocument();
    expect(screen.getByText(/Live operational features are temporarily paused/)).toBeInTheDocument();
  });

  // 4. Virtualized Tables Checks
  test('VirtualTable renders visible items correct size', () => {
    const mockItems = Array.from({ length: 20 }, (_, i) => `Row ${i}`);
    
    render(
      <VirtualTable
        items={mockItems}
        rowHeight={30}
        viewportHeight={100}
        renderHeader={() => <div>Header Title</div>}
        renderRow={(item, idx) => <div key={idx}>{item}</div>}
      />
    );

    expect(screen.getByText('Header Title')).toBeInTheDocument();
    expect(screen.getByText('Row 0')).toBeInTheDocument();
    expect(screen.getByText('Row 3')).toBeInTheDocument();
  });
});
