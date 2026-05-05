import { Separator } from "@/components/ui/separator"

function Footer() {
  return (
    <>    <footer className="bg-gray-50 mt-12">
      <Separator />

      <div className="container mx-auto px-8 py-10">

        <div className="flex flex-col md:flex-row justify-between gap-8 mb-8">

          <div>
            <h2 className="text-xl font-bold mb-2">
              My<span className="text-blue-500">Store</span>
            </h2>
            <p className="text-sm text-gray-500">
              Your one-stop shop for the best products.
            </p>
          </div>

          <div className="flex gap-16">
            <div>
              <h3 className="font-semibold mb-3">Shop</h3>
              <ul className="flex flex-col gap-2 text-sm text-gray-500">
                <li>Electronics</li>
                <li>Clothing</li>
                <li>Furniture</li>
              </ul>
            </div>

            <div>
              <h3 className="font-semibold mb-3">Company</h3>
              <ul className="flex flex-col gap-2 text-sm text-gray-500">
                <li>About Us</li>
                <li>Contact</li>
                <li>Privacy Policy</li>
              </ul>
            </div>
          </div>

        </div>

        <Separator />

        <p className="text-center text-sm text-gray-400 mt-6">
          © 2025 AliStore. All rights reserved.
        </p>

      </div>
    </footer>
    </>
  )
}

export default Footer