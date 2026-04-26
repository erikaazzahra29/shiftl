CREATE DATABASE IF NOT EXISTS `shiftl`;
USE `shiftl`;

-- Clear existing tables
DROP TABLE IF EXISTS `short_urls`;
DROP TABLE IF EXISTS `deleted_users_log`;
DROP TABLE IF EXISTS `users`;

-- Users Table
CREATE TABLE `users` (
  `id` BIGINT UNSIGNED AUTO_INCREMENT PRIMARY KEY,
  `name` VARCHAR(255) NOT NULL,
  `email` VARCHAR(255) NOT NULL UNIQUE,
  `email_verified_at` TIMESTAMP NULL,
  `password` VARCHAR(255) NOT NULL,
  `remember_token` VARCHAR(100) NULL,
  `current_team_id` BIGINT UNSIGNED NULL,
  `created_at` TIMESTAMP NULL,
  `updated_at` TIMESTAMP NULL
) ENGINE=InnoDB DEFAULT CHARSET=utf8mb4 COLLATE=utf8mb4_unicode_ci;

-- Deleted Users Log Table
CREATE TABLE `deleted_users_log` (
  `id` BIGINT UNSIGNED AUTO_INCREMENT PRIMARY KEY,
  `email` VARCHAR(255) NOT NULL,
  `created_at` TIMESTAMP NULL,
  INDEX `deleted_users_log_email_index` (`email`)
) ENGINE=InnoDB DEFAULT CHARSET=utf8mb4 COLLATE=utf8mb4_unicode_ci;

-- Short URLs Table
CREATE TABLE `short_urls` (
  `id` BIGINT UNSIGNED AUTO_INCREMENT PRIMARY KEY,
  `user_id` BIGINT UNSIGNED NULL,
  `original_url` TEXT NOT NULL,
  `short_code` VARCHAR(60) NOT NULL UNIQUE,
  `clicks` INT UNSIGNED DEFAULT 0,
  `expires_at` TIMESTAMP NULL,
  `created_at` TIMESTAMP NULL,
  `updated_at` TIMESTAMP NULL,
  CONSTRAINT `short_urls_user_id_foreign` FOREIGN KEY (`user_id`) REFERENCES `users` (`id`) ON DELETE CASCADE
) ENGINE=InnoDB DEFAULT CHARSET=utf8mb4 COLLATE=utf8mb4_unicode_ci;

-- Dummy Data for Users
-- All passwords are 'password123' (Bcrypt hashed)
INSERT INTO `users` (`id`, `name`, `email`, `password`, `created_at`, `updated_at`) VALUES
(1, 'Budi Santoso', 'budi.santoso@gmail.com', '$2y$12$A5tkWPCt839uZLrvOFKP6ektkQBSm.qNgmQaHFCXcWxxzEIl2IcoC', NOW(), NOW()),
(2, 'Siti Aminah', 'siti.aminah@gmail.com', '$2y$12$A5tkWPCt839uZLrvOFKP6ektkQBSm.qNgmQaHFCXcWxxzEIl2IcoC', NOW(), NOW()),
(3, 'Agus Setiawan', 'agus.setiawan@gmail.com', '$2y$12$A5tkWPCt839uZLrvOFKP6ektkQBSm.qNgmQaHFCXcWxxzEIl2IcoC', NOW(), NOW());

-- Dummy Data for Short URLs (User 1: Budi)
INSERT INTO `short_urls` (`user_id`, `original_url`, `short_code`, `clicks`, `expires_at`, `created_at`, `updated_at`) VALUES
(1, 'https://github.com/laravel/laravel', 'laravel', 15, NULL, NOW(), NOW()),
(1, 'https://react.dev', 'reactjs', 8, NULL, NOW(), NOW()),
(1, 'https://tailwindcss.com', 'twcss', 23, NULL, NOW(), NOW()),
(1, 'https://inertiajs.com', 'inertia', 5, NULL, NOW(), NOW()),
(1, 'https://pestphp.com', 'pestphp', 12, NULL, NOW(), NOW());

-- Dummy Data for Short URLs (User 2: Siti)
INSERT INTO `short_urls` (`user_id`, `original_url`, `short_code`, `clicks`, `expires_at`, `created_at`, `updated_at`) VALUES
(2, 'https://google.com', 'google', 150, NULL, NOW(), NOW()),
(2, 'https://youtube.com', 'ytube', 89, NULL, NOW(), NOW()),
(2, 'https://facebook.com', 'fbcore', 45, NULL, NOW(), NOW()),
(2, 'https://instagram.com', 'iggram', 67, NULL, NOW(), NOW()),
(2, 'https://twitter.com', 'twitt', 34, NULL, NOW(), NOW());

-- Dummy Data for Short URLs (User 3: Agus)
INSERT INTO `short_urls` (`user_id`, `original_url`, `short_code`, `clicks`, `expires_at`, `created_at`, `updated_at`) VALUES
(3, 'https://stackoverflow.com', 'stflow', 12, NULL, NOW(), NOW()),
(3, 'https://medium.com', 'medium', 7, NULL, NOW(), NOW()),
(3, 'https://dev.to', 'devto', 19, NULL, NOW(), NOW()),
(3, 'https://linkedin.com', 'lnkin', 31, NULL, NOW(), NOW()),
(3, 'https://reddit.com', 'reddit', 56, NULL, NOW(), NOW());

-- Dummy Data for Short URLs (Guests - User ID NULL)
INSERT INTO `short_urls` (`user_id`, `original_url`, `short_code`, `clicks`, `expires_at`, `created_at`, `updated_at`) VALUES
(NULL, 'https://wikipedia.org', 'wiki123', 5, DATE_ADD(NOW(), INTERVAL 30 DAY), NOW(), NOW()),
(NULL, 'https://amazon.com', 'amzn456', 2, DATE_ADD(NOW(), INTERVAL 30 DAY), NOW(), NOW()),
(NULL, 'https://netflix.com', 'ntflx78', 11, DATE_ADD(NOW(), INTERVAL 30 DAY), NOW(), NOW()),
(NULL, 'https://spotify.com', 'sptfy90', 4, DATE_ADD(NOW(), INTERVAL 30 DAY), NOW(), NOW()),
(NULL, 'https://apple.com', 'apple11', 1, DATE_ADD(NOW(), INTERVAL 30 DAY), NOW(), NOW()),
(NULL, 'https://microsoft.com', 'msft22', 9, DATE_ADD(NOW(), INTERVAL 30 DAY), NOW(), NOW()),
(NULL, 'https://adobe.com', 'adbe33', 3, DATE_ADD(NOW(), INTERVAL 30 DAY), NOW(), NOW()),
(NULL, 'https://zoom.us', 'zoom44', 15, DATE_ADD(NOW(), INTERVAL 30 DAY), NOW(), NOW()),
(NULL, 'https://slack.com', 'slck55', 7, DATE_ADD(NOW(), INTERVAL 30 DAY), NOW(), NOW()),
(NULL, 'https://discord.com', 'dscd66', 22, DATE_ADD(NOW(), INTERVAL 30 DAY), NOW(), NOW());
