const {Schema, model} = require('mongoose')
const {ObjectId} = require('bson')

const Order = new Schema({
    accountId: {type:ObjectId, required:true},
    itemId: {type:ObjectId, required:true},
    dateStart: {type:Date, required:true},
    dateEnd: {type:Date, required:true},
    isDone: {type:Boolean, required:true}
})

const OrderModel = model('Order', Order);
module.exports = OrderModel;