import mongoose,{Schema} from "mongoose";
import mongooseAggregaatePaginate from "mongoose-aggregate-paginate-v2";




const videoSchema =new Schema({
    videofile:{
        type:String, //coludinary url
        required:true,
       
    },
     thumbnail:{
        type:String,//coludinary url
        required:true,
    },
    owner: {
    type: mongoose.Schema.Types.ObjectId,
    ref: "User",
    required: true
     },
     title:{
        type:String,
        required:true,
    },
     description :{
        type:String,
         required:true,
    },
    duration :{
        type : Number,  //from cloud
        required : true,
        default : 0,
    },
    views:{
        type : Number,
        default : 0
    },
    isPublished:{
        type:Boolean ,
        default : true,
    }
})




videoSchema.plugin(mongooseAggregaatePaginate);
export const Video= mongoose.model("Video",videoSchema);