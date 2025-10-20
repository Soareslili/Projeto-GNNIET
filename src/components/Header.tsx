import { ShoppingCart } from "lucide-react";


const Header = () => {
  return (
    <header className="fixed top-0 left-0 right-0 z-50 px-8 py-6">
      <nav className="max-w-7xl mx-auto flex items-center justify-between">
      
        <div className="flex items-center gap-2">
          <div className="w-2 h-2 bg-primary rounded-full"></div>
          <h1 className="text-2xl font-bold tracking-widest text-primary">GNNIET</h1>
        </div>

    
        <ul className="hidden md:flex items-center gap-10 text-sm tracking-wider">
          <li><a href="#about" className="text-foreground/70 hover:text-primary transition-colors">ABOUT US</a></li>
          <li><a href="#editions" className="text-foreground/70 hover:text-primary transition-colors">NEW EDITIONS</a></li>
          <li><a href="#artisan" className="text-foreground/70 hover:text-primary transition-colors">ARTISAN</a></li>
          <li><a href="#premium" className="text-foreground/70 hover:text-primary transition-colors">PREMIUM LOOK</a></li>
          <li><a href="#collection" className="text-foreground/70 hover:text-primary transition-colors">COLLECTION</a></li>
          <li><a href="#store" className="text-foreground/70 hover:text-primary transition-colors">STORE</a></li>
        </ul>

      
        <button 
          className="rounded-full text-primary cursor-pointer transform transition-transform duration-200 ease-in-out hover:scale-110"
        >
          <ShoppingCart className="h-5 w-5" />
        </button>
      </nav>
    </header>
  );
};

export default Header;