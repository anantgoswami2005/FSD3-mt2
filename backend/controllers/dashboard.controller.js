import Item from '../models/Item.js';

export const getDashboardStats = async (req, res) => {
  try {
    const [total, lost, found, open, returned] = await Promise.all([
      Item.countDocuments(),
      Item.countDocuments({ reportType: 'Lost' }),
      Item.countDocuments({ reportType: 'Found' }),
      Item.countDocuments({ status: 'Open' }),
      Item.countDocuments({ status: 'Returned' }),
    ]);

    res.json({
      total,
      lost,
      found,
      open,
      returned,
      totalReports: total,
      lostItems: lost,
      foundItems: found,
      openReports: open,
      returnedItems: returned,
    });
  } catch (error) {
    res.status(500).json({ message: 'Unable to fetch dashboard statistics' });
  }
};
