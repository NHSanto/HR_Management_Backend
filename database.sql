-- HR Management Database Schema
-- MySQL Database

-- Create database
CREATE DATABASE IF NOT EXISTS hr_management;
USE hr_management;

-- Create hr_users table
CREATE TABLE IF NOT EXISTS hr_users (
    id INT AUTO_INCREMENT PRIMARY KEY,
    email VARCHAR(255) NOT NULL UNIQUE,
    password_hash VARCHAR(255) NOT NULL,
    name VARCHAR(255) NOT NULL,
    created_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP,
    updated_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP ON UPDATE CURRENT_TIMESTAMP
);

-- Create employees table
CREATE TABLE IF NOT EXISTS employees (
    id INT AUTO_INCREMENT PRIMARY KEY,
    name VARCHAR(255) NOT NULL,
    age INT NOT NULL,
    designation VARCHAR(255) NOT NULL,
    hiring_date DATE NOT NULL,
    date_of_birth DATE NOT NULL,
    salary DECIMAL(12, 2) NOT NULL,
    photo_path VARCHAR(500) NULL,
    created_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP,
    updated_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP ON UPDATE CURRENT_TIMESTAMP,
    deleted_at TIMESTAMP NULL DEFAULT NULL
);

-- Create attendance table
CREATE TABLE IF NOT EXISTS attendance (
    id INT AUTO_INCREMENT PRIMARY KEY,
    employee_id INT UNSIGNED NOT NULL,
    date DATE NOT NULL,
    check_in_time TIME NOT NULL,
    created_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP,
    updated_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP ON UPDATE CURRENT_TIMESTAMP,
    UNIQUE KEY unique_employee_date (employee_id, date),
    FOREIGN KEY (employee_id) REFERENCES employees(id) ON DELETE CASCADE
);

-- Insert default HR user (password: admin123)
INSERT INTO hr_users (email, password_hash, name) VALUES
('admin@hrm.com', '$2a$10$rQZ5QpK8VqmMhJvLg1xXpOsZIQhP3GxHcQmgTQRf4ZYXV8HvVJ5Pu', 'Admin User'),
('hr@hrm.com', '$2a$10$K5Yx3L8.qR7IUVMgNpX9qOtZaWcVH8TQ4XJkPQfYR9wVsL1mNKoCy', 'HR Manager');

-- Insert sample employees
INSERT INTO employees (name, age, designation, hiring_date, date_of_birth, salary) VALUES
('John Doe', 30, 'Software Engineer', '2023-01-15', '1994-05-20', 75000.00),
('Jane Smith', 28, 'Product Manager', '2023-03-01', '1996-08-12', 85000.00),
('Rahim Ahmed', 35, 'Senior Developer', '2022-06-20', '1989-11-30', 95000.00),
('Sarah Johnson', 26, 'UI/UX Designer', '2024-01-10', '1998-02-14', 65000.00),
('Michael Brown', 32, 'DevOps Engineer', '2023-07-01', '1992-09-05', 80000.00);

-- Insert sample attendance records
INSERT INTO attendance (employee_id, date, check_in_time) VALUES
(1, CURDATE() - INTERVAL 1 DAY, '09:00:00'),
(2, CURDATE() - INTERVAL 1 DAY, '09:30:00'),
(3, CURDATE() - INTERVAL 1 DAY, '10:00:00'),
(4, CURDATE() - INTERVAL 1 DAY, '08:45:00'),
(5, CURDATE() - INTERVAL 1 DAY, '09:50:00'),
(1, CURDATE() - INTERVAL 2 DAY, '09:15:00'),
(2, CURDATE() - INTERVAL 2 DAY, '09:45:00'),
(3, CURDATE() - INTERVAL 2 DAY, '08:30:00'),
(4, CURDATE() - INTERVAL 2 DAY, '09:55:00'),
(5, CURDATE() - INTERVAL 2 DAY, '10:15:00');
