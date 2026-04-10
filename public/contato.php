<?php
// public/contato.php
header("Content-Type: application/json");
header("Access-Control-Allow-Origin: *");
header("Access-Control-Allow-Methods: POST, OPTIONS");
header("Access-Control-Allow-Headers: Content-Type");

if ($_SERVER["REQUEST_METHOD"] == "OPTIONS") {
    http_response_code(200);
    exit();
}

if ($_SERVER["REQUEST_METHOD"] !== "POST") {
    http_response_code(405);
    echo json_encode(["error" => "Method not allowed"]);
    exit();
}

$raw_data = file_get_contents("php://input");
$data = json_decode($raw_data, true);

if (!$data) {
    http_response_code(400);
    echo json_encode(["error" => "Invalid JSON payload"]);
    exit();
}

// Sanitization
$nome = filter_var($data['nome'] ?? '', FILTER_SANITIZE_STRING);
$email = filter_var($data['email'] ?? '', FILTER_SANITIZE_EMAIL);
$telefone = filter_var($data['telefone'] ?? '', FILTER_SANITIZE_STRING);
$produtos = filter_var($data['produtos'] ?? '', FILTER_SANITIZE_STRING);
$assunto = filter_var($data['assunto'] ?? '', FILTER_SANITIZE_STRING);
$comentarios = filter_var($data['comentarios'] ?? '', FILTER_SANITIZE_STRING);

// Validation
if (empty($nome) || empty($email) || empty($assunto) || empty($comentarios)) {
    http_response_code(400);
    echo json_encode(["error" => "Missing required fields"]);
    exit();
}

if (!filter_var($email, FILTER_VALIDATE_EMAIL)) {
    http_response_code(400);
    echo json_encode(["error" => "Invalid email format"]);
    exit();
}

// Email setup
$to = "vendas.recom@montelione.com.br";
$subject = "Contato pelo Site: " . $assunto;

$message = "Você recebeu uma nova mensagem pelo site RECOM.\n\n";
$message .= "Nome: " . $nome . "\n";
$message .= "E-mail: " . $email . "\n";
$message .= "Telefone: " . $telefone . "\n";
$message .= "Produto(s): " . $produtos . "\n\n";
$message .= "Comentários:\n" . $comentarios . "\n";

$headers = "From: no-reply@recommetalduro.com.br\r\n";
$headers .= "Reply-To: " . $email . "\r\n";
$headers .= "X-Mailer: PHP/" . phpversion();

// Send email
$mailSent = @mail($to, $subject, $message, $headers);

if ($mailSent) {
    http_response_code(200);
    echo json_encode(["success" => true, "message" => "Mensagem enviada com sucesso!"]);
} else {
    http_response_code(500);
    echo json_encode(["error" => "Falha ao enviar mensagem. Tente novamente mais tarde."]);
}
?>