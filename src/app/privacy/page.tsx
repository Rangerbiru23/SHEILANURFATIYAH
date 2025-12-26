'use client'

import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card'
import { Shield, Eye, Lock, User, Database, FileText } from 'lucide-react'
import Image from 'next/image'
import Link from 'next/link'

export default function PrivacyPolicy() {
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
              <Link href="/privacy" className="text-green-600 font-medium">Privacy</Link>
              <Link href="/terms" className="text-gray-700 hover:text-green-600 transition-colors">Terms</Link>
            </div>
          </div>
        </div>
      </nav>

      {/* Main Content */}
      <main className="max-w-4xl mx-auto px-4 py-12">
        <div className="text-center mb-12">
          <div className="mx-auto w-16 h-16 bg-green-100 rounded-full flex items-center justify-center mb-4">
            <Shield className="h-8 w-8 text-green-600" />
          </div>
          <h1 className="text-4xl font-bold text-gray-900 mb-4">Privacy Policy</h1>
          <p className="text-xl text-gray-600">Kebijakan Privasi SHEILA NURFATHIYAH</p>
          <p className="text-sm text-gray-500 mt-2">Terakhir diperbarui: {new Date().toLocaleDateString('id-ID')}</p>
        </div>

        <div className="space-y-8">
          {/* Introduction */}
          <Card>
            <CardHeader>
              <CardTitle className="flex items-center space-x-2">
                <FileText className="h-5 w-5 text-green-600" />
                <span>Pendahuluan</span>
              </CardTitle>
            </CardHeader>
            <CardContent className="space-y-4">
              <p className="text-gray-700">
                Selamat datang di SHEILA NURFATHIYAH. Kami sangat menghargai privasi Anda dan berkomitmen untuk melindungi informasi pribadi yang Anda berikan kepada kami. Kebijakan Privasi ini menjelaskan bagaimana kami mengumpulkan, menggunakan, dan melindungi data Anda saat menggunakan layanan perdagangan eceran beras kami.
              </p>
              <p className="text-gray-700">
                Dengan menggunakan layanan kami, Anda menyetujui praktik-praktik yang dijelaskan dalam kebijakan ini.
              </p>
            </CardContent>
          </Card>

          {/* Information Collection */}
          <Card>
            <CardHeader>
              <CardTitle className="flex items-center space-x-2">
                <Database className="h-5 w-5 text-green-600" />
                <span>Informasi yang Kami Kumpulkan</span>
              </CardTitle>
            </CardHeader>
            <CardContent className="space-y-4">
              <div>
                <h3 className="font-semibold text-gray-900 mb-2">Informasi Pribadi</h3>
                <ul className="list-disc list-inside space-y-1 text-gray-700">
                  <li>Nama lengkap</li>
                  <li>Nomor telepon</li>
                  <li>Alamat email</li>
                  <li>Alamat pengiriman</li>
                  <li>Informasi pembayaran</li>
                </ul>
              </div>
              
              <div>
                <h3 className="font-semibold text-gray-900 mb-2">Informasi Transaksi</h3>
                <ul className="list-disc list-inside space-y-1 text-gray-700">
                  <li>Riwayat pembelian</li>
                  <li>Produk yang dipesan</li>
                  <li>Metode pembayaran yang digunakan</li>
                  <li>Detail pengiriman</li>
                </ul>
              </div>

              <div>
                <h3 className="font-semibold text-gray-900 mb-2">Informasi Teknis</h3>
                <ul className="list-disc list-inside space-y-1 text-gray-700">
                  <li>Alamat IP</li>
                  <li>Jenis perangkat</li>
                  <li>Browser yang digunakan</li>
                  <li>Waktu akses</li>
                </ul>
              </div>
            </CardContent>
          </Card>

          {/* How We Use Information */}
          <Card>
            <CardHeader>
              <CardTitle className="flex items-center space-x-2">
                <Eye className="h-5 w-5 text-green-600" />
                <span>Cara Kami Menggunakan Informasi</span>
              </CardTitle>
            </CardHeader>
            <CardContent className="space-y-4">
              <p className="text-gray-700">
                Kami menggunakan informasi yang kami kumpulkan untuk tujuan berikut:
              </p>
              <ul className="list-disc list-inside space-y-2 text-gray-700">
                <li><strong>Memproses pesanan:</strong> Untuk menangani pesanan beras Anda dan mengatur pengiriman</li>
                <li><strong>Layanan pelanggan:</strong> Untuk merespons pertanyaan dan memberikan dukungan</li>
                <li><strong>Penyempurnaan layanan:</strong> Untuk meningkatkan produk dan layanan kami</li>
                <li><strong>Komunikasi:</strong> Untuk mengirimkan informasi tentang pesanan dan penawaran khusus</li>
                <li><strong>Keamanan:</strong> Untuk melindungi dari penipuan dan penyalahgunaan</li>
                <li><strong>Kepatuhan hukum:</strong> Untuk mematuhi kewajiban hukum dan peraturan</li>
              </ul>
            </CardContent>
          </Card>

          {/* Data Protection */}
          <Card>
            <CardHeader>
              <CardTitle className="flex items-center space-x-2">
                <Lock className="h-5 w-5 text-green-600" />
                <span>Perlindungan Data</span>
              </CardTitle>
            </CardHeader>
            <CardContent className="space-y-4">
              <p className="text-gray-700">
                Kami mengambil langkah-langkah keamanan yang wajar untuk melindungi informasi pribadi Anda:
              </p>
              <ul className="list-disc list-inside space-y-2 text-gray-700">
                <li>Enkripsi data sensitif</li>
                <li>Akses terbatas ke informasi pribadi</li>
                <li>Keamanan server dan jaringan</li>
                <li>Monitor keamanan berkelanjutan</li>
                <li>Pelatihan staf tentang privasi data</li>
              </ul>
              <p className="text-gray-700">
                Namun, harap diingat bahwa tidak ada metode transmisi internet atau penyimpanan elektronik yang 100% aman.
              </p>
            </CardContent>
          </Card>

          {/* User Rights */}
          <Card>
            <CardHeader>
              <CardTitle className="flex items-center space-x-2">
                <User className="h-5 w-5 text-green-600" />
                <span>Hak Anda Sebagai Pengguna</span>
              </CardTitle>
            </CardHeader>
            <CardContent className="space-y-4">
              <p className="text-gray-700">
                Anda memiliki hak-hak berikut mengenai data pribadi Anda:
              </p>
              <ul className="list-disc list-inside space-y-2 text-gray-700">
                <li><strong>Akses:</strong> Meminta salinan data pribadi yang kami simpan</li>
                <li><strong>Koreksi:</strong> Memperbarui informasi yang tidak akurat</li>
                <li><strong>Penghapusan:</strong> Meminta penghapusan data pribadi Anda</li>
                <li><strong>Pembatasan:</strong> Membatasi cara kami menggunakan data Anda</li>
                <li><strong>Portabilitas:</strong> Meminta transfer data ke pihak ketiga</li>
                <li><strong>Penolakan:</strong> Menolak pemrosesan data tertentu</li>
              </ul>
            </CardContent>
          </Card>

          {/* Third Parties */}
          <Card>
            <CardHeader>
              <CardTitle className="flex items-center space-x-2">
                <Database className="h-5 w-5 text-green-600" />
                <span>Pihak Ketiga</span>
              </CardTitle>
            </CardHeader>
            <CardContent className="space-y-4">
              <p className="text-gray-700">
                Kami dapat berbagi informasi Anda dengan pihak ketiga berikut:
              </p>
              <ul className="list-disc list-inside space-y-2 text-gray-700">
                <li><strong>Penyedia pengiriman:</strong> Untuk mengirimkan pesanan Anda</li>
                <li><strong>Processor pembayaran:</strong> Untuk memproses transaksi</li>
                <li><strong>Penyedia layanan:</strong> Untuk mendukung operasi bisnis kami</li>
                <li><strong>Otoritas hukum:</strong> Saat diwajibkan oleh hukum</li>
              </ul>
              <p className="text-gray-700">
                Kami memastikan semua pihak ketiga memiliki komitmen keamanan data yang sama dengan kami.
              </p>
            </CardContent>
          </Card>

          {/* Cookies */}
          <Card>
            <CardHeader>
              <CardTitle className="flex items-center space-x-2">
                <Eye className="h-5 w-5 text-green-600" />
                <span>Cookies dan Teknologi Pelacakan</span>
              </CardTitle>
            </CardHeader>
            <CardContent className="space-y-4">
              <p className="text-gray-700">
                Kami menggunakan cookies dan teknologi serupa untuk:
              </p>
              <ul className="list-disc list-inside space-y-2 text-gray-700">
                <li>Mengingat preferensi Anda</li>
                <li>Menganalisis traffic website</li>
                <li>Mempersonalisasi pengalaman pengguna</li>
                <li>Menampilkan iklan yang relevan</li>
              </ul>
              <p className="text-gray-700">
                Anda dapat mengontrol penggunaan cookies melalui pengaturan browser Anda.
              </p>
            </CardContent>
          </Card>

          {/* Contact Information */}
          <Card>
            <CardHeader>
              <CardTitle className="flex items-center space-x-2">
                <User className="h-5 w-5 text-green-600" />
                <span>Hubungi Kami</span>
              </CardTitle>
            </CardHeader>
            <CardContent className="space-y-4">
              <p className="text-gray-700">
                Jika Anda memiliki pertanyaan tentang Kebijakan Privasi ini atau perlakuan data pribadi Anda, silakan hubungi kami:
              </p>
              <div className="bg-green-50 p-4 rounded-lg">
                <p className="font-semibold text-green-800">SHEILA NURFATHIYAH</p>
                <p className="text-gray-700">📞 0852-8570-3497</p>
                <p className="text-gray-700">✉️ sheilanurfathiyah@outlook.co.id</p>
                <p className="text-gray-700">📍 JL. KISABALANANG, Desa Bodesari, Kec. Plumbon, Kab. Cirebon, Prov. Jawa Barat</p>
              </div>
            </CardContent>
          </Card>

          {/* Policy Updates */}
          <Card>
            <CardHeader>
              <CardTitle className="flex items-center space-x-2">
                <FileText className="h-5 w-5 text-green-600" />
                <span>Pembaruan Kebijakan</span>
              </CardTitle>
            </CardHeader>
            <CardContent>
              <p className="text-gray-700">
                Kami dapat memperbarui Kebijakan Privasi ini dari waktu ke waktu. Perubahan akan diposting di halaman ini dengan tanggal pembaruan terbaru. Kami mendorong Anda untuk secara berkala meninjau kebijakan ini.
              </p>
            </CardContent>
          </Card>
        </div>

        {/* Back to Home */}
        <div className="text-center mt-12">
          <Link 
            href="/" 
            className="inline-flex items-center space-x-2 bg-green-600 text-white px-6 py-3 rounded-lg hover:bg-green-700 transition-colors"
          >
            <span>Kembali ke Beranda</span>
          </Link>
        </div>
      </main>

      {/* Footer */}
      <footer className="bg-gray-900 text-white py-8 mt-16">
        <div className="max-w-7xl mx-auto px-4">
          <div className="text-center">
            <p>&copy; 2024 SHEILA NURFATHIYAH. All rights reserved.</p>
            <div className="mt-4 space-x-4">
              <Link href="/privacy" className="text-green-400">Privacy Policy</Link>
              <span className="text-gray-400">|</span>
              <Link href="/terms" className="text-gray-400 hover:text-white transition-colors">Terms & Conditions</Link>
            </div>
          </div>
        </div>
      </footer>
    </div>
  )
}