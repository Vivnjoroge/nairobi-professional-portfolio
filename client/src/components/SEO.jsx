import { useEffect } from 'react';
export default function SEO({ title, description, localBusiness = false }) {
  useEffect(() => {
    document.title = title;
    let meta = document.querySelector('meta[name="description"]');
    if (!meta) {
      meta = document.createElement('meta');
      meta.name = 'description';
      document.head.append(meta);
    }
    meta.content = description;
    document.querySelector('meta[property="og:title"]')?.setAttribute('content', title);
    document.querySelector('meta[property="og:description"]')?.setAttribute('content', description);
    let ld = document.querySelector('#nuru-jsonld');
    if (localBusiness) {
      if (!ld) {
        ld = document.createElement('script');
        ld.type = 'application/ld+json';
        ld.id = 'nuru-jsonld';
        document.head.append(ld);
      }
      ld.textContent = JSON.stringify({
        '@context': 'https://schema.org',
        '@type': 'PhotographyStore',
        name: 'Nuru Studio',
        description: 'Wedding and events photographer in Nairobi, Kenya',
        telephone: '+254700000000',
        address: { '@type': 'PostalAddress', addressLocality: 'Nairobi', addressCountry: 'KE' },
      });
    } else ld?.remove();
  }, [title, description, localBusiness]);
  return null;
}
