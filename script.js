$(document).ready(function() {

    //загрузка всей таблицы при открытии страницы
    loadData('');

    //обновление таблицы каждый раз при вводе текста
    $("#search").on("input", function() {
        const searchText = $(this).val();
        loadData(searchText);
    });

    //функция для загрузки данных с сервера
    function loadData(searchText) {
        $.ajax({
            url: 'data.php',
            method: 'GET',
            data: {search: searchText},
            dataType: 'json',
            success: function (data) {
                renderTable(data);
            }
        })
    }

    //функция для заполнения таблицы данными, которые передаются в аргумент
    function renderTable(data) {

        //очистка всех строк таблицы
        const tableData = $("#data-table");
        tableData.empty();

        //если в аргумент попал пустой массив выводится сообщение и завершается работа функции
        if (data.length === 0) {
            tableData.append('<tr><td colspan="5">Нет данных</td></tr>')
            return;
        }

        //для каждой записи данных создаётся строка таблицы
        data.forEach(element => {
            const row = `
                <tr>
                    <td>${element.id}</td>
                    <td>${element.name}</td>
                    <td>${element.phone}</td>
                    <td>${element.email}</td>
                    <td>${element.comment}</td>
                </tr>
            `;
            tableData.append(row);
        });
    };
});