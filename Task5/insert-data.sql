INSERT INTO users (name, email)
VALUES
('John', 'john@gmail.com'),
('Mary', 'mary@gmail.com');

INSERT INTO accounts (user_id, balance)
VALUES
(1, 5000),
(2, 3000);

INSERT INTO transactions (account_id, transaction_type, amount)
VALUES
(1, 'DEPOSIT', 2000),
(1, 'WITHDRAW', 500),
(2, 'DEPOSIT', 1000);