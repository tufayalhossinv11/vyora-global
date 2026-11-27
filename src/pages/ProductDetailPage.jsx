import { useState, useEffect } from 'react';
import { Link, useParams } from 'react-router-dom';
import { ArrowLeft, CheckCircle2, Upload, ArrowRight } from 'lucide-react';
import SEOHead from '../components/common/SEOHead';
import ProductCard from '../components/products/ProductCard';
import { PRODUCTS_CATALOGUE } from '../constants/products';

export default function ProductDetailPage() {
  const { slug } = useParams();
  const product = PRODUCTS_CATALOGUE.find((item) => item.slug === slug);
  const [activeImage, setActiveImage] = useState(product?.image || '');

  useEffect(() => {
    if (product) {
      setActiveImage(product.image);
    }
  }, [product]);

  if (!product) {
    return (
      <section className="pt-36 pb-24 bg-white">
        <div className="container-vyora text-center max-w-lg">
          <span className="eyebrow mb-3">Catalogue</span>
          <h1 className="font-display text-3xl font-bold uppercase text-vyora-black">
            Product Not Found
          </h1>
          <p className="mt-3 text-sm text-vyora-muted">
            The requested product specification is unavailable. Explore our full B2B catalogue or
            submit a custom enquiry.
          </p>
          <div className="mt-7 flex justify-center gap-3">
            <Link to="/products" className="btn-dark">
              Back to Products
            </Link>
            <Link to="/contact?type=buyer" className="btn-primary">
              Request Custom Style
            </Link>
          </div>
        </div>
      </section>
    );
  }

  const related = PRODUCTS_CATALOGUE.filter(
    (item) => item.id !== product.id && (item.category === product.category || item.gender === product.gender)
  ).slice(0, 3);

  const quoteHref = `/contact?type=buyer&category=${encodeURIComponent(
    product.category
  )}&product=${encodeURIComponent(product.name)}`;

  const specs = [
    { label: 'Category', value: `${product.gender} / ${product.category}` },
    { label: 'Product Type', value: product.productType },
    { label: 'Construction', value: product.construction },
    { label: 'Fabric Composition', value: product.fabric },
    { label: 'Weight / GSM', value: product.weight },
    { label: 'MOQ', value: product.moq },
    { label: 'Sample Availability', value: product.sampleAvailability },
    { label: 'Customization', value: product.customization },
  ];

  return (
    <>
      <SEOHead title={product.name} description={product.description} />

      <section className="pt-28 pb-20 lg:pt-32 lg:pb-24 bg-white">
        <div className="container-vyora">
          <Link
            to="/products"
            className="inline-flex items-center gap-2 text-xs font-semibold uppercase tracking-[0.16em] text-vyora-muted hover:text-vyora-black transition-colors mb-8"
          >
            <ArrowLeft className="w-4 h-4" />
            Back to Catalogue
          </Link>

          <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 lg:gap-14 items-start">
            {/* Left Gallery */}
            <div className="lg:col-span-6 space-y-4">
              <div className="rounded-card overflow-hidden aspect-[4/5] bg-vyora-ivory border border-vyora-border">
                <img
                  src={activeImage}
                  alt={product.name}
                  className="w-full h-full object-cover"
                />
              </div>

              {product.gallery && product.gallery.length > 1 && (
                <div className="grid grid-cols-3 gap-3">
                  {product.gallery.map((imgUrl, idx) => (
                    <button
                      key={`${imgUrl}-${idx}`}
                      type="button"
                      onClick={() => setActiveImage(imgUrl)}
                      className={`rounded-card overflow-hidden aspect-[4/4] border-2 transition-all ${
                        activeImage === imgUrl
                          ? 'border-vyora-gold'
                          : 'border-transparent opacity-75 hover:opacity-100'
                      }`}
                    >
                      <img
                        src={imgUrl}
                        alt={`${product.name} view ${idx + 1}`}
                        className="w-full h-full object-cover"
                      />
                    </button>
                  ))}
                </div>
              )}
            </div>

            {/* Right Specification Sheet */}
            <div className="lg:col-span-6">
              <span className="eyebrow">{product.collection}</span>
              <h1 className="mt-2 font-display text-3xl sm:text-4xl font-extrabold uppercase leading-[1.08] text-vyora-black">
                {product.name}
              </h1>
              <p className="mt-4 text-sm sm:text-base text-vyora-muted leading-relaxed">
                {product.description}
              </p>

              {/* Structured Spec Table */}
              <div className="mt-7 rounded-card border border-vyora-border overflow-hidden">
                <dl className="divide-y divide-vyora-border">
                  {specs.map((row) => (
                    <div
                      key={row.label}
                      className="grid grid-cols-1 sm:grid-cols-12 px-5 py-3.5 text-sm bg-white odd:bg-vyora-ivory/40"
                    >
                      <dt className="sm:col-span-4 font-semibold text-vyora-black text-xs uppercase tracking-[0.1em] flex items-center">
                        {row.label}
                      </dt>
                      <dd className="sm:col-span-8 text-vyora-muted mt-0.5 sm:mt-0">{row.value}</dd>
                    </div>
                  ))}
                </dl>
              </div>

              {/* Technical Highlights */}
              {product.highlights && (
                <div className="mt-6 space-y-2.5">
                  <h2 className="text-xs font-semibold uppercase tracking-[0.16em] text-vyora-black">
                    Manufacturing Highlights
                  </h2>
                  <ul className="space-y-2">
                    {product.highlights.map((h) => (
                      <li key={h} className="flex items-start gap-2.5 text-sm text-vyora-muted">
                        <CheckCircle2 className="w-4 h-4 text-vyora-gold shrink-0 mt-0.5" />
                        <span>{h}</span>
                      </li>
                    ))}
                  </ul>
                </div>
              )}

              {/* Buyer Action CTAs */}
              <div className="mt-8 flex flex-wrap gap-3.5">
                <Link to={quoteHref} className="btn-primary flex-1 sm:flex-none">
                  Request This Product
                  <ArrowRight className="w-4 h-4" />
                </Link>
                <Link to={`${quoteHref}#tech-pack`} className="btn-outline-dark flex-1 sm:flex-none">
                  <Upload className="w-4 h-4" />
                  Send Tech Pack
                </Link>
              </div>
            </div>
          </div>

          {/* Related Reference Styles */}
          {related.length > 0 && (
            <div className="mt-20 pt-14 border-t border-vyora-border">
              <div className="flex items-end justify-between mb-8">
                <div>
                  <span className="eyebrow">Explore More</span>
                  <h2 className="mt-1 font-display text-2xl sm:text-3xl font-bold uppercase text-vyora-black">
                    Related Reference Styles
                  </h2>
                </div>
                <Link
                  to="/products"
                  className="text-xs font-semibold uppercase tracking-[0.14em] text-vyora-black hover:text-vyora-gold"
                >
                  All Products →
                </Link>
              </div>
              <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6">
                {related.map((item) => (
                  <ProductCard key={item.id} product={item} />
                ))}
              </div>
            </div>
          )}
        </div>
      </section>
    </>
  );
}

