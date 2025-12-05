$(document).ready(function() {

    const originalItems = ["Mleko", "Chleb", "Masło"];

    // Dodawanie produktu
    $("#addBtn").click(function() {
        const val = $("#newItem").val();
        if(val) {
            $("#shoppingList").append(`<li class="list-group-item">${val}</li>`);
            $("#newItem").val('');
        }
    });

    // Usuń ostatni element
    $("#removeLastBtn").click(function() {
        $("#shoppingList li:last").remove();
    });

    // Dodaj na początku
    $("#prependBtn").click(function() {
        const val = $("#newItem").val();
        if(val) {
            $("#shoppingList").prepend(`<li class="list-group-item">${val}</li>`);
            $("#newItem").val('');
        }
    });

    // Dodaj na końcu
    $("#appendBtn").click(function() {
        const val = $("#newItem").val();
        if(val) {
            $("#shoppingList").append(`<li class="list-group-item">${val}</li>`);
            $("#newItem").val('');
        }
    });

    // Wyczyść listę
    $("#clearBtn").click(function() {
        $("#shoppingList").empty();
    });

    // Przywróć listę
    $("#restoreBtn").click(function() {
        $("#shoppingList").html(originalItems.map(item => `<li class="list-group-item">${item}</li>`).join(''));
    });

    // Kliknięcie w element → edycja z fadeOut / fadeIn
    $(document).on("click", "#shoppingList li", function() {
        const li = $(this);
        const text = li.text();
        li.fadeOut(300, function() {
            const input = $(`<input type="text" class="editInput" value="${text}">`);
            li.html(input).fadeIn(300);
            input.focus();
        });
    });

    // Zapisanie edycji po Enter
    $(document).on("keyup", ".editInput", function(e) {
        if(e.key === "Enter") {
            const val = $(this).val();
            $(this).parent().fadeOut(200, function() {
                $(this).html(val).fadeIn(200);
            });
        }
    });

    // Kliknięcie → podświetlenie
    $(document).on("click", "#shoppingList li", function() {
        $(this).toggleClass("active");
    });

    // Pokoloruj co drugi element
    $("#colorEvenBtn").click(function() {
        $("#shoppingList li:even").css("background-color", "#f0f0f0");
    });

    // Drag & Drop (jQuery UI)
    $("#shoppingList").sortable();
    $("#shoppingList").disableSelection();

    // Sortowanie alfabetyczne
    $("#sortBtn").click(function() {
        const items = $("#shoppingList li").get();
        items.sort((a,b) => $(a).text().localeCompare($(b).text()));
        $("#shoppingList").append(items);
    });

    // Filtruj listę
    $("#filterBtn").click(function() {
        const filter = $("#filterInput").val().toLowerCase();
        $("#shoppingList li").each(function() {
            const text = $(this).text().toLowerCase();
            $(this).toggle(text.includes(filter));
        });
    });

});
