<?php
// Enable CORS
header("Access-Control-Allow-Origin: *");
header("Content-Type: application/json");
header("Access-Control-Allow-Methods: POST");

// Database credentials
$host = "localhost"; // Change if necessary
$username = "root";  // Default XAMPP user
$password = "";      // Default XAMPP has no password
$database = "job_portal";

// Connect to MySQL
$conn = new mysqli($host, $username, $password, $database);

// Check connection
if ($conn->connect_error) {
    die(json_encode(["status" => "error", "message" => "Database connection failed: " . $conn->connect_error]));
}

// Get POST data
$data = $_POST;

// Check required fields
if (!isset($data['companyName'], $data['companyUrl'], $data['contactPerson'], $data['emailId'], 
          $data['contactNo'], $data['country'], $data['state'], $data['district'], $data['city'], 
          $data['companyDetails'], $data['employees'])) {
    echo json_encode(["status" => "error", "message" => "Missing required fields!"]);
    exit;
}

// Prepare SQL statement
$stmt = $conn->prepare("INSERT INTO employers (companyName, companyUrl, contactPerson, emailId, altEmailId, contactNo, altContactNo, country, state, district, city, companyDetails, employees) VALUES (?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?)");

// Bind parameters
$stmt->bind_param("ssssssssssssi", 
    $data['companyName'], $data['companyUrl'], $data['contactPerson'], $data['emailId'], 
    $data['altEmailId'], $data['contactNo'], $data['altContactNo'], $data['country'], 
    $data['state'], $data['district'], $data['city'], $data['companyDetails'], $data['employees']
);

// Execute query
if ($stmt->execute()) {
    echo json_encode(["status" => "success", "message" => "Employer Registered Successfully boysss!"]);
} else {
    echo json_encode(["status" => "error", "message" => "Database error: " . $stmt->error]);
}

// Close connections
$stmt->close();
$conn->close();
?>
