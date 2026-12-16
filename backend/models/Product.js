const mongoose = require('mongoose');

const productSchema = new mongoose.Schema(
  {
    name: {
      type: String,
      required: [true, 'Product name is required'],
      trim: true,
      maxlength: [160, 'Product name cannot exceed 160 characters'],
    },
    slug: {
      type: String,
      required: [true, 'Product slug is required'],
      unique: true,
      lowercase: true,
      trim: true,
      index: true,
    },
    category: {
      type: mongoose.Schema.Types.ObjectId,
      ref: 'Category',
      required: [true, 'Product category is required'],
      index: true,
    },
    shortDescription: {
      type: String,
      trim: true,
      default: '',
      maxlength: [400, 'Short description cannot exceed 400 characters'],
    },
    description: {
      type: String,
      trim: true,
      default: '',
      maxlength: [5000, 'Full description cannot exceed 5000 characters'],
    },
    images: {
      type: [
        {
          url: {
            type: String,
            required: true,
            trim: true,
          },
          publicId: {
            type: String,
            default: '',
            trim: true,
          },
        },
      ],
      default: [],
    },
    sizes: {
      type: [{ type: String, trim: true }],
      default: [],
    },
    colours: {
      type: [{ type: String, trim: true }],
      default: [],
    },
    specifications: {
      type: [
        {
          label: { type: String, trim: true, required: true },
          value: { type: String, trim: true, required: true },
        },
      ],
      default: [],
    },
    customisationDetails: {
      type: String,
      trim: true,
      default: '',
      maxlength: [2000, 'Customisation details cannot exceed 2000 characters'],
    },
    isActive: {
      type: Boolean,
      default: true,
      index: true,
    },
  },
  {
    timestamps: true,
  }
);

productSchema.index({ category: 1, isActive: 1 });
productSchema.index({ name: 'text', shortDescription: 'text' });

module.exports = mongoose.model('Product', productSchema);
