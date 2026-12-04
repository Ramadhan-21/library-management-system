// src/borrow-requests/fine-calculator.spec.ts
import { calculateFine } from './fine-calculator';

describe('Fine Calculator', () => {
  const ratePerDay = 5; // Let's say the fine is $5 per day

  it('should return 0 if the book is returned on time', () => {
    const dueDate = new Date('2024-05-10T12:00:00Z');
    const returnDate = new Date('2024-05-10T10:00:00Z'); // Returned 2 hours early

    const fine = calculateFine(dueDate, returnDate, ratePerDay);
    expect(fine).toBe(0);
  });

  it('should calculate the correct fine for a late return', () => {
    const dueDate = new Date('2024-05-10T12:00:00Z');
    // Returned 3 days later (May 13th at 12:00)
    const returnDate = new Date('2024-05-13T12:00:00Z'); 

    const fine = calculateFine(dueDate, returnDate, ratePerDay);
    
    // 3 days late * $5 per day = $15
    expect(fine).toBe(15); 
  });
});