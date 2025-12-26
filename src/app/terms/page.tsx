'use client'

import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card'
import { FileText, ShoppingCart, Users, AlertTriangle, CheckCircle, Scale } from 'lucide-react'
import Image from 'next/image'
import Link from 'next/link'

export default function TermsAndConditions() {
  return (
    <div className="min-h-screen bg-gradient-to-b from-amber-50 to-white">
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
              <Link href="/privacy" className="text-gray-700 hover:text-green-600 transition-colors">Privacy</Link>
              <Link href="/terms" className="text-green-600 font-medium">Terms</Link>
            </div>
          </div>
        </div>
      </nav>

      {/* Main Content */}
      <main className="max-w-4xl mx-auto px-4 py-12">
        <div className="text-center mb-12">
          <div className="mx-auto w-16 h-16 bg-amber-100 rounded-full flex items-center justify-center mb-4">
            <FileText className="h-8 w-8 text-amber-600" />
          </div>
          <h1 className="text-4xl font-bold text-gray-900 mb-4">Terms and Conditions</h1>
          <p className="text-xl text-gray-600">Syarat dan Ketentuan Layanan SHEILA NURFATHIYAH</p>
          <p className="text-sm text-gray-500 mt-2">Terakhir diperbarui: {new Date().toLocaleDateString('id-ID')}</p>
        </div>

        <div className="space-y-8">
          {/* Introduction */}
          <Card>
            <CardHeader>
              <CardTitle className="flex items-center space-x-2">
                <FileText className="h-5 w-5 text-amber-600" />
                <span>Pendahuluan</span>
              </CardTitle>
            </CardHeader>
            <CardContent className="space-y-4">
              <p className="text-gray-700">
                Selamat datang di SHEILA NURFATHIYAH. Syarat dan Ketentuan ini mengatur penggunaan layanan perdagangan eceran beras yang kami sediakan. Dengan mengakses atau menggunakan layanan kami, Anda setuju untuk terikat oleh syarat dan ketentuan ini.
              </p>
              <p className="text-gray-700">
                Jika Anda tidak setuju dengan bagian mana pun dari syarat dan ketentuan ini, Anda tidak boleh menggunakan layanan kami.
              </p>
            </CardContent>
          </Card>

          {/* Services */}
          <Card>
            <CardHeader>
              <CardTitle className="flex items-center space-x-2">
                <ShoppingCart className="h-5 w-5 text-amber-600" />
                <span>Layanan Kami</span>
              </CardTitle>
            </CardHeader>
            <CardContent className="space-y-4">
              <p className="text-gray-700">
                SHEILA NURFATHIYAH menyediakan layanan perdagangan eceran beras meliputi:
              </p>
              <ul className="list-disc list-inside space-y-2 text-gray-700">
                <li>Penjualan berbagai jenis beras berkualitas</li>
                <li>Pengiriman produk ke alamat pelanggan</li>
                <li>Konsultasi produk dan pelayanan pelanggan</li>
                <li>Informasi harga dan ketersediaan stok</li>
                <li>Pemesanan melalui berbagai saluran komunikasi</li>
              </ul>
            </CardContent>
          </Card>

          {/* User Responsibilities */}
          <Card>
            <CardHeader>
              <CardTitle className="flex items-center space-x-2">
                <Users className="h-5 w-5 text-amber-600" />
                <span>Kewajiban Pengguna</span>
              </CardTitle>
            </CardHeader>
            <CardContent className="space-y-4">
              <p className="text-gray-700">
                Sebagai pengguna layanan kami, Anda setuju untuk:
              </p>
              <ul className="list-disc list-inside space-y-2 text-gray-700">
                <li>Memberikan informasi yang akurat dan lengkap</li>
                <li>Memelihara kerahasiaan informasi akun Anda</li>
                <li>Tidak menggunakan layanan untuk tujuan ilegal</li>
                <li>Memperlakukan staf kami dengan hormat</li>
                <li>Memenuhi kewajiban pembayaran tepat waktu</li>
                <li>Memeriksa pesanan saat diterima</li>
                <li>Melaporkan masalah produk dalam waktu 24 jam</li>
              </ul>
            </CardContent>
          </Card>

          {/* Ordering and Payment */}
          <Card>
            <CardHeader>
              <CardTitle className="flex items-center space-x-2">
                <ShoppingCart className="h-5 w-5 text-amber-600" />
                <span>Pemesanan dan Pembayaran</span>
              </CardTitle>
            </CardHeader>
            <CardContent className="space-y-4">
              <div>
                <h3 className="font-semibold text-gray-900 mb-2">Proses Pemesanan</h3>
                <ul className="list-disc list-inside space-y-1 text-gray-700">
                  <li>Pemesanan dapat dilakukan melalui telepon, WhatsApp, atau langsung</li>
                  <li>Konfirmasi pesanan akan dikirim melalui WhatsApp</li>
                  <li>Minimum order berlaku untuk pengiriman</li>
                  <li>Stok dapat berubah sewaktu-waktu</li>
                </ul>
              </div>
              
              <div>
                <h3 className="font-semibold text-gray-900 mb-2">Metode Pembayaran</h3>
                <ul className="list-disc list-inside space-y-1 text-gray-700">
                  <li>Transfer bank (BCA, BRI, Mandiri)</li>
                  <li>E-wallet (OVO, GoPay, DANA)</li>
                  <li>Pembayaran tunai (COD)</li>
                  <li>Pembayaran harus diselesaikan sebelum pengiriman</li>
                </ul>
              </div>

              <div>
                <h3 className="font-semibold text-gray-900 mb-2">Harga dan Biaya</h3>
                <ul className="list-disc list-inside space-y-1 text-gray-700">
                  <li>Harga dapat berubah tanpa pemberitahuan sebelumnya</li>
                  <li>Biaya pengiriman berlaku untuk area tertentu</li>
                  <li>Harga sudah termasuk PPN (jika berlaku)</li>
                </ul>
              </div>
            </CardContent>
          </Card>

          {/* Delivery */}
          <Card>
            <CardHeader>
              <CardTitle className="flex items-center space-x-2">
                <CheckCircle className="h-5 w-5 text-amber-600" />
                <span>Pengiriman</span>
              </CardTitle>
            </CardHeader>
            <CardContent className="space-y-4">
              <div>
                <h3 className="font-semibold text-gray-900 mb-2">Area Pengiriman</h3>
                <p className="text-gray-700">
                  Kami melayani pengiriman di wilayah:
                </p>
                <ul className="list-disc list-inside space-y-1 text-gray-700 mt-2">
                  <li>Kecamatan Plumbon dan sekitarnya</li>
                  <li>Kota Cirebon</li>
                  <li>Kabupaten Cirebon</li>
                  <li>Area lain dengan biaya tambahan</li>
                </ul>
              </div>

              <div>
                <h3 className="font-semibold text-gray-900 mb-2">Waktu Pengiriman</h3>
                <ul className="list-disc list-inside space-y-1 text-gray-700">
                  <li>Pesanan diproses dalam 1-2 jam kerja</li>
                  <li>Pengiriman same day untuk order sebelum pukul 12:00</li>
                  <li>Pengiriman next day untuk order setelah pukul 12:00</li>
                  <li>Waktu pengiriman dapat dipengaruhi oleh faktor eksternal</li>
                </ul>
              </div>
            </CardContent>
          </Card>

          {/* Product Quality */}
          <Card>
            <CardHeader>
              <CardTitle className="flex items-center space-x-2">
                <CheckCircle className="h-5 w-5 text-amber-600" />
                <span>Kualitas Produk</span>
              </CardTitle>
            </CardHeader>
            <CardContent className="space-y-4">
              <p className="text-gray-700">
                Kami berkomitmen untuk menyediakan produk beras berkualitas:
              </p>
              <ul className="list-disc list-inside space-y-2 text-gray-700">
                <li>Beras bebas dari hama dan kotoran</li>
                <li>Kemasan yang bersih dan aman</li>
                <li>Produk dengan tanggal kadaluarsa yang memadai</li>
                <li>Standar kualitas yang konsisten</li>
              </ul>
              
              <div>
                <h3 className="font-semibold text-gray-900 mb-2">Garansi Produk</h3>
                <ul className="list-disc list-inside space-y-1 text-gray-700">
                  <li>Penggantian produk untuk cacat produksi</li>
                  <li>Pengembalian dana untuk produk tidak sesuai</li>
                  <li>Klaim harus diajukan dalam 24 jam</li>
                  <li>Bukti foto/video diperlukan untuk klaim</li>
                </ul>
              </div>
            </CardContent>
          </Card>

          {/* Limitation of Liability */}
          <Card>
            <CardHeader>
              <CardTitle className="flex items-center space-x-2">
                <AlertTriangle className="h-5 w-5 text-amber-600" />
                <span>Pembatasan Tanggung Jawab</span>
              </CardTitle>
            </CardHeader>
            <CardContent className="space-y-4">
              <p className="text-gray-700">
                Sejauh diizinkan oleh hukum, SHEILA NURFATHIYAH tidak bertanggung jawab atas:
              </p>
              <ul className="list-disc list-inside space-y-2 text-gray-700">
                <li>Kerugian tidak langsung atau konsekuensial</li>
                <li>Keterlambatan pengiriman di luar kendali kami</li>
                <li>Kesalahan informasi dari pihak ketiga</li>
                <li>Gangguan layanan karena force majeure</li>
                <li>Kerusakan produk setelah diterima pelanggan</li>
              </ul>
            </CardContent>
          </Card>

          {/* Intellectual Property */}
          <Card>
            <CardHeader>
              <CardTitle className="flex items-center space-x-2">
                <Scale className="h-5 w-5 text-amber-600" />
                <span>Hak Kekayaan Intelektual</span>
              </CardTitle>
            </CardHeader>
            <CardContent className="space-y-4">
              <p className="text-gray-700">
                Semua konten di website dan materi pemasaran SHEILA NURFATHIYAH dilindungi oleh hak cekayaan intelektual. Ini termasuk namun tidak terbatas pada:
              </p>
              <ul className="list-disc list-inside space-y-2 text-gray-700">
                <li>Nama "SHEILA NURFATHIYAH" dan logo</li>
                <li>Foto produk dan materi pemasaran</li>
                <li>Teks dan desain grafis</li>
                <li>Informasi harga dan produk</li>
              </ul>
              <p className="text-gray-700">
                Dilarang keras menyalin, mendistribusikan, atau menggunakan materi kami tanpa izin tertulis.
              </p>
            </CardContent>
          </Card>

          {/* Termination */}
          <Card>
            <CardHeader>
              <CardTitle className="flex items-center space-x-2">
                <AlertTriangle className="h-5 w-5 text-amber-600" />
                <span>Terminasi Layanan</span>
              </CardTitle>
            </CardHeader>
            <CardContent className="space-y-4">
              <p className="text-gray-700">
                Kami berhak untuk menghentikan atau menangguhkan layanan Anda jika:
              </p>
              <ul className="list-disc list-inside space-y-2 text-gray-700">
                <li>Anda melanggar syarat dan ketentuan ini</li>
                <li>Anda menggunakan layanan untuk aktivitas ilegal</li>
                <li>Anda melakukan penipuan atau penggelapan</li>
                <li>Anda membahayakan keselamatan staf kami</li>
              </ul>
            </CardContent>
          </Card>

          {/* Governing Law */}
          <Card>
            <CardHeader>
              <CardTitle className="flex items-center space-x-2">
                <Scale className="h-5 w-5 text-amber-600" />
                <span>Hukum yang Berlaku</span>
              </CardTitle>
            </CardHeader>
            <CardContent>
              <p className="text-gray-700">
                Syarat dan Ketentuan ini diatur oleh dan ditafsirkan sesuai dengan hukum Republik Indonesia. Setiap sengketa akan diselesaikan melalui negosiasi terlebih dahulu, dan jika tidak mencapai kesepakatan, akan diselesaikan melalui pengadilan di Cirebon.
              </p>
            </CardContent>
          </Card>

          {/* Contact Information */}
          <Card>
            <CardHeader>
              <CardTitle className="flex items-center space-x-2">
                <Users className="h-5 w-5 text-amber-600" />
                <span>Hubungi Kami</span>
              </CardTitle>
            </CardHeader>
            <CardContent className="space-y-4">
              <p className="text-gray-700">
                Jika Anda memiliki pertanyaan tentang Syarat dan Ketentuan ini, silakan hubungi kami:
              </p>
              <div className="bg-amber-50 p-4 rounded-lg">
                <p className="font-semibold text-amber-800">SHEILA NURFATHIYAH</p>
                <p className="text-gray-700">📞 0852-8570-3497</p>
                <p className="text-gray-700">✉️ sheilanurfathiyah@outlook.co.id</p>
                <p className="text-gray-700">📍 JL. KISABALANANG, Desa Bodesari, Kec. Plumbon, Kab. Cirebon, Prov. Jawa Barat</p>
              </div>
            </CardContent>
          </Card>

          {/* Changes to Terms */}
          <Card>
            <CardHeader>
              <CardTitle className="flex items-center space-x-2">
                <FileText className="h-5 w-5 text-amber-600" />
                <span>Perubahan Syarat dan Ketentuan</span>
              </CardTitle>
            </CardHeader>
            <CardContent>
              <p className="text-gray-700">
                Kami berhak mengubah Syarat dan Ketentuan ini kapan saja. Perubahan akan berlaku efektif segera setelah diposting di website kami. Penggunaan layanan yang berkelanjutan setelah perubahan menunjukkan penerimaan Anda terhadap syarat dan ketentuan yang diperbarui.
              </p>
            </CardContent>
          </Card>
        </div>

        {/* Back to Home */}
        <div className="text-center mt-12">
          <Link 
            href="/" 
            className="inline-flex items-center space-x-2 bg-amber-600 text-white px-6 py-3 rounded-lg hover:bg-amber-700 transition-colors"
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
              <Link href="/privacy" className="text-gray-400 hover:text-white transition-colors">Privacy Policy</Link>
              <span className="text-gray-400">|</span>
              <Link href="/terms" className="text-amber-400">Terms & Conditions</Link>
            </div>
          </div>
        </div>
      </footer>
    </div>
  )
}