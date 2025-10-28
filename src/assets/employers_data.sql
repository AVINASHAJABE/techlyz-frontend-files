show DATABASES;
create database job_portal;
USE job_portal;

CREATE TABLE employers (
    id INT AUTO_INCREMENT PRIMARY KEY,
    companyName VARCHAR(255) NOT NULL,
    companyUrl VARCHAR(255),
    contactPerson VARCHAR(255) NOT NULL,
    emailId VARCHAR(255) NOT NULL,
    altEmailId VARCHAR(255),
    contactNo VARCHAR(20) NOT NULL,
    altContactNo VARCHAR(20),
    country VARCHAR(100) NOT NULL,
    state VARCHAR(100) NOT NULL,
    district VARCHAR(100) NOT NULL,
    city VARCHAR(100) NOT NULL,
    companyDetails TEXT NOT NULL,
    employees INT NOT NULL,
    created_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP
);

SELECT * FROM employers;


