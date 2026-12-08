import prisma from "@/src/lib/prisma";
import { categories } from "./data/categories";
import { products } from "./data/products";

async function main() {
  try {
    await prisma.category.createMany({
      data: categories,
    });
    await prisma.product.createMany({
      data: products,
    });
    console.log("Seed Ejecutado Correctamente");
  } catch (error) {
    console.error("Error en el seed:", error);
  }
}

main()
  .then(async () => {
    await prisma.$disconnect();
  })
  .catch(async (e) => {
    console.error(e);
    await prisma.$disconnect(); // Desconecta prisma
    process.exit(1); // Finaliza el proceso
  });
