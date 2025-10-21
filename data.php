<?php

header('Content-Type: application/json; charset=utf-8');

//получение параметр поиска из GET запроса
$search = isset($_GET['search']) ? strtolower(trim($_GET['search'])) : '';

$jsonData = file_get_contents('data.json');
$data = json_decode($jsonData, true);

//фильтрация по запросу, если запроса нет, то возвращает все данные
if ($search !== '') {
    $filtered = array_filter($data, function($item) use ($search) {
        return (strpos(mb_strtolower($item['name']), $search) !== false) ||
        (strpos(mb_strtolower($item['phone']), $search) !== false) ||
        (strpos(mb_strtolower($item['email']), $search) !== false) ||
        (strpos(mb_strtolower($item['comment']), $search) !== false);
    });
} else {
    $filtered = $data;
}

echo json_encode(array_values($filtered), JSON_UNESCAPED_UNICODE);