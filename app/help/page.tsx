import { Metadata } from 'next';
import InfoPage from '@/components/InfoPage';

export const metadata: Metadata = {
  title: 'Help Center | TechHat',
  description: "Order, delivery, return and warranty help.",
};

export default function Page() {
  return <InfoPage title="Help Center" intro="Order, delivery, return and warranty help." sections={[["Quick links", ["Track your order from the Track Order page. Delivery charges are on the Shipping Info page. Returns are explained on the Returns & Exchanges page, and warranty on the Warranty Policy page."]], ["Still need help?", ["Call or WhatsApp 01815495086, or message our Facebook page (facebook.com/TechHatShop)."]]]} />;
}
