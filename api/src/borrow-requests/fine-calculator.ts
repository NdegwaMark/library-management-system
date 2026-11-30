export interface FineResult {
  isLate: boolean;
  daysLate: number;
  fineAmount: number;
}

export function calculateFine(
  dueDate: Date,
  returnDate: Date,
  ratePerDay: number = 10.0
): FineResult {
  if (returnDate <= dueDate) {
    return { isLate: false, daysLate: 0, fineAmount: 0 };
  }
  const diffMs = returnDate.getTime() - dueDate.getTime();
  const daysLate = Math.ceil(diffMs / (1000 * 60 * 60 * 24));
  const fineAmount = daysLate * ratePerDay;
  return { isLate: true, daysLate, fineAmount };
}