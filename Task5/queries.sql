SELECT
    users.name,
    accounts.account_id,
    transactions.transaction_type,
    transactions.amount,
    transactions.transaction_date
FROM users
JOIN accounts
    ON users.user_id = accounts.user_id
JOIN transactions
    ON accounts.account_id = transactions.account_id
WHERE users.user_id = 1;


SELECT
    users.name,
    SUM(transactions.amount) AS total_amount
FROM users
JOIN accounts
    ON users.user_id = accounts.user_id
JOIN transactions
    ON accounts.account_id = transactions.account_id
GROUP BY users.user_id, users.name;


BEGIN;

-- Deduct ₹1000 from John's account
UPDATE accounts
SET balance = balance - 1000
WHERE account_id = 1
AND balance >= 1000;

-- Check whether money was deducted
-- (Run this as a separate check if executing statements individually.)

-- Add ₹1000 to Mary's account
UPDATE accounts
SET balance = balance + 1000
WHERE account_id = 2;

-- Record withdrawal
INSERT INTO transactions
(account_id, transaction_type, amount)
VALUES (1, 'WITHDRAW', 1000);

-- Record deposit
INSERT INTO transactions
(account_id, transaction_type, amount)
VALUES (2, 'DEPOSIT', 1000);

COMMIT;



SELECT * FROM accounts;

UPDATE accounts
SET balance = 5000
WHERE account_id = 1;

UPDATE accounts
SET balance = 3000
WHERE account_id = 2;

SELECT * FROM accounts;