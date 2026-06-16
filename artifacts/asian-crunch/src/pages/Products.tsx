import { useState } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { PRODUCT_DATA, formatLempiras, COUNTRY_STYLES } from "@/lib/data";
import { Button } from "@/components/ui/button";
import { Filter, Search, ShoppingCart, Check, X, Info } from "lucide-react";
import { Input } from "@/components/ui/input";
import { useCart } from "@/contexts/CartContext";

export default function Products() {
  const [filterCategory, setFilterCategory] = useState<string>("All");
  const [filterCountry, setFilterCountry] = useState<string>("All");
  const [search, setSearch] = useState("");
  const [addedIds, setAddedIds] = useState<Set<number>>(new Set());
  const [detailProduct, setDetailProduct] = useState<typeof PRODUCT_DATA[0] | null>(null);
  const { addItem } = useCart();

  const categories = ["All", "Snacks", "Dulces", "Bebidas"];
  const countries = ["All", "Japón", "Corea del Sur", "China", "Tailandia"];

  const filteredProducts = PRODUCT_DATA.filter((p) => {
    const matchCat = filterCategory === "All" || p.category === filterCategory;
    const matchCountry = filterCountry === "All" || p.country === filterCountry;
    const matchSearch =
      p.name.toLowerCase().includes(search.toLowerCase()) ||
      p.description.toLowerCase().includes(search.toLowerCase());
    return matchCat && matchCountry && matchSearch;
  });

  function handleAdd(product: typeof PRODUCT_DATA[0]) {
    addItem(product);
    if (addedIds.has(product.id)) return;
    setAddedIds((prev) => new Set(prev).add(product.id));
    setTimeout(() => {
      setAddedIds((prev) => {
        const next = new Set(prev);
        next.delete(product.id);
        return next;
      });
    }, 1500);
  }

  return (
    <div className="min-h-screen bg-background pt-24 pb-20">
      {/* Quick-view modal */}
      <AnimatePresence>
        {detailProduct && (
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            className="fixed inset-0 z-[90] flex items-center justify-center p-4"
            style={{ background: "rgba(0,0,0,0.75)", backdropFilter: "blur(6px)" }}
            onClick={() => setDetailProduct(null)}
          >
            <motion.div
              initial={{ scale: 0.9, opacity: 0 }}
              animate={{ scale: 1, opacity: 1 }}
              exit={{ scale: 0.9, opacity: 0 }}
              onClick={(e) => e.stopPropagation()}
              className="bg-card border border-white/10 rounded-3xl overflow-hidden max-w-md w-full shadow-2xl"
            >
              <div className="aspect-video overflow-hidden relative">
                <img
                  src={detailProduct.img}
                  alt={detailProduct.name}
                  className="w-full h-full object-cover"
                  onError={(e) => {
                    (e.currentTarget as HTMLImageElement).src = "/logo.jpeg";
                  }}
                />
                <div className="absolute inset-0 bg-gradient-to-t from-black/60 to-transparent" />
                <button
                  onClick={() => setDetailProduct(null)}
                  className="absolute top-3 right-3 bg-black/50 backdrop-blur-sm rounded-full p-1.5 text-white hover:bg-black/70 transition-colors"
                >
                  <X className="w-4 h-4" />
                </button>
              </div>
              <div className="p-6 space-y-4">
                <div>
                  <p className="text-secondary text-xs font-bold uppercase tracking-wide">
                    {detailProduct.category} · {detailProduct.country}
                  </p>
                  <h3 className="text-white font-display text-xl font-bold mt-1">{detailProduct.name}</h3>
                </div>
                <p className="text-muted-foreground text-sm leading-relaxed">{detailProduct.description}</p>
                <div className="flex items-center justify-between pt-2 border-t border-white/5">
                  <span className="text-2xl font-black text-white">{formatLempiras(detailProduct.price)}</span>
                  <Button
                    onClick={() => { handleAdd(detailProduct); setDetailProduct(null); }}
                    className="bg-primary hover:bg-primary/90 text-white rounded-full font-bold gap-2"
                  >
                    <ShoppingCart className="w-4 h-4" /> Agregar al carrito
                  </Button>
                </div>
              </div>
            </motion.div>
          </motion.div>
        )}
      </AnimatePresence>

      {/* Header */}
      <div className="bg-card py-16 border-b border-white/5 mb-12">
        <div className="container mx-auto px-4 text-center">
          <motion.h1
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            className="font-display text-4xl md:text-6xl font-bold text-white mb-4"
          >
            Catálogo Exótico
          </motion.h1>
          <motion.p
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.1 }}
            className="text-muted-foreground text-lg max-w-2xl mx-auto"
          >
            Más de {PRODUCT_DATA.length} productos asiáticos auténticos. Desde lo más dulce hasta lo más picante.
          </motion.p>
        </div>
      </div>

      <div className="container mx-auto px-4 flex flex-col lg:flex-row gap-8">
        {/* Filters Sidebar */}
        <div className="lg:w-1/4 space-y-8">
          <div className="bg-card border border-white/5 rounded-2xl p-6 sticky top-24">
            <div className="flex items-center gap-2 mb-6 text-white font-bold text-xl">
              <Filter className="w-5 h-5 text-primary" /> Filtros
            </div>
            <div className="space-y-6">
              <div className="relative">
                <Search className="absolute left-3 top-1/2 -translate-y-1/2 w-4 h-4 text-muted-foreground" />
                <Input
                  placeholder="Buscar snacks..."
                  className="pl-9 bg-background border-white/10"
                  value={search}
                  onChange={(e) => setSearch(e.target.value)}
                />
              </div>
              <div>
                <h3 className="font-medium text-white mb-3">Categorías</h3>
                <div className="space-y-1.5">
                  {categories.map((cat) => (
                    <button
                      key={cat}
                      onClick={() => setFilterCategory(cat)}
                      className={`block w-full text-left px-3 py-2 rounded-lg text-sm transition-colors ${
                        filterCategory === cat
                          ? "bg-primary text-white font-bold"
                          : "text-muted-foreground hover:bg-white/5 hover:text-white"
                      }`}
                    >
                      {cat === "All" ? "Todas" : cat}
                    </button>
                  ))}
                </div>
              </div>
              <div>
                <h3 className="font-medium text-white mb-3">País de Origen</h3>
                <div className="space-y-1.5">
                  {countries.map((country) => (
                    <button
                      key={country}
                      onClick={() => setFilterCountry(country)}
                      className={`block w-full text-left px-3 py-2 rounded-lg text-sm transition-colors ${
                        filterCountry === country
                          ? "bg-secondary text-black font-bold"
                          : "text-muted-foreground hover:bg-white/5 hover:text-white"
                      }`}
                    >
                      {country === "All" ? "Todos" : country}
                    </button>
                  ))}
                </div>
              </div>
              {(filterCategory !== "All" || filterCountry !== "All" || search) && (
                <button
                  onClick={() => { setFilterCategory("All"); setFilterCountry("All"); setSearch(""); }}
                  className="text-xs text-primary hover:underline w-full text-left"
                >
                  Limpiar filtros
                </button>
              )}
            </div>
          </div>
        </div>

        {/* Product Grid */}
        <div className="lg:w-3/4">
          <div className="mb-6">
            <p className="text-muted-foreground">
              Mostrando <span className="text-white font-bold">{filteredProducts.length}</span> de{" "}
              <span className="text-white font-bold">{PRODUCT_DATA.length}</span> productos
            </p>
          </div>

          {filteredProducts.length === 0 ? (
            <div className="text-center py-20 bg-card rounded-2xl border border-white/5">
              <p className="text-xl text-muted-foreground">No encontramos productos con esos filtros.</p>
              <Button
                variant="link"
                className="mt-4 text-primary"
                onClick={() => { setFilterCategory("All"); setFilterCountry("All"); setSearch(""); }}
              >
                Limpiar filtros
              </Button>
            </div>
          ) : (
            <div className="grid grid-cols-1 sm:grid-cols-2 xl:grid-cols-3 gap-6">
              {filteredProducts.map((product, i) => {
                const added = addedIds.has(product.id);
                const style = COUNTRY_STYLES[product.country] || COUNTRY_STYLES["Japón"];
                return (
                  <motion.div
                    key={product.id}
                    initial={{ opacity: 0, scale: 0.95 }}
                    animate={{ opacity: 1, scale: 1 }}
                    transition={{ delay: i * 0.03 }}
                    className="group relative bg-card border border-white/5 rounded-2xl overflow-hidden hover:border-primary/40 transition-all flex flex-col"
                  >
                    {/* Real product photo */}
                    <div className="aspect-square relative overflow-hidden">
                      <img
                        src={product.img}
                        alt={product.name}
                        className="w-full h-full object-cover transition-transform duration-500 group-hover:scale-110"
                        onError={(e) => {
                          const el = e.currentTarget as HTMLImageElement;
                          el.src = "/logo.jpeg";
                          el.className = "w-full h-full object-contain p-8";
                        }}
                      />
                      {/* Subtle overlay */}
                      <div className={`absolute inset-0 bg-gradient-to-t from-black/50 via-transparent to-transparent`} />

                      {/* Country badge */}
                      <div className="absolute top-3 left-3 z-10">
                        <span className="bg-background/80 backdrop-blur-sm border border-white/20 text-xs font-bold px-2 py-1 rounded-lg text-white shadow-sm">
                          {product.country}
                        </span>
                      </div>

                      {/* Color accent stripe based on country */}
                      <div className={`absolute top-0 right-0 w-1 h-full bg-gradient-to-b ${style.from.replace("from-", "from-").replace("/60", "")} ${style.to.replace("to-", "to-").replace("/80", "")} opacity-60`} />

                      {/* Info button on hover */}
                      <button
                        onClick={() => setDetailProduct(product)}
                        className="absolute bottom-3 right-3 z-10 opacity-0 group-hover:opacity-100 transition-opacity bg-black/60 backdrop-blur-sm border border-white/20 rounded-full p-2 text-white hover:bg-black/80"
                        title="Ver detalle"
                      >
                        <Info className="w-4 h-4" />
                      </button>
                    </div>

                    <div className="p-5 flex flex-col flex-grow">
                      <p className="text-secondary font-medium text-xs mb-1">{product.category}</p>
                      <h3 className="text-base font-bold text-white mb-2 line-clamp-2 leading-snug flex-grow">
                        {product.name}
                      </h3>
                      <p className="text-muted-foreground text-xs leading-relaxed line-clamp-2 mb-3">
                        {product.description}
                      </p>
                      <div className="flex items-center justify-between mt-auto pt-3 border-t border-white/5">
                        <span className="text-xl font-black text-white">{formatLempiras(product.price)}</span>
                        <Button
                          size="sm"
                          onClick={() => handleAdd(product)}
                          className={`rounded-full font-bold gap-1.5 transition-all ${
                            added
                              ? "bg-green-600 hover:bg-green-700 text-white"
                              : "bg-primary hover:bg-primary/90 text-white"
                          }`}
                        >
                          {added ? (
                            <><Check className="w-3.5 h-3.5" /> Agregado</>
                          ) : (
                            <><ShoppingCart className="w-3.5 h-3.5" /> Agregar</>
                          )}
                        </Button>
                      </div>
                    </div>
                  </motion.div>
                );
              })}
            </div>
          )}
        </div>
      </div>
    </div>
  );
}
