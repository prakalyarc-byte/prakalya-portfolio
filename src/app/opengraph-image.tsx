import { ImageResponse } from 'next/og';
import { SocialArt } from '@/components/social-art';
export const alt = 'Prakalya K R — engineering intelligent, secure systems. The Digital Mind.';
export const size = { width: 1200, height: 630 };
export const contentType = 'image/png';
export default function OpenGraph() {
  return new ImageResponse(<SocialArt />, size);
}
