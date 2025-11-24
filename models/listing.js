const mongoose = require("mongoose");
const Schema = mongoose.Schema;

const listingSchema = new Schema({
  title: {
    type: String,
    required: true,
  },
  description: String,
  image: {
    filename: String,
    url: {
      type: String,
      default:
        "https://media.istockphoto.com/id/1470942752/photo/seaside-wooden-indoor-balcony-deck-with-sofa-furniture-and-beautiful-sea-view-on-sunset-3d.jpg?s=612x612&w=0&k=20&c=oPuE-w8ige0wE-gDNu-KXuuFIShFPfsrIelDKzT6iRc=",
    },
  },
  price: Number,
  location: {
    type: String,
    required: true,
  },
  country: {
    type: String,
    required: true,
  },
});

const Listing = mongoose.model("Listing", listingSchema);

module.exports = Listing;
