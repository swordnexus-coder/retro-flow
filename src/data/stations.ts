import { RadioStation } from '../types/radio';

export const stations: RadioStation[] = [
  { id: 1, name: 'Saudade FM', genre: 'MPB/Flashback', url: 'https://playerservices.streamtheworld.com/api/livestream-redirect/SAUDADE_FMAAC.aac', frequency: '99.7', protocol: 'HTTPS' },
  { id: 2, name: 'So Kakarecos Light', genre: 'Romantica/Slow', url: 'http://sokakarecos.ddns.net:9020/light64', frequency: '98.5', protocol: 'HTTP' },
  { id: 3, name: 'Smooth Jazz East', genre: 'Smooth Jazz', url: 'https://ais-sa5.cdnstream1.com/b22139_128mp3', frequency: '101.5', protocol: 'HTTPS' },
  // Replaced Live365 (CORS Blocked) with Radio Paradise Rock (CORS Safe)
  { id: 4, name: 'Radio Paradise Rock', genre: 'Classic/Modern Rock', url: 'https://stream.radioparadise.com/rock-128', frequency: '96.3', protocol: 'HTTPS' },
  { id: 5, name: 'Radio Paradise', genre: 'Mellow Mix', url: 'https://stream.radioparadise.com/mellow-128', frequency: '95.5', protocol: 'HTTPS' },
  { id: 6, name: '181.fm The Point', genre: '90s/00s Rock', url: 'http://relay.181.fm:8010/', frequency: '106.9', protocol: 'HTTP' },
];
