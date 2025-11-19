const Request = require("../models/Request");
const Item = require("../models/Item");
const Account = require("../models/Account");
const ProfileInfo = require("../models/ProfileInfo");

exports.create = async (req, res) => {
    const { accountId, itemId, dateStart, dateEnd } = req.body;
    if (!accountId || !itemId || !dateStart || !dateEnd) {
        res.status(400).json({ keyword: "DATA", message: "Недостаточно данных" });
        return;
    }
    try {
        var request = new Request();
        request.accountId = accountId;
        request.itemId = itemId;
        request.dateStart = dateStart;
        request.dateEnd = dateEnd;
        await request.save();

        res.status(201).json({ message: "Запись успешно создана" });
    } catch (err) {
        console.error(err)
        res.status(500).json({ message: err.message });
    }
}

exports.readAll = async (req, res) => {
    try {
        var requests = await Request.find();

        const requestsWithItemsAndAccounts = await Promise.all(requests.map(async request => {
            const item = await Item.findOne({ _id: request.itemId });
            const account = await Account.findOne({ _id: request.accountId });
            const profile = await ProfileInfo.findOne({ accountId: request.accountId });
            const requestObj = request.toObject();
            requestObj.item = item;
            requestObj.account = account;
            requestObj.profile = profile;
            return requestObj;
        }));

        res.status(201).json(requestsWithItemsAndAccounts);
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
        var requests = await Request.find({ accountId: id });

        const requestsWithItems = await Promise.all(requests.map(async request => {
            const item = await Item.findOne({ _id: request.itemId });
            const requestObj = request.toObject();
            requestObj.item = item;
            return requestObj;
        }));

        res.status(201).json(requestsWithItems);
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
        var request = await Request.findOne({ _id: id });
        if (!request) {
            res.status(400).json({ keyword: "ID", message: "Не существует записи с таким id" });
            return;
        }

        const item = await Item.findOne({ _id: request.itemId });
        const account = await Account.findOne({ _id: request.accountId });
        const profile = await ProfileInfo.findOne({ accountId: request.accountId });
        const requestObj = request.toObject();
        requestObj.item = item;
        requestObj.account = account;
        requestObj.profile = profile;

        res.status(201).json(requestObj);
    } catch (err) {
        console.error(err)
        res.status(500).json({ message: err.message });
    }
}

exports.delete = async (req, res) => {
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

        await Request.deleteOne({ _id: request._id });

        res.status(201).json({ message: "Запись успешно удалена" });
    } catch (err) {
        console.error(err)
        res.status(500).json({ message: err.message });
    }
}