export const BUSINESS = {
  name: 'Plumbing And Tiling Ghana',
  shortName: 'Plumbing & Tiling',
  tagline: 'Adenta, Accra',
  phone: '0249972809',
  phoneDisplay: '024 997 2809',
  // Ghana international format for WhatsApp links (assumes this number is on WhatsApp)
  whatsapp: '233249972809',
  area: 'Adenta',
  city: 'Adenta Municipality, Accra',
  address: 'New Site, Adenta Municipality',
  plusCode: 'PR6G+RCR',
  mapsUrl: 'https://www.google.com/maps/search/?api=1&query=PR6G%2BRCR+Adenta+Municipality',
  hours: 'Open today · closes 4:30 pm. Call or WhatsApp to confirm hours.',
  category: 'Tile contractor',
  rating: 5.0,
  ratingDisplay: '5.0',
  reviewCount: 70,
}

export const reviewTags = [
  { label: 'Timeliness', n: 4 },
  { label: 'Swift response', n: 2 },
  { label: 'Helpfulness', n: 2 },
  { label: 'Receipt given', n: 2 },
]

export const reviews = [
  { name: 'Gifty Asare', when: '3 months ago', text: 'This is my 3rd/4th time working with Bright Plumbing & Tiling Ghana, and I’m just as mind-blown as I was the first time. The professionalism, punctuality, guidance, transparency, and expertise are truly remarkable.' },
  { name: 'Dagmar Newman', when: '4 months ago', text: 'Highly Recommended! Five Stars! I cannot say enough good things about Bright Plumbing and Tiling.' },
  { name: 'Judith Asare', when: '11 months ago', text: 'I loved his sense of urgency, which seems to be lost among many service providers these days. I called him about a possible manhole leakage, and he was at my doorstep early the next morning. His advice saved me money.' },
]

export type Img = 'tilers' | 'patio' | 'terrace' | 'terracotta' | 'stairs' | 'floor' | 'basin' | 'vanity' | 'shower-a' | 'shower-b' | 'shower-glass' | 'mosaic' | 'rainshower'
export const img = (n: Img, w = 1100) => `/images/${n}.webp`
void img

export interface Slide {
  photo: string
  pos: string
  lines: string[]
  size: number
  left: number
  top: string
  lh: number
  thumb: string
  heading: string
  text: string
  logo?: boolean
}

export const slides: Slide[] = [
  {
    photo: '/images/tilers.webp',
    pos: 'center 55%',
    lines: ['TILED RIGHT.', 'PLUMBED RIGHT.'],
    size: 8.6,
    left: 2.6,
    top: 'calc(74px + 3.2vh)',
    lh: 0.9,
    thumb: '/images/tilers.webp',
    heading: 'Our Crew',
    text: 'Floors, terraces, bathrooms and plumbing, done by one crew in Adenta, Accra.',
  },
  {
    photo: '/images/floor.webp',
    pos: 'center 55%',
    lines: ['ON TIME.', 'EVERY TIME.'],
    size: 11.5,
    left: 2.6,
    top: 'calc(74px + 3.2vh)',
    lh: 0.9,
    thumb: '/images/floor.webp',
    heading: 'Floors',
    text: 'Interior floors laid level, with clean lines and a polished finish.',
  },
  {
    photo: '/images/patio.webp',
    pos: 'center 55%',
    lines: [],
    size: 13,
    left: 7,
    top: 'calc(74px + 5vh)',
    lh: 0.95,
    thumb: '/images/logo-thumb.webp',
    heading: 'Plumbing And Tiling Ghana',
    text: 'Tile contractor and plumbers in Adenta, Accra. Rated 5.0 on Google.',
    logo: true,
  },
]

export interface Service {
  id: string
  name: string
  tag: string
  short: string
  long: string
  photo: Img
  includes: string[]
}

export const services: Service[] = [
  {
    id: 'floors',
    name: 'Floor Tiling',
    tag: 'Tiling',
    short: 'Level, clean-lined floors, indoors and out.',
    long: 'Floors laid properly from the screed up. We set out the tiles, keep them level with a spirit level, and finish with even joints so the floor looks right and wears well.',
    photo: 'terracotta',
    includes: ['Site visit and measure', 'Surface preparation', 'Levelled tile laying', 'Even grout joints', 'Clean-up after the job'],
  },
  {
    id: 'terraces',
    name: 'Terraces & Mosaics',
    tag: 'Tiling',
    short: 'Medallion and mosaic patterns for terraces.',
    long: 'Pattern work takes patience. We lay medallion and mosaic tiles line by line across terraces and courtyards, so the pattern runs true from one wall to the next.',
    photo: 'terrace',
    includes: ['Pattern layout', 'Medallion and border tiles', 'Terrace and courtyard floors', 'Sealed joints', 'Site clean-up'],
  },
  {
    id: 'stairs',
    name: 'Staircase Tiling',
    tag: 'Tiling',
    short: 'Treads and risers cut and fitted tight.',
    long: 'Stairs are the hardest tiling in a house. Each tread and riser is measured, cut and set so the edges line up and the steps stay safe to walk on.',
    photo: 'stairs',
    includes: ['Tread and riser cutting', 'Matched edges', 'Firm bedding', 'Even step heights', 'Finished joints'],
  },
  {
    id: 'bathroom',
    name: 'Bathroom Fit-out',
    tag: 'Bathroom',
    short: 'Wall and floor tiles, vanity and basins fitted.',
    long: 'The full bathroom, finished together. Wall and floor tiling, vanity units, basins and taps, plumbed and fitted so everything works the day we hand it over.',
    photo: 'vanity',
    includes: ['Wall and floor tiling', 'Vanity and basin fitting', 'Tap and toilet fitting', 'Water heater connection', 'Leak check'],
  },
  {
    id: 'enclosures',
    name: 'Glass Shower Enclosures',
    tag: 'Shower',
    short: 'Framed and frameless glass, fitted to size.',
    long: 'Sliding, framed and frameless glass shower enclosures, measured to your bathroom and fitted square, with the tray, drain and seals sorted so the water stays where it should.',
    photo: 'shower-glass',
    includes: ['Measure and design', 'Framed or frameless glass', 'Door alignment', 'Seals and drain check', 'Final clean'],
  },
  {
    id: 'fittings',
    name: 'Rain Showers & Fittings',
    tag: 'Plumbing',
    short: 'Shower sets, mixers and fixtures installed.',
    long: 'Rain shower heads, hand showers and mixers installed on tiled walls, with the pipework behind them done right so the pressure is steady and nothing drips.',
    photo: 'rainshower',
    includes: ['Shower set installation', 'Mixer and valve fitting', 'Pipework behind the wall', 'Pressure test', 'Tidy finish'],
  },
  {
    id: 'plumbing',
    name: 'Plumbing & Leak Repair',
    tag: 'Plumbing',
    short: 'Leaks, taps, drains and water points fixed.',
    long: 'Call us about a leak, a blocked drain or a tap that will not stop running. We come out, find the cause and tell you honestly what the job needs, so you only pay for what is necessary.',
    photo: 'basin',
    includes: ['Leak finding', 'Taps and water points', 'Drains and manholes', 'Honest advice', 'Receipt for every job'],
  },
  {
    id: 'patios',
    name: 'Patios & Driveways',
    tag: 'Outdoor',
    short: 'Wood-look and large-format outdoor tiles.',
    long: 'Outdoor floors that handle sun and rain. Large-format and wood-look tiles bedded on a firm base for patios, driveways and compound floors.',
    photo: 'tilers',
    includes: ['Base preparation', 'Large-format tile laying', 'Wood-look and paving tiles', 'Falls for drainage', 'Site clean-up'],
  },
]

export const pillars = [
  { n: '01', title: 'Quick to respond', text: 'Clients mention how fast we answer. One called about a leak and had us at the door early the next morning.' },
  { n: '02', title: 'On time', text: 'Timeliness is the most praised thing in our Google reviews. We say when we will arrive, then we arrive.' },
  { n: '03', title: 'Honest advice', text: 'We tell you what a job really needs and give you a receipt. One client says our advice saved her money.' },
]

export const workVideos = [
  { id: 'floor', label: 'Finished floor', src: '/videos/work-floor.mp4', poster: '/videos/work-floor.jpg' },
  { id: 'stairs', label: 'Staircase tiling', src: '/videos/work-stairs.mp4', poster: '/videos/work-stairs.jpg' },
  { id: 'shower', label: 'Rain shower on tiled wall', src: '/videos/work-shower.mp4', poster: '/videos/work-shower.jpg' },
  { id: 'sink', label: 'Plumbing work', src: '/videos/work-sink.mp4', poster: '/videos/work-sink.jpg' },
]

export const timeSlots = ['08:00', '09:00', '10:00', '11:00', '12:00', '13:00', '14:00', '15:00']

export function waLink(msg: string) {
  return `https://wa.me/${BUSINESS.whatsapp}?text=${encodeURIComponent(msg)}`
}

export function fmtDate(d: Date | null) {
  return d ? d.toLocaleDateString('en-GB', { weekday: 'short', day: 'numeric', month: 'short' }) : ''
}

export interface Booking {
  service: string
  date: Date | null
  time: string
}

// ---- About page reel -------------------------------------------------------
// Drop .mp4 files into /public/videos and list them here (e.g. '/videos/cut1.mp4').
export const reelVideos: string[] = []

export interface VideoPost {
  platform: 'instagram' | 'tiktok'
  id: string
  url: string
  video?: string
  poster?: string
}
// Add Plumbing And Tiling Ghana’s own Instagram/TikTok posts here and the "Watch" section will appear.
export const videoPosts: VideoPost[] = []

export const reelPhotos: Img[] = ['mosaic', 'stairs', 'shower-glass']
