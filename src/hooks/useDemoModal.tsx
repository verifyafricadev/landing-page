import { createContext, useContext, useState, useCallback, type ReactNode } from 'react';

interface DemoModalContextType {
  isOpen: boolean;
  tier: string | null;
  openDemo: (tier?: string) => void;
  closeDemo: () => void;
}

const DemoModalContext = createContext<DemoModalContextType>({
  isOpen: false,
  tier: null,
  openDemo: () => {},
  closeDemo: () => {},
});

export function DemoModalProvider({ children }: { children: ReactNode }) {
  const [isOpen, setIsOpen] = useState(false);
  const [tier, setTier] = useState<string | null>(null);

  // Accepts an optional tier string. When used directly as an onClick handler
  // React passes the click event, so we only keep real string values.
  const openDemo = useCallback((tierArg?: string) => {
    setTier(
      typeof tierArg === 'string' && tierArg.trim() ? tierArg.trim() : null
    );
    setIsOpen(true);
  }, []);
  const closeDemo = useCallback(() => setIsOpen(false), []);

  return (
    <DemoModalContext.Provider value={{ isOpen, tier, openDemo, closeDemo }}>
      {children}
    </DemoModalContext.Provider>
  );
}

export function useDemoModal() {
  return useContext(DemoModalContext);
}