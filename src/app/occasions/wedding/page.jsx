import Link from "next/link";
import { Button } from "@/components/ui/button";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { ArrowLeft, Heart, Home, Utensils } from "lucide-react";

const weddingGifts = [
  {
    category: "Home Essentials",
    icon: Home,
    items: ["Kitchen Appliances", "Bedding Sets", "Home Decor", "Furniture"],
  },
  {
    category: "Dining & Entertainment",
    icon: Utensils,
    items: ["Fine China", "Glassware", "Serving Sets", "Bar Accessories"],
  },
  {
    category: "Personal & Romantic",
    icon: Heart,
    items: [
      "Personalized Items",
      "Experience Gifts",
      "Jewelry",
      "Photo Albums",
    ],
  },
];

export default function WeddingPage() {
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
            <div className="bg-pink-100 p-4 rounded-full">
              <Heart className="w-12 h-12 text-pink-600" />
            </div>
          </div>
          <h1 className="text-4xl md:text-5xl font-bold text-foreground mb-4">
            Wedding Gifts
          </h1>
          <p className="text-lg text-muted-foreground max-w-2xl mx-auto">
            Celebrate their new beginning with thoughtful wedding gifts
          </p>
        </div>

        {/* Gift Categories */}
        <div className="grid grid-cols-1 md:grid-cols-3 gap-8 max-w-6xl mx-auto mb-16">
          {weddingGifts.map((category, index) => {
            const IconComponent = category.icon;
            return (
              <Card
                key={index}
                className="hover:shadow-lg transition-shadow duration-300"
              >
                <CardHeader>
                  <CardTitle className="flex items-center gap-2">
                    <IconComponent className="w-5 h-5 text-pink-600" />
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
                        <Heart className="w-4 h-4 text-pink-400" />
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
        <div className="text-center bg-pink-50 rounded-2xl p-8">
          <h2 className="text-2xl font-semibold text-foreground mb-4">
            Find the Perfect Wedding Gift
          </h2>
          <p className="text-muted-foreground mb-6">
            Help them start their journey together with meaningful gifts
          </p>
          <Button size="lg" className="bg-pink-600 hover:bg-pink-700">
            Shop Wedding Gifts
          </Button>
        </div>
      </div>
    </div>
  );
}
