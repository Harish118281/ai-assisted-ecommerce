import { Product } from './model.ts'

function summary(product: InstanceType<typeof Product>) {
  const { _id, name, category, pricePaise, imageUrl } = product
  return { id: _id, name, category, pricePaise, imageUrl }
}

export async function listProducts() {
  const products = await Product.find().sort({ position: 1, _id: 1 })
  return Promise.all(
    products.map(async (product) => {
      await product.validate()
      return summary(product)
    }),
  )
}

export async function findProduct(id: string) {
  const product = await Product.findById(id)
  if (!product) return null
  await product.validate()
  return { ...summary(product), description: product.description ?? null }
}
