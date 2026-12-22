


















import React from "react";
import { Star, ArrowRight } from "lucide-react";

const CourseGrid = () => {
  const products = [
    {
      title: "Ultimate Web Development Bootcamp",
      price: 89.99,
      oldPrice: 199.99,
      reviews: "2,840",
      rating: 4.9,
      description:
        "Learn web development and build modern websites with practical projects.",
      image:
        "https://images.unsplash.com/photo-1498050108023-c5249f4df085?auto=format&fit=crop&w=700&q=80",
      instructor: "Tammi Allison",
    },
    {
      title: "UI/UX Design Pro",
      price: 79.99,
      oldPrice: 149.99,
      reviews: "6,280",
      rating: 4.8,
      description:
        "Learn UI/UX design and create beautiful interfaces using Figma.",
      image:
        "https://images.unsplash.com/photo-1561070791-2526d30994b5?auto=format&fit=crop&w=700&q=80",
      instructor: "Micheal Cabot",
    },
    {
      title: "Game Development with Unity",
      price: 84.99,
      oldPrice: 149.99,
      reviews: "2,840",
      rating: 4.9,
      description: "Learn to create 2D and 3D games using Unity and C#.",
      image:
        "https://images.unsplash.com/photo-1511512578047-dfb367046420?auto=format&fit=crop&w=700&q=80",
      instructor: "Fannie Sargent",
    },
    {
      title: "Digital Marketing & Growth Hacking",
      price: 59.99,
      oldPrice: 129.99,
      reviews: "10,320",
      rating: 4.6,
      description:
        "Master SEO, social media marketing and business growth strategies.",
      image:
        "https://images.unsplash.com/photo-1460925895917-afdab827c52f?auto=format&fit=crop&w=700&q=80",
      instructor: "Dennis Churchwell",
    },
    {
      title: "Cloud Computing with AWS",
      price: 109.99,
      oldPrice: 259.99,
      reviews: "4,670",
      rating: 4.7,
      description: "Learn cloud computing and deploy applications using AWS.",
      image:
        "https://images.unsplash.com/photo-1451187580459-43490279c0fa?auto=format&fit=crop&w=700&q=80",
      instructor: "Ronda Campbell",
    },
    {
      title: "Financial Analysis and Investment",
      price: 47.99,
      oldPrice: 149.99,
      reviews: "4,300",
      rating: 4.6,
      description:
        "Understand financial statements and learn investment analysis.",
      image:
        "https://images.unsplash.com/photo-1460925895917-afdab827c52f?auto=format&fit=crop&w=700&q=80",
      instructor: "Mary Moore",
    },
    {
      title: "English Speaking and Communication",
      price: 39.99,
      oldPrice: 99.99,
      reviews: "15,200",
      rating: 4.5,
      description:
        "Improve your English speaking skills and communication confidence.",
      image:
        "https://images.unsplash.com/photo-1434030216411-0b793f4b4173?auto=format&fit=crop&w=700&q=80",
      instructor: "Sandra Hicks",
    },
    {
      title: "Product Management Zero to Hero",
      price: 79.99,
      oldPrice: 149.99,
      reviews: "3,150",
      rating: 4.8,
      description: "Learn product strategy, planning and project management.",
      image:
        "https://images.unsplash.com/photo-1454165804606-c3d57bc86b40?auto=format&fit=crop&w=700&q=80",
      instructor: "Kathryn Woodbury",
    },
    {
      title: "Python Zero to Mastery",
      price: 89.99,
      oldPrice: 179.99,
      reviews: "350",
      rating: 4.8,
      description: "Learn Python programming from basics to advanced projects.",
      image:
        "https://images.unsplash.com/photo-1515879218367-8466d910aaa4?auto=format&fit=crop&w=700&q=80",
      instructor: "Darlene Reeves",
    },
  ];

  return (
    <>
    <section className="bg-white py-12 text-gray-700">
      <div className="mx-auto max-w-screen-xl px-6 sm:px-8 lg:px-12">
        <div className="mb-10 text-center">
          <h2 className="text-2xl font-bold sm:text-3xl">
      Trending Courses
          </h2>
          <p className="mt-2 text-gray-500">
          Join thousands of learners — most popular, highest‑rated & freshly updated content.
          </p>
        </div>

        <div className="grid grid-cols-1 gap-6 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4">
          {products.map((course) => (
            <article
              key={course.title}
              className="overflow-hidden rounded-2xl border border-gray-200 bg-white shadow-sm transition hover:-translate-y-2 hover:shadow-xl"
            >
              <div className="h-52 overflow-hidden">
                <img
                  src={course.image}
                  alt={course.title}
                  className="h-full w-full object-cover"
                />
              </div>

              <div className="p-5">
                <h3 className="mb-2 text-lg font-bold text-gray-900">
                  {course.title}
                </h3>

                <div className="mb-3 flex items-center justify-between">
                  <p className="text-sm text-gray-500">
                    {course.instructor}
                  </p>

                  <span className="flex items-center gap-1 text-sm text-amber-500">
                    <Star size={15} fill="currentColor" />
                    {course.rating} ({course.reviews})
                  </span>
                </div>

                <p className="mb-5 text-sm leading-6 text-gray-500">
                  {course.description}
                </p>

                <div className="flex items-center justify-between">
                  <div>
                    <span className="text-xl font-bold text-gray-900">
                      ${course.price}
                    </span>

                    <span className="ml-2 text-sm text-gray-400 line-through">
                      ${course.oldPrice}
                    </span>
                  </div>

                  <a
                    href="#contact"
                    className="flex items-center gap-1 text-sm font-semibold text-purple-600 hover:text-purple-800"
                  >
                    Enroll Now
                    <ArrowRight size={16} />
                  </a>
                </div>
              </div>
            </article>
          ))}
        </div>
      </div>
    </section>
    </>
  );
};

export default CourseGrid;
