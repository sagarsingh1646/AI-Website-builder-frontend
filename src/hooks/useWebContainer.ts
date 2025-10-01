import { useEffect, useState } from "react";
import { WebContainer } from "@webcontainer/api";

let webcontainerInstance: WebContainer | null = null;

export function useWebContainer() {
  const [webcontainer, setWebcontainer] = useState<WebContainer | null>(null);

  useEffect(() => {
    let isMounted = true;

    const initializeWebContainer = async () => {
      try {
        if (!webcontainerInstance) {
          webcontainerInstance = await WebContainer.boot();
        }
        if (isMounted) {
          setWebcontainer(webcontainerInstance);
        }
      } catch (error) {
        console.error("Failed to boot WebContainer:", error);
      }
    };

    initializeWebContainer();

    return () => {
      isMounted = false;
      // Cleanup logic if needed, e.g., webcontainer?.shutdown()
    };
  }, []);

  return webcontainer;
}
