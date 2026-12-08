"use client";
import { Category } from "@/src/generated/prisma/client";
import Image from "next/image";
import Link from "next/link";
import { useParams } from "next/navigation"; // ocupamos para identificar el elemento seleccionado

type CategoryIconProps = {
  category: Category;
};

export default function CategoryIcon({ category }: CategoryIconProps) {
  const params = useParams<{ category: string }>();  

  return (
    <div
      className={`${category.slug === params.category ? "bg-amber-400" : ""} flex items-center gap-4 w-full border-t border-gray-200 p-3 last-of-type:border-b`}
    >
      <div className="relative size-16">
        <Image
          src={`/icon_${category.slug}.svg`}
          alt={`Imagen de la Categoría: ${category.name}`}
          fill
        />
        {/* fill | position absolute */}
      </div>
      <Link className="text-lg font-bold" href={`/order/${category.slug}`}>
        {category.name}
      </Link>
    </div>
  );
}
