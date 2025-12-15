const express = require("express");
const cors = require("cors");
const { generateCombos } = require("./combosLogic");

const app = express();
const PORT = 4000;

// middleware
app.use(cors());
app.use(express.json());

// errors types and messages
const ERRORS = {
  INVALID_TARGET_SUM: {
    type: "INVALID_TARGET_SUM",
    message: "Target sum must be a positive integer"
  },
  INVALID_DIGITS_COUNT: {
    type: "INVALID_DIGITS_COUNT",
    message: "Number of digits needed must be between 1 and 9"
  },
  TOO_LITTLE_DIGITS: {
    type: "INVALID_DIGITS_COUNT",
    message: "Not enough allowed digits"
  },
};


// --- API route ---

app.post("/api/combos", (req, res) => {
  const { target, count, forbidden } = req.body;

  const t = Number(target);
  const k = Number(count);

  if (!Number.isInteger(t) || t <= 0) {
    return res.status(400).json({ error: ERRORS.INVALID_TARGET_SUM });
    
  }
  if (!Number.isInteger(k) || k <= 0 || k > 9) {
    return res
      .status(400)
      .json({ error: ERRORS.INVALID_DIGITS_COUNT });
  }

  // base digits 1..9
  let digits = [];
  for (let d = 1; d <= 9; d++) digits.push(d);

  // parse forbidden: array of ints 1-9
  const forbiddenSet = new Set(
    (forbidden || [])
      .map((n) => Number(n))
      .filter((n) => Number.isInteger(n) && n >= 1 && n <= 9)
  );

  digits = digits.filter((d) => !forbiddenSet.has(d));

  if (digits.length < k) {
    return res
      .status(400)
      .json({ error: ERRORS.TOO_LITTLE_DIGITS });
  }

  const combos = generateCombos(digits, k, t);
  return res.json({ combos });
});

// --- start server ---

app.listen(PORT, () => {
  console.log(`Server running on http://localhost:${PORT}`);
});