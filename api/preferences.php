<?php
header("Access-Control-Allow-Origin: http://localhost:3001");
header("Access-Control-Allow-Headers: *");
header("Access-Control-Allow-Methods: GET, POST, OPTIONS");

header("Content-Type: application/json");
$data = json_decode(file_get_contents("php://input"), true);

$email = $data["email"] ?? "";
$genres = implode(",", $data["genres"] ?? []);
$styles = implode(",", $data["styles"] ?? []);
$series = implode(",", $data["series"] ?? []);
$time = $data["time"] ?? "";
$rating = $data["rating"] ?? "";
$language = $data["language"] ?? "";

$conn = new mysqli("localhost", "root", "", "anime_tracker");
if ($conn->connect_error) {
    echo json_encode(["success" => false, "error" => "DB Connection Failed"]);
    exit();
}

$stmt = $conn->prepare("UPDATE users SET genres = ?, styles = ?, series = ?, time_pref = ?, rating_pref = ?, language_pref = ? WHERE email = ?");
$stmt->bind_param("sssssss", $genres, $styles, $series, $time, $rating, $language, $email);
$success = $stmt->execute();

echo json_encode(["success" => $success]);
?>
