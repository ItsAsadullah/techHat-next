import { Metadata } from 'next';
import InfoPage from '@/components/InfoPage';

export const metadata: Metadata = {
  title: 'About Us | TechHat',
  description: "TechHat \u2014 electronics and gadgets, delivered across Bangladesh.",
};

export default function Page() {
  return <InfoPage title="About Us" intro="TechHat \u2014 electronics and gadgets, delivered across Bangladesh." sections={[["Who we are", ["TechHat (techhat.com.bd) is an electronics and gadget store based in Holidhani, Jhenaidah Sadar. We sell routers, ONUs, feature phones, audio products and mobile accessories, and deliver across Bangladesh by courier."]], ["Contact", ["Phone / WhatsApp: 01815495086", "Facebook: facebook.com/TechHatShop", "Address: Holidhani, Jhenaidah Sadar, Bangladesh"]]]} />;
}
