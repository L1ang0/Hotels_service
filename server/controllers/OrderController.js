const Item = require("../models/Item");
const Account = require("../models/Account");
const ProfileInfo = require("../models/ProfileInfo");
const Order = require("../models/Order");
const Request = require("../models/Request");

exports.create = async (req, res) => {
    const id = req.params.id;
    if (!id) {
        res.status(400).json({ keyword: "DATA", message: "Недостаточно данных" });
        return;
    }

    try {
        var request = await Request.findOne({ _id: id });
        if (!request) {
            res.status(400).json({ keyword: "ID", message: "Не существует записи с таким id" });
            return;
        }

        var order = new Order();
        order.accountId = request.accountId;
        order.itemId = request.itemId;
        order.dateStart = request.dateStart;
        order.dateEnd = request.dateEnd;
        order.isDone = false;
        order = await order.save();

        await Request.deleteOne({_id: id});

        res.status(201).json({ message: "Запись успешно создана" });
    } catch (err) {
        console.error(err)
        res.status(500).json({ message: err.message });
    }
}

exports.readAll = async (req, res) => {
    try {
        var orders = await Order.find();

        const ordersWithItemsAndAccounts = await Promise.all(orders.map(async order => {
            const account = await Account.findOne({ _id: order.accountId });
            const profile = await ProfileInfo.findOne({ accountId: order.accountId });
            const item = await Item.findOne({ _id: order.itemId });

            const orderObj = order.toObject();
            orderObj.item = item;
            orderObj.account = account;
            orderObj.profile = profile;
            return orderObj;
        }));

        res.status(201).json(ordersWithItemsAndAccounts);
    } catch (err) {
        console.error(err)
        res.status(500).json({ message: err.message });
    }
}

exports.readByAccountId = async (req, res) => {
    const id = req.params.id;
    if (!id) {
        res.status(400).json({ keyword: "DATA", message: "Недостаточно данных" });
        return;
    }

    try {
        var orders = await Order.find({accountId: id});

        const ordersWithItemsAndAccounts = await Promise.all(orders.map(async order => {
            const account = await Account.findOne({ _id: order.accountId });
            const profile = await ProfileInfo.findOne({ accountId: order.accountId });
            const item = await Item.findOne({ _id: order.itemId });

            const orderObj = order.toObject();
            orderObj.item = item;
            orderObj.account = account;
            orderObj.profile = profile;
            return orderObj;
        }));

        res.status(201).json(ordersWithItemsAndAccounts);
    } catch (err) {
        console.error(err)
        res.status(500).json({ message: err.message });
    }
}

exports.readById = async (req, res) => {
    const id = req.params.id;
    if (!id) {
        res.status(400).json({ keyword: "DATA", message: "Недостаточно данных" });
        return;
    }

    try {
        var order = await Order.findOne({ _id: id });
        if (!order) {
            res.status(400).json({ keyword: "ID", message: "Не существует записи с таким id" });
            return;
        }

        const account = await Account.findOne({ _id: order.accountId });
        const profile = await ProfileInfo.findOne({ accountId: order.accountId });
        const item = await Item.findOne({ _id: order.itemId });

        const orderObj = order.toObject();
        orderObj.item = item;
        orderObj.account = account;
        orderObj.profile = profile;

        res.status(201).json(orderObj);
    } catch (err) {
        console.error(err)
        res.status(500).json({ message: err.message });
    }
}

exports.update = async (req, res) => {
    const { id } = req.body;
    if (!id) {
        res.status(400).json({ keyword: "DATA", message: "Недостаточно данных" });
        return;
    }
    try {
        var order = await Order.findOne({ _id: id });
        if (!order) {
            res.status(400).json({ keyword: "ID", message: "Не существует записи с таким id" });
            return;
        }

        order.isDone = true;
        order = await order.save();

        const account = await Account.findOne({ _id: order.accountId });
        const profile = await ProfileInfo.findOne({ accountId: order.accountId });
        const item = await Item.findOne({ _id: order.itemId });

        const orderObj = order.toObject();
        orderObj.item = item;
        orderObj.account = account;
        orderObj.profile = profile;

        res.status(201).json(orderObj);
    } catch (err) {
        console.error(err)
        res.status(500).json({ message: err.message });
    }
}