import { Product } from './model.ts'

export async function listProducts() {
  const products = await Product.find().sort({ position: 1, _id: 1 })
  return Promise.all(
    products.map(async (product) => {
      await product.validate()
      const { _id, name, category, pricePaise, imageUrl } = product
      return { id: _id, name, category, pricePaise, imageUrl }
    }),
  )
}
