import { Metadata } from 'next';
import InfoPage from '@/components/InfoPage';

export const metadata: Metadata = {
  title: 'Cookie Policy | TechHat',
  description: "How this website uses cookies.",
};

export default function Page() {
  return <InfoPage title="Cookie Policy" intro="How this website uses cookies." sections={[["What we use", ["This website uses cookies and similar storage to keep your cart, remember preferences, keep you signed in, and understand how visitors use the site so we can improve it."]], ["Your choice", ["You can block or delete cookies in your browser settings. Some features, such as the cart and checkout, may not work correctly without cookies."]]]} />;
}
