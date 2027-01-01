import mongoose from 'mongoose';

const Schema = mongoose.Schema;

const ComicSchema = new Schema({
  title: { type: String, required: true },
  issueNumber: {type: Number, required: true},
  publisher: {type: String, required: true, enum: ['Marvel', 'DC', 'Image', 'Dark Horse']},
  writer: { type: String, required: true },
  genre: {type: String, required: true },
  releaseYear: {type: Number, required: true},
  read: { type: Boolean, default: false },
  userId: {
        type: Schema.Types.ObjectId,
        ref: 'User'
    }
});

const yearValidator = (year) => {
  return year >= 1900 && year <= new Date().getFullYear();
};

ComicSchema.path("releaseYear").validate(yearValidator);


export default mongoose.model('Comic', ComicSchema);
