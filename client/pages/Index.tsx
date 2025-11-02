import { useState } from 'react';
import { Link } from 'react-router-dom';
import { ChevronRight, PlayCircle, Download, FileText, ExternalLink } from 'lucide-react';
import Header from '@/components/Header';
import Footer from '@/components/Footer';

export default function Index() {
  const [videoOpen, setVideoOpen] = useState(false);

  return (
    <div className="min-h-screen flex flex-col bg-white">
      <Header />
      <main className="flex-1">
        {/* Hero Section */}
        <section className="bg-white px-4 md:px-8 py-16 md:py-24">
          <div className="max-w-7xl mx-auto grid grid-cols-1 md:grid-cols-2 gap-12 items-center">
            <div className="space-y-6">
              <h1 className="text-4xl md:text-5xl font-bold text-dark-grey leading-tight">
                We're here to support men affected by domestic abuse.
              </h1>
              <div className="flex items-center gap-3">
                <h2 className="text-3xl md:text-4xl font-bold text-dark-grey">Talk it over.</h2>
                <div className="h-1 w-16 bg-brand-yellow rounded-full"></div>
              </div>
              <p className="text-lg text-dark-grey/80 leading-relaxed">
                Our confidential helpline offers support and advice to men affected by domestic abuse. Trained advisors are here to listen without judgment and help you find the right support.
              </p>
              <button className="bg-gray-200 text-dark-grey px-8 py-4 rounded-full font-bold text-lg hover:bg-gray-300 transition inline-flex items-center gap-2">
                We can help
                <ChevronRight size={20} />
              </button>
            </div>
            <div className="flex items-center justify-center">
              <div className="rounded-2xl overflow-hidden shadow-lg w-full max-w-md">
                {/* Use Unsplash dynamic image queries (free to use) — replace with local assets if desired */}
                <img
                  src=""
                  alt="A man receiving support — symbolic image"
                  className="w-full h-64 object-cover"
                />
                <div className="p-4 bg-white">
                  <p className="text-sm text-dark-grey/70">Image: Unsplash (search: man, support, india). Replace with your preferred licensed image and include proper credit.</p>
                </div>
              </div>
            </div>
          </div>
        </section>

        {/* Are you being abused / What is domestic abuse Section */}
        <section className="px-4 md:px-8 py-12 md:py-20">
          <div className="max-w-7xl mx-auto">
            <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
              {/* Are you being abused - Yellow */}
              <div className="bg-brand-yellow rounded-2xl p-8 md:p-12 flex flex-col justify-between min-h-96">
                <div>
                  <h2 className="text-3xl md:text-4xl font-bold text-dark-grey mb-6">
                    Are you being abused?
                  </h2>
                  <p className="text-dark-grey text-lg leading-relaxed mb-8">
                    Domestic abuse can take many forms. If you're experiencing controlling behavior, threats, violence, or isolation from loved ones, you may be in an abusive relationship.
                  </p>
                </div>
                <button className="bg-white text-dark-grey px-8 py-3 rounded-full font-bold hover:bg-gray-100 transition inline-flex items-center gap-2 w-fit">
                  We can help
                  <ChevronRight size={18} />
                </button>
              </div>

              {/* What is domestic abuse - Purple */}
              <div className="bg-brand-purple rounded-2xl p-8 md:p-12 flex flex-col justify-between min-h-96">
                <div>
                  <h2 className="text-3xl md:text-4xl font-bold text-white mb-6">
                    What is domestic abuse?
                  </h2>
                  <p className="text-white/90 text-lg leading-relaxed mb-8">
                    Domestic abuse includes physical violence, emotional abuse, controlling behavior, economic abuse, and sexual abuse. It's a pattern of behavior used to maintain power and control.
                  </p>
                </div>
                <button className="bg-white text-brand-purple px-8 py-3 rounded-full font-bold hover:bg-gray-100 transition inline-flex items-center gap-2 w-fit">
                  Learn more
                  <ChevronRight size={18} />
                </button>
              </div>
            </div>
          </div>
        </section>

        {/* Support in India Section */}
        <section className="px-4 md:px-8 py-12 md:py-20 bg-white">
          <div className="max-w-7xl mx-auto">
            <div className="grid grid-cols-1 md:grid-cols-2 gap-12 items-center">
              <div className="space-y-6">
                <h2 className="text-3xl md:text-4xl font-bold text-dark-grey">Support for men in India</h2>
                <p className="text-lg text-dark-grey/80 leading-relaxed">
                  If you are an Indian man experiencing domestic abuse, you are not alone. Abuse can be physical, emotional, financial or sexual. Seek help when you feel safe to do so — your safety and wellbeing come first.
                </p>
                <ul className="list-disc list-inside text-dark-grey/80 space-y-2">
                  <li>
                    In immediate danger, call local emergency services: <strong>112</strong> (India emergency number).
                  </li>
                  <li>
                    For confidential emotional support, look for local counselling services or reach out to trusted friends or family. Many NGOs and therapists offer phone/online appointments.
                  </li>
                  <li>
                    If you need legal advice, gather any evidence you can safely collect (messages, photos, witness details) and contact a lawyer or legal aid service.
                  </li>
                </ul>
                <div className="space-x-3">
                  <a href="tel:112" className="inline-block bg-brand-purple text-white px-6 py-3 rounded-full font-semibold">Call 112</a>
                  <a href="/" className="inline-block bg-gray-200 text-dark-grey px-6 py-3 rounded-full font-semibold">Contact us online</a>
                </div>
              </div>
              <div className="rounded-2xl p-4 bg-light-grey flex flex-col items-center gap-4">
                <img src="https://source.unsplash.com/featured/?counseling,india" alt="Counselling support" className="w-full h-64 object-cover rounded-lg shadow-md" />
                <p className="text-sm text-dark-grey/70">Photo (illustrative): Unsplash. Replace with licensed images before production.</p>
              </div>
            </div>
          </div>
        </section>

        {/* Video Help Section */}
        <section className="px-4 md:px-8 py-12 md:py-20 bg-light-grey">
          <div className="max-w-7xl mx-auto">
            <div className="grid grid-cols-1 md:grid-cols-2 gap-12 items-center">
              <div className="space-y-6">
                <h2 className="text-3xl md:text-4xl font-bold text-dark-grey">
                  What happens when you call our helpline?
                </h2>
                <p className="text-lg text-dark-grey/80 leading-relaxed">
                  Our advisors are trained to listen with empathy and without judgment. They can provide information about your options, local services, and support available to you.
                </p>
                <p className="text-base text-dark-grey/70">
                  Watch our short video explaining the process of a typical call to understand what you can expect when you contact us.
                </p>
              </div>

              <div className="relative group cursor-pointer" onClick={() => setVideoOpen(true)}>
                <div className="bg-gradient-to-br from-brand-purple to-purple-800 rounded-2xl overflow-hidden h-80 flex items-center justify-center relative">
                  <div className="absolute inset-0 bg-black/30 group-hover:bg-black/40 transition flex items-center justify-center">
                    <PlayCircle size={80} className="text-white group-hover:scale-110 transition" />
                  </div>
                  <div className="absolute inset-0 bg-gradient-to-t from-dark-grey/50 to-transparent"></div>
                </div>
              </div>
            </div>
          </div>
        </section>

        {/* Information Hub Section */}
        <section className="px-4 md:px-8 py-12 md:py-20">
          <div className="max-w-7xl mx-auto">
            <div className="grid grid-cols-1 md:grid-cols-2 gap-12 items-center">
              <div className="space-y-6">
                <h2 className="text-3xl md:text-4xl font-bold text-dark-grey">
                  Vivahit Peedit Sangh (VPS) Information Hub
                </h2>
                <p className="text-lg text-dark-grey/80 leading-relaxed">
                  Our comprehensive hub provides information about local services, refuges, housing support, mental health resources, and legal advice for men experiencing domestic abuse.
                </p>
                <p className="text-base text-dark-grey/70">
                  Find contacts for specialist support services, legal guidance, and resources tailored to your needs.
                </p>
                <button className="bg-brand-purple text-white px-8 py-3 rounded-full font-bold hover:bg-purple-800 transition inline-flex items-center gap-2">
                  Visit the hub
                  <ExternalLink size={18} />
                </button>
              </div>
              <div className="bg-gradient-to-br from-brand-purple/10 to-brand-yellow/10 rounded-2xl p-12 h-96 flex items-center justify-center">
                <div className="text-center">
                  <div className="text-6xl font-bold text-brand-purple mb-4">📚</div>
                  <p className="text-dark-grey font-semibold">Information Hub</p>
                </div>
              </div>
            </div>
          </div>
        </section>

        {/* Legal Information Section */}
        <section className="px-4 md:px-8 py-12 md:py-20 bg-brand-purple text-white">
          <div className="max-w-7xl mx-auto">
            <div className="grid grid-cols-1 md:grid-cols-2 gap-12 items-center mb-12">
              <div className="space-y-6">
                <h2 className="text-3xl md:text-4xl font-bold">
                  Legal information for abuse victims
                </h2>
                <p className="text-lg text-white/90 leading-relaxed">
                  Understand your legal rights and options. We provide information about protection orders, legal remedies, and how to access legal support.
                </p>
                <button className="bg-brand-yellow text-dark-grey px-8 py-3 rounded-full font-bold hover:bg-yellow-400 transition inline-flex items-center gap-2">
                  Find legal information
                  <ChevronRight size={18} />
                </button>
              </div>
              <div className="bg-white/10 rounded-2xl p-12 h-96 flex items-center justify-center">
                <div className="text-center">
                  <div className="text-6xl mb-4">⚖️</div>
                  <p className="text-white font-semibold">Legal Resources</p>
                </div>
              </div>
            </div>

            {/* Frequently Downloaded */}
            <div className="bg-white text-dark-grey rounded-2xl p-8">
              <h3 className="text-xl font-bold mb-6">Frequently Downloaded</h3>
              <div className="space-y-4">
                <div className="flex items-center justify-between p-4 bg-light-grey rounded-lg">
                  <div className="flex items-center gap-4">
                    <FileText className="text-brand-purple" size={24} />
                    <div>
                      <p className="font-semibold text-dark-grey">Understanding Non-molestation Orders</p>
                      <p className="text-sm text-dark-grey/60">PDF - 2.4 MB</p>
                    </div>
                  </div>
                  <div className="flex items-center gap-3">
                    <button className="text-brand-purple hover:text-brand-purple/70 transition font-semibold flex items-center gap-2">
                      Read More
                      <ChevronRight size={16} />
                    </button>
                    <button className="bg-brand-purple text-white p-2 rounded-full hover:bg-purple-800 transition">
                      <Download size={18} />
                    </button>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </section>

        {/* Final CTA Section - Yellow */}
        <section className="px-4 md:px-8 py-12 md:py-20 bg-brand-yellow">
          <div className="max-w-7xl mx-auto">
            <div className="grid grid-cols-1 md:grid-cols-2 gap-12 items-center">
              <div className="space-y-6">
                <h2 className="text-3xl md:text-4xl font-bold text-dark-grey">
                  It's not your fault.
                </h2>
                <h3 className="text-2xl md:text-3xl font-bold text-dark-grey">
                  There is help. There is hope.
                </h3>
                <p className="text-lg text-dark-grey/80 leading-relaxed">
                  If you're a man affected by domestic abuse, you deserve support. Our helpline is here for you, 24/7, confidentially and without judgment.
                </p>
              </div>
              <div className="bg-dark-grey/10 rounded-2xl p-12 h-96 flex items-center justify-center">
                <div className="text-center">
                  <div className="text-6xl mb-4">🛤️</div>
                  <p className="text-dark-grey font-semibold">Support & Hope</p>
                </div>
              </div>
            </div>

            <div className="mt-12 text-center">
              <button className="bg-brand-purple text-white px-8 py-4 rounded-full font-bold text-lg hover:bg-purple-800 transition inline-flex items-center gap-2">
                Support for male victims
                <ChevronRight size={20} />
              </button>
            </div>
          </div>
        </section>

        {/* Call to Action Banner */}
        <section className="px-4 md:px-8 py-12 bg-brand-purple text-white">
          <div className="max-w-7xl mx-auto text-center space-y-6">
            <h2 className="text-3xl md:text-4xl font-bold">
              Need help right now?
            </h2>
            <p className="text-lg text-white/90">
              Call our free, confidential helpline available 24/7
            </p>
            <a
              href="tel:08088010327"
              className="inline-block bg-brand-yellow text-dark-grey px-8 py-4 rounded-full font-bold text-xl hover:bg-yellow-400 transition"
            >
              📞 0808 801 0327
            </a>
            <p className="text-white/80 text-sm">
              Or <Link to="/" className="underline hover:no-underline">contact us online</Link>
            </p>
          </div>
        </section>
      </main>
      <Footer />

      {/* Video Modal */}
      {videoOpen && (
        <div
          className="fixed inset-0 bg-black/80 z-50 flex items-center justify-center p-4"
          onClick={() => setVideoOpen(false)}
        >
          <div className="bg-black rounded-2xl overflow-hidden max-w-4xl w-full aspect-video">
            <iframe
              width="100%"
              height="100%"
              src="https://www.youtube.com/embed/dQw4w9WgXcQ"
              title="Vivahit Peedit Sangh (VPS) Helpline"
              frameBorder="0"
              allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture"
              allowFullScreen
            ></iframe>
          </div>
        </div>
      )}
    </div>
  );
}
