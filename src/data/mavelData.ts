export const MAVEL_LINKS = {
  whatsapp: 'https://wa.link/tleg5w',
  instagram:
    'https://www.instagram.com/mavelbarbearia?utm_source=ig_web_button_share_sheet&jplx=ZDNlZDc0MzIxNw==',
  googleMaps:
    'https://www.google.com/maps/place/Mavel+Barbearia+%7C+Barbe+Shopee+%7C+Corte+de+cabelo+%7C+Cortar+%7C+Cabeleireiro+%7C/@-3.7301897,-38.5777516,17z/data=!3m1!4b1!4m6!3m5!1s0x7c74bb4f04167e9:0x1d8f8e3464f58953!8m2!3d-3.7301951!4d-38.572886!16s%2Fg%2F11vbjnb1jb',
  googleMapsEmbed:
    'https://maps.google.com/maps?q=Mavel+Barbearia+@-3.7301951,-38.572886&ll=-3.7301951,-38.572886&z=17&hl=pt-BR&output=embed',
} as const;

export const MAVEL_IMAGES = {
  logo: 'https://i.postimg.cc/XYMp8sJV/752489282-17985857442037871-289318551941607000-n.jpg',
  about: 'https://i.postimg.cc/0N4GdLzC/Captura-de-Tela-(33).png',
} as const;

export interface ServiceItem {
  id: 'corte' | 'barba' | 'combo';
  number: string;
  title: string;
  price: string;
}

export const MAVEL_SERVICES: ServiceItem[] = [
  {
    id: 'corte',
    number: '01',
    title: 'CORTE DE CABELO',
    price: 'R$ 30,00',
  },
  {
    id: 'barba',
    number: '02',
    title: 'BARBA',
    price: 'R$ 30,00',
  },
  {
    id: 'combo',
    number: '03',
    title: 'CORTE + BARBA',
    price: 'R$ 50,00',
  },
];

export interface GalleryPhoto {
  id: string;
  src: string;
  alt: string;
}

export const WORK_GALLERY: GalleryPhoto[] = [
  {
    id: 'work-1',
    src: 'https://i.postimg.cc/QdbKdpXw/Whats-App-Image-2026-12-03-at-10-13-04-(1).jpg',
    alt: 'Corte de cabelo executado na Mavel Barbearia — estilo 1',
  },
  {
    id: 'work-2',
    src: 'https://i.postimg.cc/6p04pdWB/Whats-App-Image-2026-12-03-at-10-13-04-(2).jpg',
    alt: 'Corte de cabelo executado na Mavel Barbearia — estilo 2',
  },
  {
    id: 'work-3',
    src: 'https://i.postimg.cc/QdbKdp8D/Whats-App-Image-2026-12-03-at-10-13-05.jpg',
    alt: 'Corte de cabelo executado na Mavel Barbearia — estilo 3',
  },
  {
    id: 'work-4',
    src: 'https://i.postimg.cc/QdbKdp8h/Whats-App-Image-2026-12-03-at-10-13-04.jpg',
    alt: 'Corte de cabelo executado na Mavel Barbearia — estilo 4',
  },
  {
    id: 'work-5',
    src: 'https://i.postimg.cc/W3S5mD6B/Captura-de-Tela-(30).png',
    alt: 'Corte de cabelo executado na Mavel Barbearia — estilo 5',
  },
];

export const BEARD_GALLERY: GalleryPhoto[] = [
  {
    id: 'beard-1',
    src: 'https://i.postimg.cc/vBX071ty/Captura-de-Tela-(31).png',
    alt: 'Acabamento e alinhamento de barba na Mavel Barbearia — foto 1',
  },
  {
    id: 'beard-2',
    src: 'https://i.postimg.cc/pTnf0qj0/Captura-de-Tela-(34).png',
    alt: 'Acabamento e alinhamento de barba na Mavel Barbearia — foto 2',
  },
  {
    id: 'beard-3',
    src: 'https://i.postimg.cc/fL0cHBdg/Captura-de-Tela-(35).png',
    alt: 'Acabamento e alinhamento de barba na Mavel Barbearia — foto 3',
  },
];
