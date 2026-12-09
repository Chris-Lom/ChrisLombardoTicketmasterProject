$(document).ready(function () {
    // Change the theme when the switch is toggled
    $("#dark-mode-switch").change(function () {
        if ($("#dark-mode-switch").prop("checked")) {
            $("html").attr("data-bs-theme", "dark");
        } else {
            $("html").attr("data-bs-theme", "light");
        }
    });
});