<?php
header("Access-Control-Allow-Origin: http://localhost:3000"); 
header("Access-Control-Allow-Headers: Content-Type"); 
header("Access-Control-Allow-Methods: GET, POST, OPTIONS");

header('Content-Type: application/json');
$db = new mysqli('localhost', 'root', '', 'anime_tracker');

if ($_SERVER['REQUEST_METHOD'] === 'POST') {
    $data = json_decode(file_get_contents("php://input"), true);
    $message = $db->real_escape_string($data['message']);
    $username = $db->real_escape_string($data['username']);
    $db->query("INSERT INTO chat_messages (username, message) VALUES ('$username', '$message')");
    echo json_encode(['status' => 'success']);
} else {
    $result = $db->query("SELECT * FROM chat_messages ORDER BY id DESC LIMIT 50");
    $messages = [];
    while ($row = $result->fetch_assoc()) {
        $messages[] = $row;
    }
    echo json_encode(array_reverse($messages));
}
?>
