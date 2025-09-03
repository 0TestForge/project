import { useEffect, useMemo, useState } from "react";

export interface GeoInfo {
  country?: string;
  currency?: string;
  language?: string;
}

export function useGeo(): GeoInfo {
  const [info, setInfo] = useState<GeoInfo>({});

  useEffect(() => {
    let mounted = true;
    const fetchGeo = async () => {
      try {
        const res = await fetch("https://ipapi.co/json/");
        if (!res.ok) throw new Error("geo fetch failed");
        const data = await res.json();
        if (!mounted) return;
        const currency: string | undefined = data?.currency || undefined;
        const country: string | undefined = data?.country || data?.country_code || undefined;
        setInfo((prev) => ({ ...prev, country, currency }));
      } catch {
        // silent fallback
      }
    };
    fetchGeo();
    return () => {
      mounted = false;
    };
  }, []);

  const languageName = useMemo(() => {
    try {
      const langCode = navigator?.language || "en";
      // Use Intl to render a human-readable language name
      // Some environments may not support Intl.DisplayNames
      // eslint-disable-next-line @typescript-eslint/no-explicit-any
      const DN: any = (Intl as any).DisplayNames;
      if (DN) {
        const dn = new DN([langCode], { type: "language" });
        return dn.of(langCode) || "English";
      }
      return langCode.startsWith("en") ? "English" : langCode;
    } catch {
      return "English";
    }
  }, []);

  return { ...info, language: languageName };
}
