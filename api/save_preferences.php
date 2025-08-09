<?php
header("Access-Control-Allow-Origin: http://localhost:3000");
header("Access-Control-Allow-Headers: Content-Type");
header("Access-Control-Allow-Methods: POST");

$host = "localhost";
$user = "root";
$password = "";
$dbname = "anime_tracker";

$conn = new mysqli($host, $user, $password, $dbname);

$data = json_decode(file_get_contents("php://input"), true);

$user_id = $data['user_id'];
$genres = $data['genres'];
$styles = $data['styles'];
$series = $data['series'];
$time = $data['time'];
$rating = $data['rating'];
$language = $data['language'];

$sql = "INSERT INTO preferences (user_id, genres, styles, series, time, rating, language) 
        VALUES ('$user_id', '$genres', '$styles', '$series', '$time', '$rating', '$language')
        ON DUPLICATE KEY UPDATE 
        genres='$genres', styles='$styles', series='$series', time='$time', rating='$rating', language='$language'";

if ($conn->query($sql)) {
    echo json_encode(["status" => "success"]);
} else {
    echo json_encode(["status" => "error", "message" => $conn->error]);
}
?>
