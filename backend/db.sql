CREATE DATABASE IF NOT EXISTS car_garage;

USE car_garage;

CREATE TABLE
  IF NOT EXISTS cars (
    id INT AUTO_INCREMENT PRIMARY KEY,
    model VARCHAR(255) NOT NULL,
    manufacturer VARCHAR(255) NOT NULL,
    year INT NOT NULL,
    price_in_cents INT NOT NULL,
    status ENUM ('selling', 'sold') NOT NULL DEFAULT 'selling',
    description TEXT,
    image_url VARCHAR(500)
  );