// src/borrow-requests/fine-calculator.ts

/**
 * Calculates the fine for a late book return.
 * 
 * @param dueDate The date the book was supposed to be returned.
 * @param returnDate The date the book was actually returned.
 * @param ratePerDay The amount charged for each day the book is late.
 * @returns The total fine amount. Returns 0 if returned on time or early.
 */
export function calculateFine(
  dueDate: Date,
  returnDate: Date,
  ratePerDay: number
): number {
  // 1. If returned on time or early, there is no fine.
  if (returnDate <= dueDate) {
    return 0;
  }

  // 2. Calculate the difference in milliseconds
  const timeDifference = returnDate.getTime() - dueDate.getTime();

  // 3. Convert milliseconds to days
  // (1000 ms * 60 sec * 60 min * 24 hours)
  const daysLate = Math.ceil(timeDifference / (1000 * 60 * 60 * 24));

  // 4. Calculate and return the total fine
  return daysLate * ratePerDay;
}