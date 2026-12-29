import Item from '../models/Item.js';

const isValidObjectId = (id) => /^[0-9a-fA-F]{24}$/.test(id);
const escapeRegex = (value) => value.replace(/[.*+?^${}()|[\]\\]/g, '\\$&');

const VALID_REPORT_TYPES = ['Lost', 'Found'];
const VALID_CATEGORIES = [
  'Electronics',
  'ID Card',
  'Books',
  'Bags',
  'Accessories',
  'Other',
];
const VALID_STATUSES = ['Open', 'Claimed', 'Returned'];
const ITEM_FIELDS = [
  'itemName',
  'description',
  'reportType',
  'category',
  'location',
  'reportDate',
  'studentName',
  'rollNumber',
  'contactEmail',
];

const pickFields = (source, fields) => {
  const result = {};
  for (const field of fields) {
    if (source[field] !== undefined) {
      result[field] = source[field];
    }
  }
  return result;
};

const formatMongooseError = (error, fallbackMessage) => {
  if (error.name === 'ValidationError') {
    return Object.values(error.errors)
      .map((detail) => detail.message)
      .join(', ');
  }
  if (error.name === 'CastError') {
    return `Invalid value for ${error.path}`;
  }
  return fallbackMessage;
};

export const createItem = async (req, res) => {
  try {
    const payload = pickFields(req.body || {}, ITEM_FIELDS);
    const item = await Item.create({ ...payload, status: 'Open' });
    res.status(201).json(item);
  } catch (error) {
    const isClientError =
      error.name === 'ValidationError' || error.name === 'CastError';
    res.status(isClientError ? 400 : 500).json({
      message: formatMongooseError(error, 'Unable to create item'),
    });
  }
};

export const getItems = async (req, res) => {
  try {
    const { search, reportType, category } = req.query;
    const filter = {};

    if (typeof search === 'string' && search.trim()) {
      filter.itemName = { $regex: escapeRegex(search.trim()), $options: 'i' };
    }
    if (reportType) {
      if (!VALID_REPORT_TYPES.includes(reportType)) {
        return res.status(400).json({ message: 'Invalid report type filter' });
      }
      filter.reportType = reportType;
    }
    if (category) {
      if (!VALID_CATEGORIES.includes(category)) {
        return res.status(400).json({ message: 'Invalid category filter' });
      }
      filter.category = category;
    }

    const items = await Item.find(filter).sort({ createdAt: -1 });
    res.json(items);
  } catch (error) {
    res.status(500).json({ message: 'Unable to fetch items' });
  }
};

export const getItemById = async (req, res) => {
  try {
    if (!isValidObjectId(req.params.id)) {
      return res.status(400).json({ message: 'Invalid item ID' });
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
      return res.status(400).json({ message: 'Invalid item ID' });
    }
    const item = await Item.findById(req.params.id);
    if (!item) return res.status(404).json({ message: 'Item not found' });

    const body = req.body || {};
    if (body.status !== undefined && !VALID_STATUSES.includes(body.status)) {
      return res.status(400).json({ message: 'Invalid item status' });
    }

    const updates = pickFields(body, [...ITEM_FIELDS, 'status']);
    Object.assign(item, updates);
    const updatedItem = await item.save();
    res.json(updatedItem);
  } catch (error) {
    const isClientError =
      error.name === 'ValidationError' || error.name === 'CastError';
    res.status(isClientError ? 400 : 500).json({
      message: formatMongooseError(error, 'Unable to update item'),
    });
  }
};

export const deleteItem = async (req, res) => {
  try {
    if (!isValidObjectId(req.params.id)) {
      return res.status(400).json({ message: 'Invalid item ID' });
    }
    const item = await Item.findByIdAndDelete(req.params.id);
    if (!item) return res.status(404).json({ message: 'Item not found' });
    res.json({ message: 'Item deleted successfully' });
  } catch (error) {
    res.status(500).json({ message: 'Unable to delete item' });
  }
};
