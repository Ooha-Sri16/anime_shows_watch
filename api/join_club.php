<?php
header("Access-Control-Allow-Origin: http://localhost:3000"); 
header("Access-Control-Allow-Headers: Content-Type"); 
header("Access-Control-Allow-Methods: GET, POST, OPTIONS"); 

include 'db_connect.php';

$club_id = $_POST['club_id'];
$user_id = $_POST['user_id'];

$sql = "INSERT INTO club_members (club_id, user_id) VALUES (?, ?)";
$stmt = $conn->prepare($sql);
$stmt->bind_param("ii", $club_id, $user_id);
$stmt->execute();

echo json_encode(["status" => "joined"]);
?>
