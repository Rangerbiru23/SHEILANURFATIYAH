'use client'

import { useState } from 'react'
import { Button } from '@/components/ui/button'
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from '@/components/ui/card'
import { Phone, Mail, MapPin, Package, Truck, Shield, Star, ChevronRight, Menu, X } from 'lucide-react'
import Image from 'next/image'

export default function Home() {
  const [isMenuOpen, setIsMenuOpen] = useState(false)

  return (
    <div className="min-h-screen bg-gradient-to-b from-amber-50 to-white">
      {/* Navigation */}
      <nav className="bg-white shadow-md sticky top-0 z-50">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="flex justify-between items-center h-16">
            <div className="flex items-center space-x-2">
              <Image src="/logo.png" alt="Sheila Nurfathiyah Logo" width={40} height={40} className="rounded-lg" />
              <span className="font-bold text-xl text-green-800">SHEILA NURFATHIYAH</span>
            </div>
            
            <div className="hidden md:flex space-x-8">
              <a href="#home" className="text-gray-700 hover:text-green-600 transition-colors">Beranda</a>
              <a href="/about" className="text-gray-700 hover:text-green-600 transition-colors">Tentang</a>
              <a href="/products" className="text-gray-700 hover:text-green-600 transition-colors">Produk</a>
              <a href="/contact" className="text-gray-700 hover:text-green-600 transition-colors">Kontak</a>
              <a href="/privacy" className="text-gray-700 hover:text-green-600 transition-colors">Privacy</a>
              <a href="/terms" className="text-gray-700 hover:text-green-600 transition-colors">Terms</a>
            </div>

            <button
              className="md:hidden"
              onClick={() => setIsMenuOpen(!isMenuOpen)}
            >
              {isMenuOpen ? <X size={24} /> : <Menu size={24} />}
            </button>
          </div>
        </div>

        {/* Mobile menu */}
        {isMenuOpen && (
          <div className="md:hidden bg-white border-t">
            <div className="px-2 pt-2 pb-3 space-y-1">
              <a href="#home" className="block px-3 py-2 text-gray-700 hover:text-green-600">Beranda</a>
              <a href="#about" className="block px-3 py-2 text-gray-700 hover:text-green-600">Tentang</a>
              <a href="#products" className="block px-3 py-2 text-gray-700 hover:text-green-600">Produk</a>
              <a href="#contact" className="block px-3 py-2 text-gray-700 hover:text-green-600">Kontak</a>
              <a href="/privacy" className="block px-3 py-2 text-gray-700 hover:text-green-600">Privacy</a>
              <a href="/terms" className="block px-3 py-2 text-gray-700 hover:text-green-600">Terms</a>
            </div>
          </div>
        )}
      </nav>

      {/* Hero Section */}
      <section id="home" className="py-20 px-4">
        <div className="max-w-7xl mx-auto">
          <div className="grid md:grid-cols-2 gap-12 items-center">
            <div>
              <h1 className="text-4xl md:text-6xl font-bold text-gray-900 mb-6">
                Beras Berkualitas, 
                <span className="text-green-600"> Harga Terjangkau</span>
              </h1>
              <p className="text-xl text-gray-600 mb-8">
                SHEILA NURFATHIYAH - Supplier terpercaya untuk berbagai jenis beras premium di Cirebon. Kualitas terjamin, harga bersaing.
              </p>
              <div className="flex flex-col sm:flex-row gap-4">
                <Button size="lg" className="bg-green-600 hover:bg-green-700">
                  <Phone className="mr-2 h-4 w-4" />
                  Hubungi Kami
                </Button>
                <Button variant="outline" size="lg">
                  Lihat Produk
                  <ChevronRight className="ml-2 h-4 w-4" />
                </Button>
              </div>
            </div>
            <div className="relative">
              <Image 
                src="/hero-rice.jpg" 
                alt="Sheila Nurfathiyah Rice Trading" 
                width={600}
                height={400}
                className="rounded-2xl shadow-xl"
              />
              <div className="absolute inset-0 bg-gradient-to-t from-black/50 to-transparent rounded-2xl flex items-end p-8">
                <div className="text-white">
                  <h3 className="text-2xl font-bold mb-2">SHEILA NURFATHIYAH</h3>
                  <p className="text-lg">Perdagangan Eceran Beras Terpercaya</p>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Features Section */}
      <section className="py-16 bg-white">
        <div className="max-w-7xl mx-auto px-4">
          <div className="text-center mb-12">
            <h2 className="text-3xl font-bold text-gray-900 mb-4">Mengapa Memilih Kami?</h2>
            <p className="text-xl text-gray-600">Keunggulan yang membuat kami berbeda</p>
          </div>
          
          <div className="grid md:grid-cols-3 gap-8">
            <Card className="text-center">
              <CardHeader>
                <div className="mx-auto w-12 h-12 bg-green-100 rounded-full flex items-center justify-center mb-4">
                  <Package className="h-6 w-6 text-green-600" />
                </div>
                <CardTitle>Kualitas Premium</CardTitle>
              </CardHeader>
              <CardContent>
                <CardDescription>
                  Beras pilihan dengan kualitas terbaik, bebas dari hama dan kotoran
                </CardDescription>
              </CardContent>
            </Card>

            <Card className="text-center">
              <CardHeader>
                <div className="mx-auto w-12 h-12 bg-blue-100 rounded-full flex items-center justify-center mb-4">
                  <Truck className="h-6 w-6 text-blue-600" />
                </div>
                <CardTitle>Pengiriman Cepat</CardTitle>
              </CardHeader>
              <CardContent>
                <CardDescription>
                  Pengiriman tepat waktu ke seluruh wilayah Cirebon dan sekitarnya
                </CardDescription>
              </CardContent>
            </Card>

            <Card className="text-center">
              <CardHeader>
                <div className="mx-auto w-12 h-12 bg-amber-100 rounded-full flex items-center justify-center mb-4">
                  <Shield className="h-6 w-6 text-amber-600" />
                </div>
                <CardTitle>Harga Terjamin</CardTitle>
              </CardHeader>
              <CardContent>
                <CardDescription>
                  Harga kompetitif dengan kualitas yang konsisten setiap waktu
                </CardDescription>
              </CardContent>
            </Card>
          </div>
        </div>
      </section>

      {/* About Section */}
      <section id="about" className="py-16 bg-gray-50">
        <div className="max-w-7xl mx-auto px-4">
          <div className="grid md:grid-cols-2 gap-12 items-center">
            <div>
              <h2 className="text-3xl font-bold text-gray-900 mb-6">Tentang SHEILA NURFATHIYAH</h2>
              <p className="text-lg text-gray-600 mb-6">
                Kami adalah usaha perdagangan eceran beras yang telah berpengalaman dalam menyediakan berbagai jenis beras berkualitas untuk kebutuhan rumah tangga dan usaha Anda.
              </p>
              <p className="text-lg text-gray-600 mb-6">
                Berlokasi di Cirebon, Jawa Barat, kami berkomitmen untuk menjadi supplier beras terpercaya dengan mengutamakan kualitas produk dan kepuasan pelanggan.
              </p>
              <div className="space-y-4">
                <div className="flex items-center space-x-3">
                  <Star className="h-5 w-5 text-yellow-500" />
                  <span className="text-gray-700">Beras berkualitas premium</span>
                </div>
                <div className="flex items-center space-x-3">
                  <Star className="h-5 w-5 text-yellow-500" />
                  <span className="text-gray-700">Harga bersaing dan terjangkau</span>
                </div>
                <div className="flex items-center space-x-3">
                  <Star className="h-5 w-5 text-yellow-500" />
                  <span className="text-gray-700">Pelayanan ramah dan profesional</span>
                </div>
              </div>
            </div>
            <div className="bg-green-50 rounded-2xl p-8">
              <div className="text-center">
                <div className="text-8xl mb-4">🏪</div>
                <h3 className="text-2xl font-bold text-green-800 mb-2">Siap Melayani</h3>
                <p className="text-gray-600">Kebutuhan beras Anda setiap hari</p>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Products Preview */}
      <section id="products" className="py-16 bg-white">
        <div className="max-w-7xl mx-auto px-4">
          <div className="text-center mb-12">
            <h2 className="text-3xl font-bold text-gray-900 mb-4">Produk Unggulan Kami</h2>
            <p className="text-xl text-gray-600">Berbagai jenis beras berkualitas</p>
          </div>
          
          <div className="grid md:grid-cols-3 gap-8">
            <Card className="hover:shadow-lg transition-shadow overflow-hidden">
              <div className="relative h-48">
                <Image 
                  src="/rice-white.jpg" 
                  alt="Beras Putih Premium" 
                  fill
                  className="object-cover"
                />
              </div>
              <CardHeader>
                <CardTitle className="text-center">Beras Putih Premium</CardTitle>
              </CardHeader>
              <CardContent>
                <CardDescription className="text-center">
                  Beras putih kualitas premium dengan butiran yang pulen dan rasa yang lezat
                </CardDescription>
              </CardContent>
            </Card>

            <Card className="hover:shadow-lg transition-shadow overflow-hidden">
              <div className="relative h-48">
                <Image 
                  src="/rice-brown.jpg" 
                  alt="Beras Merah" 
                  fill
                  className="object-cover"
                />
              </div>
              <CardHeader>
                <CardTitle className="text-center">Beras Merah</CardTitle>
              </CardHeader>
              <CardContent>
                <CardDescription className="text-center">
                  Beras merah organik dengan kandungan nutrisi tinggi untuk kesehatan
                </CardDescription>
              </CardContent>
            </Card>

            <Card className="hover:shadow-lg transition-shadow overflow-hidden">
              <div className="relative h-48">
                <Image 
                  src="/rice-pandan.jpg" 
                  alt="Beras Pandan Wangi" 
                  fill
                  className="object-cover"
                />
              </div>
              <CardHeader>
                <CardTitle className="text-center">Beras Pandan Wangi</CardTitle>
              </CardHeader>
              <CardContent>
                <CardDescription className="text-center">
                  Beras dengan aroma khas pandan yang harum dan cita rasa yang istimewa
                </CardDescription>
              </CardContent>
            </Card>
          </div>
        </div>
      </section>

      {/* Contact Section */}
      <section id="contact" className="py-16 bg-green-600 text-white">
        <div className="max-w-7xl mx-auto px-4">
          <div className="text-center mb-12">
            <h2 className="text-3xl font-bold mb-4">Hubungi Kami</h2>
            <p className="text-xl">Siap melayani kebutuhan beras Anda</p>
          </div>
          
          <div className="grid md:grid-cols-3 gap-8">
            <div className="text-center">
              <div className="mx-auto w-12 h-12 bg-white/20 rounded-full flex items-center justify-center mb-4">
                <Phone className="h-6 w-6" />
              </div>
              <h3 className="text-xl font-semibold mb-2">Telepon</h3>
              <p className="text-green-100">0852-8570-3497</p>
            </div>
            
            <div className="text-center">
              <div className="mx-auto w-12 h-12 bg-white/20 rounded-full flex items-center justify-center mb-4">
                <Mail className="h-6 w-6" />
              </div>
              <h3 className="text-xl font-semibold mb-2">Email</h3>
              <p className="text-green-100">sheilanurfathiyah@outlook.co.id</p>
            </div>
            
            <div className="text-center">
              <div className="mx-auto w-12 h-12 bg-white/20 rounded-full flex items-center justify-center mb-4">
                <MapPin className="h-6 w-6" />
              </div>
              <h3 className="text-xl font-semibold mb-2">Alamat</h3>
              <p className="text-green-100">
                JL. KISABALANANG, Desa Bodesari<br />
                Kec. Plumbon, Kab. Cirebon<br />
                Prov. Jawa Barat
              </p>
            </div>
          </div>
        </div>
      </section>

      {/* Footer */}
      <footer className="bg-gray-900 text-white py-12">
        <div className="max-w-7xl mx-auto px-4">
          <div className="grid md:grid-cols-3 gap-8">
            <div>
              <div className="flex items-center space-x-2 mb-4">
                <Image src="/logo.png" alt="Sheila Nurfathiyah Logo" width={32} height={32} className="rounded-lg" />
                <span className="font-bold text-lg">SHEILA NURFATHIYAH</span>
              </div>
              <p className="text-gray-400">
                Perdagangan Eceran Beras terpercaya di Cirebon. Kualitas terjamin, harga terjangkau.
              </p>
            </div>
            
            <div>
              <h3 className="font-semibold mb-4">Layanan</h3>
              <ul className="space-y-2 text-gray-400">
                <li>Beras Putih Premium</li>
                <li>Beras Merah Organik</li>
                <li>Beras Pandan Wangi</li>
                <li>Pengiriman Area Cirebon</li>
              </ul>
            </div>
            
            <div>
              <h3 className="font-semibold mb-4">Kontak</h3>
              <ul className="space-y-2 text-gray-400">
                <li>📞 0852-8570-3497</li>
                <li>✉️ sheilanurfathiyah@outlook.co.id</li>
                <li>📍 JL. KISABALANANG, Bodesari, Plumbon</li>
                <li>🏠 Cirebon, Jawa Barat</li>
              </ul>
            </div>
          </div>
          
          <div className="border-t border-gray-800 mt-8 pt-8 text-center text-gray-400">
            <p>&copy; 2024 SHEILA NURFATHIYAH. All rights reserved.</p>
            <div className="mt-4 space-x-4">
              <a href="/privacy" className="hover:text-white transition-colors">Privacy Policy</a>
              <span>|</span>
              <a href="/terms" className="hover:text-white transition-colors">Terms & Conditions</a>
            </div>
          </div>
        </div>
      </footer>
    </div>
  )
}