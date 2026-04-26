# Shiftl URL Shortener

Shiftl is a simple URL shortener application built with Laravel, Inertia (React), and MySQL. This application allows users to shorten long links into easy-to-share short links.

## Key Features

- URL shortening for guests (valid for 30 days).
- User accounts to manage links permanently.
- Custom short code customization for registered users.
- Simple click statistics.
- Account re-registration limit (maximum 3 times per email).

## System Requirements

- PHP 8.4
- MySQL 8.0+
- Node.js & NPM

## Installation

1. Clone this repository.
2. Run `composer install` and `npm install`.
3. Copy `.env.example` to `.env` and adjust the database configuration.
4. Run `php artisan key:generate`.
5. Run `php artisan migrate`.
6. Run `npm run dev` for frontend development.
7. Run `php artisan serve` to start the server.

## SQL Dummy Data

The `database.sql` file contains the complete schema and the following dummy data:
- 3 User Accounts (Email: gmail.com, Password: password123).
- 5 URLs per account.
- 10 Guest URLs.

## List of SQL Queries (Final Project)

Below is a list of SQL queries used or relevant to this application, ranging from simple to complex:

### 1. Display all users
```sql
SELECT * FROM users;
```

### 2. Display the 10 latest URLs created by guests
```sql
SELECT original_url, short_code, created_at 
FROM short_urls 
WHERE user_id IS NULL 
ORDER BY created_at DESC 
LIMIT 10;
```

### 3. Calculate the total clicks for a specific user (ID: 1)
```sql
SELECT SUM(clicks) as total_clicks 
FROM short_urls 
WHERE user_id = 1;
```

### 4. Display the most clicked URLs
```sql
SELECT original_url, short_code, clicks 
FROM short_urls 
ORDER BY clicks DESC 
LIMIT 5;
```

### 5. Display user URLs along with the owner's name (JOIN)
```sql
SELECT u.name, s.original_url, s.short_code 
FROM short_urls s 
JOIN users u ON s.user_id = u.id;
```

### 6. Search for URLs based on a part of the original address
```sql
SELECT * FROM short_urls 
WHERE original_url LIKE '%github.com%';
```

### 7. Count the number of URLs created by each user
```sql
SELECT u.name, COUNT(s.id) as total_urls 
FROM users u 
LEFT JOIN short_urls s ON u.id = s.user_id 
GROUP BY u.id, u.name;
```

### 8. Display guest URLs that will expire within the next 7 days
```sql
SELECT original_url, short_code, expires_at 
FROM short_urls 
WHERE user_id IS NULL 
AND expires_at BETWEEN NOW() AND DATE_ADD(NOW(), INTERVAL 7 DAY);
```

### 9. Check how many times an email has been re-registered (based on deletion logs)
```sql
SELECT email, COUNT(*) as registration_count 
FROM deleted_users_log 
WHERE email = 'budi.santoso@gmail.com' 
GROUP BY email;
```

### 10. Display users who have more than 3 URLs (HAVING)
```sql
SELECT u.name, COUNT(s.id) as url_count 
FROM users u 
JOIN short_urls s ON u.id = s.user_id 
GROUP BY u.id, u.name 
HAVING url_count > 3;
```

### 11. Delete all expired guest URLs
```sql
DELETE FROM short_urls 
WHERE user_id IS NULL 
AND expires_at < NOW();
```

### 12. Display the average clicks per URL for each user
```sql
SELECT u.name, AVG(s.clicks) as avg_clicks 
FROM users u 
JOIN short_urls s ON u.id = s.user_id 
GROUP BY u.id, u.name;
```

### 13. Display the most frequently shortened domains (Using SUBSTRING_INDEX)
```sql
SELECT SUBSTRING_INDEX(SUBSTRING_INDEX(original_url, '/', 3), '/', -1) as domain, COUNT(*) as count 
FROM short_urls 
GROUP BY domain 
ORDER BY count DESC;
```

### 14. Display daily URL creation statistics for the last 30 days
```sql
SELECT DATE(created_at) as date, COUNT(*) as total 
FROM short_urls 
WHERE created_at >= DATE_SUB(NOW(), INTERVAL 30 DAY) 
GROUP BY DATE(created_at) 
ORDER BY date DESC;
```

### 15. Complex Query: Display user name, total clicks, and the most popular URL for that user (Subquery)
```sql
SELECT u.name, 
       (SELECT SUM(clicks) FROM short_urls WHERE user_id = u.id) as total_clicks,
       (SELECT short_code FROM short_urls WHERE user_id = u.id ORDER BY clicks DESC LIMIT 1) as best_link
FROM users u;
```