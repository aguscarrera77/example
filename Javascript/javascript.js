const formulario = document.getElementById("form");

    formulario.addEventListener("submit", function (evento) {
      evento.preventDefault();
      const name = document.getElementById("name").value;
      const error = document.getElementById("error-name");

      if (name.trim() === "") {
        error.innerText = "Falta el nombre";
      } else {
        error.innerText = "";
      }
    });