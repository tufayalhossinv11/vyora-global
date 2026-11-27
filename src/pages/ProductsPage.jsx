import { useMemo, useState, useEffect } from 'react';
import { Link, useSearchParams } from 'react-router-dom';
import { Search, SlidersHorizontal, ArrowRight, X } from 'lucide-react';
import SEOHead from '../components/common/SEOHead';
import SectionHeader from '../components/common/SectionHeader';
import ProductCard from '../components/products/ProductCard';
import {
  PRODUCT_CATEGORIES,
  PRODUCTS_CATALOGUE,
  FABRIC_MATERIALS,
} from '../constants/products';

const COLLECTIONS = ['All', ...Array.from(new Set(PRODUCTS_CATALOGUE.map((p) => p.collection)))];
const FABRIC_GROUPS = ['All', ...Array.from(new Set(PRODUCTS_CATALOGUE.map((p) => p.fabricGroup)))];

export default function ProductsPage() {
  const [searchParams, setSearchParams] = useSearchParams();
  const initialCat = searchParams.get('category') || 'All';

  const [selectedCategory, setSelectedCategory] = useState(
    PRODUCT_CATEGORIES.includes(initialCat) ? initialCat : 'All'
  );
  const [selectedFabric, setSelectedFabric] = useState('All');
  const [selectedCollection, setSelectedCollection] = useState('All');
  const [searchQuery, setSearchQuery] = useState('');
  const [sortBy, setSortBy] = useState('featured');

  useEffect(() => {
    const paramCat = searchParams.get('category');
    if (paramCat && PRODUCT_CATEGORIES.includes(paramCat)) {
      setSelectedCategory(paramCat);
    } else if (!paramCat) {
      setSelectedCategory('All');
    }
  }, [searchParams]);

  const handleCategoryChange = (cat) => {
    setSelectedCategory(cat);
    if (cat === 'All') {
      searchParams.delete('category');
    } else {
      searchParams.set('category', cat);
    }
    setSearchParams(searchParams, { replace: true });
  };

  const resetFilters = () => {
    setSelectedCategory('All');
    setSelectedFabric('All');
    setSelectedCollection('All');
    setSearchQuery('');
    setSortBy('featured');
    setSearchParams({}, { replace: true });
  };

  const filteredProducts = useMemo(() => {
    const q = searchQuery.trim().toLowerCase();
    let list = PRODUCTS_CATALOGUE.filter((item) => {
      const matchCategory =
        selectedCategory === 'All' ||
        item.gender === selectedCategory ||
        item.category === selectedCategory;
      const matchFabric = selectedFabric === 'All' || item.fabricGroup === selectedFabric;
      const matchCollection =
        selectedCollection === 'All' || item.collection === selectedCollection;
      const matchQuery =
        !q ||
        item.name.toLowerCase().includes(q) ||
        item.fabric.toLowerCase().includes(q) ||
        item.productType.toLowerCase().includes(q) ||
        item.construction.toLowerCase().includes(q);
      return matchCategory && matchFabric && matchCollection && matchQuery;
    });

    if (sortBy === 'name-asc') {
      list = [...list].sort((a, b) => a.name.localeCompare(b.name));
    } else if (sortBy === 'name-desc') {
      list = [...list].sort((a, b) => b.name.localeCompare(a.name));
    }
    return list;
  }, [selectedCategory, selectedFabric, selectedCollection, searchQuery, sortBy]);

  const hasActiveFilters =
    selectedCategory !== 'All' ||
    selectedFabric !== 'All' ||
    selectedCollection !== 'All' ||
    searchQuery.trim() !== '';

  return (
    <>
      <SEOHead
        title="B2B Apparel Products Catalogue"
        description="Explore Vyora Global's B2B fashion sourcing catalogue — Men, Women, Kids, Denim, Knitwear, Woven, Sweater, Activewear, and Outerwear manufactured in Bangladesh."
      />

      {/* SCREEN 01: PRODUCT HERO */}
      <section className="relative pt-36 pb-20 lg:pt-44 lg:pb-24 bg-vyora-black text-white overflow-hidden">
        <img
          src="/images/fabrics-swatch.jpg"
          alt="Apparel fabrics and fashion catalogue"
          className="absolute inset-0 w-full h-full object-cover opacity-30"
        />
        <div className="absolute inset-0 bg-gradient-to-r from-vyora-black/95 via-vyora-black/80 to-vyora-black/55" />

        <div className="container-vyora relative z-10">
          <div className="max-w-2xl">
            <span className="eyebrow mb-4">B2B Sourcing Catalogue</span>
            <h1 className="font-display text-4xl sm:text-5xl lg:text-[64px] font-extrabold uppercase leading-[1.04]">
              Products
            </h1>
            <p className="mt-5 text-base sm:text-lg text-white/80 leading-relaxed">
              From everyday essentials to trend-driven collections, we source fashion across
              categories for global markets — fully customizable to your tech packs and brand specs.
            </p>
          </div>
        </div>
      </section>

      {/* SCREEN 02 & 03: CATEGORY NAVIGATION + MULTI-FACET FILTERS + PRODUCT GRID */}
      <section className="bg-white py-14 lg:py-20">
        <div className="container-vyora">
          {/* Horizontal Category Pills */}
          <div
            className="flex items-center gap-2 overflow-x-auto pb-3 border-b border-vyora-border"
            role="tablist"
            aria-label="Product categories"
          >
            {PRODUCT_CATEGORIES.map((cat) => {
              const isActive = selectedCategory === cat;
              return (
                <button
                  key={cat}
                  type="button"
                  role="tab"
                  aria-selected={isActive}
                  onClick={() => handleCategoryChange(cat)}
                  className={`shrink-0 rounded-btn px-4 py-2.5 text-xs font-semibold uppercase tracking-[0.14em] transition-colors ${
                    isActive
                      ? 'bg-vyora-black text-white'
                      : 'bg-vyora-ivory text-vyora-black/80 hover:bg-vyora-gold/20'
                  }`}
                >
                  {cat}
                </button>
              );
            })}
          </div>

          {/* Multi-Facet Search, Fabric, Collection & Sort Bar */}
          <div className="mt-6 grid grid-cols-1 md:grid-cols-12 gap-3.5 items-center">
            <div className="md:col-span-4 relative">
              <Search className="w-4 h-4 text-vyora-muted absolute left-3.5 top-1/2 -translate-y-1/2 pointer-events-none" />
              <input
                type="search"
                value={searchQuery}
                onChange={(e) => setSearchQuery(e.target.value)}
                placeholder="Search garment, fabric, construction..."
                aria-label="Search products"
                className="input-vyora !pl-10 !py-2.5"
              />
            </div>

            <div className="md:col-span-3">
              <select
                value={selectedFabric}
                onChange={(e) => setSelectedFabric(e.target.value)}
                aria-label="Filter by fabric"
                className="input-vyora !py-2.5"
              >
                {FABRIC_GROUPS.map((f) => (
                  <option key={f} value={f}>
                    {f === 'All' ? 'All Fabrics' : f}
                  </option>
                ))}
              </select>
            </div>

            <div className="md:col-span-3">
              <select
                value={selectedCollection}
                onChange={(e) => setSelectedCollection(e.target.value)}
                aria-label="Filter by collection"
                className="input-vyora !py-2.5"
              >
                {COLLECTIONS.map((c) => (
                  <option key={c} value={c}>
                    {c === 'All' ? 'All Collections' : c}
                  </option>
                ))}
              </select>
            </div>

            <div className="md:col-span-2">
              <select
                value={sortBy}
                onChange={(e) => setSortBy(e.target.value)}
                aria-label="Sort products"
                className="input-vyora !py-2.5"
              >
                <option value="featured">Featured</option>
                <option value="name-asc">Name A–Z</option>
                <option value="name-desc">Name Z–A</option>
              </select>
            </div>
          </div>

          {/* Results Summary & Clear */}
          <div className="mt-5 flex flex-wrap items-center justify-between gap-3 text-xs text-vyora-muted">
            <div className="inline-flex items-center gap-2">
              <SlidersHorizontal className="w-3.5 h-3.5 text-vyora-gold" />
              <span>
                Showing <strong className="text-vyora-black">{filteredProducts.length}</strong> of{' '}
                {PRODUCTS_CATALOGUE.length} reference styles
              </span>
            </div>
            {hasActiveFilters && (
              <button
                type="button"
                onClick={resetFilters}
                className="inline-flex items-center gap-1 font-semibold uppercase tracking-[0.12em] text-vyora-black hover:text-vyora-gold transition-colors"
              >
                <X className="w-3.5 h-3.5" />
                Reset Filters
              </button>
            )}
          </div>

          {/* 3-Column Fashion Catalogue Grid */}
          {filteredProducts.length > 0 ? (
            <div className="mt-8 grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6">
              {filteredProducts.map((product) => (
                <ProductCard key={product.id} product={product} />
              ))}
            </div>
          ) : (
            <div className="mt-10 rounded-card border border-vyora-border bg-vyora-ivory/60 p-12 text-center">
              <h3 className="font-display text-xl font-bold uppercase text-vyora-black">
                No Matching Reference Styles
              </h3>
              <p className="mt-2 text-sm text-vyora-muted max-w-md mx-auto">
                We source custom styles beyond our public catalogue. Reset filters or send your tech
                pack directly to our sourcing team.
              </p>
              <div className="mt-6 flex flex-wrap justify-center gap-3">
                <button type="button" onClick={resetFilters} className="btn-outline-dark">
                  Clear Filters
                </button>
                <Link to="/contact?type=buyer" className="btn-primary">
                  Send Custom Requirement
                </Link>
              </div>
            </div>
          )}
        </div>
      </section>

      {/* SCREEN 05: FABRIC & MATERIALS MATTER */}
      <section className="bg-vyora-ivory py-20 lg:py-28 border-t border-vyora-border">
        <div className="container-vyora">
          <SectionHeader
            eyebrow="Fabric & Textile Capability"
            title="Materials Matter."
            description="Mill-direct access to conventional, organic, recycled, and performance textiles across Bangladesh and regional partner mills."
            className="mb-12"
          />

          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-5">
            {FABRIC_MATERIALS.map((mat) => (
              <div
                key={mat.name}
                className="rounded-card border border-vyora-border bg-white p-6 hover:border-vyora-gold transition-colors"
              >
                <span className="text-[10px] font-bold uppercase tracking-[0.2em] text-vyora-gold">
                  {mat.code}
                </span>
                <h3 className="mt-2 font-display text-lg font-bold uppercase text-vyora-black">
                  {mat.name}
                </h3>
                <p className="mt-2 text-xs font-medium text-vyora-green">{mat.spec}</p>
                <p className="mt-2 text-xs text-vyora-muted leading-relaxed">
                  Ideal for: {mat.usage}
                </p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* SCREEN 06: PRODUCT CTA */}
      <section className="bg-vyora-black text-white py-20 lg:py-24">
        <div className="container-vyora flex flex-col lg:flex-row lg:items-center justify-between gap-8">
          <div className="max-w-xl">
            <span className="eyebrow mb-3">Custom Sourcing</span>
            <h2 className="font-display text-3xl sm:text-4xl lg:text-5xl font-extrabold uppercase leading-[1.06]">
              Can&apos;t Find What You Need?
            </h2>
            <p className="mt-4 text-sm sm:text-base text-white/75 leading-relaxed">
              Send us your specification, mood board, or tech pack. Our Dhaka sourcing team will
              identify the right mill and manufacturing partner.
            </p>
          </div>
          <Link to="/contact?type=buyer" className="btn-primary shrink-0">
            Send Your Requirement
            <ArrowRight className="w-4 h-4" />
          </Link>
        </div>
      </section>
    </>
  );
}

