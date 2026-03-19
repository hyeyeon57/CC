import { useEffect, useMemo, useState } from "react";
import { Menu, Search, ShoppingBag, User } from "lucide-react";

type ProductCategory = "all" | "furniture" | "jewelry" | "accessories" | "decor";

type Product = {
  id: number;
  name: string;
  category: Exclude<ProductCategory, "all">;
  price: string;
  image: string;
};

const products: Product[] = [
  {
    id: 1,
    name: "Vedbo Armchair",
    category: "furniture",
    price: "$1,250",
    image: "https://storage.googleapis.com/uxpilot-auth.appspot.com/c039d7df32-98657afe352de48ddb75.png",
  },
  {
    id: 2,
    name: "Aura Pendant",
    category: "jewelry",
    price: "$890",
    image: "https://storage.googleapis.com/uxpilot-auth.appspot.com/9b1b5e0524-91244dd2662aa68e5351.png",
  },
  {
    id: 3,
    name: "Noir Tote",
    category: "accessories",
    price: "$650",
    image: "https://storage.googleapis.com/uxpilot-auth.appspot.com/2a88163b72-ad12bb8bc3435093bf2a.png",
  },
  {
    id: 4,
    name: "Forma Vase",
    category: "decor",
    price: "$185",
    image: "https://storage.googleapis.com/uxpilot-auth.appspot.com/f816aceac7-924a4fde9eefcfd6d1eb.png",
  },
  {
    id: 5,
    name: "Sora Lounge Chair",
    category: "furniture",
    price: "$980",
    image: "https://storage.googleapis.com/uxpilot-auth.appspot.com/039d83f61a-b46fa6a7f6e00855009b.png",
  },
  {
    id: 6,
    name: "Lune Gold Ring",
    category: "jewelry",
    price: "$430",
    image: "https://storage.googleapis.com/uxpilot-auth.appspot.com/57fd4aec79-63979ec630082f3072fb.png",
  },
];

const tabLabels: Record<ProductCategory, string> = {
  all: "All",
  furniture: "Furniture",
  jewelry: "Jewelry",
  accessories: "Accessories",
  decor: "Decor",
};

const LuxuryLanding = () => {
  const [isMobileMenuOpen, setIsMobileMenuOpen] = useState(false);
  const [isScrolled, setIsScrolled] = useState(false);
  const [activeCategory, setActiveCategory] = useState<ProductCategory>("all");

  useEffect(() => {
    const onScroll = () => setIsScrolled(window.scrollY > 40);
    window.addEventListener("scroll", onScroll);
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  const visibleProducts = useMemo(() => {
    if (activeCategory === "all") return products;
    return products.filter((product) => product.category === activeCategory);
  }, [activeCategory]);

  return (
    <div className="min-h-screen bg-[#F3EEE9] text-[#222222]">
      <nav
        className={`fixed top-0 z-50 w-full border-b border-white/30 backdrop-blur-md transition-all ${
          isScrolled ? "bg-[#F3EEE9]/95 shadow-md" : "bg-[#F3EEE9]/80"
        }`}
      >
        <div className="mx-auto flex h-20 max-w-7xl items-center justify-between px-4 sm:px-6 lg:px-8">
          <a href="#hero" className="text-3xl font-bold tracking-tight">
            LUMINA
          </a>

          <div className="hidden items-center space-x-10 rounded-full border border-white/40 bg-white/50 px-8 py-3 shadow-sm md:flex">
            <a href="#categories" className="text-sm font-medium hover:text-cyan-600">
              Collections
            </a>
            <a href="#products" className="text-sm font-medium hover:text-cyan-600">
              Shop
            </a>
            <a href="#footer" className="text-sm font-medium hover:text-cyan-600">
              Contact
            </a>
          </div>

          <div className="hidden items-center space-x-5 md:flex">
            <button className="hover:text-cyan-600" type="button" aria-label="Search">
              <Search size={18} />
            </button>
            <button className="hover:text-cyan-600" type="button" aria-label="User">
              <User size={18} />
            </button>
            <button className="relative hover:text-cyan-600" type="button" aria-label="Cart">
              <ShoppingBag size={18} />
              <span className="absolute -right-2 -top-2 flex h-4 w-4 items-center justify-center rounded-full bg-lime-300 text-[10px] font-semibold">
                2
              </span>
            </button>
          </div>

          <button
            type="button"
            className="md:hidden"
            aria-label="Toggle menu"
            onClick={() => setIsMobileMenuOpen((prev) => !prev)}
          >
            <Menu size={24} />
          </button>
        </div>

        {isMobileMenuOpen && (
          <div className="border-t border-white/20 bg-[#F3EEE9] md:hidden">
            <div className="space-y-1 px-3 py-3">
              <a href="#categories" className="block rounded-md px-3 py-2 text-sm hover:bg-white/60">
                Collections
              </a>
              <a href="#products" className="block rounded-md px-3 py-2 text-sm hover:bg-white/60">
                Shop
              </a>
              <a href="#footer" className="block rounded-md px-3 py-2 text-sm hover:bg-white/60">
                Contact
              </a>
            </div>
          </div>
        )}
      </nav>

      <section id="hero" className="relative flex min-h-[560px] items-center px-4 pb-16 pt-28 sm:px-6 lg:px-8">
        <div className="pointer-events-none absolute left-20 top-24 h-64 w-64 rounded-full bg-lime-300/30 blur-3xl" />
        <div className="pointer-events-none absolute right-24 top-32 h-64 w-64 rounded-full bg-cyan-300/30 blur-3xl" />
        <div className="mx-auto grid w-full max-w-7xl grid-cols-1 items-center gap-10 lg:grid-cols-2">
          <div>
            <h1 className="text-5xl font-medium leading-tight sm:text-6xl md:text-7xl">
              Curated <br />
              <span className="italic font-light">Luxury</span> <br />
              Living.
            </h1>
            <p className="mt-6 max-w-xl text-base text-[#666666] sm:text-lg">
              Discover an exclusive collection of high-end fashion, artisanal jewelry, and modern
              furnishings tailored for the sophisticated eye.
            </p>
            <div className="mt-8 flex flex-col gap-3 sm:flex-row">
              <a
                href="#products"
                className="inline-flex items-center justify-center rounded-full bg-lime-300 px-7 py-3 font-medium text-[#222222] transition hover:bg-cyan-300"
              >
                Explore Collection
              </a>
              <a
                href="#categories"
                className="inline-flex items-center justify-center rounded-full border border-[#222222] px-7 py-3 font-medium transition hover:bg-[#222222] hover:text-white"
              >
                View Lookbook
              </a>
            </div>
          </div>
          <div className="overflow-hidden rounded-2xl shadow-2xl">
            <img
              src="https://storage.googleapis.com/uxpilot-auth.appspot.com/930e14d51a-ec42074e5349dbfeafe4.png"
              alt="Luxury fashion"
              className="h-[460px] w-full object-cover"
            />
          </div>
        </div>
      </section>

      <section id="categories" className="bg-[#F3EEE9] px-4 py-16 sm:px-6 lg:px-8">
        <div className="mx-auto max-w-7xl">
          <h2 className="text-4xl font-medium">The Essentials</h2>
          <p className="mt-3 max-w-2xl text-[#666666]">
            Elevate your lifestyle with curated categories blending modern aesthetics and timeless
            craftsmanship.
          </p>
          <div className="mt-8 grid grid-cols-1 gap-5 md:grid-cols-3">
            <article className="overflow-hidden rounded-2xl bg-white">
              <img
                src="https://storage.googleapis.com/uxpilot-auth.appspot.com/039d83f61a-b46fa6a7f6e00855009b.png"
                alt="Modern furniture"
                className="h-72 w-full object-cover"
              />
              <p className="p-4 text-lg font-medium">Modern Furniture</p>
            </article>
            <article className="overflow-hidden rounded-2xl bg-white">
              <img
                src="https://storage.googleapis.com/uxpilot-auth.appspot.com/43e285afd5-1d426359cc2ae826f342.png"
                alt="Apparel"
                className="h-72 w-full object-cover"
              />
              <p className="p-4 text-lg font-medium">Apparel</p>
            </article>
            <article className="overflow-hidden rounded-2xl bg-white">
              <img
                src="https://storage.googleapis.com/uxpilot-auth.appspot.com/57fd4aec79-63979ec630082f3072fb.png"
                alt="Fine jewelry"
                className="h-72 w-full object-cover"
              />
              <p className="p-4 text-lg font-medium">Fine Jewelry</p>
            </article>
          </div>
        </div>
      </section>

      <section id="products" className="bg-white px-4 py-20 sm:px-6 lg:px-8">
        <div className="mx-auto max-w-7xl">
          <div className="mb-8 text-center">
            <h2 className="text-4xl font-medium">Trending Now</h2>
            <p className="mx-auto mt-3 max-w-2xl text-[#666666]">
              탭을 누르면 카테고리별 상품 목록이 바로 전환됩니다.
            </p>
          </div>

          <div className="mb-10 flex flex-wrap items-center justify-center gap-2">
            {(Object.keys(tabLabels) as ProductCategory[]).map((category) => (
              <button
                key={category}
                type="button"
                onClick={() => setActiveCategory(category)}
                className={`rounded-full px-5 py-2 text-sm font-medium transition ${
                  activeCategory === category
                    ? "bg-[#222222] text-white"
                    : "bg-[#F3EEE9] text-[#444444] hover:bg-[#e6dfd8]"
                }`}
              >
                {tabLabels[category]}
              </button>
            ))}
          </div>

          <div className="grid grid-cols-1 gap-6 sm:grid-cols-2 lg:grid-cols-3">
            {visibleProducts.map((product) => (
              <article key={product.id} className="rounded-2xl bg-[#F9F7F5] p-5">
                <div className="mb-4 overflow-hidden rounded-xl bg-white">
                  <img src={product.image} alt={product.name} className="h-52 w-full object-contain p-4" />
                </div>
                <p className="text-xs uppercase tracking-wide text-[#777777]">{product.category}</p>
                <h3 className="mt-1 text-xl font-medium">{product.name}</h3>
                <p className="mt-1 font-semibold">{product.price}</p>
              </article>
            ))}
          </div>
        </div>
      </section>

      <footer id="footer" className="bg-[#222222] px-4 py-14 text-white sm:px-6 lg:px-8">
        <div className="mx-auto max-w-7xl">
          <p className="text-2xl font-bold tracking-tight">LUMINA</p>
          <p className="mt-3 max-w-md text-sm text-gray-300">
            Curating the finest in luxury living. From modern furniture to bespoke jewelry.
          </p>
          <p className="mt-8 text-xs text-gray-400">© 2026 Lumina Luxury. All rights reserved.</p>
        </div>
      </footer>
    </div>
  );
};

export default LuxuryLanding;
