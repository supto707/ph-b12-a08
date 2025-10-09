import { useState, useEffect } from 'react';

export const usePageLoader = (component, minDelay = 1000) => {
  const [isLoading, setIsLoading] = useState(true);
  const [loadedComponent, setLoadedComponent] = useState(null);

  useEffect(() => {
    const startTime = Date.now();
    
    const loadComponent = () => {
      const elapsed = Date.now() - startTime;
      const remainingDelay = Math.max(0, minDelay - elapsed);
      
      setTimeout(() => {
        setLoadedComponent(component);
        setIsLoading(false);
      }, remainingDelay);
    };

    loadComponent();
  }, [component, minDelay]);

  return { isLoading, loadedComponent };
};