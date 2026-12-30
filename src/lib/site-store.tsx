import {
  createContext,
  useCallback,
  useContext,
  useEffect,
  useMemo,
  useState,
  type ReactNode,
} from "react";
import { toast } from "sonner";
import { defaultState, type SiteState } from "./site-data";

const KEY = "smartsecure:site:v1";

type SiteContextValue = {
  state: SiteState;
  hydrated: boolean;
  update: (fn: (prev: SiteState) => SiteState) => void;
  reset: () => void;
};

const SiteContext = createContext<SiteContextValue | null>(null);

function mergeStored(raw: unknown): SiteState {
  if (!raw || typeof raw !== "object") return defaultState;
  const stored = raw as Partial<SiteState>;
  return {
    ...defaultState,
    ...stored,
    settings: { ...defaultState.settings, ...stored.settings },
    about: { ...defaultState.about, ...stored.about },
  };
}

function readStored(): SiteState {
  try {
    const raw = window.localStorage.getItem(KEY);
    return raw ? mergeStored(JSON.parse(raw)) : defaultState;
  } catch {
    return defaultState;
  }
}

export function SiteProvider({ children }: { children: ReactNode }) {
  const [state, setState] = useState<SiteState>(defaultState);
  const [hydrated, setHydrated] = useState(false);

  useEffect(() => {
    setState(readStored());
    setHydrated(true);
    const onStorage = (event: StorageEvent) => {
      if (event.key === KEY) setState(readStored());
    };
    window.addEventListener("storage", onStorage);
    return () => window.removeEventListener("storage", onStorage);
  }, []);

  useEffect(() => {
    if (!hydrated) return;
    try {
      window.localStorage.setItem(KEY, JSON.stringify(state));
    } catch {
      toast.error("Browser storage is full. Remove some uploaded images and try again.");
    }
  }, [state, hydrated]);

  const update = useCallback((fn: (prev: SiteState) => SiteState) => setState(fn), []);
  const reset = useCallback(() => setState(defaultState), []);

  const value = useMemo(
    () => ({ state, hydrated, update, reset }),
    [state, hydrated, update, reset],
  );
  return <SiteContext.Provider value={value}>{children}</SiteContext.Provider>;
}

export function useSite(): SiteContextValue {
  const ctx = useContext(SiteContext);
  if (!ctx) throw new Error("useSite must be used inside SiteProvider");
  return ctx;
}
