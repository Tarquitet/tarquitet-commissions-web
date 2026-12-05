// src/data/payments.ts

export interface PaymentMethod {
  name: string;
  icon: string;
  url: string;
  isLocal: boolean;
  isWarning?: boolean;
  // --- DATOS DE COMISIÓN UNIFICADOS ---
  percentage: number;
  fixed: number;
}

export const paymentMethods: PaymentMethod[] = [
  {
    name: 'PayPal',
    icon: '/paypal.png',
    url: 'https://www.paypal.me/tarquitetofficial',
    isLocal: false,
    percentage: 0.0549, // 5.49%
    fixed: 0.3,
  },
  {
    name: 'Artistree',
    icon: '/artistree.svg',
    url: 'https://artistree.io/tarquitet',
    isLocal: false,
    percentage: 0.065, // Fee que Artistree cobra al cliente
    fixed: 0,
    isWarning: true,
  },
  {
    name: 'Nequi',
    icon: '/nequi.png',
    url: '#',
    isLocal: true,
    percentage: 0, // Sin comisión automática
    fixed: 0,
  },
  {
    name: 'Global66',
    icon: '/global66.jpg',
    url: '#',
    isLocal: false,
    percentage: 0,
    fixed: 0,
  },
];
