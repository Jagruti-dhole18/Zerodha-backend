const { HoldingsModel } = require('../model/HoldingsModel');
const { OrdersModel } = require('../model/OrdersModel');
const { validateOrder, validatePagination } = require('../utils/validation');
const { auditLog } = require('../utils/auth');

async function createOrder(req, res) {
  try {
    const { name, qty, price, mode } = req.body;
    const errors = validateOrder({ name, qty, price, mode });

    if (errors.length > 0) {
      return res.status(400).json({ message: 'Validation failed', errors });
    }

    // Handle BUY
    if (mode === 'BUY') {
      const existing = await HoldingsModel.findOne({ name, userId: req.user.id });
      if (existing) {
        existing.qty = parseInt(existing.qty) + parseInt(qty);
        existing.avg = (existing.avg * (existing.qty - qty) + price * qty) / existing.qty;
        await existing.save();
      } else {
        await HoldingsModel.create({
          userId: req.user.id,
          name,
          qty: parseInt(qty),
          price: parseFloat(price),
          avg: parseFloat(price),
        });
      }
    }
    // Handle SELL
    else if (mode === 'SELL') {
      const existing = await HoldingsModel.findOne({ name, userId: req.user.id });
      if (!existing || existing.qty < qty) {
        return res.status(400).json({ message: 'Insufficient holdings' });
      }
      existing.qty -= parseInt(qty);
      if (existing.qty <= 0) {
        await HoldingsModel.deleteOne({ _id: existing._id });
      } else {
        await existing.save();
      }
    }

    const order = await OrdersModel.create({
      userId: req.user.id,
      name,
      qty: parseInt(qty),
      price: parseFloat(price),
      mode,
      status: 'Completed',
    });

    await auditLog(req.user.id, 'CREATE', 'Order', order._id, { mode, name, qty, price });

    res.status(201).json({ message: `${mode} order executed`, order });
  } catch (err) {
    await auditLog(req.user.id, 'CREATE', 'Order', null, {}, 'Failed', err.message);
    res.status(500).json({ message: 'Error creating order' });
  }
}

async function getOrders(req, res) {
  try {
    const { page = 1, limit = 10 } = req.query;
    const { page: p, limit: l } = validatePagination(page, limit);

    const orders = await OrdersModel.find({ userId: req.user.id })
      .sort({ createdAt: -1 })
      .limit(l)
      .skip((p - 1) * l);

    const total = await OrdersModel.countDocuments({ userId: req.user.id });

    await auditLog(req.user.id, 'READ', 'Order', null, { page: p, limit: l });

    res.json({
      data: orders,
      pagination: {
        page: p,
        limit: l,
        total,
        pages: Math.ceil(total / l),
      },
    });
  } catch (err) {
    res.status(500).json({ message: 'Error fetching orders' });
  }
}

async function getOrderById(req, res) {
  try {
    const order = await OrdersModel.findOne({ _id: req.params.id, userId: req.user.id });
    if (!order) {
      return res.status(404).json({ message: 'Order not found' });
    }
    await auditLog(req.user.id, 'READ', 'Order', req.params.id, {});
    res.json(order);
  } catch (err) {
    res.status(500).json({ message: 'Error fetching order' });
  }
}

async function updateOrder(req, res) {
  try {
    const order = await OrdersModel.findOne({ _id: req.params.id, userId: req.user.id });
    if (!order) {
      return res.status(404).json({ message: 'Order not found' });
    }

    if (order.status !== 'Pending') {
      return res.status(400).json({ message: 'Can only update pending orders' });
    }

    const { qty, price } = req.body;
    if (qty) order.qty = parseInt(qty);
    if (price) order.price = parseFloat(price);

    await order.save();
    await auditLog(req.user.id, 'UPDATE', 'Order', req.params.id, { qty, price });
    res.json({ message: 'Order updated', order });
  } catch (err) {
    res.status(500).json({ message: 'Error updating order' });
  }
}

async function deleteOrder(req, res) {
  try {
    const order = await OrdersModel.findOne({ _id: req.params.id, userId: req.user.id });
    if (!order) {
      return res.status(404).json({ message: 'Order not found' });
    }

    if (order.status === 'Completed') {
      return res.status(400).json({ message: 'Cannot cancel completed orders' });
    }

    await OrdersModel.deleteOne({ _id: req.params.id });
    await auditLog(req.user.id, 'DELETE', 'Order', req.params.id, {});
    res.json({ message: 'Order cancelled' });
  } catch (err) {
    res.status(500).json({ message: 'Error cancelling order' });
  }
}

// duplicate behaviour for legacy endpoint
async function newOrder(req, res) {
  return createOrder(req, res);
}

async function allOrders(req, res) {
  try {
    const { page = 1, limit = 10 } = req.query;
    const { page: p, limit: l } = validatePagination(page, limit);

    const orders = await OrdersModel.find({ userId: req.user.id })
      .sort({ createdAt: -1 })
      .limit(l)
      .skip((p - 1) * l);

    await auditLog(req.user.id, 'READ', 'Order', null, { page: p, limit: l });
    res.json(orders);
  } catch (err) {
    res.status(500).json({ message: 'Error fetching orders' });
  }
}

module.exports = {
  createOrder,
  getOrders,
  getOrderById,
  updateOrder,
  deleteOrder,
  newOrder,
  allOrders,
};
