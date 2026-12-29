import Item from '../models/Item.js';

const isValidObjectId = (id) => /^[0-9a-fA-F]{24}$/.test(id);

export const createItem = async (req, res) => {
  try {
    const item = await Item.create({ ...req.body, status: 'Open' });
    res.status(201).json(item);
  } catch (error) {
    res.status(error.name === 'ValidationError' ? 400 : 500).json({
      message: error.name === 'ValidationError'
        ? Object.values(error.errors).map((detail) => detail.message).join(', ')
        : 'Unable to create item',
    });
  }
};

export const getItems = async (req, res) => {
  try {
    const { search, reportType, category } = req.query;
    const filter = {};

    if (search) filter.itemName = { $regex: search, $options: 'i' };
    if (reportType) filter.reportType = reportType;
    if (category) filter.category = category;

    const items = await Item.find(filter).sort({ createdAt: -1 });
    res.json(items);
  } catch (error) {
    res.status(500).json({ message: 'Unable to fetch items' });
  }
};

export const getItemById = async (req, res) => {
  try {
    if (!isValidObjectId(req.params.id)) {
      return res.status(404).json({ message: 'Item not found' });
    }
    const item = await Item.findById(req.params.id);
    if (!item) return res.status(404).json({ message: 'Item not found' });
    res.json(item);
  } catch (error) {
    res.status(500).json({ message: 'Unable to fetch item' });
  }
};

export const updateItem = async (req, res) => {
  try {
    if (!isValidObjectId(req.params.id)) {
      return res.status(404).json({ message: 'Item not found' });
    }
    const item = await Item.findById(req.params.id);
    if (!item) return res.status(404).json({ message: 'Item not found' });

    if (req.body.status && !['Open', 'Claimed', 'Returned'].includes(req.body.status)) {
      return res.status(400).json({ message: 'Invalid item status' });
    }

    Object.assign(item, req.body);
    const updatedItem = await item.save();
    res.json(updatedItem);
  } catch (error) {
    res.status(error.name === 'ValidationError' ? 400 : 500).json({
      message: error.name === 'ValidationError'
        ? Object.values(error.errors).map((detail) => detail.message).join(', ')
        : 'Unable to update item',
    });
  }
};

export const deleteItem = async (req, res) => {
  try {
    if (!isValidObjectId(req.params.id)) {
      return res.status(404).json({ message: 'Item not found' });
    }
    const item = await Item.findByIdAndDelete(req.params.id);
    if (!item) return res.status(404).json({ message: 'Item not found' });
    res.json({ message: 'Item deleted successfully' });
  } catch (error) {
    res.status(500).json({ message: 'Unable to delete item' });
  }
};
