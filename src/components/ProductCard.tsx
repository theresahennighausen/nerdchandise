import { ShoppingCart } from "lucide-react";
import { Button } from "@/components/ui/button";

interface Product {
  id: number;
  name: string;
  description: string;
  price: number;
  image: string;
  category: string;
  tags: string[];
}

interface ProductCardProps {
  product: Product;
  onAddToCart: (productId: number) => void;
}

const ProductCard = ({ product, onAddToCart }: ProductCardProps) => {
  return (
    <div className="terminal-box p-4 group hover:terminal-glow transition-all duration-300">
      {/* Product Image */}
      <div className="aspect-square bg-secondary rounded-sm mb-3 overflow-hidden border border-border">
        <img
          src={product.image}
          alt={product.name}
          className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-300"
        />
      </div>

      {/* Product Info */}
      <div className="space-y-2">
        <h3 className="font-semibold text-foreground group-hover:text-primary transition-colors">
          {product.name}
        </h3>
        
        <p className="text-sm text-muted-foreground line-clamp-2">
          {product.description}
        </p>

        {/* Tags */}
        <div className="flex flex-wrap gap-1">
          {product.tags.slice(0, 2).map((tag) => (
            <span
              key={tag}
              className="terminal-font text-xs text-terminal-green"
            >
              {tag}
            </span>
          ))}
        </div>

        {/* Price and Action */}
        <div className="flex items-center justify-between pt-3 gap-3">
          <span className="terminal-font text-lg font-bold text-primary">
            {product.price.toFixed(2).replace('.', ',')} €
          </span>
          <Button
            size="sm"
            className="terminal-font text-xs gap-1 group/btn"
            onClick={() => onAddToCart(product.id)}
          >
            <ShoppingCart className="h-3 w-3 group-hover/btn:animate-pulse" />
            <span className="hidden sm:inline">add_to_cart()</span>
            <span className="sm:hidden">add()</span>
          </Button>
        </div>
      </div>

      {/* Hover cursor effect */}
      <div className="opacity-0 group-hover:opacity-100 transition-opacity duration-300">
        <span className="terminal-font text-xs text-primary">
          <span className="cursor-blink">_</span>
        </span>
      </div>
    </div>
  );
};

export default ProductCard;
