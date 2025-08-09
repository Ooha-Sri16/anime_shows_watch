<?php
header("Access-Control-Allow-Origin: http://localhost:3000"); 
header("Access-Control-Allow-Headers: Content-Type"); 
header("Access-Control-Allow-Methods: GET, POST, OPTIONS"); 
header('Content-Type: application/json');
$db = new mysqli('localhost', 'root', '', 'anime_tracker');

$uid = $_GET['uid'];

$result = $db->query("
  SELECT s.*
  FROM shows s
  JOIN user_preferences up ON s.genre = up.genre OR s.language = up.language
  WHERE up.uid = '$uid'
  GROUP BY s.id
  LIMIT 10
");

$shows = [];
while ($row = $result->fetch_assoc()) {
  $shows[] = $row;
}

echo json_encode($shows);
?>
