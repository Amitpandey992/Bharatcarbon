// ===========  form errors =============
export const ValidationRules = {
  email: [
    {required: true, message: 'Please enter email address'},
    {
      pattern: /^[a-zA-Z0-9._%+-]+@[a-zA-Z0-9.-]+\.[a-zA-Z]{2,}$/,
      message: 'Please enter a valid email address'
    }
  ],

  mobileNumber: [
    {required: true, message: 'Please enter mobile number'},
    {
      pattern: /^[6-9]\d{9}$/,
      message: 'Please enter a valid 10-digit mobile number starting with 6-9'
    }
  ],

  firstName: [
    {required: true, message: 'Please enter first name'},
    {min: 2, message: 'First name must be at least 2 characters'},
    {max: 50, message: 'First name cannot exceed 50 characters'},
    {
      pattern: /^[a-zA-Z\s]+$/,
      message: 'First name can only contain letters and spaces'
    }
  ],

  lastName: [
    {required: true, message: 'Please enter last name'},
    {min: 2, message: 'Last name must be at least 2 characters'},
    {max: 50, message: 'Last name cannot exceed 50 characters'},
    {
      pattern: /^[a-zA-Z\s]+$/,
      message: 'Last name can only contain letters and spaces'
    }
  ],
  // Rule for required field
  required: (label: string): object => ({
    required: true,
    message: `${label} is Mandatory`
  }),

  // Rule for required field Image
  requiredImage: (): object => ({
    required: true,
    message: 'Please upload an image!'
  }),

  requiredSelect: (label: string): object => ({
    required: true,
    message: `Please Select a ${label}`
  }),

  // Rule for type-based validation
  type: (label: string, type: string): object => ({
    type,
    message: `Please enter a valid ${label}`
  }),

  // Rule for pattern validation
  pattern: (label: string, regex: RegExp): object => ({
    pattern: regex,
    message: `Please enter a valid ${label} format`
  }),

  // Rule for exact length
  length: (label: string, len: number): object => ({
    len,
    message: `${label} must be exactly ${len} characters long`
  }),

  // Rule for minimum value/length
  min: (label: string, min: number): object => ({
    min,
    message: `${label} must be at least ${min}`
  }),

  // Rule for maximum value/length
  max: (label: string, max: number): object => ({
    max,
    message: `${label} must not exceed ${max}`
  }),

  // Rule for a range of values
  range: (label: string, min: number, max: number): object => ({
    type: 'number',
    min,
    max,
    message: `${label} must be between ${min} and ${max}`
  }),

  // Rule for enumerated values
  enum: (label: string, values: string[]): object => ({
    type: 'enum',
    enum: values,
    message: `${label} must be one of ${values.join(', ')}`
  }),

  // Custom validation rule
  customValidator: (
    label: string,
    validationFn: (value: any) => boolean,
    errorMessage: string
  ): object => ({
    validator: async (_: any, value: any) => {
      validationFn(value)
        ? await Promise.resolve()
        : await Promise.reject(new Error(errorMessage || `Invalid ${label}`));
    }
  }),

  // Rule for non-decimal positive numbers
  nonDecimalNonNegative: (label: string): object => ({
    pattern: /^[1-9][0-9]*$/,
    message: `${label} must be a non-decimal positive number`
  }),

  // Rule for positive numbers with decimals
  positiveDecimal: (label: string): object => ({
    pattern: /^(?!0\d)\d+(\.\d+)?$/,
    message: `${label} must be a positive number and can include decimals`
  }),

  // Rule for percentages between 0.01 and 100
  percentage: (): object => ({
    pattern: /^(100(\.0{1,2})?|[0-9]{1,2}(\.[0-9]{1,2})?)$/,
    message: 'Percentage should be between 0.01 and 100.00'
  }),

  // Rule for two-digit positive numbers
  twoDigitPositive: (label: string): object => ({
    pattern: /^\d+(\.\d{1,2})?$/,
    message: `${label} must be more than 0 and up to two decimal places`
  }),

  // Rule for specific length number
  validDigitField: (label: string, limit: number): object => ({
    pattern: new RegExp(`^\\d{${limit}}$`),
    message: `Please enter a valid ${limit}-digit ${label} number`
  }),

  // Rule for limiting character length
  notMoreThan: (label: string, limit: number): object => ({
    max: limit,
    message: `${label} should not be more than ${limit} characters`
  }),

  // Rule for minimum character length
  notLessThan: (label: string, limit: number): object => ({
    min: limit,
    message: `${label} should be at least ${limit} ${
      limit === 1 ? 'character' : 'characters'
    }`
  }),

  // Rule for no special characters
  noSpecialChar: (label: string): object => ({
    pattern: /^[a-zA-Z0-9 ]*$/,
    message: `${label} should not contain special characters or numbers`
  }),

  // Rule for specific special characters allowed
  allowedSpecialChar: (label: string): object => ({
    pattern: /^[a-zA-Z0-9 &'",().-]*$/,
    message: `${label} should not contain invalid special characters`
  })
};
