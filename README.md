# Loan EMI Calculator

A responsive Loan EMI Calculator built using React, JavaScript, and Tailwind CSS. It helps users calculate monthly loan installments, total interest, and total repayment through an interactive interface.

## Features

- Calculate monthly loan EMI.
- Calculate total interest and total repayment.
- Support different loan amounts, interest rates, and tenures.
- Real-time EMI calculations.
- Input validation and error handling.
- Interactive input sliders.
- Reset functionality.
- Responsive design for desktop and mobile.
- Handles zero-interest loans.
- Unit tests for EMI calculation and input validation.

## Tech Stack

- React 19
- JavaScript (ES6+)
- Vite
- Tailwind CSS 4
- Lucide React
- Vitest

## Getting Started

### Clone the repository

```bash
git clone https://github.com/Alekhya-Abbaraju/loan-emi-calculator.git
```

### Navigate to the project

```bash
cd loan-emi-calculator
```

### Install dependencies

```bash
npm install
```

### Start the development server

```bash
npm run dev
```

Open the local URL displayed in your terminal.

## Running Tests

Run the unit tests using:

```bash
npm test
```

Run linting:

```bash
npm run lint
```

Create a production build:

```bash
npm run build
```

## EMI Calculation

The calculator uses the standard reducing-balance EMI formula:

\[
EMI = \frac{P \times r \times (1+r)^n}{(1+r)^n-1}
\]

Where:

- **P** = Principal loan amount
- **r** = Monthly interest rate (annual rate / 12 / 100)
- **n** = Number of monthly installments

For zero-interest loans:

\[
EMI = \frac{P}{n}
\]

## Author

Developed as part of the Frontend Developer Stage 2 assessment.

**GitHub:** https://github.com/Alekhya-Abbaraju/loan-emi-calculator
