import mongoose from 'mongoose';

const Schema = mongoose.Schema;

const TaskSchema = new Schema({
  title: { type: String, required: true },
  issueNumber: {type: Number, required: true},
  publisher: {type: String, required: true, enum: ['Marvel', 'DC', 'Image', 'Dark Horse']},
  writer: { type: String, required: true },
  genre: {type: String, required: true },
  releaseYear: {type: Number, required: true},
  userId: {
        type: Schema.Types.ObjectId,
        ref: 'User'
    }
});

const dateValidator = (date) => {
  return date > new Date();
};

TaskSchema.path("deadline").validate(dateValidator);


export default mongoose.model('Task', TaskSchema);
