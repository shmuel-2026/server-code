/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import { Product } from './types';

export const INITIAL_PRODUCTS: Product[] = [
  {
    id: 'pr-1',
    name: 'מעיל צמר קשמיר מחויט',
    description: 'מעיל צמר קשמיר ארוך ויוקרתי בגזרת סלים-פיט מחויטת. בעל בטנה מלטפת, כפתורים כפולים קלאסיים וכיסי צד עמוקים. הפריט המושלם למראה ערב אלגנטי ומחמם.',
    price: 899,
    listPrice: 1199,
    category: 'אופנת נשים',
    image: 'https://images.unsplash.com/photo-1539571696357-5a69c17a67c6?auto=format&fit=crop&w=600&q=80',
    rating: 4.9,
    sizes: ['XS', 'S', 'M', 'L', 'XL'],
    colors: ['#2D3748', '#D69E2E', '#E2E8F0'],
    colorNames: ['פחם עמוק', 'חרדל חם', 'לבן פנינה'],
    inStock: true,
    featured: true,
    reviews: [
      {
        id: 'rev-1',
        author: 'מיכל כהן',
        rating: 5,
        comment: 'מעיל וואו! איכות הבד מדהימה ושומר על חום בצורה מעולה. הגזרה יושבת מדויק על הגוף.',
        date: '2026-05-15',
      },
      {
        id: 'rev-2',
        author: 'יעל לוי',
        rating: 4.8,
        comment: 'אלגנטי להפליא, צבע החרדל פשוט מהמם ומושך המון מחמאות!',
        date: '2026-05-20',
      }
    ]
  },
  {
    id: 'pr-2',
    name: 'שמלת פשתן קיצית קלילה',
    description: 'שמלת מידי עשויה מ-100% פשתן אורגני נושם. גזרה משוחררת עם חגורת קשירה להדגשת המותן, מחשוף וי וכתפיות דקות מתכווננות. נוחות מקסימלית לימי הקיץ החמים.',
    price: 349,
    category: 'אופנת נשים',
    image: 'https://images.unsplash.com/photo-1494790108377-be9c29b29330?auto=format&fit=crop&w=600&q=80',
    rating: 4.7,
    sizes: ['S', 'M', 'L'],
    colors: ['#EDF2F7', '#FEEBC8', '#2D3748'],
    colorNames: ['שיבולת שועל', 'שמנת', 'פחם'],
    inStock: true,
    featured: true,
    reviews: [
      {
        id: 'rev-3',
        author: 'שירה אברהם',
        rating: 5,
        comment: 'השמלה הכי נוחה שיש לי בארון. הבד קליל ולא שקוף מדי.',
        date: '2026-04-12',
      }
    ]
  },
  {
    id: 'pr-3',
    name: 'חולצת פשתן קלאסית לגבר',
    description: 'חולצת כפתורים קלילה לגבר בגזרת רגולר נוחה, עשויה מתערובת פשתן וכותנה איכותית. מתאימה ללבוש יומיומי חצי-רשמי או לבילוי ערב קולי.',
    price: 249,
    listPrice: 299,
    category: 'אופנת גברים',
    image: 'https://images.unsplash.com/photo-1596755094514-f87e34085b2c?auto=format&fit=crop&w=600&q=80',
    rating: 4.6,
    sizes: ['S', 'M', 'L', 'XL', 'XXL'],
    colors: ['#3182CE', '#E2E8F0', '#4A5568'],
    colorNames: ['תכלת שמיים', 'לבן בוהק', 'אפור קיץ'],
    inStock: true,
    featured: false,
    reviews: [
      {
        id: 'rev-4',
        author: 'דניאל מור',
        rating: 4.5,
        comment: 'אחלה חולצה, בד איכותי מאוד שמתכבס טוב.',
        date: '2026-05-01',
      }
    ]
  },
  {
    id: 'pr-4',
    name: 'בלייזר מודרני מובנה',
    description: 'ג׳קט בלייזר מהודר בטקסטורה עשירה, גזרה מחויטת הדוקה עם ריפוד קל בכתפיים למראה אסוף וגברי. מתאים מושלם עם מכנסי צ׳ינו או ג׳ינס פרימיום.',
    price: 529,
    category: 'אופנת גברים',
    image: 'https://images.unsplash.com/photo-1507679799987-c73779587ccf?auto=format&fit=crop&w=600&q=80',
    rating: 4.8,
    sizes: ['M', 'L', 'XL'],
    colors: ['#1A202C', '#2B6CB0'],
    colorNames: ['שחור אלגנט', 'כחול נייבי'],
    inStock: true,
    featured: true,
    reviews: [
      {
        id: 'rev-5',
        author: 'רועי גבאי',
        rating: 5,
        comment: 'בלייזר יפהפה, נראה יוקרתי מאוד ויושב פיקס.',
        date: '2026-05-18',
      }
    ]
  },
  {
    id: 'pr-5',
    name: 'שרשרת עין הזהר 24 קראט',
    description: 'שרשרת פרימיום מעוצבת בעבודת יד, מצופה זהב 24 קראט עמיד. במרכזה תליון אבן שוהם כחולה סלקטיבית השומרת על מראה ייחודי ומסתורי.',
    price: 420,
    listPrice: 480,
    category: 'אביזרי אופנה',
    image: 'https://images.unsplash.com/photo-1599643478518-a784e5dc4c8f?auto=format&fit=crop&w=600&q=80',
    rating: 4.9,
    sizes: ['One Size'],
    colors: ['#ECC94B'],
    colorNames: ['זהב אמיתי'],
    inStock: true,
    featured: true,
    reviews: [
      {
        id: 'rev-6',
        author: 'מאיה אלון',
        rating: 5,
        comment: 'השרשרת הכי יפה שקניתי! הציפוי מחזיק מעמד מעולה והאבן נוצצת בטירוף.',
        date: '2026-05-24',
      }
    ]
  },
  {
    id: 'pr-6',
    name: 'תיק כתף עור נאפה',
    description: 'תיק כתף יוקרתי עשוי עור נאפה דק וגמיש שנבחר בקפידה. מכיל תא מרכזי מרווח, תא פנימי עם רוכסן, וסגר מגנטי מוזהב מעוצב.',
    price: 680,
    category: 'אביזרי אופנה',
    image: 'https://images.unsplash.com/photo-1584917865442-de89df76afd3?auto=format&fit=crop&w=600&q=80',
    rating: 4.9,
    sizes: ['One Size'],
    colors: ['#7B341E', '#1A202C'],
    colorNames: ['חום קוניאק', 'שחור מט'],
    inStock: true,
    featured: false,
    reviews: [
      {
        id: 'rev-7',
        author: 'רונית פרץ',
        rating: 5,
        comment: 'רואים שזה עור דק ואיכותי. הגימור מושלם והגודל בדיוק נכון ליומיום.',
        date: '2026-05-10',
      }
    ]
  },
  {
    id: 'pr-7',
    name: 'אגרטל קרמיקה סקנדינבי',
    description: 'אגרטל קרמיקה בעבודת יד בעיצוב אבסטרקטי אמנותי בגזרת גלים אורגנית. פריט פיסולי ייחודי המשדרג כל פינה בבית, מושלם לפרחים יבשים או כפיס דקורטיבי עומד.',
    price: 189,
    category: 'עיצוב הבית',
    image: 'https://images.unsplash.com/photo-1578500494198-246f612d3b3d?auto=format&fit=crop&w=600&q=80',
    rating: 4.5,
    sizes: ['סטנדרט'],
    colors: ['#EDF2F7', '#E2E8F0'],
    colorNames: ['שמנת מט', 'אפור בטון'],
    inStock: true,
    featured: false,
    reviews: [
      {
        id: 'rev-8',
        author: 'עדי ישראלי',
        rating: 4,
        comment: 'מהמם ומיוחד מאוד, בדיוק כמו בתמונה. רק שימו לב שזה מתאים בעיקר לפרחים יבשים.',
        date: '2026-04-29',
      }
    ]
  },
  {
    id: 'pr-8',
    name: 'נר סויה ריחני אמביינט',
    description: 'נר פרימיום צמחי עשוי 100% שעוות סויה אורגנית בכלי זכוכית יוקרתי בגוון כהה. בניחוח אלגנטי של עץ אלגום, ענבר ווניל מלטף, שמעניק עד 50 שעות בערה נינוחה.',
    price: 95,
    category: 'עיצוב הבית',
    image: 'https://images.unsplash.com/photo-1603006905003-be475563bc59?auto=format&fit=crop&w=600&q=80',
    rating: 4.8,
    sizes: ['250g'],
    colors: ['#CBD5E0'],
    colorNames: ['זכוכית ענבר'],
    inStock: true,
    featured: false,
    reviews: [
      {
        id: 'rev-9',
        author: 'אסתר שלום',
        rating: 5,
        comment: 'ריח אלוהי! ממלא את כל הסלון בניחוח נעים ויוקרתי ביותר.',
        date: '2026-05-11',
      }
    ]
  }
];
