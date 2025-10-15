<?php
header('Content-Type: application/json; charset=utf-8');
header('Access-Control-Allow-Origin: *');
header('Access-Control-Allow-Methods: POST');
header('Access-Control-Allow-Headers: Content-Type');

// Проверяем метод запроса
if ($_SERVER['REQUEST_METHOD'] !== 'POST') {
    http_response_code(405);
    echo json_encode(['success' => false, 'message' => 'Метод не разрешен']);
    exit;
}

// Получаем данные из JSON
$input = file_get_contents('php://input');
$data = json_decode($input, true);

// Проверяем, что данные получены
if (empty($data)) {
    http_response_code(400);
    echo json_encode(['success' => false, 'message' => 'Нет данных для обработки']);
    exit;
}

// Валидация обязательных полей
$required_fields = ['name', 'email', 'phone', 'consent'];
foreach ($required_fields as $field) {
    if (!isset($data[$field]) || empty($data[$field])) {
        http_response_code(400);
        echo json_encode(['success' => false, 'message' => "Поле {$field} обязательно для заполнения"]);
        exit;
    }
}

// Дополнительная валидация email
if (!filter_var($data['email'], FILTER_VALIDATE_EMAIL)) {
    http_response_code(400);
    echo json_encode(['success' => false, 'message' => 'Некорректный email']);
    exit;
}

// Дополнительная валидация согласия
if ($data['consent'] !== true) {
    http_response_code(400);
    echo json_encode(['success' => false, 'message' => 'Необходимо согласие на обработку данных']);
    exit;
}

// Данные для отправки
$to = 'gorshunov65@inbox.ru';
$subject = 'Новый заказ с сайта';
$name = htmlspecialchars($data['name'], ENT_QUOTES, 'UTF-8');
$email = htmlspecialchars($data['email'], ENT_QUOTES, 'UTF-8');
$phone = htmlspecialchars($data['phone'], ENT_QUOTES, 'UTF-8');
$timestamp = isset($data['timestamp']) ? $data['timestamp'] : date('Y-m-d H:i:s');

// Формируем тело письма
$message = "
Новый заказ на обратный звонок!

Имя: {$name}
Email: {$email}
Телефон: {$phone}
Дата и время: {$timestamp}

Согласие на обработку данных: Да

--
Письмо отправлено автоматически с сайта
";

// Заголовки письма
$headers = "From: {$email}\r\n";
$headers .= "Reply-To: {$email}\r\n";
$headers .= "Content-Type: text/plain; charset=utf-8\r\n";
$headers .= "X-Mailer: PHP/" . phpversion();

// Пытаемся отправить письмо
if (mail($to, $subject, $message, $headers)) {
    // Успешная отправка
    echo json_encode([
        'success' => true, 
        'message' => 'Спасибо за заказ, я вам перезвоню.'
    ]);
} else {
    // Ошибка отправки
    http_response_code(500);
    echo json_encode([
        'success' => false, 
        'message' => 'Ошибка при отправке письма. Попробуйте позже.'
    ]);
}
?>