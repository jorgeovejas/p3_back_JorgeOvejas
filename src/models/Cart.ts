import { Schema, model, Document } from "mongoose";

export interface ICartItem {
  productId: Schema.Types.ObjectId;
  quantity: number;
}

export interface ICart extends Document {
  userId: Schema.Types.ObjectId;
  items: ICartItem[];
}

const cartItemSchema = new Schema<ICartItem>({
  productId: { type: Schema.Types.ObjectId, ref: "Product", required: true },
  quantity: { type: Number, required: true, min: 1 }
});

const cartSchema = new Schema<ICart>({
  userId: { type: Schema.Types.ObjectId, ref: "User", unique: true },
  items: [cartItemSchema]
});

export const Cart = model<ICart>("Cart", cartSchema);

