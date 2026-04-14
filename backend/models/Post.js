import mongoose from 'mongoose';

const postSchema = new mongoose.Schema({
  title: {
    type: String,
    required: true,
    trim: true
  },
  content: {
    type: String,
    required: true
  },
  author: {
    type: mongoose.Schema.Types.ObjectId,
    ref: 'User',
    required: true
  },
  category: {
    type: String,
    enum: ['General', 'Technology', 'Lifestyle', 'Programming', 'News', 'Art'],
    default: 'General'
  }
}, { timestamps: true });

const Post = mongoose.model('Post', postSchema);
export default Post;
