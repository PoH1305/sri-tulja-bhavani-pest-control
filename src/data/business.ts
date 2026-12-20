export type Lang = 'en' | 'te'

export const BUSINESS_INFO = {
  name: 'Sri Tulja Bhavani',
  nameTe: 'శ్రీ తుల్జా భవానీ',
  fullName: 'Sri Tulja Bhavani Pest Control Management Services',
  fullNameTe: 'శ్రీ తుల్జా భవానీ పెస్ట్ కంట్రోల్ మేనేజ్‌మెంట్ సర్వీసెస్',
  tagline: 'Pest Control Management Services',
  phonePrimary: '+91 99894 26425',
  phonePrimaryDigits: '919989426425',
  phonePrimaryHref: 'tel:+919989426425',
  phoneSecondary: '+91 83095 36440',
  phoneSecondaryHref: 'tel:+918309536440',
  email: 'makalamahipal@gmail.com',
  addressLine1: 'H.No. 8-117, Jayaram Nagar Colony,',
  addressLine2: 'Opp. Yellamma Temple, Quthbullapur,',
  cityLine: 'Hyderabad – 500 055, Telangana',
  mapsUrl:
    'https://www.google.com/maps/search/?api=1&query=Jayaram+Nagar+Colony+Opp+Yellamma+Temple+Quthbullapur+Hyderabad+500055',
  mapsEmbedUrl:
    'https://maps.google.com/maps?q=Jayaram%20Nagar%20Colony%20Yellamma%20Temple%20Quthbullapur%20Hyderabad%20500055&t=&z=15&ie=UTF8&iwloc=&output=embed',
  whatsappBase: 'https://wa.me/919989426425',
}

export function buildWhatsAppUrl(message?: string) {
  const defaultMsg =
    'Hello Sri Tulja Bhavani Pest Control, I would like to schedule an inspection.'
  return `${BUSINESS_INFO.whatsappBase}?text=${encodeURIComponent(message ?? defaultMsg)}`
}

export function formatINR(amount: number) {
  return `₹${amount.toLocaleString('en-IN')}`
}

export const TIME_SLOTS = [
  '8:30 AM – 10:30 AM',
  '10:30 AM – 12:30 PM',
  '2:00 PM – 4:00 PM',
  '4:00 PM – 6:00 PM',
]

export function getUpcomingDates(count = 4, lang: Lang = 'en') {
  const days: { value: string; weekday: string; label: string }[] = []
  const now = new Date()
  for (let i = 0; i < count; i++) {
    const d = new Date(now)
    d.setDate(now.getDate() + i)
    const value = d.toISOString().split('T')[0]
    const weekday =
      i === 0
        ? lang === 'te'
          ? 'ఈరోజు'
          : 'Today'
        : i === 1
        ? lang === 'te'
          ? 'రేపు'
          : 'Tomorrow'
        : d.toLocaleDateString(lang === 'te' ? 'te-IN' : 'en-IN', { weekday: 'short' })
    const label = d.toLocaleDateString('en-IN', { month: 'short', day: 'numeric' })
    days.push({ value, weekday, label })
  }
  return days
}

export interface ServiceItem {
  index: string
  name: string
  nameTe: string
  detail: string
  detailTe: string
  price: number | null
  unit: string
  unitTe: string
}

export const SERVICES: ServiceItem[] = [
  {
    index: '01',
    name: 'Cockroaches, Ants & General Pests',
    nameTe: 'బొద్దింకలు, చీమలు & సాధారణ పురుగులు',
    detail:
      'Gel and residual treatment covering kitchen cabinets, sink areas, bathroom drains, skirting boards, and common entry points in flats and houses.',
    detailTe:
      'వంటగది క్యాబినెట్లు, సింక్ ప్రదేశాలు, బాత్రూమ్ డ్రెయిన్లు మరియు గోడ అంచుల వద్ద జెల్ మరియు రెసిడ్యువల్ ట్రీట్‌మెంట్.',
    price: 999,
    unit: 'one-time',
    unitTe: 'ఒకసారి సర్వీస్',
  },
  {
    index: '02',
    name: 'Subterranean Termite Control',
    nameTe: 'చెదలు (టర్మైట్) నివారణ',
    detail:
      'Pre- and post-construction termite treatment for door frames, wooden wardrobes, floor edges, and foundations. Warranty terms provided after inspection.',
    detailTe:
      'తలుపు ఫ్రేమ్‌లు, చెక్క అల్మారాలు, ఫ్లోర్ అంచులు మరియు ఫౌండేషన్ల కోసం నిర్మాణానికి ముందు మరియు తర్వాత చెదలు నియంత్రణ.',
    price: 2999,
    unit: 'one-time',
    unitTe: 'ఒకసారి సర్వీస్',
  },
  {
    index: '03',
    name: 'Rodent Control & Entry Sealing',
    nameTe: 'ఎలుకల నియంత్రణ & గ్యాప్ సీలింగ్',
    detail:
      'Inspection of utility ducts, AC pipe openings, false ceilings, and storerooms, followed by baiting/trapping and sealing of accessible gaps.',
    detailTe:
      'యూటిలిటీ డక్టులు, AC పైపు రంధ్రాలు, ఫాల్స్ సీలింగ్ తనిఖీ చేసి ఎలుకల నివారణ మరియు ప్రవేశ మార్గాల సీలింగ్.',
    price: 1499,
    unit: 'one-time',
    unitTe: 'ఒకసారి సర్వీస్',
  },
  {
    index: '04',
    name: 'Mosquito & Tick Control',
    nameTe: 'దోమలు & పేలు (టిక్స్) నియంత్రణ',
    detail:
      'Targeted spray and larvicide treatment for balconies, compound walls, drains, and garden foliage around independent homes and apartments.',
    detailTe:
      'బాల్కనీలు, కాంపౌండ్ గోడలు, డ్రెయిన్లు మరియు గార్డెన్ మొక్కల వద్ద దోమల నియంత్రణ స్ప్రే.',
    price: 1199,
    unit: 'one-time',
    unitTe: 'ఒకసారి సర్వీస్',
  },
  {
    index: '05',
    name: 'Commercial & Office Pest Management',
    nameTe: 'కమర్షియల్ & ఆఫీస్ పెస్ట్ కంట్రోల్',
    detail:
      'Scheduled pest control contracts for offices, shops, clinics, restaurants, and warehouses with proper GST invoicing and service records.',
    detailTe:
      'ఆఫీసులు, షాపులు, క్లినిక్‌లు, రెస్టారెంట్లు మరియు గోడౌన్ల కోసం GST బిల్లింగ్‌తో షెడ్యూల్డ్ సర్వీసులు.',
    price: null,
    unit: 'after inspection',
    unitTe: 'తనిఖీ తర్వాత',
  },
]

export const FAQ_ITEMS = [
  {
    id: 'faq-1',
    q: 'What preparation is needed before service?',
    qTe: 'సర్వీస్‌కు ముందు ఎలాంటి జాగ్రత్తలు తీసుకోవాలి?',
    a: 'Preparation depends on the pest and the product used. For gel treatments, minimal clearing is usually needed; for spray treatments, covering food items and allowing proper ventilation may be required. Our team explains exact steps before starting.',
    aTe: 'వాడే మందు మరియు పురుగు రకాన్ని బట్టి తయారీ మారుతుంది. మా బృందం పని ప్రారంభించే ముందు అవసరమైన సూచనలను స్పష్టంగా తెలియజేస్తుంది.',
  },
  {
    id: 'faq-2',
    q: 'How is the final price calculated?',
    qTe: 'తుది ధర ఎలా నిర్ణయిస్తారు?',
    a: 'Prices shown on this page are starting one-time rates for standard residential spaces. Final pricing depends on property area (sq ft), pest severity, and any optional follow-up visits requested. The exact amount is confirmed before work begins.',
    aTe: 'ఇక్కడ చూపిన ధరలు సాధారణ ఇళ్లకు ప్రారంభ ధరలు. స్థలం విస్తీర్ణం మరియు సమస్య తీవ్రతను బట్టి తుది ధర పని ముందుగా తెలియజేస్తాము.',
  },
  {
    id: 'faq-3',
    q: 'Do you handle commercial spaces and GST invoices?',
    qTe: 'ఆఫీసులు / షాపులకు GST బిల్ ఇస్తారా?',
    a: 'Yes. We service offices, shops, clinics, restaurants, apartments, and godowns across Hyderabad and can provide GST billing and service records as required.',
    aTe: 'అవును. హైదరాబాద్ వ్యాప్తంగా ఆఫీసులు, షాపులు, క్లినిక్‌లు మరియు అపార్ట్‌మెంట్లకు సేవలు అందిస్తాము, అవసరమైతే GST బిల్ కూడా ఇస్తాము.',
  },
  {
    id: 'faq-4',
    q: 'Which areas near Quthbullapur do you cover?',
    qTe: 'కుత్బుల్లాపూర్ చుట్టుపక్కల ఏ ప్రాంతాల్లో సేవలు అందిస్తారు?',
    a: 'Our base is in Jayaram Nagar Colony, Opp. Yellamma Temple, Quthbullapur (PIN 500 055). We cover Jeedimetla, Kompally, Suchitra, Alwal, Balanagar, Chintal, Kukatpally, Miyapur, Secunderabad, Jubilee Hills, Banjara Hills, and Gachibowli.',
    aTe: 'మా కార్యాలయం జయరామ్ నగర్ కాలనీ, ఎల్లమ్మ గుడి ఎదురుగా, కుత్బుల్లాపూర్ (500 055) వద్ద ఉంది. జీడిమెట్ల, కొంపల్లి, సుచిత్ర, ఆల్వాల్, బాలానగర్, కూకట్‌పల్లి, మియాపూర్, సికింద్రాబాద్ మరియు హైదరాబాద్ పరిసర ప్రాంతాలకు సేవలు అందిస్తాము.',
  },
]

export const LOCALITIES = [
  'Quthbullapur',
  'Jayaram Nagar Colony',
  'Jeedimetla',
  'Kompally',
  'Suchitra',
  'Alwal',
  'Balanagar',
  'Chintal',
  'Kukatpally',
  'Miyapur',
  'Bowenpally',
  'Secunderabad',
  'Begumpet',
  'Jubilee Hills',
  'Banjara Hills',
  'Gachibowli',
]
