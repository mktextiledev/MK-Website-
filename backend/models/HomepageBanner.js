const mongoose = require('mongoose');

const homepageBannerSchema = new mongoose.Schema({
  image: {
    url: {
      type: String,
      required: [true, 'Banner image URL is required'],
      trim: true,
    },
    publicId: {
      type: String,
      default: '',
      trim: true,
    },
  },
  updatedAt: {
    type: Date,
    default: Date.now,
  },
});

module.exports = mongoose.model('HomepageBanner', homepageBannerSchema);
