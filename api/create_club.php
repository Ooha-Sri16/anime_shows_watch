<?php
header("Access-Control-Allow-Origin: http://localhost:3000"); 
header("Access-Control-Allow-Headers: Content-Type"); 
header("Access-Control-Allow-Methods: GET, POST, OPTIONS"); 

include 'db_connect.php';

$name = $_POST['name'];
$description = $_POST['description'];
$created_by = $_POST['user_id'];

$sql = "INSERT INTO clubs (name, description, created_by) VALUES (?, ?, ?)";
$stmt = $conn->prepare($sql);
$stmt->bind_param("ssi", $name, $description, $created_by);
$stmt->execute();

echo json_encode(["status" => "success", "club_id" => $stmt->insert_id]);
?>
