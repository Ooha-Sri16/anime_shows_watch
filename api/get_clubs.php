<?php
header("Access-Control-Allow-Origin: http://localhost:3000"); 
header("Access-Control-Allow-Headers: Content-Type"); 
header("Access-Control-Allow-Methods: GET, POST, OPTIONS"); 

header('Content-Type: application/json');
$db = new mysqli('localhost', 'root', '', 'anime_tracker');

if ($db->connect_error) {
    echo json_encode(['status' => 'error', 'message' => 'DB connection failed']);
    exit;
}

$sql = "SELECT * FROM clubs ORDER BY created_at DESC";
$result = $db->query($sql);

$clubs = [];
while ($row = $result->fetch_assoc()) {
    $clubs[] = $row;
}

echo json_encode(['status' => 'success', 'data' => $clubs]);
?>
