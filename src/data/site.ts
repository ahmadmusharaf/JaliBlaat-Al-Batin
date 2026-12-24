// src/data/site.ts
// ─── Single source of truth for all site-wide constants ─────────────────────
// Replace PHONE_NUMBER and WA_NUMBER with the real values when ready.

export const SITE = {
  name:         'جلي بلاط حفر الباطن',
  nameEn:       'JaliBlaat Al Batin',
  tagline:      'خدمات جلي وتلميع الرخام والأرضيات — حفر الباطن',
  taglineEn:    'Luxury Marble & Floor Restoration — Hafar Al-Batin',
  owner:        'أمير خان',
  ownerEn:      'Amir Khan',
  ownerDisplay: 'أمير خان (Amir Khan)',
  url:          'https://jaliblaathafar.com',
  phone:        '+966539811299',          // primary phone number
  phoneDisplay: '+966 53 981 1299',       // shown to users
  phoneAlt:     '+966508866324',          // alternate/offline phone number
  phoneAltDisplay: '+966 50 886 6324',
  email:        'jaly.balat.hafar@gmail.com',
  emailAlt:     'aamirwafa89@gmail.com',
  waNumber:     '966539811299',           // WhatsApp number (no +)
  harajUrl:     'https://haraj.com.sa/users/%D8%AC%D9%84%D9%8A%20%D8%A8%D9%84%D8%A7%D8%B7%20%D8%AD%D9%81%D8%B1%D8%A7%D9%84%D8%A8%D8%A7%D8%B7%D9%86/',
  harajHandle:  'جلي بلاط حفرالباطن',
  // Replace with your direct Google Business Profile "Ask for reviews" URL when ready:
  googleReviewUrl: 'https://www.google.com/maps/search/?api=1&query=Hafar+Al+Batin,+Saudi+Arabia',
  tiktokUrl:    'https://www.tiktok.com/@tilecleaningservices',
  tiktokHandle: '@tilecleaningservices',
  waMessageAr:  'السلام عليكم، أرغب في الاستفسار عن خدمة جلي الأرضيات في حفر الباطن',
  waMessageEn:  'Hello, I would like to inquire about tile polishing services in Hafar Al-Batin',
  hours:        'يومياً: 7:00 ص - 11:00 م',
  hoursEn:      'Daily: 7:00 AM – 11:00 PM',
  address: {
    street:   'طريق الملك فيصل',
    city:     'حفر الباطن',
    region:   'المنطقة الشرقية',
    zip:      '39921',
    country:  'SA',
    lat:      28.4342,
    lng:      45.9636,
  },
  districts: {
    ar: ['العزيزية','الخالدية','المحمدية','البلدية','أبو موسى الأشعري','الروضة','الربوة','الفيصلية','التلال','النزهة','الواحة','الريان'],
    en: ['Al-Aziziyah','Al-Khalidiyah','Al-Muhammadiyah','Al-Baladiyah','Abu Musa Al-Ashari','Al-Rawdah','Al-Rabwah','Al-Faisaliyah','Al-Tilal','Al-Naifiyah','Al-Wahat','Al-Rayyan'],
  },
};

export function waLink(lang: 'ar' | 'en' = 'ar') {
  const msg = lang === 'ar' ? SITE.waMessageAr : SITE.waMessageEn;
  return `https://wa.me/${SITE.waNumber}?text=${encodeURIComponent(msg)}`;
}

export function sitePath(path: string) {
  const base = import.meta.env.BASE_URL.replace(/\/$/, '');
  return `${base}/${path.replace(/^\/+/, '')}`;
}
