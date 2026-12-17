import Link from 'next/link';

export default function InfoPage({ title, intro, sections }: {
  title: string;
  intro: string;
  sections: { heading: string; body: string[] }[];
}) {
  return (
    <div className="min-h-screen bg-gray-50 dark:bg-gray-950 py-12 px-4 sm:px-6 lg:px-8">
      <div className="max-w-4xl mx-auto bg-white dark:bg-gray-900 rounded-3xl shadow-xl overflow-hidden border border-gray-100 dark:border-gray-800">
        <div className="bg-linear-to-r from-blue-600 to-indigo-700 px-8 py-12 text-center">
          <h1 className="text-3xl md:text-4xl font-extrabold text-white mb-2">{title}</h1>
          <p className="text-blue-100 font-medium">{intro}</p>
        </div>
        <div className="p-8 md:p-12">
          {sections.map((s) => (
            <section key={s.heading} className="mb-8">
              <h2 className="text-2xl font-bold text-gray-900 dark:text-white mb-3">{s.heading}</h2>
              {s.body.map((line, i) => (
                <p key={i} className="text-gray-600 dark:text-gray-300 leading-relaxed mb-2">{line}</p>
              ))}
            </section>
          ))}
          <div className="p-4 bg-blue-50 dark:bg-blue-900/20 rounded-xl border border-blue-100 dark:border-blue-800">
            <p className="text-sm text-blue-800 dark:text-blue-300">
              Need help? Call or WhatsApp us at{' '}
              <a href="https://wa.me/8801815495086" className="font-semibold hover:underline">01815495086</a>{' '}
              or message our{' '}
              <a href="https://www.facebook.com/TechHatShop" target="_blank" rel="noopener noreferrer" className="font-semibold hover:underline">Facebook page</a>.
              {' '}You can also <Link href="/track-order" className="font-semibold hover:underline">track your order</Link>.
            </p>
          </div>
        </div>
      </div>
    </div>
  );
}
