<?php
header("Access-Control-Allow-Origin: http://localhost:3001");
header("Access-Control-Allow-Headers: *");
header("Access-Control-Allow-Methods: GET, POST, OPTIONS");


header("Content-Type: application/json");
$data = json_decode(file_get_contents("php://input"), true);

$email = $data["email"] ?? "";
$username = $data["username"] ?? "";
$description = $data["description"] ?? "";

$conn = new mysqli("localhost", "root", "", "anime_tracker");
if ($conn->connect_error) {
    echo json_encode(["success" => false, "error" => "DB Connection Failed"]);
    exit();
}

$stmt = $conn->prepare("UPDATE users SET username = ?, description = ? WHERE email = ?");
$stmt->bind_param("sss", $username, $description, $email);
$success = $stmt->execute();

echo json_encode(["success" => $success]);
?>
