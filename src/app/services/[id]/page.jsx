import NotFoundPage404 from "@/app/not-found";
import Image from "next/image";
import React from "react";

export default async function ServiceDetailsPage({ params }) {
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
  const { id } = await params;
  const singleService = services.find((service) => service.id == id);
  if (singleService) {
    return (
      <div className="flex justify-center items-center flex-col my-4">
        <div>
          <h1>ServiceDetailsPage</h1>
        </div>
        <div>
          <p>ID: {id}</p>
          <p>{singleService.name}</p>
          <Image
            loading="eager"
            src={singleService.image}
            alt="Service Image"
            width={300}
            height={200}
          />
        </div>
      </div>
    );
  } else {
    return <NotFoundPage404></NotFoundPage404>;
  }
}
