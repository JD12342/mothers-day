$(document).ready(function () {
  var envelope = $("#envelope");
  var letter = $(".letter");
  var btn_open = $("#open");
  var btn_reset = $("#reset");
  var btn_closeX = $("#closeX");

  btn_open.click(function () {
    open();
  });
  btn_reset.click(function () {
    closeEnvelope();
  });
  btn_closeX.click(function () {
    closeFullscreen();
  });
  letter.click(function () {
    if (envelope.hasClass("open") && !document.body.classList.contains("letter-fullscreen")) {
      openFullscreen();
    }
  });

  function open() {
    envelope.addClass("open").removeClass("close");
    document.body.classList.remove("garden-paused");
    document.body.classList.add("garden-live");
    document.body.classList.remove("letter-fullscreen");
    restartFlowerAnimation();
    document.body.classList.add("not-loaded");
    setTimeout(function () {
      document.body.classList.remove("not-loaded");
    }, 1000);
  }

  function openFullscreen() {
    document.body.classList.add("letter-fullscreen");
    document.body.classList.add("not-loaded");
    setTimeout(function () {
      document.body.classList.remove("not-loaded");
    }, 300);
  }

  function closeFullscreen() {
    document.body.classList.remove("letter-fullscreen");
  }

  function closeEnvelope() {
    closeFullscreen();
    envelope.addClass("close").removeClass("open");
    document.body.classList.add("garden-paused");
    document.body.classList.remove("garden-live", "letter-fullscreen");
    document.body.classList.add("not-loaded");
    setTimeout(function () {
      document.body.classList.remove("not-loaded");
    }, 400);
  }

  function restartFlowerAnimation() {
    var flowers = document.querySelector(".flowers");
    if (!flowers) return;
    flowers.classList.add("replay");
    void flowers.offsetWidth;
    flowers.classList.remove("replay");
  }
});
