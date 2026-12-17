import { Metadata } from 'next';
import InfoPage from '@/components/InfoPage';

export const metadata: Metadata = {
  title: 'Returns & Exchanges | TechHat',
  description: "If something is wrong with your product, tell us quickly.",
};

export default function Page() {
  return <InfoPage title="Returns & Exchanges" intro="If something is wrong with your product, tell us quickly." sections={[["Defective or wrong product", ["If a product is defective or different from what you ordered, contact us on WhatsApp (01815495086) within 7 days of receiving it, with a photo or video of the problem.", "Please keep the product unused and in its original packaging. After we verify the issue, we will arrange a replacement, or a refund if a replacement is not available."]], ["Change of mind", ["Returns for change of mind are not accepted. Please check the product details carefully before ordering, and ask us on WhatsApp if you are unsure."]]]} />;
}
