import Image from "next/image";

export const metadata = {
  title: "Gallery | Shri ji seva sadan",
  description: "View photographs of Shri ji seva sadan in chaitanya vihar face-2, Vrindavan. Contact the property to confirm room details and availability.",
};

export default function GalleryPage() {
  const galleryItems = [
    { title: "Property Exterior", image: "/images/maingate.jpeg" },
    { title: "Double Room", image: "/images/double-room.jpeg" },
    { title: "Triple Room", image: "/images/triple-room.jpeg" },
    { title: "Family Room", image: "/images/family-room.jpeg" },
    { title: "Bathroom View", image: "/images/bathroom-view.jpeg" }, 
    { title: "Common Area", image: "/images/common-area.jpg" }, 
  ];

  return (
    <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-12 md:py-16">
      <div className="max-w-2xl mb-12">
        <h1 className="font-serif text-3xl sm:text-4xl font-bold text-[#23483D] mb-3">
          A Look Inside Shri ji seva sadan
        </h1>
        <p className="text-sm sm:text-base text-[#292B28]/80">
          Browse photographs of our rooms and property spaces to help plan your stay. For the most suitable room and current availability, please contact us directly.
        </p>
      </div>

      <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 gap-6">
        {galleryItems.map((item, idx) => (
          <div key={idx} className="bg-white rounded-xl border border-[#E6E0D6] overflow-hidden shadow-sm">
            <div className="h-60 relative overflow-hidden bg-[#E6E0D6]">
              <Image
                src={item.image}
                alt={item.title}
                fill
                className="object-cover"
              />
            </div>
            <div className="p-4">
              <h3 className="font-serif text-base font-semibold text-[#23483D]">{item.title}</h3>
            </div>
          </div>
        ))}
      </div>
    </div>
  );
}