import { createContext, useContext, useEffect, useMemo, type ReactNode } from 'react';
import { createAppServices, type AppServices } from './container';

const ServiceContext = createContext<AppServices | null>(null);

interface ServiceProviderProps {
  services?: Partial<AppServices>;
  children: ReactNode;
}

export function ServiceProvider({ services, children }: ServiceProviderProps) {
  const container = useMemo(() => createAppServices(services), [services]);

  useEffect(() => {
    return () => {
      container.audioService.dispose();
    };
  }, [container]);

  return <ServiceContext.Provider value={container}>{children}</ServiceContext.Provider>;
}

export function useAppServices(): AppServices {
  const context = useContext(ServiceContext);
  if (!context) {
    throw new Error('useAppServices must be used within a ServiceProvider.');
  }
  return context;
}
