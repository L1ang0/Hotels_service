const Category = require("../models/Category");
const Item = require("../models/Item");

exports.create = async (req, res) => {
    const { name } = req.body;
    if (!name) {
        res.status(400).json({ keyword: "ID", message: "Недостаточно данных" });
        return;
    }
    try {
        var category = new Category();
        category.name = name;
        await category.save();

        res.status(201).json({message: "Запись успешно создана"});
    } catch (err) {
        console.error(err)
        res.status(500).json({ message: err.message });
    }
}

exports.readAll = async (req, res) => {
    try {
        var categories = await Category.find();

        const categoriesWithItems = await Promise.all(categories.map(async category => {
            const items = await Item.find({ categoryId: category._id });
            const categoryObj = category.toObject();
            categoryObj.itemsCount = !!items? items.length : 0;
            return categoryObj;
        }));

        res.status(201).json(categoriesWithItems);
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
        var category = await Category.findOne({ _id: id });
        if (!category) {
            res.status(400).json({ keyword: "ID", message: "Не существует записи с таким id" });
            return;
        }

        const items = await Item.find({ categoryId: category._id });
        const categoryWithItems = category.toObject();
        categoryWithItems.itemsCount = !!items? items.length : 0;

        res.status(201).json(categoryWithItems);
    } catch (err) {
        console.error(err)
        res.status(500).json({ message: err.message });
    }
}

exports.update = async (req, res) => {
    const { id, name } = req.body;
    if (!id || !name) {
        res.status(400).json({ keyword: "ID", message: "Недостаточно данных" });
        return;
    }
    try {
        var category = await Category.findOne({ _id: id });
        if (!category) {
            res.status(400).json({ keyword: "ID", message: "Не существует записи с таким id" });
            return;
        }
        category.name = name;

        category = await category.save();

        const items = await Item.find({ categoryId: category._id });
        const categoryWithItems = category.toObject();
        categoryWithItems.itemsCount = !!items? items.length : 0;

        res.status(201).json(categoryWithItems);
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
        var category = await Category.findOne({ _id: id });
        if (!category) {
            res.status(400).json({ keyword: "ID", message: "Не существует записи с таким id" });
            return;
        }

        await Category.deleteOne({ _id: category._id });

        res.status(201).json({message: "Запись успешно удалена"});
    } catch (err) {
        console.error(err)
        res.status(500).json({ message: err.message });
    }
}