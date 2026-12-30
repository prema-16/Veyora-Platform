/** Regression checks for defects found in review. */
const canGrant = require("../../controllers/storeStaffController");
const { validationResult } = require("express-validator");
const { validateAddToCart } = require("../../middleware/validators/cart.validators");
const errorHandler = require("../../middleware/error");

test("cart quantity sent as text is converted to a number", async () => {
  const req = { body: { productId: "507f1f77bcf86cd799439011", quantity: "2" } };
  for (const rule of validateAddToCart) await rule.run(req);
  expect(validationResult(req).isEmpty()).toBe(true);
  expect(req.body.quantity).toBe(2);
});

test("an oversized upload is reported as a 400, not a server error", () => {
  const res = { status: jest.fn().mockReturnThis(), json: jest.fn() };
  const err = Object.assign(new Error("File too large"), { name: "MulterError", code: "LIMIT_FILE_SIZE" });
  errorHandler(err, {}, res, () => {});
  expect(res.status).toHaveBeenCalledWith(400);
});

test("staff with only staff:manage cannot invite an admin", async () => {
  const res = { status: jest.fn().mockReturnThis(), json: jest.fn() };
  await canGrant.inviteStaffMember(
    {
      body: { name: "New Admin", email: "new@example.com", role: "admin" },
      membership: { role: "staff", status: "active", permissions: ["staff:manage"] },
    },
    res,
    (e) => { throw e; }
  );
  expect(res.status).toHaveBeenCalledWith(403);
});
