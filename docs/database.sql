CREATE DATABASE pi2026
  CHARACTER SET utf8mb4
  COLLATE utf8mb4_unicode_ci;

CREATE USER 'user'@'localhost'
  IDENTIFIED BY 'pass';
GRANT ALL PRIVILEGES ON pi2026.*
  TO 'pi2026_app'@'localhost';