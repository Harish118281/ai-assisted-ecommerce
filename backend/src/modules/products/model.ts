import { model, Schema } from 'mongoose'

const productSchema = new Schema(
  {
    _id: {
      type: String,
      required: true,
      cast: false,
      match: /^[a-z0-9]+(?:-[a-z0-9]+)*$/,
    },
    name: { type: String, required: true, cast: false, match: /\S/ },
    description: { type: String, cast: false, match: /\S/ },
    category: { type: String, required: true, cast: false, match: /\S/ },
    pricePaise: {
      type: Number,
      required: true,
      cast: false,
      min: 0,
      validate: Number.isSafeInteger,
    },
    imageUrl: {
      type: String,
      required: true,
      cast: false,
      match: /^\/products\/[a-z0-9_-]+\.webp$/,
    },
    position: {
      type: Number,
      required: true,
      cast: false,
      min: 1,
      validate: Number.isSafeInteger,
    },
  },
  { bufferCommands: false, id: false },
)

export const Product = model('Product', productSchema)
