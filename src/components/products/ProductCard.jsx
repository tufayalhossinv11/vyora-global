import { Link } from 'react-router-dom';
import { ArrowUpRight } from 'lucide-react';

export default function ProductCard({ product }) {
  return (
    <Link
      to={`/products/${product.slug}`}
      className="group flex flex-col bg-white rounded-card border border-vyora-border overflow-hidden transition-all duration-300 hover:border-vyora-gold/80 hover:shadow-editorial"
    >
      {/* 4:5 Fashion Catalogue Image Ratio */}
      <div className="relative aspect-[4/5] w-full overflow-hidden bg-vyora-ivory">
        <img
          src={product.image}
          alt={product.name}
          loading="lazy"
          className="w-full h-full object-cover transition-transform duration-500 group-hover:scale-105"
        />
        <div className="absolute top-3 left-3 flex flex-wrap gap-1.5">
          <span className="rounded-btn bg-vyora-black/85 backdrop-blur-sm px-2.5 py-1 text-[10px] font-semibold uppercase tracking-[0.14em] text-white">
            {product.gender}
          </span>
          <span className="rounded-btn bg-white/90 backdrop-blur-sm px-2.5 py-1 text-[10px] font-semibold uppercase tracking-[0.14em] text-vyora-black">
            {product.category}
          </span>
        </div>
      </div>

      {/* Product Info */}
      <div className="p-5 flex flex-col flex-1 justify-between">
        <div>
          <p className="text-[11px] font-semibold uppercase tracking-[0.14em] text-vyora-gold">
            {product.collection}
          </p>
          <h3 className="mt-1.5 font-display text-lg font-bold text-vyora-black group-hover:text-vyora-green transition-colors">
            {product.name}
          </h3>
          <p className="mt-2 text-xs text-vyora-muted line-clamp-1">{product.fabric}</p>
        </div>

        <div className="mt-4 pt-3.5 border-t border-vyora-border/70 flex items-center justify-between text-xs">
          <span className="text-vyora-muted">MOQ: On request</span>
          <span className="inline-flex items-center gap-1 font-semibold uppercase tracking-[0.12em] text-vyora-black group-hover:text-vyora-gold transition-colors">
            Details
            <ArrowUpRight className="w-3.5 h-3.5" />
          </span>
        </div>
      </div>
    </Link>
  );
}

