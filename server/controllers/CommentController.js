const Comment = require("../models/Comment");
const Item = require("../models/Item");
const Account = require("../models/Account");
const ProfileInfo = require("../models/ProfileInfo");

exports.create = async (req, res) => {
    const { accountId, itemId, text } = req.body;
    if (!accountId || !itemId || !text) {
        res.status(400).json({ keyword: "DATA", message: "Недостаточно данных" });
        return;
    }
    try {
        var comment = new Comment();
        comment.accountId = accountId;
        comment.itemId = itemId;
        comment.text = text;
        comment.date = new Date();
        await comment.save();

        res.status(201).json({ message: "Запись успешно создана" });
    } catch (err) {
        console.error(err)
        res.status(500).json({ message: err.message });
    }
}

exports.readAll = async (req, res) => {
    try {
        var comments = await Comment.find();

        const commentsWithItemsAndAccounts = await Promise.all(comments.map(async comment => {
            const item = await Item.findOne({ _id: comment.itemId });
            const account = await Account.findOne({ _id: comment.accountId });
            const profile = await ProfileInfo.findOne({ accountId: comment.accountId });
            const commentObj = comment.toObject();
            commentObj.item = item;
            commentObj.account = account;
            commentObj.profile = profile;
            return commentObj;
        }));

        res.status(201).json(commentsWithItemsAndAccounts);
    } catch (err) {
        console.error(err)
        res.status(500).json({ message: err.message });
    }
}

exports.readByItemId = async (req, res) => {
    const id = req.params.id;
    if (!id) {
        res.status(400).json({ keyword: "DATA", message: "Недостаточно данных" });
        return;
    }

    try {
        var comments = await Comment.find({itemId: id});

        const commentsWithItemsAndAccounts = await Promise.all(comments.map(async comment => {
            const item = await Item.findOne({ _id: comment.itemId });
            const account = await Account.findOne({ _id: comment.accountId });
            const profile = await ProfileInfo.findOne({ accountId: comment.accountId });
            const commentObj = comment.toObject();
            commentObj.item = item;
            commentObj.account = account;
            commentObj.profile = profile;
            return commentObj;
        }));

        res.status(201).json(commentsWithItemsAndAccounts);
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
        var comment = await Comment.findOne({ _id: id });
        if (!comment) {
            res.status(400).json({ keyword: "ID", message: "Не существует записи с таким id" });
            return;
        }

        const item = await Item.findOne({ _id: comment.itemId });
        const account = await Account.findOne({ _id: comment.accountId });
        const profile = await ProfileInfo.findOne({ accountId: comment.accountId });
        const commentObj = comment.toObject();
        commentObj.item = item;
        commentObj.account = account;
        commentObj.profile = profile;

        res.status(201).json(commentObj);
    } catch (err) {
        console.error(err)
        res.status(500).json({ message: err.message });
    }
}

exports.update = async (req, res) => {
    const { id, text } = req.body;
    if (!id || !text) {
        res.status(400).json({ keyword: "ID", message: "Недостаточно данных" });
        return;
    }
    try {
        var comment = await Comment.findOne({ _id: id });
        if (!comment) {
            res.status(400).json({ keyword: "ID", message: "Не существует записи с таким id" });
            return;
        }
        comment.text = text;

        comment = await comment.save();

        const item = await Item.findOne({ _id: comment.itemId });
        const account = await Account.findOne({ _id: comment.accountId });
        const profile = await ProfileInfo.findOne({ accountId: comment.accountId });
        const commentObj = comment.toObject();
        commentObj.item = item;
        commentObj.account = account;
        commentObj.profile = profile;

        res.status(201).json(commentObj);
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
        var comment = await Comment.findOne({ _id: id });
        if (!comment) {
            res.status(400).json({ keyword: "ID", message: "Не существует записи с таким id" });
            return;
        }

        await Comment.deleteOne({ _id: comment._id });

        res.status(201).json({ message: "Запись успешно удалена" });
    } catch (err) {
        console.error(err)
        res.status(500).json({ message: err.message });
    }
}