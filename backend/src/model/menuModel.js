import mongoose from "mongoose";

const menuSchema = new mongoose.Schema({
  dishes: {
    type: String,
    required: true,
    trim: true,
  },

  date: {
    type: Date,
    required:true,
  },

  capacity: {
    type: Number,
    required: true,
  },

  image: {
    type: String, 
  },
});

const Menu = mongoose.model("Menu", menuSchema);

export default Menu;
