import mongoose from "mongoose";

const reviewSchema = new mongoose.Schema(
  {
    rating: { type: Number, required: true, min: 1, max: 5 },
    comment: { type: String, required: true },
    date: { type: Date, required: true },
    reviewerName: { type: String, required: true },
    reviewerEmail: { type: String, required: true },
  },
  { _id: false },
);

const productSchema = new mongoose.Schema(
  {
    // The numeric id the frontend routes and the saved cart use (/products/6).
    // MongoDB's own _id stays internal and is never sent to the client.
    id: { type: Number, required: true, unique: true },
    title: { type: String, required: true, trim: true },
    description: { type: String, default: "" },
    category: { type: String, required: true, index: true },
    price: { type: Number, required: true, min: 0 },
    discountPercentage: { type: Number, min: 0, max: 100, default: 0 },
    rating: { type: Number, min: 0, max: 5, default: 0 },
    stock: { type: Number, required: true, min: 0 },
    tags: [String],
    brand: String,
    sku: String,
    weight: Number,
    dimensions: { width: Number, height: Number, depth: Number },
    warrantyInformation: String,
    shippingInformation: String,
    availabilityStatus: String,
    reviews: [reviewSchema],
    returnPolicy: String,
    minimumOrderQuantity: { type: Number, min: 1, default: 1 },
    thumbnail: String,
    images: [String],
  },
  { timestamps: true, versionKey: false },
);

export default mongoose.model("Product", productSchema);
