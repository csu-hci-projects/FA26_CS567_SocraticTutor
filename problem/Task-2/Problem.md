# Task 2

## Problem: Delivery Fee

A food delivery service calculates its fee based on the order total and delivery distance.

Implement this Java method:
`double calculateDeliveryFee(int orderTotal, int distance)`

Assume `orderTotal` is a non-negative whole-dollar amount and `distance` is a positive whole number of miles. Return the delivery fee in dollars. In the event that an order does not qualify for delivery, return a negative value.

Use these rules:
* If the order total is $50 or more, the first 5 miles are free. Charge 1% of the order total for each mile beyond 5. Deliveries can be made up to 15 miles away.
* If the order total is between $25 to $49, charge a 10% service fee, plus 1% per mile for the first 5 miles and 2% per mile beyond 5. Deliveries can be made up to 10 miles away.
* If the order total is between $10 to $24, then charge a 25% service fee and an additional 3% per mile. Deliveries can be made up to 5 miles away.
* Orders less than $10 cannot be delievered.

## Example
  
`calculateDeliveryFee(32, 7) => 6.08`

The service fee is 3.2 + 1.6 + 1.28 = $6.08.

`calculateDeliveryFee(12, 7) => -1.00`

This order is not eligible for delivery. To become eligibe, the order must have $13 more total or 2 miles less distance.
