import { useState } from "react";
import { motion } from "framer-motion";
import { PRODUCT_DATA, formatLempiras } from "@/lib/data";
import { Button } from "@/components/ui/button";
import { Filter, Search } from "lucide-react";
import { Input } from "@/components/ui/input";

export default function Products() {
  const [filterCategory, setFilterCategory] = useState<string>("All");
  const [filterCountry, setFilterCountry] = useState<string>("All");
  const [search, setSearch] = useState("");

  const categories = ["All", "Snacks", "Dulces", "Bebidas"];
  const countries = ["All", "Japón", "Corea del Sur", "China", "Tailandia"];

  const filteredProducts = PRODUCT_DATA.filter((p) => {
    const matchCat = filterCategory === "All" || p.category === filterCategory;
    const matchCountry = filterCountry === "All" || p.country === filterCountry;
    const matchSearch = p.name.toLowerCase().includes(search.toLowerCase());
    return matchCat && matchCountry && matchSearch;
  });

  return (
    <div className="min-h-screen bg-background pt-24 pb-20">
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
            Explora más de 500 productos asiáticos. Desde lo más dulce hasta lo más picante.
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
              <div>
                <div className="relative">
                  <Search className="absolute left-3 top-1/2 -translate-y-1/2 w-4 h-4 text-muted-foreground" />
                  <Input 
                    placeholder="Buscar snacks..." 
                    className="pl-9 bg-background border-white/10"
                    value={search}
                    onChange={(e) => setSearch(e.target.value)}
                  />
                </div>
              </div>

              <div>
                <h3 className="font-medium text-white mb-3">Categorías</h3>
                <div className="space-y-2">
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
                <div className="space-y-2">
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
            </div>
          </div>
        </div>

        {/* Product Grid */}
        <div className="lg:w-3/4">
          <div className="mb-6 flex justify-between items-center">
            <p className="text-muted-foreground">Mostrando <span className="text-white font-bold">{filteredProducts.length}</span> productos</p>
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
              {filteredProducts.map((product, i) => (
                <motion.div
                  key={product.id}
                  initial={{ opacity: 0, scale: 0.95 }}
                  animate={{ opacity: 1, scale: 1 }}
                  transition={{ delay: i * 0.05 }}
                  className="group relative bg-card border border-card-border rounded-2xl overflow-hidden hover:border-primary/50 transition-colors flex flex-col"
                >
                  <div className="aspect-square bg-black/40 p-6 relative overflow-hidden flex items-center justify-center">
                    <motion.img 
                      src={product.img} 
                      alt={product.name}
                      className="w-full h-full object-contain relative z-20 transition-transform duration-500 group-hover:scale-110"
                    />
                    <div className="absolute top-3 left-3 z-20">
                      <span className="bg-background/80 backdrop-blur-sm border border-white/10 text-xs font-bold px-2 py-1 rounded text-white">
                        {product.country}
                      </span>
                    </div>
                  </div>
                  <div className="p-5 flex flex-col flex-grow">
                    <p className="text-secondary font-medium text-xs mb-1">{product.category}</p>
                    <h3 className="text-lg font-bold text-white mb-3 line-clamp-2 flex-grow">{product.name}</h3>
                    <div className="flex items-center justify-between mt-auto pt-4 border-t border-white/5">
                      <span className="text-xl font-black text-white">{formatLempiras(product.price)}</span>
                      <Button size="sm" className="bg-primary hover:bg-primary/90 text-white rounded-full font-bold">
                        Agregar
                      </Button>
                    </div>
                  </div>
                </motion.div>
              ))}
            </div>
          )}
        </div>
      </div>
    </div>
  );
}
