# Currency Converter — Browser App

A simple, clean browser-based currency converter built with HTML, CSS, and vanilla JavaScript. Enter an amount, select the source and target currencies, and get an instant converted result — no page reload required.

🔗 **Live Demo**: [Try it here](https://shyam-narasimha-tadicharla.github.io/currency-converter/)

## Preview

![Currency Converter Preview](./preview.png)

## Features

💱 **Multi-Currency Conversion**
- Select from a range of commonly used currencies (USD, EUR, INR, GBP, JPY, and more)
- Swap source and target currencies with a single click

⚡ **Instant Conversion**
- Result updates immediately on input or currency change
- No form submission or page reload needed

🔁 **Swap Currencies**
- One-click swap button to reverse the conversion direction

🧹 **Clean UI**
- Minimal, distraction-free interface focused on usability

## Tech Stack

- **HTML5** — Input fields, dropdowns, and layout
- **CSS3** — Clean form styling and responsive layout
- **JavaScript (Vanilla)** — Exchange rate logic, DOM updates, swap functionality

> **Note**: Exchange rates in this version are hardcoded/static. For live rates, an API like [ExchangeRate-API](https://www.exchangerate-api.com/) or [Open Exchange Rates](https://openexchangerates.org/) can be integrated.

## Getting Started

### Option 1 — Use Live
Visit: [your-deployment-link.com](https://shyam-narasimha-tadicharla.github.io/currency-converter/)

### Option 2 — Run Locally

1. Clone the repository
```bash
git clone https://github.com/your-username/currency-converter.git
cd currency-converter
```

2. Open in your browser
```bash
start index.html       # Windows
open index.html        # macOS
xdg-open index.html    # Linux
```

No installations or dependencies needed.

## Project Structure

```
currency-converter/
├── index.html      # Input form and currency dropdowns
├── index.js        # Logic and DOM updates
├── codes.js        # Conversion logic
├── image.png       # The used image
└── README.md
```

## How It Works

1. User enters an amount and selects source and target currencies from dropdowns
2. JavaScript reads the exchange rate from a rates object (keyed by currency code)
3. The converted value is calculated as: `amount × (targetRate / sourceRate)`
4. The result is displayed instantly in the output field
5. The swap button exchanges the two selected currencies and recalculates

## Supported Currencies

| Code | Currency |
|---|---|
| USD | US Dollar |
| EUR | Euro |
| INR | Indian Rupee |
| GBP | British Pound |
| JPY | Japanese Yen |
| AUD | Australian Dollar |
| CAD | Canadian Dollar |
| SGD | Singapore Dollar |
etc...
*(More can be added easily by extending the rates object in `index.js`)*

## What I Learned

- Working with JavaScript objects as lookup tables for data
- Performing arithmetic conversions and formatting output with `toFixed()`
- Handling dropdown `change` events and input `keyup` events together
- Building a functional, real-world utility tool with just HTML, CSS, and JS

## Author

**Cun**
- GitHub: [@your-github](https://github.com/Shyam-Narasimha-Tadicharla)
- LinkedIn: [Your LinkedIn](https://linkedin.com/in/your-linkedin)

---
⭐ If this helped you practice DOM manipulation, give it a star!
