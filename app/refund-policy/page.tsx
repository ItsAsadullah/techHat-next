import { Metadata } from 'next';
import InfoPage from '@/components/InfoPage';

export const metadata: Metadata = {
  title: 'Refund Policy | TechHat',
  description: "How refunds work at TechHat.",
};

export default function Page() {
  return <InfoPage title="Refund Policy" intro="How refunds work at TechHat." sections={[["When a refund applies", ["A refund applies when a return is approved under our Returns policy and a replacement is not available, or when an order cannot be fulfilled."]], ["How you receive it", ["After the returned product reaches us and is verified, we will contact you and send the refund through a method agreed with you (for example bKash/Nagad or bank). Message us on WhatsApp (01815495086) for the status of your refund."]]]} />;
}
