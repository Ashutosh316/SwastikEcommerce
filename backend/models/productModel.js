import mongoose from "mongoose";

const productSchema = new mongoose.Schema({
    productName:{
        type:String,
        required:true
    },

    brandName:{
        type:String,
        required:true
    },


    category:{
        type:String,
        required:true
    },


    images:{
        type:[String],
        default:[]
    },


    description:{
        type:String,
        required:true
    },

    price:{
        type:Number,
        required:true
    },

    sellingPrice:{
        type:Number,
        required:true
    },
},{timestamps:true})

export const Product = mongoose.model("Product", productSchema);