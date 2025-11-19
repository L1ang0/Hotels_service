const {Schema, model} = require('mongoose')
const {ObjectId} = require('bson')

const Comment = new Schema({
    accountId: {type:ObjectId, required:true},
    itemId: {type:ObjectId, required:true},
    date: {type:Date, required:true},
    text: {type:String, required:true}
})

const CommentModel = model('Comment', Comment);
module.exports = CommentModel;