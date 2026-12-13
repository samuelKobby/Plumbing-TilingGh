import { FaFacebook, FaInstagram, FaTiktok, FaWhatsapp, FaYandex } from 'react-icons/fa6'
import type { CSSProperties } from 'react'

export const BRAND = {
  instagram: '#E4405F',
  facebook: '#1877F2',
  whatsapp: '#25D366',
  tiktok: '#ffffff',
  yandex: '#FC3F1D',
}

type P = { size?: number; color?: boolean; style?: CSSProperties }
const mk = (Icon: typeof FaInstagram, c: string) =>
  function BrandIcon({ size = 18, color = true, style }: P) {
    return <Icon size={size} style={{ color: color ? c : 'currentColor', flexShrink: 0, ...style }} />
  }

export const InstagramIcon = mk(FaInstagram, BRAND.instagram)
export const FacebookIcon = mk(FaFacebook, BRAND.facebook)
export const WhatsAppIcon = mk(FaWhatsapp, BRAND.whatsapp)
export const TikTokIcon = mk(FaTiktok, BRAND.tiktok)
export const YandexIcon = mk(FaYandex, BRAND.yandex)
