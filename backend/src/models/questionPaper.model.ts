import mongoose from 'mongoose';
import type {QuestionPaper} from '../interface/schema.validator.js';
const questionPaperSchema = new mongoose.Schema({
    topic:String,
    questionType:String,
    questions:Array,
    pdfPath:String,
    status: String
},
{
    timestamps: true
}
);

export default mongoose.model<QuestionPaper>("QuestionPaper", questionPaperSchema);