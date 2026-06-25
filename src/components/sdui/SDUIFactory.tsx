import React from 'react';
import { ComponentRegistry } from './registry';
import { UnknownComponentFallback } from './Fallback';
import { SDUIErrorBoundary } from './ErrorBoundary';
import type { SDUIComponent } from '../../mock-sdui/types';

interface FactoryProps {
  component: SDUIComponent;
}

export const SDUIFactory: React.FC<FactoryProps> = React.memo(({ component }) => {
  const RegisteredComponent = ComponentRegistry[component.type];

  // If the backend sends a component type we don't recognize, gracefully fall back
  if (!RegisteredComponent) {
    return <UnknownComponentFallback type={component.type} />;
  }

  const start = performance.now();

  const result = (
    <SDUIErrorBoundary fallbackId={component.id}>
      <RegisteredComponent component={component} />
    </SDUIErrorBoundary>
  );

  const end = performance.now();
  if (__DEV__) {
    console.log(`Rendered ${component.type} in ${(end - start).toFixed(2)} ms`);
  }

  return result;
}, (prevProps, nextProps) => {
  // Performance Optimization:
  // Using identity equality for the component object ensures we don't re-render 
  // unless the actual reference changes (e.g. fresh API data fetched).
  // Zustand handles localized internal updates later.
  return prevProps.component === nextProps.component;
});

SDUIFactory.displayName = 'SDUIFactory';
