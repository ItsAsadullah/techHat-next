import { Metadata } from 'next';
import InfoPage from '@/components/InfoPage';

export const metadata: Metadata = {
  title: 'FAQs | TechHat',
  description: "Answers to common questions.",
};

export default function Page() {
  return <InfoPage title="FAQs" intro="Answers to common questions." sections={[["How do I order?", ["Add products to the cart and check out on this website, or order through WhatsApp: 01815495086."]], ["What is the delivery charge?", ["Inside Dhaka ৳60, outside Dhaka ৳120, and free for orders of ৳2,000 or more."]], ["How do I pay?", ["Cash on delivery is available. For mobile banking options, message us on WhatsApp before ordering."]], ["How do I track my order?", ["Use the Track Order page with your order number."]], ["What if the product is defective?", ["See our Returns & Exchanges page, or WhatsApp us within 7 days of receiving the product."]]]} />;
}
