const Category = require("../models/Category");
const Item = require("../models/Item");

exports.create = async (req, res) => {
    const { name, price, imagePath, description, categoryId} = req.body;
    if (!name || !price) {
        res.status(400).json({ keyword: "DATA", message: "Недостаточно данных" });
        return;
    }

    try {
        var item = new Item();
        item.name = name;
        item.price = price;
        item.imagePath = imagePath;
        item.description = description;
        item.categoryId = categoryId;
        item.isDeleted = false;
        await item.save();

        res.status(201).json({message: "Запись успешно создана"});
    } catch (err) {
        console.error(err)
        res.status(500).json({ message: err.message });
    }
}

exports.readAll = async (req, res) => {
    try {
        var items = await Item.find();

        items = items.filter(item => !item.isDeleted);

        const itemsWithCategories = await Promise.all(items.map(async item => {
            const category = await Category.findOne({ _id: item.categoryId });
            const itemObj = item.toObject();
            itemObj.category = category;
            return itemObj;
        }));

        res.status(201).json(itemsWithCategories);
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
        var item = await Item.findOne({ _id: id });
        if (!item) {
            res.status(400).json({ keyword: "ID", message: "Не существует записи с таким id" });
            return;
        }

        const category = await Category.findOne({ _id: item.categoryId });
        const itemWithCategory = item.toObject();
        itemWithCategory.category = category;

        res.status(201).json(itemWithCategory);
    } catch (err) {
        console.error(err)
        res.status(500).json({ message: err.message });
    }
}

exports.update = async (req, res) => {
    const {id, name, price, imagePath, description, categoryId} = req.body;
    if (!id || !name || !price) {
        res.status(400).json({ keyword: "DATA", message: "Недостаточно данных" });
        return;
    }
    try {
        var item = await Item.findOne({ _id: id });
        if (!item) {
            res.status(400).json({ keyword: "ID", message: "Не существует записи с таким id" });
            return;
        }
        item.name = name;
        item.price = price;
        if(!item.imagePath || !imagePath || !imagePath.includes(item.imagePath))
            item.imagePath = imagePath;
        item.description = description;
        item.categoryId = categoryId;
        item = await item.save();

        const category = await Category.findOne({ _id: item.categoryId });
        const itemWithCategory = item.toObject();
        itemWithCategory.category = category;

        res.status(201).json(itemWithCategory);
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
        var item = await Item.findOne({ _id: id });
        if (!item) {
            res.status(400).json({ keyword: "ID", message: "Не существует записи с таким id" });
            return;
        }

        item.isDeleted = true;
        item = await item.save();

        res.status(201).json({message: "Запись успешно удалена"});
    } catch (err) {
        console.error(err)
        res.status(500).json({ message: err.message });
    }
}