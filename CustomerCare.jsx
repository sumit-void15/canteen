import { motion } from 'framer-motion'
import { Mail, Phone, Clock, MapPin, Headphones } from 'lucide-react'
import Navbar from '../components/Navbar'
import Footer from '../components/Footer'

export default function CustomerCare() {
  return (
    <div className="min-h-screen flex flex-col bg-slate-50">
      <Navbar />

      <div className="pt-28 pb-16 px-6 flex-1">
        <div className="max-w-3xl mx-auto">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            className="text-center mb-10"
          >
            <div className="w-16 h-16 rounded-2xl bg-emerald-500 flex items-center justify-center mx-auto mb-4 shadow-lg shadow-primary-500/25">
              <Headphones size={28} className="text-white" />
            </div>
            <h1 className="text-4xl font-black text-gray-900 mb-3">
              Customer <span className="gradient-text">Care</span>
            </h1>
            <p className="text-gray-500 text-lg">
              Need help with your order? Reach out to our support agent directly.
            </p>
          </motion.div>

          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.1 }}
            className="bg-white rounded-3xl shadow-lg shadow-gray-200/60 border border-gray-100 p-8 space-y-6"
          >
            <div className="flex items-center gap-4 pb-6 border-b border-gray-100">
              <div className="w-14 h-14 rounded-2xl bg-emerald-100 flex items-center justify-center text-2xl">
                👨‍💼
              </div>
              <div>
                <h2 className="text-xl font-bold text-gray-900">Support Agent</h2>
                <p className="text-sm text-gray-500">Munchcue Canteen Helpdesk</p>
              </div>
            </div>

            <div className="grid sm:grid-cols-2 gap-4">
              <a
                href="mailto:sarthsaste@gmail.com"
                className="flex items-center gap-4 p-4 rounded-2xl bg-slate-50 hover:bg-primary-50 border border-gray-100 hover:border-primary-200 transition-all group"
              >
                <div className="w-11 h-11 rounded-xl bg-white shadow-sm flex items-center justify-center text-primary-600 group-hover:scale-105 transition-transform">
                  <Mail size={20} />
                </div>
                <div>
                  <div className="text-xs font-medium text-gray-400">Email</div>
                  <div className="font-semibold text-gray-900 group-hover:text-primary-600 transition-colors">
                    sarthsaste@gmail.com
                  </div>
                </div>
              </a>

              <a
                href="tel:9545256004"
                className="flex items-center gap-4 p-4 rounded-2xl bg-slate-50 hover:bg-primary-50 border border-gray-100 hover:border-primary-200 transition-all group"
              >
                <div className="w-11 h-11 rounded-xl bg-white shadow-sm flex items-center justify-center text-primary-600 group-hover:scale-105 transition-transform">
                  <Phone size={20} />
                </div>
                <div>
                  <div className="text-xs font-medium text-gray-400">Mobile</div>
                  <div className="font-semibold text-gray-900 group-hover:text-primary-600 transition-colors">
                    9545256004
                  </div>
                </div>
              </a>

              <div className="flex items-center gap-4 p-4 rounded-2xl bg-slate-50 border border-gray-100">
                <div className="w-11 h-11 rounded-xl bg-white shadow-sm flex items-center justify-center text-primary-600">
                  <Clock size={20} />
                </div>
                <div>
                  <div className="text-xs font-medium text-gray-400">Support Hours</div>
                  <div className="font-semibold text-gray-900">Mon - Sat: 8AM - 6PM</div>
                </div>
              </div>

              <div className="flex items-center gap-4 p-4 rounded-2xl bg-slate-50 border border-gray-100">
                <div className="w-11 h-11 rounded-xl bg-white shadow-sm flex items-center justify-center text-primary-600">
                  <MapPin size={20} />
                </div>
                <div>
                  <div className="text-xs font-medium text-gray-400">Office Location</div>
                  <div className="font-semibold text-gray-900">PICT College Canteen</div>
                </div>
              </div>
            </div>
          </motion.div>
        </div>
      </div>

      <Footer />
    </div>
  )
}
