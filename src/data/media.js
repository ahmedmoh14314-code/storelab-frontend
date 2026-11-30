// Categories have no image in the API, so a category tile shows
// the image of the first product in that category.
export const categoryImage = (categoryId, products) =>
  products.find((p) => p.image && p.categories.some((c) => c.id === categoryId))?.image ?? null;
