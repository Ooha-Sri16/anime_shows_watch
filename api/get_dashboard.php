<?php
header("Access-Control-Allow-Origin: http://localhost:3001");
header("Access-Control-Allow-Headers: *");
header("Access-Control-Allow-Methods: GET, POST, OPTIONS");


header("Content-Type: application/json");
$data = json_decode(file_get_contents("php://input"), true);

$email = $data["email"] ?? "";

$conn = new mysqli("localhost", "root", "", "anime_tracker");
if ($conn->connect_error) {
    echo json_encode(["success" => false, "error" => "DB Connection Failed"]);
    exit();
}

$stmt = $conn->prepare("SELECT genres, styles, series, time_pref, rating_pref, language_pref FROM users WHERE email = ?");
$stmt->bind_param("s", $email);
$stmt->execute();
$result = $stmt->get_result();

if ($result->num_rows > 0) {
    $preferences = $result->fetch_assoc();

    $response = [
        "success" => true,
        "recommendations" => [
            "show1" => ["title" => "Naruto", "genre" => "Action", "rating" => "8/10"],
            "show2" => ["title" => "Attack on Titan", "genre" => "Action", "rating" => "9/10"],
        ],
        "continueWatching" => [
            "show1" => ["title" => "One Piece", "episode" => "20", "progress" => "50%"],
            "show2" => ["title" => "Demon Slayer", "episode" => "10", "progress" => "40%"],
        ]
    ];
    echo json_encode($response);
} else {
    echo json_encode(["success" => false, "error" => "User preferences not found"]);
}
?>
