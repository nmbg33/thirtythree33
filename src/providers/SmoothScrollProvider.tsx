import React, { createContext, useContext, useState, useCallback } from 'react';

interface SmoothScrollContextType {
  isReady: boolean;
  isLocked: boolean;
  lockScroll: () => void;
  unlockScroll: () => void;
  scrollTo: (target: string | number | HTMLElement, options?: { offset?: number; duration?: number }) => void;
}

const SmoothScrollContext = createContext<SmoothScrollContextType>({
  isReady: true,
  isLocked: false,
  lockScroll: () => {},
  unlockScroll: () => {},
  scrollTo: () => {},
});

export const useSmoothScroll = () => useContext(SmoothScrollContext);

interface SmoothScrollProviderProps {
  children: React.ReactNode;
  initialLockDuration?: number;
}

export const SmoothScrollProvider: React.FC<SmoothScrollProviderProps> = ({
  children,
}) => {
  const [isLocked, setIsLocked] = useState(false);

  const lockScroll = useCallback(() => {
    document.body.style.overflow = 'hidden';
    setIsLocked(true);
  }, []);

  const unlockScroll = useCallback(() => {
    document.body.style.overflow = '';
    setIsLocked(false);
  }, []);

  const scrollTo = useCallback((
    target: string | number | HTMLElement,
    options?: { offset?: number; duration?: number }
  ) => {
    let element: HTMLElement | null = null;

    if (typeof target === 'string') {
      element = document.querySelector(target);
    } else if (typeof target === 'number') {
      window.scrollTo({ top: target, behavior: 'smooth' });
      return;
    } else {
      element = target;
    }

    if (element) {
      const offset = options?.offset ?? 0;
      const top = element.getBoundingClientRect().top + window.scrollY + offset;
      window.scrollTo({ top, behavior: 'smooth' });
    }
  }, []);

  return (
    <SmoothScrollContext.Provider
      value={{
        isReady: true,
        isLocked,
        lockScroll,
        unlockScroll,
        scrollTo,
      }}
    >
      {children}
    </SmoothScrollContext.Provider>
  );
};

export default SmoothScrollProvider;
