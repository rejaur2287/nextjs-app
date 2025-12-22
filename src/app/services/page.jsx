import Image from "next/image";
import Link from "next/link";
import React from "react";

export default function ServicesPage() {
  const services = [
    {
      id: 1,
      name: "Web Development",
      description: "Professional web design and development services",
      price: 500,
      image:
        "https://images.pexels.com/photos/1181675/pexels-photo-1181675.jpeg",
      // Example web development stock photo from Pexels :contentReference[oaicite:1]{index=1}
    },
    {
      id: 2,
      name: "Mobile App Development",
      description: "Custom mobile applications for Android and iOS",
      price: 1200,
      image: "https://images.pexels.com/photos/607812/pexels-photo-607812.jpeg",
      // Example mobile app development stock photo from Pexels :contentReference[oaicite:2]{index=2}
    },
    {
      id: 3,
      name: "UI/UX Design",
      description: "User interface and experience design services",
      price: 300,
      image:
        "https://images.pexels.com/photos/3183197/pexels-photo-3183197.jpeg",
      // Example UI/UX design stock photo from Pexels :contentReference[oaicite:3]{index=3}
    },
  ];

  return (
    <div>
      <p className="font-bold text-3xl my-4 text-center">ServicesPage</p>
      <div className="flex gap-4 justify-center items-center">
        {services.map((service) => {
          return (
            <div key={service.id} className="space-y-4">
              <Link href={`/services/${service.id}`}>
                <Image
                  loading="eager"
                  className="mb-4"
                  src={service.image}
                  alt="Service image"
                  width="300"
                  height="200"
                />
              </Link>
            </div>
          );
        })}
      </div>
    </div>
  );
}
