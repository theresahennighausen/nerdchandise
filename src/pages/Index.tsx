import { useState } from "react";
import { Search, ShoppingCart, ChevronDown, ChevronUp } from "lucide-react";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Checkbox } from "@/components/ui/checkbox";
import ProductCard from "@/components/ProductCard";
import { products } from "@/data/products";

const Index = () => {
  const [searchQuery, setSearchQuery] = useState("");
  const [selectedCategories, setSelectedCategories] = useState<string[]>([]);
  const [selectedTags, setSelectedTags] = useState<string[]>([]);
  const [priceRange, setPriceRange] = useState<string>("");
  const [showFilters, setShowFilters] = useState(true);

  const categories = ["Apparel", "Accessories", "Stickers", "Desk Items"];
  const tags = ["#java", "#regex", "#darkmode", "#vim", "#git", "#docker"];
  const priceRanges = ["$0-$20", "$20-$50", "$50-$100", "$100+"];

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
              <span className="hidden sm:inline">cart(0)</span>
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

                {/* Price Range */}
                <div>
                  <h3 className="terminal-font text-sm text-terminal-green mb-3">
                    --price_range
                  </h3>
                  <div className="space-y-2">
                    {priceRanges.map(range => (
                      <label
                        key={range}
                        className="flex items-center gap-2 cursor-pointer group"
                      >
                        <input
                          type="radio"
                          name="price"
                          value={range}
                          checked={priceRange === range}
                          onChange={(e) => setPriceRange(e.target.value)}
                          className="accent-primary"
                        />
                        <span className="text-sm group-hover:text-primary transition-colors">
                          {range}
                        </span>
                      </label>
                    ))}
                  </div>
                </div>

                <Button
                  variant="outline"
                  className="w-full terminal-font text-sm"
                  onClick={() => {
                    setSelectedCategories([]);
                    setSelectedTags([]);
                    setPriceRange("");
                  }}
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
              {products.map((product) => (
                <ProductCard key={product.id} product={product} />
              ))}
            </div>

            {/* Empty State */}
            {products.length === 0 && (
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
              <div className="space-y-3 mb-4">
                <div className="text-sm text-muted-foreground terminal-font text-center py-8">
                  cart.isEmpty()
                  <br />
                  <span className="text-xs">// Add items to cart</span>
                </div>
              </div>
              <div className="border-t border-border pt-4">
                <div className="flex justify-between terminal-font text-sm mb-4">
                  <span className="text-muted-foreground">total:</span>
                  <span className="text-primary font-semibold">$0.00</span>
                </div>
                <Button disabled className="w-full terminal-font">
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
            NERDCHANDISE v0.1 // Terminal Edition
          </p>
        </div>
      </footer>
    </div>
  );
};

export default Index;
