import { Metadata } from 'next';
import InfoPage from '@/components/InfoPage';

export const metadata: Metadata = {
  title: 'Warranty Policy | TechHat',
  description: "Warranty depends on the product and brand.",
};

export default function Page() {
  return <InfoPage title="Warranty Policy" intro="Warranty depends on the product and brand." sections={[["Coverage", ["Warranty period and type are mentioned on each product page where applicable. If a product page does not mention warranty, ask us on WhatsApp (01815495086) before ordering."]], ["Claiming warranty", ["Contact us on WhatsApp with your order number and a description/video of the problem. Physical damage, water damage and unauthorized repair are not covered by warranty."]]]} />;
}
