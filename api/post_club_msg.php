<?php
header("Access-Control-Allow-Origin: http://localhost:3000"); 
header("Access-Control-Allow-Headers: Content-Type"); 
header("Access-Control-Allow-Methods: GET, POST, OPTIONS"); 

$db = new mysqli('localhost', 'root', '', 'anime_tracker');
$data = json_decode(file_get_contents("php://input"), true);
$club = $data['club_id'];
$user = $data['user_id'];
$message = $db->real_escape_string($data['message']);
$db->query("INSERT INTO club_messages (club_id, user_id, message) VALUES ('$club', '$user', '$message')");
echo json_encode(["status" => "posted"]);
?>
