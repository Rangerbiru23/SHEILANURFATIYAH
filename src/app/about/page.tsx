'use client'

import { Card, CardContent, CardHeader, CardTitle, CardDescription } from '@/components/ui/card'
import { Badge } from '@/components/ui/badge'
import { Button } from '@/components/ui/button'
import { History, Award, Users, Target, Heart, MapPin, Phone, Mail, Star, CheckCircle } from 'lucide-react'
import Image from 'next/image'
import Link from 'next/link'

export default function About() {
  return (
    <div className="min-h-screen bg-gradient-to-b from-green-50 to-white">
      {/* Navigation */}
      <nav className="bg-white shadow-md sticky top-0 z-50">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="flex justify-between items-center h-16">
            <Link href="/" className="flex items-center space-x-2">
              <Image src="/logo.png" alt="Sheila Nurfathiyah Logo" width={40} height={40} className="rounded-lg" />
              <span className="font-bold text-xl text-green-800">SHEILA NURFATHIYAH</span>
            </Link>
            
            <div className="hidden md:flex space-x-8">
              <Link href="/" className="text-gray-700 hover:text-green-600 transition-colors">Beranda</Link>
              <Link href="/about" className="text-green-600 font-medium">Tentang</Link>
              <Link href="/privacy" className="text-gray-700 hover:text-green-600 transition-colors">Privacy</Link>
              <Link href="/terms" className="text-gray-700 hover:text-green-600 transition-colors">Terms</Link>
            </div>
          </div>
        </div>
      </nav>

      {/* Hero Section */}
      <section className="py-20 px-4">
        <div className="max-w-7xl mx-auto">
          <div className="text-center mb-16">
            <h1 className="text-4xl md:text-5xl font-bold text-gray-900 mb-6">
              Tentang <span className="text-green-600">SHEILA NURFATHIYAH</span>
            </h1>
            <p className="text-xl text-gray-600 max-w-3xl mx-auto">
              Mitra terpercaya untuk kebutuhan beras berkualitas di Cirebon dan sekitarnya
            </p>
          </div>

          <div className="grid md:grid-cols-2 gap-12 items-center">
            <div>
              <div className="relative">
                <Image 
                  src="/hero-rice.jpg" 
                  alt="Sheila Nurfathiyah Rice Trading" 
                  width={500}
                  height={400}
                  className="rounded-2xl shadow-xl"
                />
                <div className="absolute -bottom-6 -right-6 bg-green-600 text-white p-6 rounded-xl">
                  <div className="text-3xl font-bold">100%</div>
                  <div className="text-sm">Kepuasan Pelanggan</div>
                </div>
              </div>
            </div>
            
            <div className="space-y-6">
              <div>
                <h2 className="text-3xl font-bold text-gray-900 mb-4">Perdagangan Eceran Beras Terpercaya</h2>
                <p className="text-lg text-gray-600 mb-4">
                  SHEILA NURFATHIYAH adalah usaha perdagangan eceran beras yang telah berdiri sejak tahun 2020. Kami berkomitmen untuk menyediakan beras berkualitas tinggi dengan harga yang terjangkau untuk masyarakat Cirebon dan sekitarnya.
                </p>
                <p className="text-lg text-gray-600">
                  Dengan pengalaman lebih dari 3 tahun, kami telah membangun reputasi sebagai supplier beras yang andal, selalu mengutamakan kualitas produk dan kepuasan pelanggan.
                </p>
              </div>

              <div className="grid grid-cols-2 gap-4">
                <div className="bg-green-50 p-4 rounded-lg">
                  <div className="text-2xl font-bold text-green-600">500+</div>
                  <div className="text-sm text-gray-600">Pelanggan Setia</div>
                </div>
                <div className="bg-amber-50 p-4 rounded-lg">
                  <div className="text-2xl font-bold text-amber-600">10+</div>
                  <div className="text-sm text-gray-600">Jenis Beras</div>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Our Story */}
      <section className="py-16 bg-white">
        <div className="max-w-7xl mx-auto px-4">
          <div className="text-center mb-12">
            <h2 className="text-3xl font-bold text-gray-900 mb-4">Cerita Kami</h2>
            <p className="text-xl text-gray-600">Perjalanan SHEILA NURFATHIYAH</p>
          </div>

          <div className="grid md:grid-cols-3 gap-8">
            <Card className="text-center">
              <CardHeader>
                <div className="mx-auto w-12 h-12 bg-green-100 rounded-full flex items-center justify-center mb-4">
                  <History className="h-6 w-6 text-green-600" />
                </div>
                <CardTitle>2020</CardTitle>
              </CardHeader>
              <CardContent>
                <p className="text-gray-600">
                  Memulai usaha perdagangan beras skala kecil di Desa Bodesari, Plumbon
                </p>
              </CardContent>
            </Card>

            <Card className="text-center">
              <CardHeader>
                <div className="mx-auto w-12 h-12 bg-blue-100 rounded-full flex items-center justify-center mb-4">
                  <Users className="h-6 w-6 text-blue-600" />
                </div>
                <CardTitle>2021-2022</CardTitle>
              </CardHeader>
              <CardContent>
                <p className="text-gray-600">
                  Berkembang pesat, melayani ratusan pelanggan di wilayah Cirebon
                </p>
              </CardContent>
            </Card>

            <Card className="text-center">
              <CardHeader>
                <div className="mx-auto w-12 h-12 bg-amber-100 rounded-full flex items-center justify-center mb-4">
                  <Award className="h-6 w-6 text-amber-600" />
                </div>
                <CardTitle>2023-Sekarang</CardTitle>
              </CardHeader>
              <CardContent>
                <p className="text-gray-600">
                  Menjadi supplier beras terpercaya dengan berbagai jenis produk unggulan
                </p>
              </CardContent>
            </Card>
          </div>
        </div>
      </section>

      {/* Values */}
      <section className="py-16 bg-gray-50">
        <div className="max-w-7xl mx-auto px-4">
          <div className="text-center mb-12">
            <h2 className="text-3xl font-bold text-gray-900 mb-4">Nilai-Nilai Kami</h2>
            <p className="text-xl text-gray-600">Prinsip yang memandu setiap langkah kami</p>
          </div>

          <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-8">
            <Card className="text-center">
              <CardHeader>
                <div className="mx-auto w-12 h-12 bg-green-100 rounded-full flex items-center justify-center mb-4">
                  <CheckCircle className="h-6 w-6 text-green-600" />
                </div>
                <CardTitle className="text-lg">Kualitas Terjamin</CardTitle>
              </CardHeader>
              <CardContent>
                <p className="text-gray-600">
                  Hanya menyediakan beras berkualitas terbaik yang telah melalui seleksi ketat
                </p>
              </CardContent>
            </Card>

            <Card className="text-center">
              <CardHeader>
                <div className="mx-auto w-12 h-12 bg-blue-100 rounded-full flex items-center justify-center mb-4">
                  <Heart className="h-6 w-6 text-blue-600" />
                </div>
                <CardTitle className="text-lg">Pelayanan Prima</CardTitle>
              </CardHeader>
              <CardContent>
                <p className="text-gray-600">
                  Memberikan pelayanan terbaik dengan hati untuk setiap pelanggan
                </p>
              </CardContent>
            </Card>

            <Card className="text-center">
              <CardHeader>
                <div className="mx-auto w-12 h-12 bg-amber-100 rounded-full flex items-center justify-center mb-4">
                  <Target className="h-6 w-6 text-amber-600" />
                </div>
                <CardTitle className="text-lg">Harga Terjangkau</CardTitle>
              </CardHeader>
              <CardContent>
                <p className="text-gray-600">
                  Menawarkan harga kompetitif tanpa mengorbankan kualitas
                </p>
              </CardContent>
            </Card>

            <Card className="text-center">
              <CardHeader>
                <div className="mx-auto w-12 h-12 bg-purple-100 rounded-full flex items-center justify-center mb-4">
                  <Users className="h-6 w-6 text-purple-600" />
                </div>
                <CardTitle className="text-lg">Kepercayaan</CardTitle>
              </CardHeader>
              <CardContent>
                <p className="text-gray-600">
                  Membangun kepercayaan melalui konsistensi dan kejujuran
                </p>
              </CardContent>
            </Card>
          </div>
        </div>
      </section>

      {/* Why Choose Us */}
      <section className="py-16 bg-white">
        <div className="max-w-7xl mx-auto px-4">
          <div className="text-center mb-12">
            <h2 className="text-3xl font-bold text-gray-900 mb-4">Mengapa Memilih Kami?</h2>
            <p className="text-xl text-gray-600">Keunggulan yang membuat kami berbeda</p>
          </div>

          <div className="grid md:grid-cols-2 gap-12">
            <div className="space-y-6">
              <div className="flex items-start space-x-4">
                <div className="w-8 h-8 bg-green-100 rounded-full flex items-center justify-center flex-shrink-0">
                  <CheckCircle className="h-4 w-4 text-green-600" />
                </div>
                <div>
                  <h3 className="font-semibold text-gray-900 mb-2">Produk Berkualitas Tinggi</h3>
                  <p className="text-gray-600">
                    Beras pilihan dengan kualitas terbaik, bebas dari hama dan kotoran
                  </p>
                </div>
              </div>

              <div className="flex items-start space-x-4">
                <div className="w-8 h-8 bg-green-100 rounded-full flex items-center justify-center flex-shrink-0">
                  <CheckCircle className="h-4 w-4 text-green-600" />
                </div>
                <div>
                  <h3 className="font-semibold text-gray-900 mb-2">Pengiriman Tepat Waktu</h3>
                  <p className="text-gray-600">
                    Pengiriman cepat dan tepat waktu ke seluruh wilayah Cirebon
                  </p>
                </div>
              </div>

              <div className="flex items-start space-x-4">
                <div className="w-8 h-8 bg-green-100 rounded-full flex items-center justify-center flex-shrink-0">
                  <CheckCircle className="h-4 w-4 text-green-600" />
                </div>
                <div>
                  <h3 className="font-semibold text-gray-900 mb-2">Harga Bersaing</h3>
                  <p className="text-gray-600">
                    Harga yang kompetitif dengan kualitas yang konsisten
                  </p>
                </div>
              </div>
            </div>

            <div className="space-y-6">
              <div className="flex items-start space-x-4">
                <div className="w-8 h-8 bg-green-100 rounded-full flex items-center justify-center flex-shrink-0">
                  <CheckCircle className="h-4 w-4 text-green-600" />
                </div>
                <div>
                  <h3 className="font-semibold text-gray-900 mb-2">Pelayanan Pelanggan</h3>
                  <p className="text-gray-600">
                    Tim yang ramah dan siap membantu kebutuhan Anda
                  </p>
                </div>
              </div>

              <div className="flex items-start space-x-4">
                <div className="w-8 h-8 bg-green-100 rounded-full flex items-center justify-center flex-shrink-0">
                  <CheckCircle className="h-4 w-4 text-green-600" />
                </div>
                <div>
                  <h3 className="font-semibold text-gray-900 mb-2">Berbagai Pilihan</h3>
                  <p className="text-gray-600">
                    Berbagai jenis beras untuk memenuhi kebutuhan yang berbeda
                  </p>
                </div>
              </div>

              <div className="flex items-start space-x-4">
                <div className="w-8 h-8 bg-green-100 rounded-full flex items-center justify-center flex-shrink-0">
                  <CheckCircle className="h-4 w-4 text-green-600" />
                </div>
                <div>
                  <h3 className="font-semibold text-gray-900 mb-2">Garansi Kualitas</h3>
                  <p className="text-gray-600">
                    Jaminan penggantian jika produk tidak sesuai
                  </p>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Team */}
      <section className="py-16 bg-gray-50">
        <div className="max-w-7xl mx-auto px-4">
          <div className="text-center mb-12">
            <h2 className="text-3xl font-bold text-gray-900 mb-4">Tim Kami</h2>
            <p className="text-xl text-gray-600">Orang-orang di balik kesuksesan SHEILA NURFATHIYAH</p>
          </div>

          <div className="grid md:grid-cols-3 gap-8">
            <Card className="text-center">
              <CardHeader>
                <div className="mx-auto w-20 h-20 bg-green-100 rounded-full flex items-center justify-center mb-4">
                  <Users className="h-10 w-10 text-green-600" />
                </div>
                <CardTitle>Sheila Nurfathiyah</CardTitle>
                <CardDescription>Founder & Owner</CardDescription>
              </CardHeader>
              <CardContent>
                <p className="text-gray-600">
                  Memimpin perusahaan dengan visi menyediakan beras berkualitas untuk masyarakat
                </p>
              </CardContent>
            </Card>

            <Card className="text-center">
              <CardHeader>
                <div className="mx-auto w-20 h-20 bg-blue-100 rounded-full flex items-center justify-center mb-4">
                  <Users className="h-10 w-10 text-blue-600" />
                </div>
                <CardTitle>Tim Operasional</CardTitle>
                <CardDescription>Support Team</CardDescription>
              </CardHeader>
              <CardContent>
                <p className="text-gray-600">
                  Tim profesional yang siap melayani kebutuhan pelanggan dengan sepenuh hati
                </p>
              </CardContent>
            </Card>

            <Card className="text-center">
              <CardHeader>
                <div className="mx-auto w-20 h-20 bg-amber-100 rounded-full flex items-center justify-center mb-4">
                  <Users className="h-10 w-10 text-amber-600" />
                </div>
                <CardTitle>Tim Pengiriman</CardTitle>
                <CardDescription>Delivery Team</CardDescription>
              </CardHeader>
              <CardContent>
                <p className="text-gray-600">
                  Tim pengiriman yang handal memastikan produk sampai tepat waktu
                </p>
              </CardContent>
            </Card>
          </div>
        </div>
      </section>

      {/* Contact CTA */}
      <section className="py-16 bg-green-600 text-white">
        <div className="max-w-4xl mx-auto px-4 text-center">
          <h2 className="text-3xl font-bold mb-4">Siap Bekerja Sama dengan Kami?</h2>
          <p className="text-xl mb-8">
            Hubungi kami hari ini untuk kebutuhan beras berkualitas Anda
          </p>
          
          <div className="grid md:grid-cols-3 gap-8 mb-8">
            <div className="text-center">
              <Phone className="h-8 w-8 mx-auto mb-2" />
              <p className="font-semibold">Telepon</p>
              <p>0852-8570-3497</p>
            </div>
            
            <div className="text-center">
              <Mail className="h-8 w-8 mx-auto mb-2" />
              <p className="font-semibold">Email</p>
              <p>sheilanurfathiyah@outlook.co.id</p>
            </div>
            
            <div className="text-center">
              <MapPin className="h-8 w-8 mx-auto mb-2" />
              <p className="font-semibold">Alamat</p>
              <p>Bodesari, Plumbon, Cirebon</p>
            </div>
          </div>

          <div className="space-x-4">
            <Button size="lg" variant="secondary">
              <Phone className="mr-2 h-4 w-4" />
              Hubungi Sekarang
            </Button>
            <Link href="/">
              <Button size="lg" variant="outline" className="text-white border-white hover:bg-white hover:text-green-600">
                Kembali ke Beranda
              </Button>
            </Link>
          </div>
        </div>
      </section>

      {/* Footer */}
      <footer className="bg-gray-900 text-white py-8">
        <div className="max-w-7xl mx-auto px-4">
          <div className="text-center">
            <p>&copy; 2024 SHEILA NURFATHIYAH. All rights reserved.</p>
            <div className="mt-4 space-x-4">
              <Link href="/privacy" className="text-gray-400 hover:text-white transition-colors">Privacy Policy</Link>
              <span className="text-gray-400">|</span>
              <Link href="/terms" className="text-gray-400 hover:text-white transition-colors">Terms & Conditions</Link>
            </div>
          </div>
        </div>
      </footer>
    </div>
  )
}