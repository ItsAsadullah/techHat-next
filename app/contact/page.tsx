import { Metadata } from 'next';
import InfoPage from '@/components/InfoPage';

export const metadata: Metadata = {
  title: 'Contact Us | TechHat',
  description: "We are happy to help with orders and product questions.",
};

export default function Page() {
  return <InfoPage title="Contact Us" intro="We are happy to help with orders and product questions." sections={[["Phone & WhatsApp", ["Call or WhatsApp: 01815495086"]], ["Facebook", ["Message us at facebook.com/TechHatShop"]], ["Address", ["Holidhani, Jhenaidah Sadar, Bangladesh"]]]} />;
}
