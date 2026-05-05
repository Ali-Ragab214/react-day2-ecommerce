import { Button } from "@/components/ui/button"
import { Separator } from "@/components/ui/separator"

function NavBar() {
  return (
    <>
      <nav className="flex items-center justify-between px-8 py-4">
        
        <h1 className="text-2xl font-bold tracking-tight">
          Ali<span className="text-blue-500">Store</span>
        </h1>

        <div className="flex items-center gap-8">
          <a href="#" className="text-sm font-medium hover:text-blue-500 transition-colors">
            Home
          </a>
          <a href="#" className="text-sm font-medium hover:text-blue-500 transition-colors">
            Products
          </a>
          <a href="#" className="text-sm font-medium hover:text-blue-500 transition-colors">
            About
          </a>
        </div>

        <div className="flex items-center gap-3">
          <Button variant="outline">Login</Button>
          <Button>Sign Up</Button>
        </div>

      </nav>
      <Separator />
    </>
  )
}

export default NavBar