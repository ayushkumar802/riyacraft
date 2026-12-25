import type { Service } from '@/types';

export const services: Service[] = [
  {
    slug: 'custom-furniture-design',
    title: 'Custom Wooden Furniture & Carpentry',
    description:
      'Bespoke wooden furniture and custom carpentry made in Pune to fit your exact room dimensions and lifestyle.',
    longDescription:
      'Every home has unique corners and storage needs. Carpenter Pune crafts custom TV units, crockery cabinets, study tables, pooja mandirs, and wall panelling measured on-site and built with durable plywood, veneer, or solid wood.',
    icon: 'Armchair',
    features: [
      'TV units, crockery & bar cabinets',
      'Custom study & work-from-home desks',
      'Wooden pooja mandirs & wall panelling',
      'On-site measurement across Pune',
      'Clean finishing & hardware fitting',
    ],
  },
  {
    slug: 'residential-furniture-design',
    title: 'Bedroom, Wardrobe & Living Furniture',
    description:
      'Sliding and hinged wardrobes, beds, dressing units, and living room furniture for apartments and villas in Pune.',
    longDescription:
      'From compact 2BHK flats to spacious villas in Pune and Pimpri-Chinchwad, we design and build residential furniture that maximizes storage while keeping your rooms open, practical, and easy to maintain.',
    icon: 'Home',
    features: [
      'Sliding & hinged wooden wardrobes',
      'Hydraulic storage beds & side tables',
      'Living room sofas, consoles & coffee tables',
      'Dining tables & seating sets',
      'Balcony & foyer utility storage',
    ],
  },
  {
    slug: 'commercial-furniture-design',
    title: 'Office & Commercial Woodwork',
    description:
      'Workstations, reception desks, conference tables, and interior woodwork for offices, cafés, and retail spaces in Pune.',
    longDescription:
      'Commercial spaces need furniture that handles heavy daily use while representing your brand well. We build office workstations, storage walls, reception counters, café seating, and display fixtures tailored to your layout.',
    icon: 'Building2',
    features: [
      'Office desks & modular workstations',
      'Conference & meeting tables',
      'Reception counters & lobby panelling',
      'Restaurant, café & hotel woodwork',
      'Retail shelving & display units',
    ],
  },
  {
    slug: 'modular-furniture-design',
    title: 'Modular Kitchen & Loft Carpentry',
    description:
      'Waterproof BWR/marine plywood modular kitchens, tall pantry units, and loft storage built for Pune homes.',
    longDescription:
      'We build L-shaped, U-shaped, parallel, and island modular kitchens engineered for Indian cooking — using moisture-resistant plywood, soft-close channels, and clean laminate or acrylic finishes.',
    icon: 'LayoutGrid',
    features: [
      'L-shaped, U-shaped & parallel kitchens',
      'BWR / marine plywood carcass options',
      'Soft-close drawers & corner organizers',
      'Tall pantry & appliance cabinets',
      'Overhead loft & utility shutters',
    ],
  },
  {
    slug: 'bespoke-furniture-design',
    title: 'Solid Wood & Main Door Craftsmanship',
    description:
      'Handcrafted teak and solid wood main doors, dining tables, and heirloom pieces built for decades of use.',
    longDescription:
      'For statement pieces that stand the test of time, we work with seasoned teak, walnut, and hardwood — crafting paneled main entrance doors, dining tables, bookshelves, and accent furniture with precision joinery.',
    icon: 'Gem',
    features: [
      'Custom teak & hardwood main doors',
      'Solid wood dining & center tables',
      'Bespoke bookshelves & display cabinets',
      'Traditional joinery & edge detailing',
      'Melamine, PU & natural wood polish',
    ],
  },
  {
    slug: '3d-furniture-visualization',
    title: '3D Furniture & Layout Visualization',
    description:
      'Realistic 3D concepts so you can preview finishes, colors, and proportions before carpentry work begins.',
    longDescription:
      'Avoid guesswork before cutting materials. Our 3D visualization shows how your wardrobes, kitchen cabinets, or living room furniture will look inside your actual space with accurate dimensions and finishes.',
    icon: 'Box',
    features: [
      'Room-scale 3D furniture layouts',
      'Laminate, veneer & color previews',
      'Storage partition & drawer planning',
      'Multiple angle views before production',
      'Easy revisions prior to execution',
    ],
  },
  {
    slug: 'furniture-concept-development',
    title: 'On-Site Measurement & Material Guidance',
    description:
      'Site visits across Pune to take accurate measurements and recommend the right plywood, laminates, and hardware.',
    longDescription:
      'Good woodwork starts with the right base materials. We visit your home or office in Pune to assess space constraints, suggest suitable plywood grades and branded fittings, and prepare clear execution plans.',
    icon: 'Lightbulb',
    features: [
      'On-site measurement in Pune & PCMC',
      'Plywood, MDF & solid wood guidance',
      'Laminate, veneer & acrylic selection',
      'Branded hinge & channel planning',
      'Clear project timeline & cost estimate',
    ],
  },
  {
    slug: 'furniture-design-consultation',
    title: 'Woodwork Modification & Consultation',
    description:
      'Expert advice and skilled carpentry support for furniture upgrades, hardware replacement, and space planning.',
    longDescription:
      'Need to update existing wardrobes, replace worn hinges and drawer channels, or plan woodwork for a newly handed-over flat in Pune? We provide practical consultation and dependable carpentry execution.',
    icon: 'MessageSquare',
    features: [
      'New flat woodwork planning',
      'Wardrobe & kitchen shutter upgrades',
      'Soft-close hardware & channel fitting',
      'Refinishing & custom modifications',
      'Budget-aligned execution advice',
    ],
  },
];

export function getServiceBySlug(slug: string): Service | undefined {
  return services.find((s) => s.slug === slug);
}
