import Link from "next/link";
import { Button } from "@/components/ui/button";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { ArrowLeft, Gift, Cake, PartyPopper } from "lucide-react";

const birthdayGifts = [
  {
    category: "For Kids",
    items: ["Toys & Games", "Educational Kits", "Art Supplies", "Books"],
  },
  {
    category: "For Adults",
    items: [
      "Personalized Items",
      "Experience Gifts",
      "Tech Gadgets",
      "Jewelry",
    ],
  },
  {
    category: "For Seniors",
    items: ["Comfort Items", "Memory Books", "Garden Supplies", "Hobby Kits"],
  },
];

export default function BirthdayPage() {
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
            <div className="bg-blue-100 p-4 rounded-full">
              <Cake className="w-12 h-12 text-blue-600" />
            </div>
          </div>
          <h1 className="text-4xl md:text-5xl font-bold text-foreground mb-4">
            Birthday Gifts
          </h1>
          <p className="text-lg text-muted-foreground max-w-2xl mx-auto">
            Make their special day unforgettable with the perfect birthday gift
          </p>
        </div>

        {/* Gift Categories */}
        <div className="grid grid-cols-1 md:grid-cols-3 gap-8 max-w-6xl mx-auto mb-16">
          {birthdayGifts.map((category, index) => (
            <Card
              key={index}
              className="hover:shadow-lg transition-shadow duration-300"
            >
              <CardHeader>
                <CardTitle className="flex items-center gap-2">
                  <Gift className="w-5 h-5 text-blue-600" />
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
                      <PartyPopper className="w-4 h-4 text-blue-400" />
                      {item}
                    </li>
                  ))}
                </ul>
              </CardContent>
            </Card>
          ))}
        </div>

        {/* CTA Section */}
        <div className="text-center bg-blue-50 rounded-2xl p-8">
          <h2 className="text-2xl font-semibold text-foreground mb-4">
            Ready to Find the Perfect Birthday Gift?
          </h2>
          <p className="text-muted-foreground mb-6">
            Browse our curated collection of birthday gifts for all ages
          </p>
          <Button size="lg" className="bg-blue-600 hover:bg-blue-700">
            Shop Birthday Gifts
          </Button>
        </div>
      </div>
    </div>
  );
}
