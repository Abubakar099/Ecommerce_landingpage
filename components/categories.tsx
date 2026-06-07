import { Button } from '@/components/ui/button';
import { ArrowRight } from 'lucide-react';

const categories = [
  {
    id: 1,
    name: 'Electronics',
    count: '245 Products',
    icon: '📱',
    color: 'from-blue-500 to-cyan-500',
  },
  {
    id: 2,
    name: 'Fashion',
    count: '512 Products',
    icon: '👕',
    color: 'from-pink-500 to-rose-500',
  },
  {
    id: 3,
    name: 'Home & Garden',
    count: '328 Products',
    icon: '🏠',
    color: 'from-green-500 to-emerald-500',
  },
  {
    id: 4,
    name: 'Sports & Outdoors',
    count: '156 Products',
    icon: '⚽',
    color: 'from-orange-500 to-red-500',
  },
];

export function Categories() {
  return (
    <section className="w-full py-20 sm:py-32">
      <div className="mx-auto max-w-7xl px-4 sm:px-6">
        <div className="mb-12 flex flex-col gap-4">
          <div className="inline-flex items-center gap-2 w-fit">
            <div className="h-2 w-2 rounded-full bg-accent" />
            <span className="text-sm font-medium text-accent">BROWSE BY</span>
          </div>
          <h2 className="text-3xl sm:text-4xl font-bold text-foreground">
            Shop by Category
          </h2>
          <p className="text-muted-foreground max-w-2xl">
            Explore our wide range of categories and find exactly what you&apos;re looking for
          </p>
        </div>

        <div className="grid gap-6 sm:grid-cols-2 lg:grid-cols-4">
          {categories.map((category) => (
            <button
              key={category.id}
              className="group overflow-hidden rounded-2xl border border-border bg-card p-6 text-left transition-all hover:border-primary hover:shadow-lg"
            >
              <div className={`bg-gradient-to-br ${category.color} rounded-xl h-24 w-24 flex items-center justify-center text-3xl mb-4 group-hover:scale-110 transition-transform`}>
                {category.icon}
              </div>
              <h3 className="mb-1 font-semibold text-foreground group-hover:text-primary transition">
                {category.name}
              </h3>
              <p className="mb-4 text-sm text-muted-foreground">{category.count}</p>
              <div className="flex items-center gap-2 text-sm font-medium text-primary opacity-0 group-hover:opacity-100 transition">
                Explore
                <ArrowRight className="h-4 w-4" />
              </div>
            </button>
          ))}
        </div>
      </div>
    </section>
  );
}
