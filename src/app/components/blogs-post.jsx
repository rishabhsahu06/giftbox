import { Button } from "@/components/ui/button";

function BlogPost() {
  const blogsData = [
    {
      id: 1,
      description: "15 Creative Handmade Rakhi Designing Ideas for 2025",
      image: "/blog/blog-1.png",
    },
    {
      id: 2,
      description:
        "Unique & Special Friendship Day Gifts for Your Best Friend in 2025",
      image: "/blog/blog-2.png",
    },
    {
      id: 3,
      description: "Beautiful and Heartfelt Words to Express Love for Your Mom",
      image: "/blog/blog-3.png",
    },
  ];

  return (
    <section className="container mx-auto">
      <div className="w-full mt-12">
        {/* Header Section */}
        <div className="text-center mb-12">
          <h2 className="text-4xl md:text-5xl font-bold text-gray-900 mb-4">
            Blog posts
          </h2>
          <p className="text-lg md:text-xl text-gray-600 max-w-2xl mx-auto">
            Your Guide to All Things Style, Wellness & Gemstones
          </p>
        </div>

        {/* Blog Cards Grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8 mb-12">
          {blogsData.map((blog) => (
            <article
              key={blog.id}
              className="group cursor-pointer transition-transform duration-300 hover:scale-105"
            >
              <div className="bg-white rounded-lg overflow-hidden shadow-sm hover:shadow-lg transition-shadow duration-300">
                {/* Blog Image */}
                <div className="aspect-[4/3] overflow-hidden">
                  <img
                    src={blog.image || "/placeholder.svg"}
                    alt={blog.description}
                    className="w-full h-full object-cover transition-transform duration-300 group-hover:scale-110"
                  />
                </div>

                {/* Blog Content */}
                <div className="p-6">
                  <h3 className="text-lg md:text-xl font-semibold text-gray-900 leading-tight">
                    {blog.description}
                  </h3>
                </div>
              </div>
            </article>
          ))}
        </div>

        {/* View All Button */}
        <div className="text-center">
          <Button className="bg-rose-500 hover:bg-rose-600 text-white px-8 py-3 text-lg font-medium rounded-lg transition-colors duration-300">
            VIEW ALL
          </Button>
        </div>
      </div>
    </section>
  );
}

export default BlogPost;
