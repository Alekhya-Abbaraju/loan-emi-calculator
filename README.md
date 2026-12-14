
# Loan EMI Calculator

A responsive Loan EMI Calculator built using React, JavaScript, and Tailwind CSS.

## Features

- Calculate monthly loan EMI.
- Calculate total interest and total repayment.
- Support for different loan amounts, interest rates, and tenures.
- Real-time calculations.
- Input validation and error handling.
- Interactive sliders.
- Reset functionality.
- Responsive design for desktop and mobile.
- Handles zero-interest loans.

## Tech Stack

- React 19
- JavaScript (ES6+)
- Vite
- Tailwind CSS 4
- Lucide React

## Getting Started

Clone the repository:

```bash
git clone YOUR_GITHUB_REPOSITORY_URL
```

Navigate to the project:

```bash
cd loan-emi-calculator
```

Install dependencies:

```bash
npm install
```

Start the development server:

```bash
npm run dev
```

## EMI Formula

EMI = [P × r × (1+r)^n] / [(1+r)^n - 1]

Where:

- P = Principal loan amount
- r = Monthly interest rate
- n = Number of monthly installments

For zero interest, EMI = P / n.

## Author

Developed as part of the Frontend Developer Stage 2 assessment.
