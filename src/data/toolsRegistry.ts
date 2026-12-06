import { CategorySlug } from './categories';

export interface WorkedExample {
  title: string;
  inputs: string;
  steps: string[];
  result: string;
}

export interface ToolFaq {
  question: string;
  answer: string;
}

export interface CoreToolDefinition {
  slug: string;
  path: string;
  title: string;
  shortTitle: string;
  categorySlug: CategorySlug;
  status: 'live';
  featured: boolean;
  quickAccess?: boolean;
  summary: string;
  intro: string;
  seoTitle: string;
  seoDescription: string;
  keywords: string[];
  formulaTitle: string;
  formulaExpression: string;
  formulaNotes: string[];
  examples: WorkedExample[];
  faqs: ToolFaq[];
  relatedSlugs: string[];
  disclaimer?: string;
}

export interface PlannedSubToolDefinition {
  slug: string;
  title: string;
  categorySlug: CategorySlug;
  parentSlug: string;
  status: 'planned';
  summary: string;
}

export const CORE_TOOLS: CoreToolDefinition[] = [
  // 1. Percent Change Calculator
  {
    slug: 'percent-change-calculator',
    path: '/percent-change-calculator/',
    title: 'Percent Change Calculator',
    shortTitle: 'Percent Change',
    categorySlug: 'math-percentage',
    status: 'live',
    featured: true,
    quickAccess: true,
    summary: 'Compute the exact percentage increase or decrease between an original value and a new value.',
    intro:
      'Enter a starting value and a new value to immediately find the percentage change, absolute difference, and direction of change.',
    seoTitle: 'Percent Change Calculator — Percentage Increase & Decrease Formula | ZentrixTools',
    seoDescription:
      'Calculate percentage change between any two numbers instantly. Get percent increase or decrease, absolute difference, exact formula, and worked examples.',
    keywords: ['percent change calculator', 'percentage change', 'percentage difference', 'increase decrease percent'],
    formulaTitle: 'Percentage Change Formula',
    formulaExpression: 'Percent Change = ((New Value − Old Value) / |Old Value|) × 100',
    formulaNotes: [
      'A positive percentage indicates a percent increase; a negative percentage indicates a percent decrease.',
      'Dividing by the absolute value |Old Value| keeps direction signs intuitive even when comparing negative starting balances.',
      'When Old Value equals 0, percentage change is mathematically undefined because division by zero is not permitted.',
    ],
    examples: [
      {
        title: 'Stock Price Increase',
        inputs: 'Old Value = 250, New Value = 310',
        steps: [
          'Find absolute difference: 310 − 250 = 60',
          'Divide by |Old Value|: 60 / 250 = 0.24',
          'Multiply by 100: 0.24 × 100 = +24%',
        ],
        result: '+24.00% Increase (Difference: +60)',
      },
      {
        title: 'Product Discount Drop',
        inputs: 'Old Value = 80, New Value = 64',
        steps: [
          'Find absolute difference: 64 − 80 = −16',
          'Divide by |Old Value|: −16 / 80 = −0.20',
          'Multiply by 100: −0.20 × 100 = −20%',
        ],
        result: '−20.00% Decrease (Difference: −16)',
      },
    ],
    faqs: [
      {
        question: 'How do you calculate percent change between two numbers?',
        answer:
          'Subtract the old (original) value from the new value, divide that difference by the absolute value of the old number, and multiply by 100 to convert it into a percentage.',
      },
      {
        question: 'What is the difference between percent change and percent difference?',
        answer:
          'Percent change measures directional change relative to a starting baseline (Old Value), whereas percent difference compares two peer values symmetrically using their average as the denominator.',
      },
      {
        question: 'Why is percent change undefined when the starting value is zero?',
        answer:
          'Because the formula divides by the original value. Dividing any number by zero is mathematically undefined, so you can only report the absolute numerical change when starting from 0.',
      },
      {
        question: 'Can percentage change exceed 100%?',
        answer:
          'Yes. Any value that more than doubles produces a percent increase above 100%. For example, moving from 50 to 150 is a +200% increase.',
      },
    ],
    relatedSlugs: ['percent-increase-calculator', 'cagr-calculator', 'slope-calculator'],
  },

  // 2. Percent Increase Calculator
  {
    slug: 'percent-increase-calculator',
    path: '/percent-increase-calculator/',
    title: 'Percent Increase Calculator',
    shortTitle: 'Percent Increase',
    categorySlug: 'math-percentage',
    status: 'live',
    featured: true,
    summary: 'Add a percentage to a starting number or reverse-calculate the original amount before an increase.',
    intro:
      'Compute the final value after applying a percentage increase, or switch to Reverse Mode to uncover the pre-increase baseline.',
    seoTitle: 'Percent Increase Calculator — Add % & Reverse Percentage Tool | ZentrixTools',
    seoDescription:
      'Add a percentage increase to any starting value or reverse-calculate the original price before a percentage markup or raise.',
    keywords: ['percent increase calculator', 'add percentage', 'reverse percent increase', 'salary hike calculator'],
    formulaTitle: 'Forward & Reverse Percent Increase Formulas',
    formulaExpression: 'Final = Initial × (1 + r / 100)   |   Original = Final / (1 + r / 100)',
    formulaNotes: [
      'Increase Amount = Initial Value × (Percent Increase / 100).',
      'To reverse an increase (such as removing GST/sales tax or finding pre-hike salary), divide the final number by (1 + rate/100) rather than subtracting the percentage directly.',
    ],
    examples: [
      {
        title: '12% Annual Salary Hike (Forward Mode)',
        inputs: 'Initial Salary = 75,000, Percent Increase = 12%',
        steps: [
          'Increase Amount = 75,000 × (12 / 100) = 9,000',
          'Final Value = 75,000 + 9,000 = 84,000',
        ],
        result: '84,000 (+9,000 increase)',
      },
      {
        title: 'Finding Pre-Tax Price (Reverse Mode)',
        inputs: 'Final Price = 1,180, Tax / Increase = 18%',
        steps: [
          'Growth Multiplier = 1 + (18 / 100) = 1.18',
          'Original Value = 1,180 / 1.18 = 1,000',
        ],
        result: 'Original Value: 1,000 (Increase added: 180)',
      },
    ],
    faqs: [
      {
        question: 'How do I add a percentage to a number quickly?',
        answer:
          'Multiply the starting number by (1 + percentage / 100). For example, to increase 200 by 15%, multiply 200 by 1.15 to get 230.',
      },
      {
        question: 'Why does reversing a 20% increase not equal subtracting 20%?',
        answer:
          'A 20% increase multiplies by 1.20. Subtracting 20% from the larger final amount removes more than was originally added. To recover the exact original number, always divide by 1.20.',
      },
      {
        question: 'Can I enter a decimal or negative percentage?',
        answer:
          'Yes. Decimal rates like 7.25% work accurately, and entering a negative percentage in forward mode calculates a percentage reduction.',
      },
      {
        question: 'Is this useful for retail markup and salary increments?',
        answer:
          'Yes. Forward mode is ideal for applying price markups, tax additions, or salary raises, while Reverse mode strips out tax or calculates the original base value.',
      },
    ],
    relatedSlugs: ['percent-change-calculator', 'in-hand-salary-calculator', 'cagr-calculator'],
  },

  // 3. Slope Calculator
  {
    slug: 'slope-calculator',
    path: '/slope-calculator/',
    title: 'Slope Calculator',
    shortTitle: 'Slope Calculator',
    categorySlug: 'math-percentage',
    status: 'live',
    featured: true,
    summary: 'Find the slope m, inclination angle, distance, midpoint, and slope-intercept equation from two points.',
    intro:
      'Enter coordinates (x₁, y₁) and (x₂, y₂) to calculate exact slope, angle in degrees, y-intercept, line equation, and visual graph preview.',
    seoTitle: 'Slope Calculator — Find Slope m, Angle & y = mx + c Equation | ZentrixTools',
    seoDescription:
      'Calculate the slope between two coordinate points (x1, y1) and (x2, y2). Get slope m, angle in degrees, distance, midpoint, and y = mx + c equation.',
    keywords: ['slope calculator', 'rise over run', 'y = mx + b calculator', 'slope intercept form'],
    formulaTitle: 'Two-Point Slope & Line Equations',
    formulaExpression: 'm = (y₂ − y₁) / (x₂ − x₁)   |   y = m·x + c   |   θ = arctan(m)',
    formulaNotes: [
      'Rise (Δy) = y₂ − y₁ and Run (Δx) = x₂ − x₁.',
      'If Δx = 0 and Δy ≠ 0, the line is strictly vertical (x = x₁) with an undefined slope and 90° inclination.',
      'If Δy = 0 and Δx ≠ 0, the line is strictly horizontal (y = y₁) with a slope of 0 and 0° inclination.',
    ],
    examples: [
      {
        title: 'Positive Diagonal Line',
        inputs: 'Point 1 = (2, 3), Point 2 = (6, 11)',
        steps: [
          'Δy = 11 − 3 = 8,  Δx = 6 − 2 = 4',
          'Slope m = 8 / 4 = 2',
          'y-intercept c = y₁ − m·x₁ = 3 − 2(2) = −1',
          'Angle θ = arctan(2) ≈ 63.43°',
        ],
        result: 'm = 2, Equation: y = 2x − 1, Angle: 63.43°',
      },
      {
        title: 'Vertical Line Edge Case',
        inputs: 'Point 1 = (4, −2), Point 2 = (4, 7)',
        steps: [
          'Δy = 7 − (−2) = 9,  Δx = 4 − 4 = 0',
          'Since Δx = 0, slope is undefined',
          'Vertical line equation: x = 4',
        ],
        result: 'Slope: Undefined (Vertical Line), Equation: x = 4, Angle: 90°',
      },
    ],
    faqs: [
      {
        question: 'What does a negative slope mean?',
        answer:
          'A negative slope indicates that as x increases from left to right, y decreases—the line slants downward.',
      },
      {
        question: 'What is the slope of a horizontal vs vertical line?',
        answer:
          'A horizontal line has a slope of 0 (zero rise over non-zero run). A vertical line has an undefined slope because the run (x₂ − x₁) is zero.',
      },
      {
        question: 'How is the inclination angle calculated from slope?',
        answer:
          'The angle θ is found using the inverse tangent function: θ = arctan(m) × (180 / π) degrees.',
      },
      {
        question: 'How do you convert slope to a road grade percentage?',
        answer:
          'Multiply the slope m by 100. For example, a rise of 6 meters over a horizontal run of 100 meters gives a slope of 0.06, or a 6% grade.',
      },
    ],
    relatedSlugs: ['percent-change-calculator', 'percent-increase-calculator', 'cagr-calculator'],
  },

  // 4. RD Calculator
  {
    slug: 'rd-calculator',
    path: '/rd-calculator/',
    title: 'RD Calculator (Recurring Deposit)',
    shortTitle: 'RD Calculator',
    categorySlug: 'finance-salary-tax',
    status: 'live',
    featured: true,
    quickAccess: true,
    summary: 'Calculate Recurring Deposit maturity value, total deposits, and compounded interest earned.',
    intro:
      'Estimate your bank or Post Office Recurring Deposit maturity value with monthly deposits, annual interest rate, tenure, and quarterly or monthly compounding.',
    seoTitle: 'RD Calculator — Recurring Deposit Maturity & Interest Calculator | ZentrixTools',
    seoDescription:
      'Calculate Recurring Deposit (RD) maturity amount, total invested capital, and quarterly or monthly compounded interest with a year-wise growth table.',
    keywords: ['rd calculator', 'recurring deposit calculator', 'post office rd calculator', 'rd interest formula'],
    formulaTitle: 'Recurring Deposit Compounding Formula',
    formulaExpression: 'M = Σ [ P × (1 + r / n)^(n × tᵢ) ]  for each monthly deposit i = 1..N',
    formulaNotes: [
      'Most Indian banks and India Post compound RD interest quarterly (n = 4) on each monthly installment for the remaining months of the tenure.',
      'Each monthly deposit earns compound interest from the month it is deposited until maturity.',
    ],
    examples: [
      {
        title: '5-Year Post Office Style RD',
        inputs: 'Monthly Deposit = ₹5,000, Rate = 6.7% p.a., Tenure = 5 Years (60 months), Quarterly Compounding',
        steps: [
          'Total Principal Invested = ₹5,000 × 60 = ₹3,00,000',
          'Compound each installment quarterly across its remaining duration (60 down to 1 month)',
          'Sum all compounded installments to get maturity value',
        ],
        result: 'Maturity ≈ ₹3,56,830 (Interest Earned ≈ ₹56,830)',
      },
      {
        title: '2-Year Bank RD',
        inputs: 'Monthly Deposit = ₹10,000, Rate = 7.0% p.a., Tenure = 24 Months, Quarterly Compounding',
        steps: [
          'Total Principal Invested = ₹10,000 × 24 = ₹2,40,000',
          'Quarterly compounded interest accumulates to ≈ ₹18,165',
        ],
        result: 'Maturity ≈ ₹2,58,165 (Interest Earned ≈ ₹18,165)',
      },
    ],
    faqs: [
      {
        question: 'How is Recurring Deposit interest compounded in India?',
        answer:
          'Standard bank and Post Office RDs compound interest quarterly (4 times a year), even though deposits are made monthly. This calculator supports both quarterly and monthly compounding.',
      },
      {
        question: 'Is RD interest taxable?',
        answer:
          'Yes. Interest earned on a Recurring Deposit is added to your income and taxed at your applicable income tax slab rate. Banks may deduct TDS if annual interest exceeds statutory thresholds.',
      },
      {
        question: 'What is the typical tenure for an RD?',
        answer:
          'Banks generally offer RD tenures ranging from 6 months up to 10 years, while India Post RD has a standard 5-year (60-month) maturity cycle.',
      },
      {
        question: 'Why does an RD earn less interest than a lump-sum FD of the same total amount?',
        answer:
          'In an FD, the entire principal earns interest from Day 1. In an RD, deposits enter gradually every month, so later installments remain invested for shorter durations.',
      },
    ],
    relatedSlugs: ['nsc-calculator', 'bank-certificate-calculator', 'cagr-calculator'],
    disclaimer:
      'RD maturity outputs are estimates using standard compounding formulas. Actual bank or Post Office maturity amounts may vary slightly due to exact deposit dates, TDS, or rounding conventions.',
  },

  // 5. CAGR Calculator
  {
    slug: 'cagr-calculator',
    path: '/cagr-calculator/',
    title: 'CAGR Calculator',
    shortTitle: 'CAGR Calculator',
    categorySlug: 'finance-salary-tax',
    status: 'live',
    featured: true,
    summary: 'Compute the Compound Annual Growth Rate, total return percentage, and absolute profit or loss.',
    intro:
      'Measure the smoothed annualized growth rate of an investment, portfolio, or business metric across any number of years or months.',
    seoTitle: 'CAGR Calculator — Compound Annual Growth Rate Formula & Tool | ZentrixTools',
    seoDescription:
      'Calculate Compound Annual Growth Rate (CAGR), total cumulative return percentage, and absolute profit or loss with year-by-year growth projections.',
    keywords: ['cagr calculator', 'compound annual growth rate', 'annualized return calculator', 'investment growth'],
    formulaTitle: 'Compound Annual Growth Rate Formula',
    formulaExpression: 'CAGR = ((Final Value / Initial Value)^(1 / Years) − 1) × 100',
    formulaNotes: [
      'When period is provided in months, Years = Months / 12.',
      'CAGR represents the steady annual rate required for an investment to grow from its starting balance to its ending balance, assuming profits are reinvested.',
    ],
    examples: [
      {
        title: '5-Year Equity Fund Growth',
        inputs: 'Initial Value = 100,000, Final Value = 185,000, Period = 5 Years',
        steps: [
          'Growth Ratio = 185,000 / 100,000 = 1.85',
          'Raise to 1/5 power: 1.85^0.2 = 1.13093',
          'Subtract 1 and multiply by 100: +13.09%',
        ],
        result: 'CAGR = 13.09% (Total Return: +85.00%)',
      },
      {
        title: '18-Month Business Revenue Growth',
        inputs: 'Initial Value = 40,000, Final Value = 55,000, Period = 18 Months (1.5 Years)',
        steps: [
          'Years = 18 / 12 = 1.5',
          'CAGR = ((55,000 / 40,000)^(1 / 1.5) − 1) × 100 = 23.72%',
        ],
        result: 'CAGR = 23.72% (Absolute Gain: +15,000)',
      },
    ],
    faqs: [
      {
        question: 'What is a good CAGR for long-term investments?',
        answer:
          'A strong CAGR depends on asset class and risk. Broad equity indices have historically delivered 8%–12% annualized over multi-decade horizons, while fixed-income instruments typically range from 4%–8%.',
      },
      {
        question: 'Can CAGR be negative?',
        answer:
          'Yes. If the Final Value is lower than the Initial Value, CAGR is negative, showing the annualized rate of capital decline.',
      },
      {
        question: 'How does CAGR differ from absolute return?',
        answer:
          'Absolute return measures total growth regardless of how long it took. CAGR normalizes that return into an annual rate so a 3-year investment and a 7-year investment can be compared fairly.',
      },
      {
        question: 'Does CAGR account for interim cash flows like SIPs?',
        answer:
          'Standard CAGR assumes a single initial lump-sum investment and a final ending value. For staggered periodic cash flows, XIRR is used instead.',
      },
    ],
    relatedSlugs: ['rd-calculator', 'nsc-calculator', 'bank-certificate-calculator'],
  },

  // 6. NSC Calculator
  {
    slug: 'nsc-calculator',
    path: '/nsc-calculator/',
    title: 'NSC Calculator (National Savings Certificate)',
    shortTitle: 'NSC Calculator',
    categorySlug: 'finance-salary-tax',
    status: 'live',
    featured: true,
    summary: 'Calculate 5-year National Savings Certificate maturity value and annual compounded interest breakdown.',
    intro:
      'Estimate your India Post National Savings Certificate (NSC VIII Issue) maturity payout with a complete year-by-year compounding table.',
    seoTitle: 'NSC Calculator — National Savings Certificate Interest & Maturity | ZentrixTools',
    seoDescription:
      'Calculate National Savings Certificate (NSC) maturity value, total interest earned, and year-wise compounding schedule at 7.7% or custom interest rates.',
    keywords: ['nsc calculator', 'national savings certificate calculator', 'post office nsc interest', 'nsc 80c'],
    formulaTitle: 'NSC Annual Compounding Formula',
    formulaExpression: 'Maturity Amount = Principal × (1 + r / 100)^t',
    formulaNotes: [
      'NSC (VIII Issue) carries a standard 5-year lock-in period with interest compounded annually and paid at maturity.',
      'Under the Old Tax Regime, initial principal and deemed reinvested interest for Years 1–4 generally qualify under Section 80C (within the ₹1.5 lakh aggregate limit); Year 5 interest is taxable without reinvestment deduction.',
    ],
    examples: [
      {
        title: '₹1,00,000 NSC Investment at 7.7%',
        inputs: 'Investment = ₹1,00,000, Rate = 7.7% p.a., Tenure = 5 Years',
        steps: [
          'Year 1 Balance: ₹1,00,000 × 1.077 = ₹1,07,700',
          'Compounded across 5 years: ₹1,00,000 × (1.077)^5 = ₹1,44,903',
        ],
        result: 'Maturity = ₹1,44,903 (Total Interest = ₹44,903)',
      },
      {
        title: '₹2,50,000 NSC Investment at 7.7%',
        inputs: 'Investment = ₹2,50,000, Rate = 7.7% p.a., Tenure = 5 Years',
        steps: [
          'Maturity = ₹2,50,000 × (1.077)^5 = ₹3,62,258',
          'Total Interest = ₹3,62,258 − ₹2,50,000 = ₹1,12,258',
        ],
        result: 'Maturity = ₹3,62,258 (Total Interest = ₹1,12,258)',
      },
    ],
    faqs: [
      {
        question: 'What is the current baseline interest rate for NSC?',
        answer:
          'NSC VIII Issue interest rates are reviewed quarterly by the Ministry of Finance. The calculator defaults to the 7.7% p.a. baseline and lets you adjust the rate to match the rate locked in on your purchase date.',
      },
      {
        question: 'Is NSC interest paid every year or at maturity?',
        answer:
          'Interest accrues and compounds annually each year, but the entire accumulated corpus (principal + 5 years of interest) is paid out together upon maturity.',
      },
      {
        question: 'Does NSC qualify for Section 80C tax benefits?',
        answer:
          'Under India’s Old Tax Regime, NSC deposits qualify for Section 80C deduction up to ₹1.5 lakh per financial year. Section 80C deductions are not available under the New Tax Regime.',
      },
      {
        question: 'Is there a maximum investment limit for NSC?',
        answer:
          'No. There is no upper ceiling on how much you can invest in NSC, though tax deductions under Section 80C remain capped at ₹1.5 lakh per year.',
      },
    ],
    relatedSlugs: ['rd-calculator', 'income-tax-calculator', 'cagr-calculator'],
    disclaimer:
      'Small savings interest rates are periodically revised by the Government of India. Verify the prevailing official Post Office rate at the time of purchase.',
  },

  // 7. In-Hand Salary Calculator
  {
    slug: 'in-hand-salary-calculator',
    path: '/in-hand-salary-calculator/',
    title: 'In-Hand Salary Calculator',
    shortTitle: 'In-Hand Salary',
    categorySlug: 'finance-salary-tax',
    status: 'live',
    featured: true,
    quickAccess: true,
    summary: 'Convert annual CTC into realistic monthly and annual take-home pay with EPF, gratuity, and tax deductions.',
    intro:
      'Break down your annual Cost to Company (CTC) into monthly in-hand take-home salary with configurable Basic %, EPF, gratuity, professional tax, and New/Old tax regime estimates.',
    seoTitle: 'In-Hand Salary Calculator India — CTC to Monthly Take-Home Pay | ZentrixTools',
    seoDescription:
      'Calculate monthly and annual in-hand salary from CTC in India. Customize Basic %, EPF, gratuity, professional tax, and compare New vs Old tax deductions.',
    keywords: ['in hand salary calculator', 'ctc to in hand calculator', 'take home salary india', 'salary breakdown'],
    formulaTitle: 'CTC to In-Hand Salary Formula',
    formulaExpression: 'Monthly In-Hand = (Gross Salary − Employee PF − Professional Tax − Income Tax) / 12',
    formulaNotes: [
      'Gross Salary = Annual CTC − Employer PF Contribution − Gratuity (when these employer components are part of CTC).',
      'Employee EPF is typically 12% of Basic Salary or capped at ₹1,800/month (₹21,600/year) depending on company payroll policy.',
      'Income tax estimation uses the selected FY 2025-26 baseline slabs including standard deduction and 4% cess.',
    ],
    examples: [
      {
        title: '₹12,00,000 Annual CTC (New Regime, Standard PF)',
        inputs: 'CTC = ₹12,00,000, Basic = 40%, Employer + Employee PF at ₹1,800/mo cap, Gratuity included',
        steps: [
          'Employer PF (₹21,600) + Gratuity (₹23,088) deducted from CTC -> Gross ≈ ₹11,55,312',
          'Standard deduction ₹75,000 -> Taxable income below ₹12L New Regime rebate limit -> Income Tax = ₹0',
          'Subtract Employee PF (₹21,600) + Professional Tax (₹2,400)',
        ],
        result: 'Estimated Monthly In-Hand ≈ ₹94,276 / month',
      },
      {
        title: '₹18,00,000 Annual CTC (New Regime, 12% Basic PF)',
        inputs: 'CTC = ₹18,00,000, Basic = 40% (₹7,20,000), 12% PF on Basic',
        steps: [
          'Employer PF (₹86,400) + Gratuity (₹34,632) removed from CTC -> Gross ≈ ₹16,78,968',
          'Deduct Employee PF (₹86,400), Professional Tax (₹2,400), and estimated annual Income Tax',
        ],
        result: 'Estimated Monthly In-Hand ≈ ₹1,22,200 / month',
      },
    ],
    faqs: [
      {
        question: 'Why is my monthly in-hand salary lower than CTC divided by 12?',
        answer:
          'CTC (Cost to Company) includes non-cash or deferred employer costs like Employer EPF, gratuity, performance bonuses, and health insurance, plus statutory deductions such as Employee EPF, Professional Tax, and Income Tax (TDS).',
      },
      {
        question: 'Should I choose 12% of Basic PF or the ₹1,800/month statutory cap?',
        answer:
          'Many companies default to 12% of Basic Salary, while startups and some employers cap statutory PF at 12% of ₹15,000 (₹1,800/month). Check your offer letter and toggle the option that matches your payroll.',
      },
      {
        question: 'Does this calculator include FY 2025-26 New Regime tax slabs?',
        answer:
          'Yes. It applies the FY 2025-26 (AY 2026-27) standard deduction and slab structure by default, and lets you switch to the Old Regime if you claim deductions like 80C and HRA.',
      },
      {
        question: 'Is Professional Tax applicable in every Indian state?',
        answer:
          'No. States like Maharashtra, Karnataka, West Bengal, Tamil Nadu, and Telangana levy Professional Tax (typically up to ₹2,400–₹2,500/year), whereas Delhi and Haryana do not. You can set Professional Tax to ₹0 if not applicable.',
      },
    ],
    relatedSlugs: ['income-tax-calculator', 'percent-increase-calculator', 'california-paycheck-calculator'],
    disclaimer:
      'Salary and tax estimates are for planning purposes only. Actual take-home pay depends on your company’s specific CTC structure, variable pay, reimbursements, and payroll TDS declarations.',
  },

  // 8. Income Tax Calculator
  {
    slug: 'income-tax-calculator',
    path: '/income-tax-calculator/',
    title: 'Income Tax Calculator (Old vs New Regime)',
    shortTitle: 'Income Tax',
    categorySlug: 'finance-salary-tax',
    status: 'live',
    featured: true,
    summary: 'Compare Indian Income Tax liability under Old vs New Tax Regimes across FY 2023-24, 2024-25, and 2025-26.',
    intro:
      'Enter your annual income, assessment year, and deductions to see a side-by-side Old vs New Regime tax calculation and discover which regime saves more.',
    seoTitle: 'Income Tax Calculator India — Old vs New Regime Comparison | ZentrixTools',
    seoDescription:
      'Compare Old vs New Income Tax Regime for FY 2025-26 (AY 2026-27), FY 2024-25, and FY 2023-24 (AY 2024-25) with slab-by-slab breakdown and Section 87A rebate.',
    keywords: ['income tax calculator', 'old vs new tax regime', 'ay 2024-25 tax calculator', 'fy 2025-26 income tax'],
    formulaTitle: 'Income Tax Computation Pipeline',
    formulaExpression: 'Total Tax = (Slab Tax − Section 87A Rebate + Marginal Relief) × 1.04 (4% Cess)',
    formulaNotes: [
      'New Regime includes Standard Deduction (₹75,000 for FY 2024-25 & FY 2025-26; ₹50,000 for FY 2023-24) for salaried individuals, and excludes most Chapter VI-A deductions.',
      'Old Regime allows Standard Deduction (₹50,000) plus Section 80C, 80D, HRA, and home loan interest deductions.',
      'Health & Education Cess of 4% is applied on the net tax payable after rebate.',
    ],
    examples: [
      {
        title: '₹12,50,000 Salaried Income (FY 2025-26 / AY 2026-27)',
        inputs: 'Gross Income = ₹12,50,000, Salaried = Yes, Old Deductions = ₹2,00,000',
        steps: [
          'New Regime Taxable = ₹12,50,000 − ₹75,000 = ₹11,75,000 (≤ ₹12L rebate limit -> ₹0 tax)',
          'Old Regime Taxable = ₹12,50,000 − ₹50,000 − ₹2,00,000 = ₹10,00,000 -> ₹1,12,500 + 4% cess = ₹1,17,000',
        ],
        result: 'New Regime Tax: ₹0 vs Old Regime Tax: ₹1,17,000 (New saves ₹1,17,000)',
      },
      {
        title: '₹15,00,000 Salaried Income (FY 2023-24 / AY 2024-25)',
        inputs: 'Gross Income = ₹15,00,000, Salaried = Yes, Old Deductions = ₹4,25,000',
        steps: [
          'New Regime Taxable = ₹14,50,000 -> Slab Tax ₹1,40,000 + 4% cess = ₹1,45,600',
          'Old Regime Taxable = ₹10,25,000 -> Slab Tax ₹1,20,000 + 4% cess = ₹1,24,800',
        ],
        result: 'Old Regime saves ₹20,800 in AY 2024-25 with high deductions',
      },
    ],
    faqs: [
      {
        question: 'Which tax regime is better: Old or New?',
        answer:
          'The New Regime offers lower slab rates and higher Section 87A rebate limits without requiring investment proofs, making it better for most taxpayers. The Old Regime can still save more if you claim substantial HRA, Section 80C, 80D, and home loan interest deductions.',
      },
      {
        question: 'How does marginal relief work under the New Regime?',
        answer:
          'If your taxable income slightly exceeds the Section 87A zero-tax threshold (₹7 lakh in AY 2024-25/2025-26 or ₹12 lakh in AY 2026-27), marginal relief ensures your pre-cess tax does not exceed the income earned above that threshold.',
      },
      {
        question: 'Are senior citizen slabs different in Old vs New Regime?',
        answer:
          'Under the Old Regime, senior citizens (60–80) get a ₹3 lakh basic exemption and super seniors (80+) get ₹5 lakh. Under the New Regime, the same slab structure applies across all age groups.',
      },
      {
        question: 'Does this calculator include special rate incomes like capital gains?',
        answer:
          'No. It calculates tax on normal slab-rate income (salary, interest, business/professional income). Special-rate capital gains (STCG/LTCG) are taxed separately under Income Tax Act provisions.',
      },
    ],
    relatedSlugs: ['in-hand-salary-calculator', 'nsc-calculator', 'rd-calculator'],
    disclaimer:
      'Tax calculations use baseline Income Tax slab configurations for informational comparison only and do not include surcharges above ₹50L or special-rate capital gains. Consult a Chartered Accountant or the official Income Tax portal before filing.',
  },

  // 9. Bank Certificate (CD) Calculator
  {
    slug: 'bank-certificate-calculator',
    path: '/bank-certificate-calculator/',
    title: 'Bank Certificate (CD) Calculator',
    shortTitle: 'Bank CD Calculator',
    categorySlug: 'finance-salary-tax',
    status: 'live',
    featured: true,
    summary: 'Estimate Certificate of Deposit (CD) maturity value, total interest earned, and effective APY.',
    intro:
      'Calculate the final maturity payout and compounded interest of a Bank Certificate of Deposit (CD) across daily, monthly, quarterly, or annual compounding.',
    seoTitle: 'Bank Certificate (CD) Calculator — Maturity Value & APY Interest | ZentrixTools',
    seoDescription:
      'Calculate Certificate of Deposit (CD) maturity value, total interest earned, and effective APY with flexible term lengths and compounding frequencies.',
    keywords: ['cd calculator', 'bank certificate calculator', 'certificate of deposit calculator', 'apy maturity'],
    formulaTitle: 'Certificate of Deposit Compounding Formula',
    formulaExpression: 'A = P × (1 + r / n)^(n × t)   |   APY = (1 + r / n)^n − 1',
    formulaNotes: [
      'P is the initial deposit, r is the nominal annual interest rate (decimal), n is compounding periods per year, and t is term length in years.',
      'More frequent compounding (e.g., daily vs annually) produces a slightly higher Annual Percentage Yield (APY) for the same nominal interest rate.',
    ],
    examples: [
      {
        title: '12-Month High-Yield CD',
        inputs: 'Principal = $25,000, Rate = 4.75%, Term = 12 Months, Compounding = Monthly',
        steps: [
          'Effective APY = (1 + 0.0475 / 12)^12 − 1 = 4.854%',
          'Maturity Value = $25,000 × (1 + 0.0475 / 12)^12 = $26,213.62',
        ],
        result: 'Maturity = $26,213.62 (Total Interest = $1,213.62)',
      },
      {
        title: '3-Year Fixed Term CD',
        inputs: 'Principal = $10,000, Rate = 4.50%, Term = 3 Years, Compounding = Daily (365)',
        steps: [
          'Maturity Value = $10,000 × (1 + 0.045 / 365)^(365 × 3) = $11,445.28',
          'Total Interest Earned = $1,445.28',
        ],
        result: 'Maturity = $11,445.28 (Effective APY = 4.603%)',
      },
    ],
    faqs: [
      {
        question: 'What is the difference between APR (nominal rate) and APY on a CD?',
        answer:
          'The nominal rate (APR) is the stated annual interest rate before compounding, while APY (Annual Percentage Yield) reflects the actual yearly return after compounding is factored in.',
      },
      {
        question: 'What happens if I withdraw money from a CD before maturity?',
        answer:
          'Most banks charge an early withdrawal penalty—commonly equal to 60 to 180 days of interest depending on the CD term length.',
      },
      {
        question: 'Is interest earned on a bank CD taxable?',
        answer:
          'Yes. CD interest is generally taxed as ordinary income in the year it is credited or made available, even if the CD has not yet matured.',
      },
      {
        question: 'Can I use this calculator for Fixed Deposits (FD) as well?',
        answer:
          'Yes. Switch the currency toggle to ₹ and select Quarterly compounding to compute standard bank Fixed Deposit maturity values.',
      },
    ],
    relatedSlugs: ['rd-calculator', 'cagr-calculator', 'nsc-calculator'],
    disclaimer:
      'CD interest estimates assume funds remain untouched until maturity and do not reflect taxes or early withdrawal penalties.',
  },

  // 10. California Paycheck Calculator
  {
    slug: 'california-paycheck-calculator',
    path: '/california-paycheck-calculator/',
    title: 'California Paycheck Calculator',
    shortTitle: 'California Paycheck',
    categorySlug: 'finance-salary-tax',
    status: 'live',
    featured: true,
    summary: 'Estimate net take-home pay in California with Federal, CA state tax, FICA, and CA SDI withholdings.',
    intro:
      'Enter an annual salary or hourly wage, pay frequency, filing status, and pre-tax deductions to calculate your estimated California net paycheck and full withholding breakdown.',
    seoTitle: 'California Paycheck Calculator — Net Take-Home Pay & CA Tax Estimator | ZentrixTools',
    seoDescription:
      'Calculate your California take-home paycheck for salary or hourly wages. Includes Federal tax, California state income tax, Social Security, Medicare, and CA SDI.',
    keywords: ['california paycheck calculator', 'ca take home pay', 'california salary tax', 'ca sdi calculator'],
    formulaTitle: 'California Net Paycheck Breakdown',
    formulaExpression: 'Net Pay = Gross Pay − Pre-Tax Deductions − Federal Tax − CA State Tax − FICA − CA SDI',
    formulaNotes: [
      'FICA includes Social Security (6.2% up to the annual wage cap) and Medicare (1.45%, plus 0.9% Additional Medicare above filing thresholds).',
      'California State Disability Insurance (CA SDI) applies at 1.2% on taxable wages with no wage cap under current California payroll rules.',
      'Pre-tax 401(k) contributions reduce Federal and California taxable wages, while remaining subject to FICA and CA SDI.',
    ],
    examples: [
      {
        title: '$100,000 Annual Salary (Single, Bi-Weekly)',
        inputs: 'Gross = $100,000/yr, Bi-Weekly (26 paychecks), Filing = Single, 401(k) = 5%',
        steps: [
          'Gross per paycheck = $3,846.15; Pre-tax 401(k) = $192.31',
          'Deduct annualized Federal tax, CA state tax, Social Security (6.2%), Medicare (1.45%), and CA SDI (1.2%)',
        ],
        result: 'Estimated Bi-Weekly Net Pay ≈ $2,665 (Annual Net ≈ $69,290)',
      },
      {
        title: '$35/hr Hourly Worker (40 hrs/wk, Bi-Weekly)',
        inputs: 'Rate = $35/hr, 40 hrs/wk ($72,800/yr), Filing = Single, No pre-tax deductions',
        steps: [
          'Gross per bi-weekly paycheck = $2,800.00',
          'Subtract Federal, CA state, FICA, and CA SDI withholdings',
        ],
        result: 'Estimated Bi-Weekly Net Pay ≈ $2,112',
      },
    ],
    faqs: [
      {
        question: 'What is CA SDI on a California paycheck?',
        answer:
          'CA SDI stands for California State Disability Insurance. It funds short-term disability and Paid Family Leave benefits and is withheld from California wages at 1.2% with no income cap.',
      },
      {
        question: 'Does California have local city income taxes like New York City?',
        answer:
          'No. California cities (including Los Angeles, San Francisco, and San Diego) do not levy a municipal wage income tax on employees.',
      },
      {
        question: 'How does a 401(k) contribution affect my California paycheck?',
        answer:
          'Traditional pre-tax 401(k) contributions lower both your Federal and California state taxable income, reducing income tax withheld on each paycheck (though FICA and CA SDI still apply).',
      },
      {
        question: 'How is California overtime calculated for hourly employees?',
        answer:
          'Standard overtime is paid at 1.5× your regular hourly rate. In hourly mode, you can enter weekly overtime hours and the calculator automatically applies the 1.5× multiplier.',
      },
    ],
    relatedSlugs: ['in-hand-salary-calculator', 'income-tax-calculator', 'percent-increase-calculator'],
    disclaimer:
      'Paycheck estimates use 2025/2026 baseline Federal and California withholding brackets and standard deductions. Actual pay stubs depend on your W-4/DE-4 elections, supplemental wages, and employer benefit taxability.',
  },

  // 11. Age Calculator Between Two Dates
  {
    slug: 'age-calculator-between-two-dates',
    path: '/age-calculator-between-two-dates/',
    title: 'Age Calculator Between Two Dates',
    shortTitle: 'Age Between Two Dates',
    categorySlug: 'date-age-experience',
    status: 'live',
    featured: true,
    quickAccess: true,
    summary: 'Find exact age or time elapsed between two dates in years, months, days, weeks, and birthday countdown.',
    intro:
      'Enter a birth date (or start date) and any target date to calculate exact calendar age in years, months, and days—handling leap years and uneven month lengths accurately.',
    seoTitle: 'Age Calculator Between Two Dates — Exact Years, Months & Days | ZentrixTools',
    seoDescription:
      'Calculate exact age or duration between any two calendar dates in years, months, days, total weeks, total days, and next birthday countdown.',
    keywords: ['age calculator between two dates', 'exact age calculator', 'date of birth calculator', 'age on date'],
    formulaTitle: 'Exact Calendar Interval Method',
    formulaExpression: 'Years = Y₂ − Y₁  |  Months = M₂ − M₁  |  Days = D₂ − D₁ (with calendar month borrow)',
    formulaNotes: [
      'When D₂ < D₁, the calculator borrows the exact number of days in the month immediately preceding the end date (28, 29, 30, or 31 days).',
      'Leap years (divisible by 4, excluding century years not divisible by 400) are accounted for in both total days and February 29 birthday countdowns.',
    ],
    examples: [
      {
        title: 'Age on a Specific Target Date',
        inputs: 'Start Date (DOB) = 1998-08-15, End Date = 2026-12-05',
        steps: [
          'Year difference: 2026 − 1998 = 28 years',
          'Month difference: December (12) − August (8) = 4 months; Borrow 1 month since Day 5 < Day 15',
          'Remaining days: 30 (Nov) − 15 + 5 = 20 days -> 28 years, 3 months, 20 days',
        ],
        result: '28 Years, 3 Months, 20 Days (10,339 total days)',
      },
      {
        title: 'Leap-Year Interval',
        inputs: 'Start Date = 2020-02-29, End Date = 2026-03-01',
        steps: [
          'Year difference = 6, Month difference = 1, Day difference = 1 − 29 = −28',
          'Borrow February 2026 (28 days): −28 + 28 = 0 days, 1 − 1 = 0 months across two leap years (2020 & 2024)',
        ],
        result: '6 Years, 0 Months, 0 Days (2,192 total days)',
      },
    ],
    faqs: [
      {
        question: 'How does the calculator handle months with 28, 30, or 31 days?',
        answer:
          'Instead of dividing total days by an approximate 30.44, it uses exact calendar arithmetic and borrows the true day count of the preceding month whenever the end day is earlier than the start day.',
      },
      {
        question: 'Can I calculate my age on a past or future date?',
        answer:
          'Yes. Change the End Date to any past date (such as an exam or graduation date) or future date (such as a retirement milestone) to compute your exact age on that day.',
      },
      {
        question: 'How are leap-day birthdays (February 29) counted?',
        answer:
          'In non-leap years, the countdown tracks the calendar date of March 1 (or the next true February 29 in leap years), while total days accurately count every 366-day leap year.',
      },
      {
        question: 'Does this include both start and end dates?',
        answer:
          'Standard age calculation measures elapsed time from the start date to the end date (exclusive of the starting instant), which matches legal age and official government form standards.',
      },
    ],
    relatedSlugs: ['age-calculator-for-nda', 'experience-calculator', 'attendance-calculator'],
  },

  // 12. Age Calculator for NDA
  {
    slug: 'age-calculator-for-nda',
    path: '/age-calculator-for-nda/',
    title: 'Age Calculator for NDA (UPSC Eligibility)',
    shortTitle: 'NDA Age Calculator',
    categorySlug: 'date-age-experience',
    status: 'live',
    featured: true,
    summary: 'Check exact age and UPSC NDA I / NDA II exam eligibility based on official DOB cutoff windows.',
    intro:
      'Enter your date of birth and select an upcoming UPSC NDA exam cycle (or custom cutoff date) to instantly check your exact age and eligibility status.',
    seoTitle: 'Age Calculator for NDA — UPSC NDA 1 & NDA 2 Eligibility Checker | ZentrixTools',
    seoDescription:
      'Check your exact age and UPSC NDA I & NDA II eligibility instantly using official 16.5 to 19.5 year DOB cutoff windows and custom cutoff dates.',
    keywords: ['age calculator for nda', 'nda age limit calculator', 'upsc nda eligibility', 'nda dob cutoff'],
    formulaTitle: 'UPSC NDA Age Window Rule',
    formulaExpression: 'Eligible iff  DOB_Start ≤ Date of Birth ≤ DOB_End  (16.5 to 19.5 yrs at Course Commencement)',
    formulaNotes: [
      'UPSC requires NDA & NA candidates to be unmarried and aged between 16.5 and 19.5 years on the date of course commencement (January 2 or July 2 of the following year).',
      'Both boundary dates (DOB Start and DOB End) are inclusive as published in UPSC notifications.',
    ],
    examples: [
      {
        title: 'NDA I 2026 Eligibility Check',
        inputs: 'DOB = 2008-05-14, Cycle = NDA I 2026 (Window: 2007-07-02 to 2010-07-01)',
        steps: [
          'Compare 2008-05-14 against window [2007-07-02, 2010-07-01]',
          'Age on Course Commencement (2027-01-02): 18 Years, 7 Months, 19 Days',
        ],
        result: 'Eligible for NDA I 2026 (within 16.5–19.5 year window)',
      },
      {
        title: 'Candidate Too Old for NDA II 2026',
        inputs: 'DOB = 2007-09-10, Cycle = NDA II 2026 (Window: 2008-01-02 to 2011-01-01)',
        steps: [
          'Compare 2007-09-10 against earliest allowed DOB 2008-01-02',
          'Age on Course Commencement (2027-07-02): 19 Years, 9 Months, 22 Days (> 19.5 years)',
        ],
        result: 'Not Eligible for NDA II 2026 (exceeds upper age limit)',
      },
    ],
    faqs: [
      {
        question: 'What is the official UPSC NDA age limit?',
        answer:
          'Candidates must be between 16.5 and 19.5 years old at the time of commencement of the NDA training course. There is no upper age relaxation for any category in UPSC NDA.',
      },
      {
        question: 'Are the start and end dates in the UPSC NDA DOB window inclusive?',
        answer:
          'Yes. UPSC explicitly states “not earlier than [Date A] and not later than [Date B]”, meaning candidates born on either exact boundary date are eligible.',
      },
      {
        question: 'How many NDA attempts can a candidate get?',
        answer:
          'There is no fixed attempt cap other than the 3-year age eligibility window. Since UPSC holds NDA twice a year (April and September), eligible candidates typically get up to 6 attempts.',
      },
      {
        question: 'Can I check eligibility with a custom cutoff date?',
        answer:
          'Yes. Switch to the Custom Cutoff mode to enter any notification’s exact course commencement date and inspect your exact age on that day.',
      },
    ],
    relatedSlugs: ['age-calculator-between-two-dates', 'experience-calculator', 'attendance-calculator'],
    disclaimer:
      'NDA eligibility windows are modeled from standard UPSC notification schedules for guidance only. Always confirm exact DOB limits and educational requirements in the official UPSC NDA notification.',
  },

  // 13. Experience Calculator
  {
    slug: 'experience-calculator',
    path: '/experience-calculator/',
    title: 'Work Experience Calculator',
    shortTitle: 'Experience Calculator',
    categorySlug: 'date-age-experience',
    status: 'live',
    featured: true,
    summary: 'Sum single or multiple job tenures into exact total work experience in years, months, and days.',
    intro:
      'Add one or more employment periods to calculate your exact combined work experience in years, months, and days—with automatic overlap detection for resumes and HR forms.',
    seoTitle: 'Work Experience Calculator — Multi-Company Tenure Adder | ZentrixTools',
    seoDescription:
      'Calculate total work experience across multiple jobs and companies in exact years, months, and days, with overlap detection and current-job toggle.',
    keywords: ['experience calculator', 'work experience calculator', 'total experience years months days', 'job tenure'],
    formulaTitle: 'Multi-Tenure Duration Aggregation',
    formulaExpression: 'Total Experience = Σ (End Dateᵢ − Start Dateᵢ + 1 inclusive day)',
    formulaNotes: [
      'Employment tenures are calculated inclusively (counting both joining date and last working day, matching standard HR verification).',
      'If two roles overlap (e.g., concurrent consulting or internship), the calculator reports both the sum of all roles and the deduplicated net calendar experience.',
    ],
    examples: [
      {
        title: 'Two Consecutive Full-Time Roles',
        inputs: 'Role 1: 2021-06-01 to 2023-08-31 | Role 2: 2023-09-01 to 2026-06-01',
        steps: [
          'Role 1 Duration: 2 years, 3 months, 0 days (822 days)',
          'Role 2 Duration: 2 years, 9 months, 1 day (1,005 days)',
          'Combined Total: 5 years, 0 months, 1 day (1,827 days)',
        ],
        result: '5 Years, 0 Months, 1 Day (5.00 decimal years)',
      },
      {
        title: 'Single Ongoing Role',
        inputs: 'Role 1: 2024-01-15 to Present (2026-12-05)',
        steps: [
          'Compute inclusive interval from joining date to today',
        ],
        result: '2 Years, 10 Months, 21 Days (1,056 days)',
      },
    ],
    faqs: [
      {
        question: 'How is total experience converted into years, months, and days across multiple jobs?',
        answer:
          'Each tenure’s exact calendar years, months, and days are calculated accurately, and combined totals reconcile leftover days and months cleanly alongside exact total calendar days.',
      },
      {
        question: 'What happens if two of my jobs overlap in dates?',
        answer:
          'Overlapping dates are automatically flagged. The breakdown displays both your Summed Role Duration and your Deduplicated Net Experience so you avoid double-counting calendar time on HR forms.',
      },
      {
        question: 'Should I include my joining date and last working day?',
        answer:
          'Yes. Standard HR experience letters count both the joining date and the relieving date as worked days, so this calculator uses inclusive day counting.',
      },
      {
        question: 'Can I add internships or freelance contracts?',
        answer:
          'Yes. Click “Add Tenure” to include as many roles, internships, or contracts as needed and label each row for your own reference.',
      },
    ],
    relatedSlugs: ['age-calculator-between-two-dates', 'in-hand-salary-calculator', 'age-calculator-for-nda'],
  },

  // 14. TDEE Calculator
  {
    slug: 'tdee-calculator',
    path: '/tdee-calculator/',
    title: 'TDEE Calculator (Total Daily Energy Expenditure)',
    shortTitle: 'TDEE Calculator',
    categorySlug: 'fitness-nutrition',
    status: 'live',
    featured: true,
    quickAccess: true,
    summary: 'Calculate your BMR, maintenance calories (TDEE), and fat-loss or muscle-gain daily targets.',
    intro:
      'Enter your age, sex, height, weight, and activity level (in Metric or Imperial units) to calculate Basal Metabolic Rate, TDEE, and goal-specific calorie and macro targets.',
    seoTitle: 'TDEE Calculator — Daily Calorie Needs, BMR & Macro Targets | ZentrixTools',
    seoDescription:
      'Calculate your Total Daily Energy Expenditure (TDEE), Basal Metabolic Rate (BMR), and daily calorie targets for maintenance, fat loss, and lean muscle gain.',
    keywords: ['tdee calculator', 'bmr calculator', 'daily calorie calculator', 'maintenance calories'],
    formulaTitle: 'Mifflin-St Jeor BMR & TDEE Equation',
    formulaExpression: 'BMR = 10·kg + 6.25·cm − 5·age + s  (s = +5 male, −161 female)   |   TDEE = BMR × Activity Multiplier',
    formulaNotes: [
      'Activity multipliers: Sedentary (1.2), Lightly Active (1.375), Moderately Active (1.55), Very Active (1.725), Extra Active (1.9).',
      'Mifflin-St Jeor is widely validated as the most reliable general-population BMR equation; Revised Harris-Benedict is also selectable.',
    ],
    examples: [
      {
        title: 'Moderately Active 28-Year-Old Male',
        inputs: 'Male, Age 28, Height 178 cm, Weight 76 kg, Moderately Active (1.55)',
        steps: [
          'BMR = 10(76) + 6.25(178) − 5(28) + 5 = 760 + 1112.5 − 140 + 5 = 1,737.5 kcal',
          'TDEE = 1,737.5 × 1.55 = 2,693 kcal/day',
        ],
        result: 'Maintenance: 2,693 kcal/day | Fat Loss (−500): 2,193 kcal/day',
      },
      {
        title: 'Lightly Active 32-Year-Old Female (Imperial)',
        inputs: 'Female, Age 32, Height 5 ft 5 in (165.1 cm), Weight 140 lb (63.5 kg), Lightly Active (1.375)',
        steps: [
          'BMR = 10(63.5) + 6.25(165.1) − 5(32) − 161 = 1,346 kcal',
          'TDEE = 1,346 × 1.375 = 1,851 kcal/day',
        ],
        result: 'Maintenance: 1,851 kcal/day | Mild Deficit (−250): 1,601 kcal/day',
      },
    ],
    faqs: [
      {
        question: 'What is the difference between BMR and TDEE?',
        answer:
          'BMR (Basal Metabolic Rate) is the energy your body burns at complete rest to sustain vital organs. TDEE multiplies BMR by your daily movement and exercise factor to estimate total daily calories burned.',
      },
      {
        question: 'How big should my calorie deficit be for sustainable fat loss?',
        answer:
          'A moderate deficit of 300 to 500 kcal below TDEE (roughly 0.25–0.5 kg or 0.5–1 lb per week) is generally sustainable while preserving muscle mass and energy.',
      },
      {
        question: 'Which activity level should I select?',
        answer:
          'Choose based on total weekly movement, not just workouts. Someone with a desk job who lifts weights 3–4 days per week typically fits Lightly Active (1.375) or Moderately Active (1.55).',
      },
      {
        question: 'Why should I recalculate TDEE every few weeks?',
        answer:
          'As your body weight or weekly activity changes, your BMR and daily calorie burn adjust accordingly. Recalculating every 4–6 weeks keeps targets accurate.',
      },
    ],
    relatedSlugs: ['chipotle-calorie-calculator', 'starbucks-calorie-calculator', 'bench-press-calculator'],
    disclaimer:
      'Calorie and macronutrient outputs are mathematical estimates for educational use and not medical advice. Consult a registered dietitian or physician for individualized nutrition guidance.',
  },

  // 15. Bench Press Calculator
  {
    slug: 'bench-press-calculator',
    path: '/bench-press-calculator/',
    title: 'Bench Press Calculator (1RM & Training Chart)',
    shortTitle: 'Bench Press 1RM',
    categorySlug: 'fitness-nutrition',
    status: 'live',
    featured: true,
    summary: 'Estimate your one-rep max (1RM) from weight and reps, plus a 60%–95% training weight chart.',
    intro:
      'Enter the weight lifted and reps completed (1–12) in pounds or kilograms to calculate your multi-formula estimated 1RM and percentage-based training loads.',
    seoTitle: 'Bench Press Calculator — 1RM Max & Percentage Training Chart | ZentrixTools',
    seoDescription:
      'Estimate your bench press one-rep max (1RM) using Epley, Brzycki, Lombardi, and O’Conner formulas, complete with a 60%–95% training weight chart.',
    keywords: ['bench press calculator', '1rm calculator', 'one rep max calculator', 'training percentage chart'],
    formulaTitle: 'Multi-Formula 1RM Estimation',
    formulaExpression: 'Epley: w × (1 + r/30)   |   Brzycki: w × 36 / (37 − r)   |   Lombardi: w × r^0.10',
    formulaNotes: [
      'When reps = 1, your estimated 1RM is equal to the weight lifted.',
      'Averaging Epley, Brzycki, Lombardi, and O’Conner formulas smooths out individual equation bias across low (2–5) and moderate (6–12) rep ranges.',
    ],
    examples: [
      {
        title: '185 lb for 5 Reps',
        inputs: 'Weight = 185 lb, Reps = 5',
        steps: [
          'Epley: 185 × (1 + 5/30) = 215.8 lb',
          'Brzycki: 185 × 36 / 32 = 208.1 lb',
          'Lombardi: 185 × 5^0.10 = 217.3 lb | O’Conner: 185 × (1 + 0.025×5) = 208.1 lb',
        ],
        result: 'Average Estimated 1RM ≈ 212 lb (85% working weight ≈ 180 lb)',
      },
      {
        title: '80 kg for 8 Reps',
        inputs: 'Weight = 80 kg, Reps = 8',
        steps: [
          'Epley: 101.3 kg | Brzycki: 99.3 kg | Lombardi: 98.5 kg | O’Conner: 96.0 kg',
          '4-Formula Average = 98.8 kg',
        ],
        result: 'Average Estimated 1RM ≈ 98.8 kg (75% hypertrophy weight ≈ 74.1 kg)',
      },
    ],
    faqs: [
      {
        question: 'Which rep range gives the most accurate 1RM estimate?',
        answer:
          'Sets of 3 to 6 hard reps yield the most accurate one-rep max predictions. Above 10–12 reps, muscular endurance plays a larger role and formulas become less exact.',
      },
      {
        question: 'Can I use this calculator for squat, deadlift, or overhead press?',
        answer:
          'Yes. The underlying Epley, Brzycki, Lombardi, and O’Conner equations apply to any barbell compound lift.',
      },
      {
        question: 'How should I use the 60%–95% training chart?',
        answer:
          'Use 85%–95% for peak strength (1–5 reps), 70%–82.5% for hypertrophy/muscle growth (6–12 reps), and 60%–70% for speed work, warmups, or technique practice.',
      },
      {
        question: 'Should I test a true 1RM without a spotter?',
        answer:
          'Never attempt a maximal bench press without a qualified spotter or properly positioned safety pins/spotter arms. Estimating 1RM from submaximal sets is much safer.',
      },
    ],
    relatedSlugs: ['tdee-calculator', 'chipotle-calorie-calculator', 'percent-change-calculator'],
    disclaimer:
      '1RM values are strength estimations. Always warm up thoroughly and use safety bars or a spotter when attempting heavy lifts.',
  },

  // 16. Chipotle Calorie Calculator
  {
    slug: 'chipotle-calorie-calculator',
    path: '/chipotle-calorie-calculator/',
    title: 'Chipotle Calorie Calculator',
    shortTitle: 'Chipotle Calorie',
    categorySlug: 'fitness-nutrition',
    status: 'live',
    featured: true,
    quickAccess: true,
    summary: 'Build a custom Chipotle bowl, burrito, tacos, or salad with Light/Regular/Extra portions and live macros.',
    intro:
      'Select your meal base, protein, rice, beans, salsas, and toppings with Light, Regular, or Extra portion toggles to calculate calories, protein, carbs, fat, and sodium.',
    seoTitle: 'Chipotle Calorie Calculator — Custom Bowl & Burrito Macro Builder | ZentrixTools',
    seoDescription:
      'Build your exact Chipotle bowl, burrito, salad, or tacos with Light, Regular, and Extra portion toggles to calculate calories, protein, carbs, fat, and sodium.',
    keywords: ['chipotle calorie calculator', 'chipotle nutrition calculator', 'chipotle bowl macros', 'chipotle protein'],
    formulaTitle: 'Additive Portion-Scaled Nutrition Formula',
    formulaExpression: 'Total Nutrient = Σ (Ingredient Base Nutrient × Portion Multiplier)',
    formulaNotes: [
      'Portion multipliers: Light = 0.5×, Regular = 1.0×, Extra = 2.0× for Double Protein and 1.5× for Rice, Beans, and Toppings.',
      'Macro calorie verification: Protein = 4 kcal/g, Carbs = 4 kcal/g, Fat = 9 kcal/g (rounded nutrition labels may differ slightly from raw macro sums).',
    ],
    examples: [
      {
        title: 'High-Protein Chicken Burrito Bowl',
        inputs: 'Bowl + Double Chicken + Light White Rice + Black Beans + Fajita Veggies + Fresh Tomato Salsa + Lettuce',
        steps: [
          'Double Chicken: 360 kcal, 64g protein | Light White Rice: 105 kcal',
          'Black Beans (130 kcal) + Fajita (20) + Tomato Salsa (25) + Lettuce (5)',
        ],
        result: '645 kcal | 75g Protein | 56g Carbs | 17.5g Fat | 1,705mg Sodium',
      },
      {
        title: 'Loaded Steak Burrito',
        inputs: 'Burrito Tortilla + Steak + White Rice + Pinto Beans + Cheese + Sour Cream + Guacamole',
        steps: [
          'Tortilla (320) + Steak (150) + White Rice (210) + Pinto Beans (130)',
          'Add Cheese (110) + Sour Cream (110) + Guacamole (230)',
        ],
        result: '1,260 kcal | 51g Protein | 123g Carbs | 59.5g Fat | 1,940mg Sodium',
      },
    ],
    faqs: [
      {
        question: 'How many calories does switching from a burrito to a bowl save?',
        answer:
          'Skipping the large flour burrito tortilla immediately saves approximately 320 calories, 50g of carbohydrates, and 600mg of sodium.',
      },
      {
        question: 'Which Chipotle protein has the highest protein-to-calorie ratio?',
        answer:
          'Chicken (180 kcal, 32g protein) and Barbacoa (170 kcal, 24g protein) deliver the leanest protein-to-calorie ratios on the standard menu.',
      },
      {
        question: 'How much does “Extra” add in this calculator?',
        answer:
          'Selecting Extra doubles protein portions (2×) to mirror ordering Double Meat, and applies a 1.5× multiplier for rice, beans, and toppings.',
      },
      {
        question: 'Is ZentrixTools affiliated with Chipotle Mexican Grill?',
        answer:
          'No. ZentrixTools is an independent utility website and is not affiliated with, endorsed by, or sponsored by Chipotle Mexican Grill, Inc.',
      },
    ],
    relatedSlugs: ['starbucks-calorie-calculator', 'tdee-calculator', 'bench-press-calculator'],
    disclaimer:
      'Independent tool — ZentrixTools is not affiliated with or endorsed by Chipotle Mexican Grill, Inc. Nutrition figures are estimates based on standard published reference portions and vary by scoop size, store preparation, and menu updates.',
  },

  // 17. Starbucks Calorie Calculator
  {
    slug: 'starbucks-calorie-calculator',
    path: '/starbucks-calorie-calculator/',
    title: 'Starbucks Calorie Calculator',
    shortTitle: 'Starbucks Calorie',
    categorySlug: 'fitness-nutrition',
    status: 'live',
    featured: true,
    summary: 'Customize Starbucks drinks by size, milk swap, syrup pumps, and toppings for live calories and caffeine.',
    intro:
      'Choose a Starbucks drink and size, swap milk types, add syrup pumps, cold foam, or extra shots to estimate calories, sugar, macros, and total caffeine (mg).',
    seoTitle: 'Starbucks Calorie Calculator — Drink Macros, Sugar & Caffeine | ZentrixTools',
    seoDescription:
      'Calculate calories, sugar, protein, carbs, fat, and caffeine for custom Starbucks drinks by size, milk choice, syrup pumps, and toppings.',
    keywords: ['starbucks calorie calculator', 'starbucks caffeine calculator', 'starbucks drink macros', 'starbucks sugar'],
    formulaTitle: 'Drink Customization Delta Model',
    formulaExpression: 'Total = Base Drink(Size) + Milk Swap Delta + (Syrup × Pumps) + Selected Toppings',
    formulaNotes: [
      'Swapping from standard 2% milk to Almondmilk or Nonfat milk subtracts the baseline milk’s calories/macros per ounce and adds the chosen milk’s per-ounce profile.',
      'Adding an Extra Espresso Shot adds approximately +75 mg of caffeine and +5 calories.',
    ],
    examples: [
      {
        title: 'Grande Caffè Latte Swapped to Almondmilk + Sugar-Free Vanilla',
        inputs: 'Grande Caffè Latte + Almondmilk + 3 Pumps Sugar-Free Vanilla',
        steps: [
          'Base Grande Latte (2% milk): 190 kcal, 150 mg caffeine',
          'Milk swap (13 oz from 2% to Almondmilk): −104 kcal, −14g sugar',
          'Sugar-Free Vanilla (3 pumps): +0 kcal',
        ],
        result: '≈ 86 kcal | 3g Protein | 7g Carbs | 4g Sugar | 150mg Caffeine',
      },
      {
        title: 'Venti Cold Brew with Vanilla Sweet Cream Cold Foam + 2 Pumps Caramel',
        inputs: 'Venti Cold Brew + 2 Pumps Caramel + Vanilla Sweet Cream Cold Foam',
        steps: [
          'Base Venti Cold Brew: 5 kcal, 310 mg caffeine',
          '2 Pumps Caramel (+40 kcal, +10g sugar) + VSCF (+110 kcal, +9g sugar)',
        ],
        result: '≈ 155 kcal | 1g Protein | 19g Carbs | 19g Sugar | 310mg Caffeine',
      },
    ],
    faqs: [
      {
        question: 'Which milk option has the fewest calories at Starbucks?',
        answer:
          'Almondmilk (~7.5 kcal/oz) and Coconutmilk (~10 kcal/oz) or Nonfat Milk (~10.5 kcal/oz) are the lowest-calorie milk choices compared to Whole Milk (~19 kcal/oz) or Breve/Half & Half (~39 kcal/oz).',
      },
      {
        question: 'How many calories are in one pump of Starbucks syrup?',
        answer:
          'Standard flavored syrups like Vanilla, Caramel, and Hazelnut contain roughly 20 calories and 5g of sugar per pump, while thick sauces like White Chocolate Mocha contain ~60 calories per pump.',
      },
      {
        question: 'How much caffeine is safe per day?',
        answer:
          'The FDA cites up to 400 mg of caffeine per day as a general upper guideline for most healthy adults, though individual sensitivity varies widely.',
      },
      {
        question: 'Is ZentrixTools affiliated with Starbucks?',
        answer:
          'No. ZentrixTools is an independent calculator platform and has no affiliation with or endorsement from Starbucks Corporation.',
      },
    ],
    relatedSlugs: ['chipotle-calorie-calculator', 'tdee-calculator', 'percent-change-calculator'],
    disclaimer:
      'Independent tool — ZentrixTools is not affiliated with or endorsed by Starbucks Corporation. Calorie, macro, and caffeine numbers are estimates and may differ based on barista pours, regional recipes, and seasonal ingredients.',
  },

  // 18. Attendance Calculator
  {
    slug: 'attendance-calculator',
    path: '/attendance-calculator/',
    title: 'Attendance Calculator (75% Rule & Safe Leaves)',
    shortTitle: 'Attendance Calculator',
    categorySlug: 'education-academics',
    status: 'live',
    featured: true,
    summary: 'Track attendance percentage, find exact classes needed to reach 75%, or see how many classes you can safely miss.',
    intro:
      'Enter total classes held, classes attended, and your required attendance percentage (default 75%) to find exact classes needed to catch up or safe leaves available.',
    seoTitle: 'Attendance Calculator — 75% Classes Needed & Safe Bunk Planner | ZentrixTools',
    seoDescription:
      'Calculate your current attendance percentage, exact consecutive classes required to reach 75% (or custom target), and safe leaves you can afford to miss.',
    keywords: ['attendance calculator', '75 percent attendance calculator', 'safe bunk calculator', 'classes needed'],
    formulaTitle: 'Target Attendance Equations',
    formulaExpression: 'Classes Needed = ceil((T·H − A) / (1 − T))   |   Safe Leaves = floor((A / T) − H)',
    formulaNotes: [
      'A = classes attended, H = total classes held, T = target percentage as a decimal (e.g., 0.75 for 75%).',
      'If T = 100% and you have already missed at least one class, reaching 100% is mathematically impossible; the tool alerts you cleanly.',
    ],
    examples: [
      {
        title: 'Catching Up to 75% Attendance',
        inputs: 'Classes Held = 40, Classes Attended = 27, Target = 75%',
        steps: [
          'Current Attendance = (27 / 40) × 100 = 67.50%',
          'Classes Needed = ceil((0.75 × 40 − 27) / (1 − 0.75)) = ceil(3 / 0.25) = 12',
          'Check: (27 + 12) / (40 + 12) = 39 / 52 = 75.00%',
        ],
        result: 'Attend the next 12 consecutive classes to reach 75.00%',
      },
      {
        title: 'Checking Safe Leaves Available',
        inputs: 'Classes Held = 40, Classes Attended = 34, Target = 75%',
        steps: [
          'Current Attendance = (34 / 40) × 100 = 85.00%',
          'Safe Leaves = floor((34 / 0.75) − 40) = floor(45.33 − 40) = 5',
          'Check: 34 / (40 + 5) = 34 / 45 = 75.56% (missing a 6th drops to 73.91%)',
        ],
        result: 'You can safely miss up to 5 classes and stay above 75%',
      },
    ],
    faqs: [
      {
        question: 'How are the consecutive classes needed calculated?',
        answer:
          'Each future class you attend increases both your attended count and total held classes by 1. Solving (A + x) / (H + x) ≥ T yields x = ceil((T·H − A) / (1 − T)).',
      },
      {
        question: 'Does this work for 80% or 85% college attendance requirements?',
        answer:
          'Yes. Use the quick preset buttons (75%, 80%, 85%) or type any custom target percentage between 1% and 100%.',
      },
      {
        question: 'How do colleges round borderline attendance like 74.6%?',
        answer:
          'Rounding policies vary by university. Some portals round 74.5%+ up to 75%, while strict automated systems enforce an exact ≥ 75.00% cutoff. This calculator ensures you meet or exceed the exact decimal target.',
      },
      {
        question: 'What if I attended 0 classes out of 0 held?',
        answer:
          'When total classes held is 0, attendance has not started yet, so the tool prompts you to enter at least 1 held class without crashing or showing NaN.',
      },
    ],
    relatedSlugs: ['gpa-calculator-vit', 'percent-change-calculator', 'age-calculator-between-two-dates'],
  },

  // 19. GPA Calculator VIT
  {
    slug: 'gpa-calculator-vit',
    path: '/gpa-calculator-vit/',
    title: 'GPA Calculator VIT (10-Point FFCS GPA & CGPA)',
    shortTitle: 'VIT GPA Calculator',
    categorySlug: 'education-academics',
    status: 'live',
    featured: true,
    summary: 'Calculate VIT semester GPA and updated cumulative CGPA using credits and S/A/B/C/D/E/F grades.',
    intro:
      'Add your semester courses, credit weights, and VIT letter grades (S to F), plus optional previous CGPA and credits to compute both your Semester GPA and new Cumulative CGPA.',
    seoTitle: 'GPA Calculator VIT — 10-Point FFCS Semester GPA & CGPA | ZentrixTools',
    seoDescription:
      'Calculate VIT semester GPA and cumulative CGPA on the 10-point FFCS scale (S, A, B, C, D, E, F) with weighted course credits and percentage estimate.',
    keywords: ['gpa calculator vit', 'vit cgpa calculator', 'vit ffcs gpa', '10 point gpa calculator'],
    formulaTitle: 'Credit-Weighted 10-Point GPA & CGPA Formula',
    formulaExpression: 'GPA = Σ (Creditsᵢ × GradePointsᵢ) / Σ Creditsᵢ   |   CGPA = (PrevCGPA·PrevCr + SemPoints) / (PrevCr + SemCr)',
    formulaNotes: [
      'VIT FFCS Grade Points: S = 10, A = 9, B = 8, C = 7, D = 6, E = 5, F = 0.',
      'Courses with 0 credits (non-graded audit courses) do not affect the GPA denominator.',
    ],
    examples: [
      {
        title: '5-Course VIT Semester (20 Credits)',
        inputs: '4 cr (S=10), 4 cr (A=9), 4 cr (S=10), 4 cr (B=8), 4 cr (A=9)',
        steps: [
          'Total Weighted Points = 40 + 36 + 40 + 32 + 36 = 184',
          'Total Credits = 20',
          'Semester GPA = 184 / 20 = 9.20',
        ],
        result: 'Semester GPA = 9.20 / 10.00',
      },
      {
        title: 'Updating Cumulative CGPA',
        inputs: 'Previous CGPA = 8.65 across 62 credits + Current Semester = 9.20 across 20 credits',
        steps: [
          'Previous Weighted Points = 8.65 × 62 = 536.30',
          'Combined Points = 536.30 + 184 = 720.30 across 82 total credits',
          'Updated CGPA = 720.30 / 82 = 8.78',
        ],
        result: 'Updated Cumulative CGPA = 8.78 / 10.00',
      },
    ],
    faqs: [
      {
        question: 'What are the grade points in VIT’s 10-point FFCS system?',
        answer:
          'VIT assigns S = 10, A = 9, B = 8, C = 7, D = 6, E = 5, and F/N = 0 grade points.',
      },
      {
        question: 'How is VIT CGPA converted to an approximate percentage?',
        answer:
          'VIT’s standard transcript guideline commonly uses Percentage = CGPA × 10 (always verify specific conversion rules required by an employer or graduate school).',
      },
      {
        question: 'How does an F grade affect my semester GPA?',
        answer:
          'An F grade carries 0 grade points while its credits still count in the semester denominator, lowering the semester GPA until cleared in a subsequent re-registration.',
      },
      {
        question: 'Is ZentrixTools affiliated with Vellore Institute of Technology (VIT)?',
        answer:
          'No. ZentrixTools is an independent academic utility website and is not affiliated with or officially endorsed by VIT.',
      },
    ],
    relatedSlugs: ['attendance-calculator', 'percent-change-calculator', 'experience-calculator'],
    disclaimer:
      'Independent student tool — ZentrixTools is not affiliated with Vellore Institute of Technology (VIT). Always verify official GPA/CGPA calculations on your VTOP academic transcript.',
  },
];

// Phase 2 Scalable Sub-Tool Registry (~52 related sub-tools mapped to parent Phase-1 tools & categories)
// Kept cleanly out of sitemap.xml until individual calculators are activated.
export const PLANNED_SUB_TOOLS: PlannedSubToolDefinition[] = [
  // Math & Percentage (7)
  { slug: 'percent-decrease-calculator', title: 'Percent Decrease Calculator', categorySlug: 'math-percentage', parentSlug: 'percent-change-calculator', status: 'planned', summary: 'Subtract a percentage from any starting value or compute markdown discounts.' },
  { slug: 'percent-difference-calculator', title: 'Percent Difference Calculator', categorySlug: 'math-percentage', parentSlug: 'percent-change-calculator', status: 'planned', summary: 'Compare two symmetric peer values using their mean as the baseline.' },
  { slug: 'percentage-of-a-number-calculator', title: 'Percentage of a Number Calculator', categorySlug: 'math-percentage', parentSlug: 'percent-increase-calculator', status: 'planned', summary: 'Find X% of Y, what percent X is of Y, and base value lookup.' },
  { slug: 'reverse-percent-increase-calculator', title: 'Reverse Percent Increase Calculator', categorySlug: 'math-percentage', parentSlug: 'percent-increase-calculator', status: 'planned', summary: 'Dedicated pre-tax and pre-markup original price finder.' },
  { slug: 'markup-margin-calculator', title: 'Markup & Margin Calculator', categorySlug: 'math-percentage', parentSlug: 'percent-increase-calculator', status: 'planned', summary: 'Convert between retail markup percentage and gross profit margin.' },
  { slug: 'line-equation-distance-midpoint-calculator', title: 'Line Equation & Distance/Midpoint Calculator', categorySlug: 'math-percentage', parentSlug: 'slope-calculator', status: 'planned', summary: 'Compute Euclidean distance, midpoint, and standard linear equations.' },
  { slug: 'road-grade-slope-percentage-calculator', title: 'Road Grade / Slope Percentage Calculator', categorySlug: 'math-percentage', parentSlug: 'slope-calculator', status: 'planned', summary: 'Convert elevation rise and horizontal run into civil grade percentages.' },

  // Finance, Salary & Tax (18)
  { slug: 'monthly-rd-target-calculator', title: 'Monthly RD Target Calculator', categorySlug: 'finance-salary-tax', parentSlug: 'rd-calculator', status: 'planned', summary: 'Reverse-solve the monthly RD deposit required to hit a maturity goal.' },
  { slug: 'post-office-rd-calculator', title: 'Post Office RD Calculator', categorySlug: 'finance-salary-tax', parentSlug: 'rd-calculator', status: 'planned', summary: '5-year India Post RD maturity estimator with official quarterly compounding.' },
  { slug: 'fd-vs-rd-comparison-calculator', title: 'FD vs RD Comparison Calculator', categorySlug: 'finance-salary-tax', parentSlug: 'rd-calculator', status: 'planned', summary: 'Compare lump-sum Fixed Deposit yields against monthly Recurring Deposits.' },
  { slug: 'reverse-cagr-calculator', title: 'Reverse CAGR Calculator', categorySlug: 'finance-salary-tax', parentSlug: 'cagr-calculator', status: 'planned', summary: 'Project future portfolio value from initial principal and target CAGR.' },
  { slug: 'absolute-vs-annualized-return-calculator', title: 'Absolute vs Annualized Return Calculator', categorySlug: 'finance-salary-tax', parentSlug: 'cagr-calculator', status: 'planned', summary: 'Compare raw cumulative return percentages against annualized CAGR.' },
  { slug: 'sip-vs-lumpsum-comparison-calculator', title: 'SIP vs Lumpsum Comparison Calculator', categorySlug: 'finance-salary-tax', parentSlug: 'cagr-calculator', status: 'planned', summary: 'Compare systematic monthly investments against one-time lump-sum deposits.' },
  { slug: 'nsc-year-wise-interest-tax-breakdown', title: 'NSC Year-Wise Interest & Tax Breakdown', categorySlug: 'finance-salary-tax', parentSlug: 'nsc-calculator', status: 'planned', summary: 'Detailed 5-year Section 80C reinvested interest schedule for NSC.' },
  { slug: 'nsc-vs-kvp-vs-ppf-comparison', title: 'NSC vs KVP vs PPF Comparison', categorySlug: 'finance-salary-tax', parentSlug: 'nsc-calculator', status: 'planned', summary: 'Side-by-side maturity and taxability comparison of Indian small savings schemes.' },
  { slug: 'old-vs-new-tax-regime-comparison', title: 'Old vs New Tax Regime Comparison', categorySlug: 'finance-salary-tax', parentSlug: 'income-tax-calculator', status: 'planned', summary: 'Break-even deduction finder between India’s Old and New tax regimes.' },
  { slug: 'hra-exemption-calculator', title: 'HRA Exemption Calculator', categorySlug: 'finance-salary-tax', parentSlug: 'income-tax-calculator', status: 'planned', summary: 'Calculate Section 10(13A) House Rent Allowance tax exemption for metro & non-metro cities.' },
  { slug: 'section-80c-80d-estimator', title: 'Section 80C / 80D Estimator', categorySlug: 'finance-salary-tax', parentSlug: 'income-tax-calculator', status: 'planned', summary: 'Estimate Old Regime tax savings across EPF, ELSS, PPF, NSC, and health insurance.' },
  { slug: 'monthly-take-home-breakdown', title: 'Monthly Take-Home Breakdown', categorySlug: 'finance-salary-tax', parentSlug: 'in-hand-salary-calculator', status: 'planned', summary: 'Detailed monthly salary slip generator with allowances and statutory deductions.' },
  { slug: 'salary-hike-percentage-calculator', title: 'Salary Hike Percentage Calculator', categorySlug: 'finance-salary-tax', parentSlug: 'in-hand-salary-calculator', status: 'planned', summary: 'Compute percentage increment and net monthly take-home lift after a raise.' },
  { slug: 'hourly-daily-to-monthly-salary-calculator', title: 'Hourly / Daily to Monthly Salary Calculator', categorySlug: 'finance-salary-tax', parentSlug: 'in-hand-salary-calculator', status: 'planned', summary: 'Convert hourly, daily, or weekly contractor rates into monthly and annual income.' },
  { slug: 'cd-ladder-calculator', title: 'CD Ladder Calculator', categorySlug: 'finance-salary-tax', parentSlug: 'bank-certificate-calculator', status: 'planned', summary: 'Plan staggered multi-term Certificates of Deposit for blended yield and liquidity.' },
  { slug: 'early-withdrawal-penalty-calculator', title: 'Early Withdrawal Penalty Calculator', categorySlug: 'finance-salary-tax', parentSlug: 'bank-certificate-calculator', status: 'planned', summary: 'Estimate net CD payout after 60, 90, or 180-day early withdrawal penalties.' },
  { slug: 'tax-adjusted-cd-return-calculator', title: 'Tax-Adjusted CD Return Calculator', categorySlug: 'finance-salary-tax', parentSlug: 'bank-certificate-calculator', status: 'planned', summary: 'Calculate post-tax effective yield on CDs based on your marginal tax bracket.' },
  { slug: 'california-hourly-overtime-paycheck-estimator', title: 'California Hourly & Overtime Paycheck Estimator', categorySlug: 'finance-salary-tax', parentSlug: 'california-paycheck-calculator', status: 'planned', summary: 'Model California 1.5x overtime and 2x double-time daily rules on net pay.' },

  // Date, Age & Experience (6)
  { slug: 'date-difference-calculator', title: 'Date Difference Calculator (Days/Weeks/Months)', categorySlug: 'date-age-experience', parentSlug: 'age-calculator-between-two-dates', status: 'planned', summary: 'Count exact days, business days, weeks, and months between two dates.' },
  { slug: 'exact-age-breakdown-calculator', title: 'Exact Age Breakdown Calculator', categorySlug: 'date-age-experience', parentSlug: 'age-calculator-between-two-dates', status: 'planned', summary: 'View exact age down to weeks, hours, minutes, and milestone anniversaries.' },
  { slug: 'next-birthday-countdown-calculator', title: 'Next Birthday Countdown Calculator', categorySlug: 'date-age-experience', parentSlug: 'age-calculator-between-two-dates', status: 'planned', summary: 'Find exact months, days, and day-of-week for your upcoming birthday.' },
  { slug: 'nda-dob-cutoff-range-finder', title: 'NDA DOB Cutoff Range Finder', categorySlug: 'date-age-experience', parentSlug: 'age-calculator-for-nda', status: 'planned', summary: 'Lookup table of UPSC NDA I & II eligible DOB windows through 2029.' },
  { slug: 'multi-company-experience-adder', title: 'Multi-Company Experience Adder', categorySlug: 'date-age-experience', parentSlug: 'experience-calculator', status: 'planned', summary: 'Sum and export multi-employer work history timelines cleanly.' },
  { slug: 'notice-period-last-working-day-calculator', title: 'Notice Period & Last Working Day Calculator', categorySlug: 'date-age-experience', parentSlug: 'experience-calculator', status: 'planned', summary: 'Find exact relieving date for 30, 60, or 90-day resignation notice periods.' },

  // Fitness & Nutrition (14)
  { slug: 'bmr-calculator', title: 'BMR Calculator', categorySlug: 'fitness-nutrition', parentSlug: 'tdee-calculator', status: 'planned', summary: 'Dedicated resting Basal Metabolic Rate comparison across Mifflin-St Jeor & Katch-McArdle.' },
  { slug: 'calorie-deficit-weight-loss-calculator', title: 'Calorie Deficit / Weight Loss Calculator', categorySlug: 'fitness-nutrition', parentSlug: 'tdee-calculator', status: 'planned', summary: 'Project target weight timeline from daily calorie deficit and activity level.' },
  { slug: 'macro-split-calculator', title: 'Macro Split Calculator', categorySlug: 'fitness-nutrition', parentSlug: 'tdee-calculator', status: 'planned', summary: 'Divide daily calories into custom protein, carb, and fat gram targets.' },
  { slug: 'rep-max-calculator', title: 'Rep Max (3RM / 5RM / 10RM) Calculator', categorySlug: 'fitness-nutrition', parentSlug: 'bench-press-calculator', status: 'planned', summary: 'Translate any working set into estimated 3RM, 5RM, 8RM, and 10RM loads.' },
  { slug: 'strength-ratio-wilks-estimator', title: 'Strength Ratio / Wilks-Style Estimator', categorySlug: 'fitness-nutrition', parentSlug: 'bench-press-calculator', status: 'planned', summary: 'Evaluate relative lifting strength normalized for body weight.' },
  { slug: 'barbell-plate-loading-calculator', title: 'Barbell Plate Loading Calculator', categorySlug: 'fitness-nutrition', parentSlug: 'bench-press-calculator', status: 'planned', summary: 'Find exact plates to load per side of a 45 lb or 20 kg Olympic barbell.' },
  { slug: 'chipotle-bowl-burrito-builder', title: 'Chipotle Bowl / Burrito Builder', categorySlug: 'fitness-nutrition', parentSlug: 'chipotle-calorie-calculator', status: 'planned', summary: 'Side-by-side nutrition comparison of Bowl vs Burrito vs Salad formats.' },
  { slug: 'chipotle-protein-macro-filter', title: 'Chipotle Protein & Macro Filter', categorySlug: 'fitness-nutrition', parentSlug: 'chipotle-calorie-calculator', status: 'planned', summary: 'Optimize Chipotle orders for high-protein, low-carb, or keto targets.' },
  { slug: 'chipotle-sodium-diet-filter', title: 'Chipotle Sodium / Diet Filter', categorySlug: 'fitness-nutrition', parentSlug: 'chipotle-calorie-calculator', status: 'planned', summary: 'Identify lower-sodium salsa and topping combinations on the Chipotle menu.' },
  { slug: 'chipotle-sides-chips-calculator', title: 'Chipotle Sides & Chips Calculator', categorySlug: 'fitness-nutrition', parentSlug: 'chipotle-calorie-calculator', status: 'planned', summary: 'Add chips, guacamole, queso, and side tortillas to your meal nutrition.' },
  { slug: 'starbucks-drink-customizer', title: 'Starbucks Drink Customizer', categorySlug: 'fitness-nutrition', parentSlug: 'starbucks-calorie-calculator', status: 'planned', summary: 'Compare hot vs iced espresso and refresher customizations.' },
  { slug: 'starbucks-macro-calculator', title: 'Starbucks Macro Calculator', categorySlug: 'fitness-nutrition', parentSlug: 'starbucks-calorie-calculator', status: 'planned', summary: 'Track sugar, net carbs, and protein across milk and syrup substitutions.' },
  { slug: 'starbucks-caffeine-intake-calculator', title: 'Starbucks Caffeine Intake Calculator', categorySlug: 'fitness-nutrition', parentSlug: 'starbucks-calorie-calculator', status: 'planned', summary: 'Compare caffeine content per ounce across blonde, signature, and cold brew drinks.' },

  // Education & Academics (5)
  { slug: '75-percent-attendance-classes-needed', title: '75% Attendance Classes Needed Calculator', categorySlug: 'education-academics', parentSlug: 'attendance-calculator', status: 'planned', summary: 'Quick-check consecutive lectures required to clear the 75% exam barrier.' },
  { slug: 'safe-bunk-leave-calculator', title: 'Safe Bunk / Leave Calculator', categorySlug: 'education-academics', parentSlug: 'attendance-calculator', status: 'planned', summary: 'Find how many upcoming sessions can be skipped safely without falling short.' },
  { slug: '10-point-cgpa-to-percentage-converter', title: '10-Point CGPA to Percentage Converter', categorySlug: 'education-academics', parentSlug: 'gpa-calculator-vit', status: 'planned', summary: 'Convert 10-point university CGPA to percentage under VIT, CBSE, and Anna formulas.' },
  { slug: 'semester-target-gpa-predictor', title: 'Semester Target GPA Predictor', categorySlug: 'education-academics', parentSlug: 'gpa-calculator-vit', status: 'planned', summary: 'Calculate the semester GPA needed to reach your target cumulative CGPA.' },
  { slug: 'cumulative-cgpa-calculator', title: 'Cumulative CGPA Calculator', categorySlug: 'education-academics', parentSlug: 'gpa-calculator-vit', status: 'planned', summary: 'Combine multi-semester credit totals and GPAs into one transcript CGPA.' },
];

export const CORE_TOOL_MAP: Record<string, CoreToolDefinition> = CORE_TOOLS.reduce(
  (acc, tool) => {
    acc[tool.slug] = tool;
    return acc;
  },
  {} as Record<string, CoreToolDefinition>
);

export function getCoreToolsByCategory(categorySlug: CategorySlug): CoreToolDefinition[] {
  return CORE_TOOLS.filter((t) => t.categorySlug === categorySlug);
}

export function getPlannedToolsByCategory(categorySlug: CategorySlug): PlannedSubToolDefinition[] {
  return PLANNED_SUB_TOOLS.filter((t) => t.categorySlug === categorySlug);
}

export function getPlannedToolsByParent(parentSlug: string): PlannedSubToolDefinition[] {
  return PLANNED_SUB_TOOLS.filter((t) => t.parentSlug === parentSlug);
}
