'use client';

import { useState } from 'react';
import { Button } from '@/components/ui/button';
import { Card, CardContent, CardFooter } from '@/components/ui/card';
import { ChevronDown, ChevronUp, Heart, ShoppingCart } from 'lucide-react';

export default function displayProducts({ allProducts }: { allProducts: any[] }) {
  const [showAll, setShowAll] = useState(false);

  // Logic: Show only 4 or all
  const visibleProducts = showAll ? allProducts : allProducts.slice(0, 4);

  return (
    <>
      <div id='product' className="grid gap-6 sm:grid-cols-2 lg:grid-cols-4">
        {visibleProducts.map((product: any) => (
          <Card key={product.id} className="overflow-hidden border-border hover:border-primary/50 transition-all hover:shadow-lg">
            <CardContent className="p-4">
              <div className="bg-muted rounded-xl h-48 w-full mb-4 overflow-hidden flex items-center justify-center">
                <img
                  src={product.thumbnail}
                  alt={product.title}
                  className="object-cover h-full w-full hover:scale-105 transition-transform"
                />
              </div>
              <div className="space-y-2">
                <span className="inline-block text-xs font-medium text-accent bg-accent/10 px-3 py-1 rounded-full uppercase">
                  {product.category}
                </span>
                <h3 className="font-semibold text-foreground text-sm line-clamp-2">
                   {product.title}
                </h3>
                <p className="text-lg font-bold text-primary">${product.price}</p>
              </div>
            </CardContent>
            <CardFooter className="p-4 pt-0 gap-2">
              <Button size="sm" className="flex-1 gap-2">
                <ShoppingCart className="h-4 w-4" /> Add
              </Button>
              <Button size="sm" variant="outline">
                <Heart className="h-4 w-4" />
              </Button>
            </CardFooter>
          </Card>
        ))}
      </div>

      <div className="flex justify-center mt-12">
        <Button
          variant="outline"
          size="lg"
          onClick={() => setShowAll(!showAll)}
          className="gap-2"
        >
          {showAll ? (
            <>Show Less <ChevronUp className="h-4 w-4" /></>
          ) : (
            <>See More Products <ChevronDown className="h-4 w-4" /></>
          )}
        </Button>
      </div>
    </>
  );
}