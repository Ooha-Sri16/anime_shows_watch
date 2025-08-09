<?php
header("Access-Control-Allow-Origin: http://localhost:3000");
header("Access-Control-Allow-Headers: Content-Type"); 
header("Access-Control-Allow-Methods: GET, POST, OPTIONS"); 

$host = "localhost";
$user = "root";
$pass = "";
$db = "anime_tracker";
$apiKey = "89ca2f78"; 

$conn = new mysqli($host, $user, $pass, $db);
if ($conn->connect_error) {
    die("Connection failed: " . $conn->connect_error);
}

$conn->query("
    CREATE TABLE IF NOT EXISTS top10_shows (
        id INT AUTO_INCREMENT PRIMARY KEY,
        title VARCHAR(255),
        poster TEXT,
        imdbID VARCHAR(20)
    )
");

$topAnime = [
    "Attack on Titan",
    "Demon Slayer",
    "Jujutsu Kaisen",
    "One Piece",
    "Death Note",
    "Fullmetal Alchemist Brotherhood",
    "Naruto Shippuden",
    "Tokyo Ghoul",
    "My Hero Academia",
    "Chainsaw Man"
];

foreach ($topAnime as $title) {
    $searchUrl = "http://www.omdbapi.com/?apikey=$apiKey&t=" . urlencode($title);
    $response = file_get_contents($searchUrl);
    $data = json_decode($response, true);

    if ($data["Response"] === "True") {
        $imdbID = $conn->real_escape_string($data["imdbID"]);
        $titleDb = $conn->real_escape_string($data["Title"]);
        $poster = $conn->real_escape_string($data["Poster"]);

        // Insert into database
        $sql = "INSERT INTO top10_shows (title, poster, imdbID)
                VALUES ('$titleDb', '$poster', '$imdbID')";
        $conn->query($sql);

        echo "Inserted: $titleDb\n";
    } else {
        echo "Failed to fetch: $title\n";
    }
}

$conn->close();
?>

