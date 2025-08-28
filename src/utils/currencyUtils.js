// Indian Currency Utility Functions

// Convert USD to INR (approximate conversion rate)
export const convertUSDToINR = (usdAmount) => {
  const exchangeRate = 83.5; // Approximate USD to INR rate
  return Math.round(usdAmount * exchangeRate);
};

// Format Indian currency
export const formatIndianCurrency = (amount) => {
  return new Intl.NumberFormat('en-IN', {
    style: 'currency',
    currency: 'INR',
    minimumFractionDigits: 0,
    maximumFractionDigits: 0
  }).format(amount);
};

// Format Indian currency with symbol only
export const formatIndianCurrencySymbol = (amount) => {
  return `₹${amount.toLocaleString('en-IN')}`;
};

// Convert and format USD to INR
export const convertAndFormatToINR = (usdAmount) => {
  const inrAmount = convertUSDToINR(usdAmount);
  return formatIndianCurrency(inrAmount);
};

// Convert and format USD to INR with symbol only
export const convertAndFormatToINRSymbol = (usdAmount) => {
  const inrAmount = convertUSDToINR(usdAmount);
  return formatIndianCurrencySymbol(inrAmount);
};

// Indian names for instructors and staff
export const indianNames = {
  instructors: [
    'Arjun Singh',
    'Priya Patel',
    'Rajesh Kumar',
    'Meera Sharma',
    'Vikram Malhotra',
    'Anjali Desai',
    'Rahul Verma',
    'Kavya Reddy',
    'Amit Gupta',
    'Sneha Iyer',
    'Deepak Joshi',
    'Zara Khan',
    'Rohan Mehta',
    'Ishita Agarwal',
    'Aditya Singh'
  ],
  staff: [
    'Neha Kapoor',
    'Siddharth Rao',
    'Tanvi Shah',
    'Karan Chopra',
    'Divya Nair',
    'Vivek Menon',
    'Ananya Das',
    'Rishabh Saxena',
    'Pooja Bhat',
    'Arnav Tiwari'
  ]
};

// Get random Indian name
export const getRandomIndianName = (type = 'instructors') => {
  const names = indianNames[type] || indianNames.instructors;
  return names[Math.floor(Math.random() * names.length)];
};

