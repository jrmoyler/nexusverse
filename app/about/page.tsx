import { Navbar } from '@/components/navbar';
import { Footer } from '@/components/footer';
import { Target, Users, Award } from 'lucide-react';

export default function AboutPage() {
  return (
    <div className="min-h-screen bg-gray-950">
      <Navbar />

      <main className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 py-12">
        <div className="bg-gray-900 rounded-2xl shadow-xl p-8 md:p-12">
          <h1 className="text-4xl font-bold mb-6 bg-gradient-to-r from-blue-400 to-purple-400 bg-clip-text text-transparent">
            About NexusVerse
          </h1>

          <div className="space-y-6 text-gray-300">
            <p className="text-lg">
              NexusVerse is your comprehensive directory for discovering the best AI tools across the internet.
              We curate and showcase innovative artificial intelligence solutions that empower businesses,
              creators, and individuals to work smarter and faster.
            </p>

            <div className="grid grid-cols-1 md:grid-cols-3 gap-6 my-8">
              <div className="p-6 bg-blue-900/30 rounded-xl">
                <Target className="w-8 h-8 text-blue-600 mb-3" />
                <h3 className="font-semibold text-gray-100 mb-2">Our Mission</h3>
                <p className="text-sm text-gray-400">
                  To make AI accessible by connecting people with the right tools for their needs
                </p>
              </div>

              <div className="p-6 bg-purple-900/30 rounded-xl">
                <Users className="w-8 h-8 text-purple-600 mb-3" />
                <h3 className="font-semibold text-gray-100 mb-2">Community</h3>
                <p className="text-sm text-gray-400">
                  Built by AI enthusiasts for a global community of innovators and creators
                </p>
              </div>

              <div className="p-6 bg-green-900/30 rounded-xl">
                <Award className="w-8 h-8 text-green-600 mb-3" />
                <h3 className="font-semibold text-gray-100 mb-2">Quality First</h3>
                <p className="text-sm text-gray-400">
                  Every tool is carefully reviewed to ensure it delivers real value
                </p>
              </div>
            </div>

            <p>
              Our directory features 150+ carefully selected AI tools across 25+ categories, from productivity
              and marketing to development and design. Whether you're looking for chatbots, content creation
              tools, or analytics platforms, NexusVerse is your starting point.
            </p>

            <p>
              We believe in the transformative power of AI and are committed to helping everyone find the
              perfect tools to enhance their workflow, boost creativity, and achieve their goals.
            </p>
          </div>
        </div>
      </main>

      <Footer />
    </div>
  );
}