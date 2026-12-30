const { body, param, query, validationResult } = require("express-validator");

const validateAddToCart = [
  body("productId").isMongoId().withMessage("Valid product ID is required"),
  body("quantity")
    .isInt({ min: 1 })
    .withMessage("Quantity must be a positive integer")
    .bail()
    .toInt(),
];

const validateUpdateCart = [
  body("productId").isMongoId().withMessage("Valid product ID is required"),
  body("quantity")
    .isInt({ min: 1 })
    .withMessage("Quantity must be a positive integer")
    .bail()
    .toInt(),
];

module.exports = {
  validateAddToCart,
  validateUpdateCart,
};
