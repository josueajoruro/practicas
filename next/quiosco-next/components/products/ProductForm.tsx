import prisma from "@/src/lib/prisma";
import ImageUpload from "./ImageUpload";
import { Product } from "@/src/generated/prisma/client";

async function getCategories() {
  return await prisma.category.findMany();
}

type ProductFormProps = {
  product?: Product;
};

export default async function ProductForm({ product }: ProductFormProps) {
  const categories = await getCategories();

  return (
    <>
      <div className="space-y-2">
        <label htmlFor="name" className="text-slate-800">
          Nombre:
        </label>
        <input
          type="text"
          className="block w-full p-3 bg-slate-100"
          name="name"
          id="name"
          placeholder="Nombre Producto"
            defaultValue={product?.name}
        />
      </div>
      <div className="space-y-2">
        <label htmlFor="price" className="text-slate-800">
          Precio:
        </label>
        <input
          className="block w-full p-3 bg-slate-100"
          name="price"
          id="price"
          placeholder="Precio Producto"
            defaultValue={product?.price}
        />
      </div>
      <div className="space-y-2">
        <label htmlFor="categoryId" className="text-slate-800">
          Categoria:
        </label>
        <select
          className="block w-full p-3 bg-slate-100"
          name="categoryId"
          id="categoryId"
            defaultValue={product?.categoryId}
        >
          <option value="">-- Seleccione --</option>
          {categories.map((category) => (
            <option key={category.id} value={category.id}>
              {category.name}
            </option>
          ))}
        </select>
      </div>
      <ImageUpload 
      image={product?.image}
      />
    </>
  );
}
