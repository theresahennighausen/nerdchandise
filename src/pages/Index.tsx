import { useState, useMemo } from "react";
import { Search, ShoppingCart, ChevronDown, ChevronUp, Minus, Plus, X } from "lucide-react";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Checkbox } from "@/components/ui/checkbox";
import { Slider } from "@/components/ui/slider";
import ProductCard from "@/components/ProductCard";
import { products } from "@/data/products";

interface CartItem {
  id: number;
  name: string;
  price: number;
  quantity: number;
}

const Index = () => {
  const [searchQuery, setSearchQuery] = useState("");
  const [selectedCategories, setSelectedCategories] = useState<string[]>([]);
  const [selectedTags, setSelectedTags] = useState<string[]>([]);
  const [maxPrice, setMaxPrice] = useState<number[]>([150]);
  const [showFilters, setShowFilters] = useState(true);
  const [cart, setCart] = useState<CartItem[]>([]);

  const categories = [
    "T-Shirts",
    "Hoodies",
    "DevBoost Specialty Coffee Roast",
    "Stickers",
    "Mugs",
    "Crazy Keyboards",
    "Socks"
  ];
  const tags = ["#prio0", "#AndersStattGleich", "#pixelart", "#devfluencer", "#coffeedaily"];

  const toggleCategory = (category: string) => {
    setSelectedCategories(prev =>
      prev.includes(category)
        ? prev.filter(c => c !== category)
        : [...prev, category]
    );
  };

  const toggleTag = (tag: string) => {
    setSelectedTags(prev =>
      prev.includes(tag) ? prev.filter(t => t !== tag) : [...prev, tag]
    );
  };

  // Filter products based on all criteria
  const filteredProducts = useMemo(() => {
    return products.filter(product => {
      // Category filter
      if (selectedCategories.length > 0 && !selectedCategories.includes(product.category)) {
        return false;
      }

      // Tag filter
      if (selectedTags.length > 0 && !selectedTags.some(tag => product.tags.includes(tag))) {
        return false;
      }

      // Price filter
      if (product.price > maxPrice[0]) {
        return false;
      }

      // Search filter
      if (searchQuery.trim()) {
        const query = searchQuery.toLowerCase();
        const matchesName = product.name.toLowerCase().includes(query);
        const matchesDescription = product.description.toLowerCase().includes(query);
        if (!matchesName && !matchesDescription) {
          return false;
        }
      }

      return true;
    });
  }, [selectedCategories, selectedTags, maxPrice, searchQuery]);

  // Cart functions
  const addToCart = (productId: number) => {
    const product = products.find(p => p.id === productId);
    if (!product) return;

    setCart(prev => {
      const existingItem = prev.find(item => item.id === productId);
      if (existingItem) {
        return prev.map(item =>
          item.id === productId
            ? { ...item, quantity: item.quantity + 1 }
            : item
        );
      }
      return [...prev, { id: product.id, name: product.name, price: product.price, quantity: 1 }];
    });
  };

  const updateQuantity = (productId: number, delta: number) => {
    setCart(prev => {
      return prev.map(item =>
        item.id === productId
          ? { ...item, quantity: Math.max(0, item.quantity + delta) }
          : item
      ).filter(item => item.quantity > 0);
    });
  };

  const removeFromCart = (productId: number) => {
    setCart(prev => prev.filter(item => item.id !== productId));
  };

  const cartTotal = cart.reduce((sum, item) => sum + item.price * item.quantity, 0);
  const cartItemCount = cart.reduce((sum, item) => sum + item.quantity, 0);

  const clearFilters = () => {
    setSelectedCategories([]);
    setSelectedTags([]);
    setMaxPrice([150]);
    setSearchQuery("");
  };

  return (
    <div className="min-h-screen bg-background text-foreground">
      {/* Terminal Header */}
      <header className="border-b border-terminal-border bg-card terminal-font">
        <div className="container mx-auto px-4 py-3 flex items-center justify-between">
          <div className="flex items-center gap-2">
            <span className="text-terminal-prompt">devboost@nerdchandise</span>
            <span className="text-muted-foreground">:</span>
            <span className="text-terminal-green">~</span>
            <span className="text-primary">$</span>
            <span className="ml-2 text-foreground font-bold">NERDCHANDISE</span>
            <span className="w-2 h-4 bg-terminal-cursor inline-block cursor-blink ml-1"></span>
          </div>
          <div className="flex items-center gap-2">
            <Button variant="outline" size="sm" className="terminal-font gap-2">
              <ShoppingCart className="h-4 w-4" />
              <span className="hidden sm:inline">cart({cartItemCount})</span>
            </Button>
          </div>
        </div>
      </header>

      <div className="container mx-auto px-4 py-6">
        {/* Breadcrumb */}
        <div className="terminal-font text-sm text-muted-foreground mb-6">
          <span className="text-terminal-prompt">~/</span>
          <span className="text-foreground">home</span>
          <span className="text-muted-foreground"> &gt; </span>
          <span className="text-foreground">accessories</span>
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-[280px_1fr_280px] gap-6">
          {/* Left Sidebar - Filters */}
          <aside className="space-y-4">
            <div className="terminal-box p-4">
              <div className="flex items-center justify-between mb-4">
                <h2 className="terminal-font text-primary font-semibold">
                  ./filters
                </h2>
                <Button
                  variant="ghost"
                  size="sm"
                  onClick={() => setShowFilters(!showFilters)}
                  className="lg:hidden"
                >
                  {showFilters ? <ChevronUp /> : <ChevronDown />}
                </Button>
              </div>

              <div className={`space-y-6 ${!showFilters && 'hidden lg:block'}`}>
                {/* Categories */}
                <div>
                  <h3 className="terminal-font text-sm text-terminal-green mb-3">
                    --categories
                  </h3>
                  <div className="space-y-2">
                    {categories.map(category => (
                      <label
                        key={category}
                        className="flex items-center gap-2 cursor-pointer group"
                      >
                        <Checkbox
                          checked={selectedCategories.includes(category)}
                          onCheckedChange={() => toggleCategory(category)}
                        />
                        <span className="text-sm group-hover:text-primary transition-colors">
                          {category}
                        </span>
                      </label>
                    ))}
                  </div>
                </div>

                {/* Tags */}
                <div>
                  <h3 className="terminal-font text-sm text-terminal-green mb-3">
                    --tags
                  </h3>
                  <div className="flex flex-wrap gap-2">
                    {tags.map(tag => (
                      <button
                        key={tag}
                        onClick={() => toggleTag(tag)}
                        className={`terminal-font text-xs px-2 py-1 rounded border transition-all ${
                          selectedTags.includes(tag)
                            ? "bg-primary text-primary-foreground border-primary terminal-glow"
                            : "bg-secondary text-foreground border-border hover:border-primary"
                        }`}
                      >
                        {tag}
                      </button>
                    ))}
                  </div>
                </div>

                {/* Price Range Slider */}
                <div>
                  <h3 className="terminal-font text-sm text-terminal-green mb-3">
                    --price_max
                  </h3>
                  <div className="space-y-3">
                    <Slider
                      min={0}
                      max={200}
                      step={5}
                      value={maxPrice}
                      onValueChange={setMaxPrice}
                      className="w-full"
                    />
                    <div className="terminal-font text-sm text-primary">
                      ≤ {maxPrice[0].toFixed(2).replace('.', ',')} €
                    </div>
                  </div>
                </div>

                <Button
                  variant="outline"
                  className="w-full terminal-font text-sm"
                  onClick={clearFilters}
                >
                  clear_filters()
                </Button>
              </div>
            </div>

            {/* ASCII Art Decoration */}
            <div className="terminal-box p-4 hidden lg:block">
              <pre className="text-xs text-muted-foreground terminal-font leading-tight">
{`   _______________
  |.------------.|
  ||            ||
  ||  DEV       ||
  ||  BOOST     ||
  ||            ||
  ||____________||
  /______________\\
   \\\\____________//`}
              </pre>
            </div>
          </aside>

          {/* Main Content */}
          <main>
            {/* Search */}
            <div className="terminal-box p-4 mb-6">
              <div className="flex items-center gap-2">
                <span className="terminal-font text-terminal-green">search&gt;</span>
                <div className="relative flex-1">
                  <Search className="absolute left-3 top-1/2 -translate-y-1/2 h-4 w-4 text-muted-foreground" />
                  <Input
                    type="text"
                    placeholder="find_item(name)"
                    value={searchQuery}
                    onChange={(e) => setSearchQuery(e.target.value)}
                    className="pl-10 terminal-font bg-background border-border"
                  />
                </div>
              </div>
            </div>

            {/* Product Grid */}
            <div className="grid grid-cols-1 sm:grid-cols-2 xl:grid-cols-3 gap-4">
              {filteredProducts.map((product) => (
                <ProductCard key={product.id} product={product} onAddToCart={addToCart} />
              ))}
            </div>

            {/* Empty State */}
            {filteredProducts.length === 0 && (
              <div className="terminal-box p-12 text-center">
                <p className="terminal-font text-terminal-green mb-2">
                  $ ls -all
                </p>
                <p className="text-muted-foreground">
                  No items found. Try different filters.
                </p>
              </div>
            )}
          </main>

          {/* Right Sidebar - Cart Preview */}
          <aside className="hidden xl:block">
            <div className="terminal-box p-4 sticky top-6">
              <h2 className="terminal-font text-primary font-semibold mb-4">
                ./cart
              </h2>
              <div className="space-y-3 mb-4 max-h-[400px] overflow-y-auto">
                {cart.length === 0 ? (
                  <div className="text-sm text-muted-foreground terminal-font text-center py-8">
                    cart.isEmpty()
                    <br />
                    <span className="text-xs">// Add items to cart</span>
                  </div>
                ) : (
                  cart.map((item) => (
                    <div key={item.id} className="border border-border rounded p-2 space-y-2">
                      <div className="flex items-start justify-between gap-2">
                        <span className="text-sm font-medium flex-1 line-clamp-1">{item.name}</span>
                        <button
                          onClick={() => removeFromCart(item.id)}
                          className="text-muted-foreground hover:text-destructive transition-colors"
                        >
                          <X className="h-3 w-3" />
                        </button>
                      </div>
                      <div className="flex items-center justify-between">
                        <div className="flex items-center gap-2">
                          <button
                            onClick={() => updateQuantity(item.id, -1)}
                            className="h-6 w-6 flex items-center justify-center border border-border rounded hover:border-primary transition-colors"
                          >
                            <Minus className="h-3 w-3" />
                          </button>
                          <span className="terminal-font text-sm w-6 text-center">{item.quantity}</span>
                          <button
                            onClick={() => updateQuantity(item.id, 1)}
                            className="h-6 w-6 flex items-center justify-center border border-border rounded hover:border-primary transition-colors"
                          >
                            <Plus className="h-3 w-3" />
                          </button>
                        </div>
                        <span className="terminal-font text-sm text-primary font-semibold">
                          {(item.price * item.quantity).toFixed(2).replace('.', ',')} €
                        </span>
                      </div>
                    </div>
                  ))
                )}
              </div>
              <div className="border-t border-border pt-4">
                <div className="flex justify-between terminal-font text-sm mb-4">
                  <span className="text-muted-foreground">total:</span>
                  <span className="text-primary font-semibold">{cartTotal.toFixed(2).replace('.', ',')} €</span>
                </div>
                <Button disabled={cart.length === 0} className="w-full terminal-font">
                  checkout()
                </Button>
              </div>
            </div>
          </aside>
        </div>
      </div>

      {/* Footer */}
      <footer className="border-t border-terminal-border mt-12 py-6">
        <div className="container mx-auto px-4 text-center">
          <p className="terminal-font text-sm text-muted-foreground">
            <span className="text-terminal-prompt">devboost@nerdchandise</span>
            <span className="text-muted-foreground"> $ </span>
            <span className="text-foreground">echo "Made for nerds, by nerds"</span>
          </p>
          <p className="text-xs text-muted-foreground mt-2">
            NERDCHANDISE v0.3 // Functional Filters and Cart
          </p>
        </div>
      </footer>
    </div>
  );
};

export default Index;
