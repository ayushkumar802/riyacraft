import type { SiteConfig } from '@/types';

export const siteConfig: SiteConfig = {
  name: 'Carpenter Pune',
  tagline: 'Custom Wooden Furniture & Woodwork in Pune',
  description:
    'Carpenter Pune builds custom wooden furniture, modular kitchens, wardrobes, and residential and commercial woodwork across Pune, Maharashtra.',
  // Must match the primary domain in Vercel (carpenterpune.in). No trailing slash.
  // NEXT_PUBLIC_SITE_URL on Vercel must be the same value.
  url: process.env.NEXT_PUBLIC_SITE_URL || 'https://carpenterpune.in',
  email: process.env.NEXT_PUBLIC_BUSINESS_EMAIL || 'sachin9028273127@gmail.com',
  phone: process.env.NEXT_PUBLIC_BUSINESS_PHONE || '+91 9028273127',
  whatsapp: process.env.NEXT_PUBLIC_WHATSAPP_NUMBER || '+91 9028273127',
  address: {
    city: 'Pune',
    state: 'Maharashtra',
    country: 'India',
  },
  socialLinks: {
    // instagram: 'https://instagram.com/your-handle',
    // pinterest: 'https://pinterest.com/your-handle',
    // linkedin: 'https://linkedin.com/company/your-handle',
    // behance: 'https://behance.net/your-handle',
  },
  seo: {
    titleTemplate: '%s | Carpenter Pune',
    defaultTitle: 'Carpenter Pune | Custom Wooden Furniture & Woodwork Services',
    defaultDescription:
      'Looking for a skilled carpenter in Pune? Carpenter Pune builds custom wooden furniture, modular kitchens, wardrobes, and woodwork for homes and offices.',
    ogImage:
      'https://didstxzqjqqgyjxr.public.blob.vercel-storage.com/e2c4009b-85ab-4e8e-9e79-371c705b9d0d.jpg',
  },
  serviceAreas: [
    'Pune',
    'Pimpri-Chinchwad',
    'Kothrud',
    'Baner',
    'Wakad',
    'Hinjewadi',
    'Viman Nagar',
    'Hadapsar',
    'Kharadi',
    'Aundh',
    'Balewadi',
    'Bavdhan',
    'Sinhagad Road',
    'Kondhwa',
    'Undri',
    'Magarpatta',
  ],
  businessHours: 'Monday – Saturday, 9:00 AM – 7:00 PM',
};

export const whatsappMessage =
  "Hi Carpenter Pune, I'm interested in your carpentry and custom wooden furniture services. I'd like to discuss a project.";

export function getWhatsAppUrl(message?: string): string {
  const phone = siteConfig.whatsapp.replace(/[^0-9+]/g, '');
  const text = encodeURIComponent(message || whatsappMessage);
  return `https://wa.me/${phone.replace('+', '')}?text=${text}`;
}