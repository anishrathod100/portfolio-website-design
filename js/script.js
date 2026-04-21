$(document).ready(function () {
  $("#menu").click(function () {
    $(this).toggleClass("fa-times");
    $("header").toggleClass("show");
  });

  $(window).on("scroll load", function () {
    $(this).removeClass("fa-times");
    $("header").removeClass("show");

    if ($(window).scrollTop() > 0) {
      $(".top").show();
    } else {
      $(".top").hide();
    }
  });

  // ============color==============>

  $("#theme").click(function () {
    $(".colorPalette").toggleClass("active");
  });
});

const palette = document.querySelector(".colorPalette");

document.querySelectorAll(".colorPalette .color").forEach((btn) => {
  btn.onclick = () => {
    const color = btn.style.background;
    palette.classList.remove("active");
    document.querySelector(":root").style.setProperty("--yellow", color);
  };
});
