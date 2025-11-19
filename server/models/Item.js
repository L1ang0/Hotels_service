const {Schema, model} = require('mongoose')
const {ObjectId} = require('bson')

const Item = new Schema({
    categoryId: {type:ObjectId, ref:"Category"},
    imagePath: {type:String},
    name: {type:String, required:true},
    description: {type:String},
    price: {type:String, required:true},
    isDeleted: {type:Boolean}
})

const ItemModel = model('Item', Item);
module.exports = ItemModel;