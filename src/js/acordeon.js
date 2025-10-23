window.addEventListener("load", function () {
  const acordeonTriggers = document.querySelectorAll(".acordeon .trigger");

  acordeonTriggers.forEach((trigger) => {
    trigger.addEventListener("click", (e) => {
      const acordeon = trigger.parentElement;
      const isOpen = acordeon.classList.contains("open");
      
      isOpen
        ? acordeon.classList.remove("open")
        : acordeon.classList.add("open");
    });
  });
});
