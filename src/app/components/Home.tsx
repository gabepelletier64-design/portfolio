import { Link } from "react-router";
import { ArrowRight, Code, Palette, Rocket } from "lucide-react";
import { Button } from "./ui/button";
import { ImageWithFallback } from "./figma/ImageWithFallback";

export function Home() {
  return (
    <div>
      {/* Hero Section */}
      <section className="relative bg-gradient-to-br from-sky-50 via-white to-purple-50 py-20 md:py-32">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="max-w-3xl mx-auto text-center">
            <h1 className="text-4xl md:text-5xl lg:text-6xl font-bold text-gray-900 mb-6">
              Building Digital Experiences That Matter
            </h1>
            <p className="text-lg text-gray-600 mb-8">
              Full-stack web developer crafting beautiful, functional, and user-centric websites
              that help businesses grow and succeed online.
            </p>
            <div className="flex flex-wrap gap-4 justify-center">
              <Link to="/contact">
                <Button size="lg" className="bg-sky-400 hover:bg-sky-500">
                  Get In Touch
                  <ArrowRight className="ml-2" size={20} />
                </Button>
              </Link>
              <Link to="/contact">
                <Button size="lg" variant="outline">
                  Contact Me
                </Button>
              </Link>
            </div>
          </div>
        </div>
      </section>

      {/* Features Section */}
      <section className="py-20 bg-white">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center mb-16">
            <h2 className="text-3xl md:text-4xl font-bold text-gray-900 mb-4">
              What I Bring to the Table
            </h2>
            <p className="text-lg text-gray-600 max-w-2xl mx-auto">
              A comprehensive skill set dedicated to delivering exceptional web solutions
            </p>
          </div>

          <div className="grid md:grid-cols-3 gap-8">
            <div className="p-8 rounded-xl border border-gray-200 hover:border-sky-300 hover:shadow-lg transition-all">
              <div className="w-14 h-14 bg-sky-100 rounded-lg flex items-center justify-center mb-6">
                <Code className="text-sky-400" size={28} />
              </div>
              <h3 className="text-xl font-semibold text-gray-900 mb-3">Clean Code</h3>
              <p className="text-gray-600">
                Writing maintainable, scalable, and efficient code following industry best practices
                and modern standards.
              </p>
            </div>

            <div className="p-8 rounded-xl border border-gray-200 hover:border-purple-300 hover:shadow-lg transition-all">
              <div className="w-14 h-14 bg-purple-100 rounded-lg flex items-center justify-center mb-6">
                <Palette className="text-purple-600" size={28} />
              </div>
              <h3 className="text-xl font-semibold text-gray-900 mb-3">Beautiful Design</h3>
              <p className="text-gray-600">
                Creating visually stunning interfaces with attention to detail, typography, and user
                experience.
              </p>
            </div>

            <div className="p-8 rounded-xl border border-gray-200 hover:border-pink-300 hover:shadow-lg transition-all">
              <div className="w-14 h-14 bg-pink-100 rounded-lg flex items-center justify-center mb-6">
                <Rocket className="text-pink-600" size={28} />
              </div>
              <h3 className="text-xl font-semibold text-gray-900 mb-3">Fast Performance</h3>
              <p className="text-gray-600">
                Optimizing every aspect for lightning-fast load times and smooth user interactions.
              </p>
            </div>
          </div>
        </div>
      </section>

      {/* CTA Section */}
      <section className="py-20 bg-gradient-to-r from-sky-400 to-purple-600">
        <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 text-center">
          <h2 className="text-3xl md:text-4xl font-bold text-white mb-6">
            Ready to Start Your Next Project?
          </h2>
          <p className="text-xl text-sky-100 mb-8">
            Let's work together to bring your vision to life
          </p>
          <Link to="/contact">
            <Button size="lg" className="bg-white text-sky-400 hover:bg-gray-100">
              Let's Talk
              <ArrowRight className="ml-2" size={20} />
            </Button>
          </Link>
        </div>
      </section>
    </div>
  );
}