<?php
header("Access-Control-Allow-Origin: http://localhost:3000");
header("Access-Control-Allow-Headers: Content-Type");
header("Access-Control-Allow-Methods: GET");

$host = "localhost";
$user = "root";
$password = "";
$dbname = "anime_tracker";

$conn = new mysqli($host, $user, $password, $dbname);

$club_id = $_GET['club_id'];

$sql = "SELECT cp.id, cp.message, cp.timestamp, u.username 
        FROM club_posts cp 
        JOIN users u ON cp.user_id = u.id 
        WHERE cp.club_id = '$club_id' 
        ORDER BY cp.timestamp DESC";

$result = $conn->query($sql);

$posts = [];

while ($row = $result->fetch_assoc()) {
    $posts[] = $row;
}

echo json_encode($posts);
?>
