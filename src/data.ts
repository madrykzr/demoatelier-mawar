/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import { Product, LookbookItem } from './types';

export const products: Product[] = [
  {
    id: 'bawal-aura',
    name: 'Aura Premium Bawal Chiffon',
    price: 'RM 89.00',
    category: 'Tudung',
    description: 'Delicately soft, lightweight luxury chiffon bawal featuring high drape retention, subtle satin pearl hems, and absolute breathability. Designed for comfort in humid tropical climates.',
    frontImage: '/images/products/tudung-press-front.png',
    altImage: '/images/products/tudung-press-alt.png',
    details: [
      '100% Premium Matte Chiffon Silk',
      'Laser-cut finish with signature neat hand-stitched pearl borders',
      'Extremely lightweight, breathable and cool',
      'Measures 45" x 45" (Perfect Bidang 45 template)',
      'Hand wash recommended'
    ],
    slug: 'bawal-chiffon-aura'
  },
  {
    id: 'kurung-ratna',
    name: 'Ratna Baju Kurung Moden Set',
    price: 'RM 249.00',
    category: 'Baju Kurung',
    description: 'A modern tailored baju kurung with signature tulip sleeves and structured pleating. Crafted in cool premium cotton-linen blend perfect for the summer warmth of West & East Malaysia.',
    frontImage: '/images/products/ratna-kebaya-front.png',
    altImage: '/images/products/ratna-kebaya-alt.png',
    details: [
      'Soft Linen-Cotton fabric weave with high moisture-wicking properties',
      'Modern, loose silhouette with hidden back zip',
      'Tulip flared sleeves with custom embroidery lace lines',
      'Asymmetric side-pleat sarung skirt with elastic waistband'
    ],
    slug: 'kurung-moden-ratna'
  },
  {
    id: 'kebaya-melati',
    name: 'Melati Modern Kebaya Set',
    price: 'RM 289.00',
    category: 'Kebaya',
    description: 'Exquisite classic kebaya with artisanal lace details along the split collar and cuffs, paired with a matching heavy washed silk wrap sarung. Crafted in limited numbers.',
    frontImage: '/images/products/nona-kurung-front.png',
    altImage: '/images/products/nona-kurung-alt.png',
    details: [
      'Premium wild silk organza front fabric',
      'Intricate cotton-lace cutwork collar and scalloped bottom hem',
      'Concealed double-breasted mother of pearl pin closures',
      'Double-lined Habotai silk wrap skirt with side tie drape'
    ],
    slug: 'kebaya-modern-melati'
  },
  {
    id: 'satin-pleat',
    name: 'Mawar Micropress Pleated Shawl',
    price: 'RM 99.00',
    category: 'Tudung',
    description: 'Luxurious heavy satin silk with permanent micropress accordion pleats that cascade elegantly and retain body shape gracefully without ever needing an iron.',
    frontImage: '/images/products/classic-abaya-front.png',
    altImage: '/images/products/classic-abaya-alt.png',
    details: [
      '100% Matte Satin Pleated Chiffon',
      'Micropress pleated - 100% permanent accordion shape',
      'Anti-slip texture, no pins required for basic drapes',
      'Width: 70cm, Length: 180cm (expanded)',
      'Delicate hand wash only'
    ],
    slug: 'satin-pleated-shawl'
  },
  {
    id: 'kebarung-saroja',
    name: 'Saroja Silk Kebarung Set',
    price: 'RM 320.00',
    category: 'Raya Collection',
    description: 'Part of our Koleksi Raya - Set Sedondon. A graceful relaxed-fit hybrid kebarung in a raw silk blend, detailed with delicate lace panels and a concealed front placket.',
    frontImage: '/images/products/dewi-kebaya-front.png',
    altImage: '/images/products/dewi-kebaya-alt.png',
    details: [
      'Mid-weight premium raw silk-ramie blend',
      'Relaxed over-knee flare top with modern mandarin neckline',
      'Chantilly lace lining along the front split and sleeve edges',
      'High-waisted, floor-grazing wrap skirt (sarung) with double-facing overlap'
    ],
    slug: 'raya-saroja-kebarung'
  },
  {
    id: 'kurung-kempas',
    name: 'Kempas Sand-Washed Cotton Kurung',
    price: 'RM 199.00',
    category: 'Baju Kurung',
    description: 'Elegantly minimal, boxy cut top paired with a column-pleat skirt, crafted in soft-washed cotton-wool blend and shaded with organic local botanical extracts.',
    frontImage: '/images/products/organza-shawl-front.png',
    altImage: '/images/products/organza-shawl-alt.png',
    details: [
      'Dense but highly breathable cotton weave',
      'Relaxed crewneck with a thin keyhole closure back',
      'Box-pleated skirt detail that flows naturally on movement',
      'Handmade batch dyeing - minor tone variations are natural signature characteristics'
    ],
    slug: 'baju-kurung-kempas'
  },
  {
    id: 'tudung-organza',
    name: 'Sari Embun Organza Shawl',
    price: 'RM 129.00',
    category: 'Tudung',
    description: 'Woven with featherlight sheer organza silk that mirrors dew drops on morning hibiscus petals. Features a delicate natural luster that handles sunlight beautifully.',
    frontImage: '/images/products/amanah-shawl-front.png',
    altImage: '/images/products/amanah-shawl-alt.png',
    details: [
      '80% Fine Silk Organza, 20% Cotton blend',
      'Double silk face stitching',
      'Intricate micro hemline finishing',
      'Generous 2m length for luxurious custom style drapes'
    ],
    slug: 'raya-organza-shawl'
  },
  {
    id: 'kebaya-anggerik',
    name: 'Anggerik Scalloped Kebaya Set',
    price: 'RM 299.00',
    category: 'Kebaya',
    description: 'A masterpiece of classic tailoring. Features a highly refined scalloped lace neckline with elaborate floral embroidery, representing the beautiful wild orchids of the Banjaran Titiwangsa.',
    frontImage: '/images/products/kenanga-kaftan-front.png',
    altImage: '/images/products/kenanga-kaftan-alt.png',
    details: [
      'Hand-loomed cotton mesh body layer',
      'Intricate cotton lace trims on all open hem paths',
      'Comfortable under-layer camisole included',
      'Premium classic overlap batik-print sarung skirt'
    ],
    slug: 'kebaya-anggerik-scalloped'
  }
];

export const lookbookItems: LookbookItem[] = [
  {
    id: '01',
    image: '/images/lookbook/lookbook-01.png',
    quote: "Modesty is not about hiding, but revealing the quietest grace.",
    caption: "The elegant drape of premium silk organza moving with the wind.",
    parallaxOffset: -0.05
  },
  {
    id: '02',
    image: '/images/lookbook/lookbook-02.png',
    caption: "Delicate pleat details reflecting soft dawn light over the hills.",
    parallaxOffset: 0.08
  },
  {
    id: '03',
    image: '/images/lookbook/lookbook-03.png',
    quote: "Each piece is slowly crafted, respecting our local heritage and summer humidity.",
    caption: "Woven under the shade of Malaysian palms, focusing on breathable textiles.",
    parallaxOffset: -0.02
  }
];
