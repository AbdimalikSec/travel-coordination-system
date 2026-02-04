import { body } from "express-validator";

export const registerValidator = [
  body("name").trim().isLength({ min: 2 }).withMessage("Name is required"),
  body("email").isEmail().withMessage("Valid email required"),

  // ✅ NEW (simple validation)
  body("phone")
    .trim()
    .isLength({ min: 6 })
    .withMessage("Phone number is required"),

  body("password").isLength({ min: 6 }).withMessage("Password min 6 chars")
];

export const loginValidator = [
  body("email").isEmail().withMessage("Valid email required"),
  body("password").notEmpty().withMessage("Password is required")
];
