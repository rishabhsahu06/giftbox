import Link from "next/link";
import { Button } from "@/components/ui/button";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { ArrowLeft, Home, Palette, Lightbulb } from "lucide-react";

const homeDecorGifts = [
  {
    category: "Living Room",
    icon: Home,
    items: ["Throw Pillows", "Wall Art", "Candles", "Decorative Vases"],
  },
  {
    category: "Kitchen & Dining",
    icon: Lightbulb,
    items: ["Ceramic Bowls", "Table Runners", "Serving Trays", "Plant Holders"],
  },
  {
    category: "Bedroom & Bath",
    icon: Palette,
    items: [
      "Luxury Towels",
      "Aromatherapy Sets",
      "Picture Frames",
      "Storage Baskets",
    ],
  },
];

export default function HomeDecorPage() {
  return (
    <div className="min-h-screen bg-background">
      <div className="container mx-auto px-4 py-16">
        {/* Back Button */}
        <Link
          href="/"
          className="inline-flex items-center text-muted-foreground hover:text-foreground mb-8"
        >
          <ArrowLeft className="w-4 h-4 mr-2" />
          Back to Occasions
        </Link>

        {/* Header */}
        <div className="text-center mb-16">
          <div className="flex justify-center mb-6">
            <div className="bg-amber-100 p-4 rounded-full">
              <Home className="w-12 h-12 text-amber-600" />
            </div>
          </div>
          <h1 className="text-4xl md:text-5xl font-bold text-foreground mb-4">
            Home Decor Gifts
          </h1>
          <p className="text-lg text-muted-foreground max-w-2xl mx-auto">
            Transform any space with beautiful home decor gifts
          </p>
        </div>

        {/* Gift Categories */}
        <div className="grid grid-cols-1 md:grid-cols-3 gap-8 max-w-6xl mx-auto mb-16">
          {homeDecorGifts.map((category, index) => {
            const IconComponent = category.icon;
            return (
              <Card
                key={index}
                className="hover:shadow-lg transition-shadow duration-300"
              >
                <CardHeader>
                  <CardTitle className="flex items-center gap-2">
                    <IconComponent className="w-5 h-5 text-amber-600" />
                    {category.category}
                  </CardTitle>
                </CardHeader>
                <CardContent>
                  <ul className="space-y-2">
                    {category.items.map((item, itemIndex) => (
                      <li
                        key={itemIndex}
                        className="flex items-center gap-2 text-muted-foreground"
                      >
                        <Palette className="w-4 h-4 text-amber-400" />
                        {item}
                      </li>
                    ))}
                  </ul>
                </CardContent>
              </Card>
            );
          })}
        </div>

        {/* CTA Section */}
        <div className="text-center bg-amber-50 rounded-2xl p-8">
          <h2 className="text-2xl font-semibold text-foreground mb-4">
            Discover Beautiful Home Decor
          </h2>
          <p className="text-muted-foreground mb-6">
            Find the perfect pieces to make any house feel like home
          </p>
          <Button size="lg" className="bg-amber-600 hover:bg-amber-700">
            Shop Home Decor
          </Button>
        </div>
      </div>
    </div>
  );
}
