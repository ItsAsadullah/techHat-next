import { Metadata } from 'next';
import InfoPage from '@/components/InfoPage';

export const metadata: Metadata = {
  title: 'Shipping Info | TechHat',
  description: "Delivery charges and order tracking.",
};

export default function Page() {
  return <InfoPage title="Shipping Info" intro="Delivery charges and order tracking." sections={[["Delivery charges", ["Inside Dhaka: ৳60. Outside Dhaka: ৳120.", "Orders of ৳2,000 or more get free delivery."]], ["Tracking", ["Use the Track Order page with your order number, or message us on WhatsApp (01815495086) for an update."]]]} />;
}
