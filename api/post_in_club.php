<?php
header("Access-Control-Allow-Origin: http://localhost:3000"); 
header("Access-Control-Allow-Headers: Content-Type"); 
header("Access-Control-Allow-Methods: GET, POST, OPTIONS"); 

include 'db_connect.php';

$club_id = $_POST['club_id'];
$user_id = $_POST['user_id'];
$content = $_POST['content'];

$sql = "INSERT INTO club_posts (club_id, user_id, content) VALUES (?, ?, ?)";
$stmt = $conn->prepare($sql);
$stmt->bind_param("iis", $club_id, $user_id, $content);
$stmt->execute();

echo json_encode(["status" => "posted"]);
?>

