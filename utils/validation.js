const validateOrder = (data) => {
  const errors = [];

  if (!data.name || typeof data.name !== 'string' || data.name.trim().length === 0) {
    errors.push("Stock name is required");
  }

  if (!Number.isInteger(parseInt(data.qty)) || parseInt(data.qty) < 1) {
    errors.push("Quantity must be a positive integer");
  }

  if (typeof data.price !== 'number' || data.price < 0) {
    errors.push("Price must be a positive number");
  }

  if (!['BUY', 'SELL'].includes(data.mode)) {
    errors.push("Mode must be BUY or SELL");
  }

  return errors;
};

const validateHolding = (data) => {
  const errors = [];

  if (!data.name || typeof data.name !== 'string' || data.name.trim().length === 0) {
    errors.push("Stock name is required");
  }

  if (!Number.isInteger(parseInt(data.qty)) || parseInt(data.qty) < 0) {
    errors.push("Quantity must be a non-negative integer");
  }

  if (typeof data.avg !== 'number' || data.avg < 0) {
    errors.push("Average price must be a non-negative number");
  }

  if (typeof data.price !== 'number' || data.price < 0) {
    errors.push("Current price must be a non-negative number");
  }

  return errors;
};

const validateWatchlist = (data) => {
  const errors = [];

  if (!data.stockSymbol || typeof data.stockSymbol !== 'string' || data.stockSymbol.trim().length === 0) {
    errors.push("Stock symbol is required");
  }

  if (data.currentPrice !== undefined && (typeof data.currentPrice !== 'number' || data.currentPrice < 0)) {
    errors.push("Current price must be a non-negative number");
  }

  return errors;
};

const validatePagination = (page, limit) => {
  const p = Math.max(1, parseInt(page) || 1);
  const l = Math.min(100, Math.max(1, parseInt(limit) || 10));
  return { page: p, limit: l };
};

module.exports = {
  validateOrder,
  validateHolding,
  validateWatchlist,
  validatePagination
};
