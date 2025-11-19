const {Schema, model} = require('mongoose')
const {ObjectId} = require('bson')

const Request = new Schema({
    accountId: {type:ObjectId, required:true},
    itemId: {type:ObjectId, required:true},
    dateStart: {type:Date, required:true},
    dateEnd: {type:Date, required:true}
})

const RequestModel = model('Request', Request);
module.exports = RequestModel;