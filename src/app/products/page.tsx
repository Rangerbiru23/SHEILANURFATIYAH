'use client'

import { useState } from 'react'
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card'
import { Button } from '@/components/ui/button'
import { Badge } from '@/components/ui/badge'
import { ShoppingCart, Star, CheckCircle, Package, Truck, Shield, Phone } from 'lucide-react'
import Image from 'next/image'
import Link from 'next/link'

const products = [
  {
    id: 1,
    name: 'Beras Putih Premium',
    category: 'Beras Putih',
    price: 'Rp 12.000',
    unit: '/kg',
    image: '/rice-white.jpg',
    description: 'Beras putih kualitas premium dengan butiran yang pulen, tidak lengket, dan memiliki rasa yang gurih. Cocok untuk sehari-hari.',
    features: ['Butiran pulen', 'Tidak lengket', 'Rasa gurih', 'Kemasan higienis'],
    stock: 'Tersedia',
    rating: 4.8,
    minOrder: '5 kg'
  },
  {
    id: 2,
    name: 'Beras Merah Organik',
    category: 'Beras Merah',
    price: 'Rp 18.000',
    unit: '/kg',
    image: '/rice-brown.jpg',
    description: 'Beras merah organik kaya akan serat dan nutrisi. Baik untuk kesehatan dan diet seimbang.',
    features: ['Kaya serat', 'Organik', 'Nutrisi tinggi', 'Rendah glikemik'],
    stock: 'Tersedia',
    rating: 4.7,
    minOrder: '3 kg'
  },
  {
    id: 3,
    name: 'Beras Pandan Wangi',
    category: 'Beras Wangi',
    price: 'Rp 15.000',
    unit: '/kg',
    image: '/rice-pandan.jpg',
    description: 'Beras dengan aroma khas pandan yang harum dan cita rasa yang istimewa. Cocok untuk acara spesial.',
    features: ['Aroma pandan', 'Cita rasa istimewa', 'Butiran panjang', 'Tahan lama'],
    stock: 'Terbatas',
    rating: 4.9,
    minOrder: '5 kg'
  },
  {
    id: 4,
    name: 'Beras IR 64',
    category: 'Beras Putih',
    price: 'Rp 11.000',
    unit: '/kg',
    image: '/rice-white.jpg',
    description: 'Beras IR 64 kualitas standar dengan harga terjangkau. Pilihan ekonomis untuk kebutuhan sehari-hari.',
    features: ['Harga ekonomis', 'Kualitas standar', 'Stok melimpah', 'Pulen'],
    stock: 'Tersedia',
    rating: 4.5,
    minOrder: '10 kg'
  },
  {
    id: 5,
    name: 'Beras Setra Ramos',
    category: 'Beras Putih',
    price: 'Rp 13.500',
    unit: '/kg',
    image: '/rice-white.jpg',
    description: 'Beras Setra Ramos dengan butiran yang panjang dan pulen. Kualitas premium untuk keluarga.',
    features: ['Butiran panjang', 'Super pulen', 'Kualitas premium', 'Tidak hancur'],
    stock: 'Tersedia',
    rating: 4.8,
    minOrder: '5 kg'
  },
  {
    id: 6,
    name: 'Beras Hitam',
    category: 'Beras Khusus',
    price: 'Rp 25.000',
    unit: '/kg',
    image: '/rice-brown.jpg',
    description: 'Beras hitam kaya akan antioksidan dan nutrisi. Baik untuk kesehatan jantung dan pencernaan.',
    features: ['Kaya antioksidan', 'Nutrisi lengkap', 'Organik', 'Kesehatan jantung'],
    stock: 'Terbatas',
    rating: 4.6,
    minOrder: '2 kg'
  }
]

const categories = ['Semua', 'Beras Putih', 'Beras Merah', 'Beras Wangi', 'Beras Khusus']

export default function Products() {
  const [selectedCategory, setSelectedCategory] = useState('Semua')
  const [selectedProduct, setSelectedProduct] = useState<typeof products[0] | null>(null)

  const filteredProducts = selectedCategory === 'Semua' 
    ? products 
    : products.filter(product => product.category === selectedCategory)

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
              <Link href="/products" className="text-green-600 font-medium">Produk</Link>
              <Link href="/privacy" className="text-gray-700 hover:text-green-600 transition-colors">Privacy</Link>
              <Link href="/terms" className="text-gray-700 hover:text-green-600 transition-colors">Terms</Link>
            </div>
          </div>
        </div>
      </nav>

      {/* Hero Section */}
      <section className="py-20 px-4 bg-gradient-to-r from-green-600 to-amber-600 text-white">
        <div className="max-w-7xl mx-auto text-center">
          <h1 className="text-4xl md:text-5xl font-bold mb-6">
            Produk <span className="text-amber-200">Unggulan Kami</span>
          </h1>
          <p className="text-xl mb-8 max-w-3xl mx-auto">
            Berbagai jenis beras berkualitas tinggi yang telah dipilih secara ketat untuk memenuhi kebutuhan Anda
          </p>
          <div className="flex flex-wrap justify-center gap-4">
            <div className="bg-white/20 backdrop-blur-sm rounded-lg px-6 py-3">
              <div className="text-2xl font-bold">6+</div>
              <div className="text-sm">Jenis Beras</div>
            </div>
            <div className="bg-white/20 backdrop-blur-sm rounded-lg px-6 py-3">
              <div className="text-2xl font-bold">100%</div>
              <div className="text-sm">Kualitas Terjamin</div>
            </div>
            <div className="bg-white/20 backdrop-blur-sm rounded-lg px-6 py-3">
              <div className="text-2xl font-bold">24h</div>
              <div className="text-sm">Pengiriman Cepat</div>
            </div>
          </div>
        </div>
      </section>

      {/* Category Filter */}
      <section className="py-8 px-4 bg-white sticky top-16 z-40 shadow-sm">
        <div className="max-w-7xl mx-auto">
          <div className="flex flex-wrap justify-center gap-2">
            {categories.map((category) => (
              <Button
                key={category}
                variant={selectedCategory === category ? "default" : "outline"}
                onClick={() => setSelectedCategory(category)}
                className={selectedCategory === category ? "bg-green-600 hover:bg-green-700" : ""}
              >
                {category}
              </Button>
            ))}
          </div>
        </div>
      </section>

      {/* Products Grid */}
      <section className="py-16 px-4">
        <div className="max-w-7xl mx-auto">
          <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-8">
            {filteredProducts.map((product) => (
              <Card key={product.id} className="hover:shadow-xl transition-shadow overflow-hidden group">
                <div className="relative h-48 overflow-hidden">
                  <Image 
                    src={product.image} 
                    alt={product.name} 
                    fill
                    className="object-cover group-hover:scale-105 transition-transform duration-300"
                  />
                  <div className="absolute top-2 right-2">
                    <Badge variant={product.stock === 'Tersedia' ? 'default' : 'secondary'}>
                      {product.stock}
                    </Badge>
                  </div>
                  <div className="absolute top-2 left-2">
                    <Badge variant="outline" className="bg-white/90">
                      {product.category}
                    </Badge>
                  </div>
                </div>
                
                <CardHeader>
                  <div className="flex justify-between items-start">
                    <CardTitle className="text-lg">{product.name}</CardTitle>
                    <div className="flex items-center space-x-1">
                      <Star className="h-4 w-4 fill-yellow-400 text-yellow-400" />
                      <span className="text-sm text-gray-600">{product.rating}</span>
                    </div>
                  </div>
                  <div className="text-2xl font-bold text-green-600">
                    {product.price}<span className="text-sm text-gray-500">{product.unit}</span>
                  </div>
                </CardHeader>
                
                <CardContent>
                  <p className="text-gray-600 mb-4 text-sm">{product.description}</p>
                  
                  <div className="space-y-3">
                    <div className="flex flex-wrap gap-1">
                      {product.features.slice(0, 2).map((feature, index) => (
                        <Badge key={index} variant="secondary" className="text-xs">
                          {feature}
                        </Badge>
                      ))}
                      {product.features.length > 2 && (
                        <Badge variant="secondary" className="text-xs">
                          +{product.features.length - 2}
                        </Badge>
                      )}
                    </div>
                    
                    <div className="text-sm text-gray-500">
                      Min. Order: {product.minOrder}
                    </div>
                    
                    <div className="flex space-x-2">
                      <Button 
                        size="sm" 
                        className="flex-1 bg-green-600 hover:bg-green-700"
                        onClick={() => setSelectedProduct(product)}
                      >
                        <ShoppingCart className="mr-2 h-4 w-4" />
                        Pesan
                      </Button>
                      <Button 
                        size="sm" 
                        variant="outline"
                        onClick={() => setSelectedProduct(product)}
                      >
                        Detail
                      </Button>
                    </div>
                  </div>
                </CardContent>
              </Card>
            ))}
          </div>
        </div>
      </section>

      {/* Product Detail Modal */}
      {selectedProduct && (
        <div className="fixed inset-0 bg-black/50 z-50 flex items-center justify-center p-4">
          <div className="bg-white rounded-2xl max-w-2xl w-full max-h-[90vh] overflow-y-auto">
            <div className="relative h-64">
              <Image 
                src={selectedProduct.image} 
                alt={selectedProduct.name} 
                fill
                className="object-cover rounded-t-2xl"
              />
              <button
                onClick={() => setSelectedProduct(null)}
                className="absolute top-4 right-4 bg-white/90 backdrop-blur-sm rounded-full p-2 hover:bg-white"
              >
                ✕
              </button>
            </div>
            
            <div className="p-6">
              <div className="flex justify-between items-start mb-4">
                <div>
                  <h2 className="text-2xl font-bold text-gray-900 mb-2">{selectedProduct.name}</h2>
                  <Badge variant="outline">{selectedProduct.category}</Badge>
                </div>
                <div className="text-right">
                  <div className="text-2xl font-bold text-green-600">
                    {selectedProduct.price}<span className="text-sm text-gray-500">{selectedProduct.unit}</span>
                  </div>
                  <div className="flex items-center space-x-1">
                    <Star className="h-4 w-4 fill-yellow-400 text-yellow-400" />
                    <span className="text-sm text-gray-600">{selectedProduct.rating}</span>
                  </div>
                </div>
              </div>
              
              <p className="text-gray-600 mb-6">{selectedProduct.description}</p>
              
              <div className="mb-6">
                <h3 className="font-semibold text-gray-900 mb-3">Keunggulan Produk:</h3>
                <div className="grid grid-cols-2 gap-2">
                  {selectedProduct.features.map((feature, index) => (
                    <div key={index} className="flex items-center space-x-2">
                      <CheckCircle className="h-4 w-4 text-green-600" />
                      <span className="text-sm text-gray-700">{feature}</span>
                    </div>
                  ))}
                </div>
              </div>
              
              <div className="grid grid-cols-2 gap-4 mb-6">
                <div className="bg-gray-50 p-3 rounded-lg">
                  <div className="text-sm text-gray-500">Ketersediaan</div>
                  <div className="font-semibold text-green-600">{selectedProduct.stock}</div>
                </div>
                <div className="bg-gray-50 p-3 rounded-lg">
                  <div className="text-sm text-gray-500">Minimum Order</div>
                  <div className="font-semibold">{selectedProduct.minOrder}</div>
                </div>
              </div>
              
              <div className="flex space-x-3">
                <Button className="flex-1 bg-green-600 hover:bg-green-700">
                  <ShoppingCart className="mr-2 h-4 w-4" />
                  Pesan Sekarang
                </Button>
                <Button variant="outline">
                  <Phone className="mr-2 h-4 w-4" />
                  Hubungi
                </Button>
              </div>
            </div>
          </div>
        </div>
      )}

      {/* Features Section */}
      <section className="py-16 bg-white">
        <div className="max-w-7xl mx-auto px-4">
          <div className="text-center mb-12">
            <h2 className="text-3xl font-bold text-gray-900 mb-4">Mengapa Produk Kami Terbaik?</h2>
            <p className="text-xl text-gray-600">Keunggulan yang membuat kami berbeda</p>
          </div>
          
          <div className="grid md:grid-cols-3 gap-8">
            <Card className="text-center">
              <CardHeader>
                <div className="mx-auto w-12 h-12 bg-green-100 rounded-full flex items-center justify-center mb-4">
                  <Shield className="h-6 w-6 text-green-600" />
                </div>
                <CardTitle>Kualitas Terjamin</CardTitle>
              </CardHeader>
              <CardContent>
                <p className="text-gray-600">
                  Semua produk melalui proses seleksi ketat untuk memastikan kualitas terbaik
                </p>
              </CardContent>
            </Card>

            <Card className="text-center">
              <CardHeader>
                <div className="mx-auto w-12 h-12 bg-blue-100 rounded-full flex items-center justify-center mb-4">
                  <Package className="h-6 w-6 text-blue-600" />
                </div>
                <CardTitle>Kemasan Higienis</CardTitle>
              </CardHeader>
              <CardContent>
                <p className="text-gray-600">
                  Kemasan yang bersih dan aman menjaga kualitas beras tetap terjaga
                </p>
              </CardContent>
            </Card>

            <Card className="text-center">
              <CardHeader>
                <div className="mx-auto w-12 h-12 bg-amber-100 rounded-full flex items-center justify-center mb-4">
                  <Truck className="h-6 w-6 text-amber-600" />
                </div>
                <CardTitle>Pengiriman Cepat</CardTitle>
              </CardHeader>
              <CardContent>
                <p className="text-gray-600">
                  Pengiriman tepat waktu menjaga kesegaran produk sampai ke tangan Anda
                </p>
              </CardContent>
            </Card>
          </div>
        </div>
      </section>

      {/* CTA Section */}
      <section className="py-16 bg-gradient-to-r from-green-600 to-amber-600 text-white">
        <div className="max-w-4xl mx-auto px-4 text-center">
          <h2 className="text-3xl font-bold mb-4">Butuh Beras Berkualitas?</h2>
          <p className="text-xl mb-8">
            Hubungi kami sekarang untuk pemesanan dan konsultasi produk
          </p>
          <div className="flex flex-col sm:flex-row gap-4 justify-center">
            <Button size="lg" variant="secondary">
              <Phone className="mr-2 h-4 w-4" />
              0852-8570-3497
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