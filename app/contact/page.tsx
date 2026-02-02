import { Navbar } from '@/components/navbar';
import { Footer } from '@/components/footer';
import { Mail, MessageSquare, Send } from 'lucide-react';

export default function ContactPage() {
  return (
    <div className="min-h-screen bg-gray-950">
      <Navbar />

      <main className="max-w-3xl mx-auto px-4 sm:px-6 lg:px-8 py-12">
        <div className="bg-gray-900 rounded-2xl shadow-xl p-8 md:p-12">
          <div className="text-center mb-8">
            <div className="inline-flex items-center justify-center w-16 h-16 bg-gradient-to-br from-blue-400 to-purple-400 rounded-xl mb-4">
              <Mail className="w-8 h-8 text-white" />
            </div>
            <h1 className="text-4xl font-bold mb-3 text-gray-100">Get in Touch</h1>
            <p className="text-gray-400">
              Have questions or feedback? We'd love to hear from you.
            </p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 gap-6 mb-8">
            <div className="p-6 bg-blue-900/30 rounded-xl">
              <MessageSquare className="w-6 h-6 text-blue-600 mb-3" />
              <h3 className="font-semibold text-gray-100 mb-2">General Inquiries</h3>
              <p className="text-sm text-gray-400 mb-2">
                For general questions about NexusVerse
              </p>
              <a href="mailto:hello@nexusverse.ai" className="text-blue-600 hover:underline text-sm">
                hello@nexusverse.ai
              </a>
            </div>

            <div className="p-6 bg-purple-900/30 rounded-xl">
              <Send className="w-6 h-6 text-purple-600 mb-3" />
              <h3 className="font-semibold text-gray-100 mb-2">Partnerships</h3>
              <p className="text-sm text-gray-400 mb-2">
                Interested in partnering with us?
              </p>
              <a href="mailto:partners@nexusverse.ai" className="text-purple-600 hover:underline text-sm">
                partners@nexusverse.ai
              </a>
            </div>
          </div>

          <div className="bg-gradient-to-br from-blue-50 to-purple-50 rounded-xl p-6">
            <h3 className="font-semibold text-gray-100 mb-2">Submit Your Tool</h3>
            <p className="text-gray-400 mb-4">
              Have an AI tool you'd like to feature on NexusVerse? Head over to our submission page
              to share it with our community.
            </p>
            <a
              href="/submit"
              className="inline-flex items-center gap-2 px-4 py-2 bg-gradient-to-r from-blue-400 to-purple-400 text-white rounded-lg hover:shadow-lg transition-shadow"
            >
              Submit a Tool
            </a>
          </div>
        </div>
      </main>

      <Footer />
    </div>
  );
}