const mongoose = require('mongoose');

// Define Schema and Model
const favouriteSchema = new mongoose.Schema({
  city: {
    type: String,       // specify the type of the field
    required: true,     // specify that this field is required
    //unique: true,       // ensure the value of this field is unique in the collection
  },
  state: {
    type: String,       // specify the type of the field
    required: true,     // specify that this field is required
    //unique: true,       // ensure the value of this field is unique in the collection
  },
  // You can add other fields as per your document structure
}, { collection: 'favs' });
favouriteSchema.index({ city: 1, state: 1 }, { unique: true });
const Favourite = mongoose.model('Favourites', favouriteSchema);
module.exports = Favourite;
