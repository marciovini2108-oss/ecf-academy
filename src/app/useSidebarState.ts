import { useCallback, useEffect, useState } from "react";
import { moduleFromPath, type ModuleId } from "./navigation";

const moduleKey = "ecf-academy-module-v1";
const sidebarKey = "ecf-academy-sidebar-v1";

function readStored(key: string) {
  try {
    return window.localStorage.getItem(key);
  } catch {
    return null;
  }
}

function writeStored(key: string, value: string) {
  try {
    window.localStorage.setItem(key, value);
  } catch {
    // O estado visual não é essencial; ignora navegadores sem armazenamento.
  }
}

export function useSidebarState(pathname: string) {
  const [collapsed, setCollapsedState] = useState(
    () => readStored(sidebarKey) === "collapsed",
  );
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);
  const [storedModule, setStoredModule] = useState<ModuleId>(() =>
    readStored(moduleKey) === "ecd" ? "ecd" : "ecf",
  );
  const pathModule = moduleFromPath(pathname);
  const activeModule = pathModule ?? storedModule;

  useEffect(() => {
    setMobileMenuOpen(false);
  }, [pathname]);

  useEffect(() => {
    if (pathModule && pathModule !== storedModule) {
      setStoredModule(pathModule);
      writeStored(moduleKey, pathModule);
    }
  }, [pathModule, storedModule]);

  const setCollapsed = useCallback((update: (value: boolean) => boolean) => {
    setCollapsedState((value) => {
      const next = update(value);
      writeStored(sidebarKey, next ? "collapsed" : "expanded");
      return next;
    });
  }, []);

  const setActiveModule = useCallback((moduleId: ModuleId) => {
    setStoredModule(moduleId);
    writeStored(moduleKey, moduleId);
  }, []);

  return {
    collapsed,
    setCollapsed,
    mobileMenuOpen,
    setMobileMenuOpen,
    activeModule,
    setActiveModule,
  };
}

export type SidebarState = ReturnType<typeof useSidebarState>;
