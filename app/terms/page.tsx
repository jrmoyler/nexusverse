import { Navbar } from '@/components/navbar';
import { Footer } from '@/components/footer';

export default function TermsPage() {
  return (
    <div className="min-h-screen bg-gray-950">
      <Navbar />

      <main className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 py-12">
        <div className="bg-gray-900 rounded-2xl shadow-xl p-8 md:p-12">
          <h1 className="text-4xl font-bold mb-6 text-gray-100">Terms of Service</h1>
          <p className="text-sm text-gray-500 mb-8">Last updated: January 2, 2026</p>

          <div className="space-y-6 text-gray-300">
            <section>
              <h2 className="text-2xl font-semibold text-gray-100 mb-3">1. Acceptance of Terms</h2>
              <p>
                By accessing and using NexusVerse, you agree to be bound by these Terms of Service and all
                applicable laws and regulations. If you do not agree with any of these terms, you are
                prohibited from using this site.
              </p>
            </section>

            <section>
              <h2 className="text-2xl font-semibold text-gray-100 mb-3">2. Use License</h2>
              <p>
                Permission is granted to temporarily access the materials on NexusVerse for personal,
                non-commercial use only. This is the grant of a license, not a transfer of title.
              </p>
            </section>

            <section>
              <h2 className="text-2xl font-semibold text-gray-100 mb-3">3. User Accounts</h2>
              <p>
                When you create an account with us, you must provide accurate and complete information.
                You are responsible for maintaining the confidentiality of your account and password.
              </p>
            </section>

            <section>
              <h2 className="text-2xl font-semibold text-gray-100 mb-3">4. Content Submissions</h2>
              <p>
                By submitting AI tool listings or other content to NexusVerse, you grant us a non-exclusive,
                worldwide, royalty-free license to use, reproduce, and display that content on our platform.
              </p>
            </section>

            <section>
              <h2 className="text-2xl font-semibold text-gray-100 mb-3">5. Disclaimer</h2>
              <p>
                The information and tools listed on NexusVerse are provided "as is." We make no warranties
                about the accuracy, reliability, or suitability of the information or tools listed.
              </p>
            </section>

            <section>
              <h2 className="text-2xl font-semibold text-gray-100 mb-3">6. Limitations</h2>
              <p>
                NexusVerse shall not be liable for any damages arising out of the use or inability to use
                the materials on our platform.
              </p>
            </section>

            <section>
              <h2 className="text-2xl font-semibold text-gray-100 mb-3">7. Contact</h2>
              <p>
                If you have any questions about these Terms, please contact us at hello@nexusverse.ai
              </p>
            </section>
          </div>
        </div>
      </main>

      <Footer />
    </div>
  );
}