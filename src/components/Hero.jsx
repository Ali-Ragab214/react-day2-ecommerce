import products from '../data/products'
import { Card } from './ui/card'

const Hero = () => {
    return(
    <>
    <div className="container mx-auto px-4 py-8">
      <h2 className="text-3xl font-bold mb-6">Featured Products</h2>
      <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 lg:grid-cols-4 gap-6">
        {products.map((product) => (
          <Card key={product.id} className="bg-white shadow-md rounded-lg overflow-hidden">
            <img src={product.image} alt={product.name} className="w-full h-48 object-cover" />
            <div className="p-4">
              <h3 className="text-lg font-semibold">{product.name}</h3>
              <p className="text-gray-600">${product.price}</p>
              <p className="text-gray-500 text-sm">{product.description}</p>
              {product.status === "In Stock" ? (
                <span className="text-green-500 font-medium">In Stock</span>
              ) : product.status === "Low Stock" ? (
                <span className="text-yellow-500 font-medium">Low Stock</span>
              ) : (
                <span className="text-red-500 font-medium">Out of Stock</span>
              )}
            </div>
          </Card>
        ))}
      </div>
    </div>
    </>
    )
} 

export default Hero