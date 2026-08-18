"use client";

import { useEffect, useState } from "react";

export function useWebsiteConfig(group: string) {
  const [config, setConfig] = useState<Record<string, any>>({});
  useEffect(() => {
    fetch(`/api/website-config?group=${encodeURIComponent(group)}`)
      .then((response) => response.json())
      .then((result) => setConfig(result.data?.[group] || result.data || {}))
      .catch(() => setConfig({}));
  }, [group]);
  return config;
}
