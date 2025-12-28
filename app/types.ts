export type Bond = {
  id: string;
  securityName: {
    title: string;
    subtitle?: string;
  };
  isin: string;
  bondType: 'Corporate' | 'PSU' | 'Government' | 'Municipal' | string;
  coupon: number;
  investmentAmount: number; // in paise or rupees (we use whole rupees)
  quantity: number;
  interestFrequency: string;
  maturityDate: string; // ISO date
};
