const {Schema, model} = require('mongoose')

const Category = new Schema({
    name: {type:String, required:true}
})

const CategoryModel = model('Category', Category);
module.exports = CategoryModel;