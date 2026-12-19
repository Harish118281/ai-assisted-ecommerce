import { catalog } from './catalog.ts'
import { Product } from './modules/products/model.ts'

export async function seedProducts() {
  for (const { id, ...fields } of catalog) {
    await Product.updateOne(
      { _id: id },
      { $setOnInsert: { _id: id, ...fields } },
      { upsert: true, runValidators: true },
    )
    await Product.updateOne(
      { _id: id, description: { $exists: false } },
      { $set: { description: fields.description } },
      { runValidators: true },
    )
  }
}
