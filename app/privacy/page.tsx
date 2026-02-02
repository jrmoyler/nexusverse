import { Navbar } from '@/components/navbar';
import { Footer } from '@/components/footer';

export default function PrivacyPage() {
  return (
    <div className="min-h-screen bg-gray-950">
      <Navbar />

      <main className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 py-12">
        <div className="bg-gray-900 rounded-2xl shadow-xl p-8 md:p-12">
          <h1 className="text-4xl font-bold mb-6 text-gray-100">Privacy Policy</h1>
          <p className="text-sm text-gray-500 mb-8">Last updated: January 2, 2026</p>

          <div className="space-y-6 text-gray-300">
            <section>
              <h2 className="text-2xl font-semibold text-gray-100 mb-3">1. Information We Collect</h2>
              <p>
                We collect information that you provide directly to us, including when you create an account,
                submit AI tool listings, or contact us. This may include your name, email address, and any
                other information you choose to provide.
              </p>
            </section>

            <section>
              <h2 className="text-2xl font-semibold text-gray-100 mb-3">2. How We Use Your Information</h2>
              <p>We use the information we collect to:</p>
              <ul className="list-disc list-inside mt-2 space-y-1 ml-4">
                <li>Provide, maintain, and improve our services</li>
                <li>Process your account registration and tool submissions</li>
                <li>Send you technical notices and support messages</li>
                <li>Respond to your comments and questions</li>
                <li>Monitor and analyze trends and usage</li>
              </ul>
            </section>

            <section>
              <h2 className="text-2xl font-semibold text-gray-100 mb-3">3. Information Sharing</h2>
              <p>
                We do not sell, trade, or rent your personal information to third parties. We may share
                your information only in the following circumstances:
              </p>
              <ul className="list-disc list-inside mt-2 space-y-1 ml-4">
                <li>With your consent</li>
                <li>To comply with legal obligations</li>
                <li>To protect our rights and prevent fraud</li>
              </ul>
            </section>

            <section>
              <h2 className="text-2xl font-semibold text-gray-100 mb-3">4. Data Security</h2>
              <p>
                We implement appropriate security measures to protect your personal information. However,
                no method of transmission over the internet is 100% secure, and we cannot guarantee
                absolute security.
              </p>
            </section>

            <section>
              <h2 className="text-2xl font-semibold text-gray-100 mb-3">5. Cookies</h2>
              <p>
                We use cookies and similar tracking technologies to track activity on our service and
                hold certain information. You can instruct your browser to refuse all cookies or to
                indicate when a cookie is being sent.
              </p>
            </section>

            <section>
              <h2 className="text-2xl font-semibold text-gray-100 mb-3">6. Your Rights</h2>
              <p>
                You have the right to access, update, or delete your personal information at any time.
                You can do this by logging into your account or contacting us directly.
              </p>
            </section>

            <section>
              <h2 className="text-2xl font-semibold text-gray-100 mb-3">7. Contact Us</h2>
              <p>
                If you have any questions about this Privacy Policy, please contact us at hello@nexusverse.ai
              </p>
            </section>
          </div>
        </div>
      </main>

      <Footer />
    </div>
  );
}