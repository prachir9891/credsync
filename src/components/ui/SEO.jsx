import { useEffect } from 'react';
import { BRAND_NAME, brandConfig } from '../../config/brand';

export default function SEO({ title, description, path = '/' }) {
  useEffect(() => {
    const fullTitle = title ? `${title} | ${BRAND_NAME}` : `${BRAND_NAME} — Smartphone Financing & EMI Management Platform`;
    document.title = fullTitle;

    const metaDesc = document.querySelector('meta[name="description"]') || (() => {
      const m = document.createElement('meta');
      m.name = 'description';
      document.head.appendChild(m);
      return m;
    })();
    metaDesc.content =
      description ||
      `${BRAND_NAME} is an EMI Locker App and Mobile Device Management platform connecting smartphone retailers, distributors, and NBFCs for structured EMI management.`;

    const canonical = document.querySelector('link[rel="canonical"]') || (() => {
      const l = document.createElement('link');
      l.rel = 'canonical';
      document.head.appendChild(l);
      return l;
    })();
    canonical.href = `${brandConfig.domain}${path}`;
  }, [title, description, path]);

  return null;
}
