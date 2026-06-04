      const APP_SCRIPT_URL = "https://script.google.com/macros/s/AKfycbzpdYDIpfPYMT3L92r82nB7I5PNOtQEtttVrDXPgb08WD089i2ZQTpyfwDALfbufN8-/exec";

      document
        .getElementById("cafeteriaForm")
        .addEventListener("submit", function (e) {
          e.preventDefault();

          const statusDiv = document.getElementById("status");
          const btnEnviar = document.getElementById("btnEnviar");

          statusDiv.className = "status-message status-loading";
          statusDiv.innerText = "Enviando...";
          btnEnviar.disabled = true;

          const fileInput = document.getElementById("foto");
          const file = fileInput.files[0];

          if (file) {
            const reader = new FileReader();
            reader.onload = function (e) {
              const base64Data = e.target.result.split(",")[1];
              enviarDados(base64Data, file.name);
            };
            reader.readAsDataURL(file);
          } else {
            enviarDados("", "");
          }
        });

      function enviarDados(base64Foto, nomeArquivo) {
        const statusDiv = document.getElementById("status");
        const btnEnviar = document.getElementById("btnEnviar");

        const payload = {
          nomeSolicitante: document.getElementById("nomeSolicitante").value,
          lojaDestino: document.getElementById("lojaDestino").value,
          itemSolicitado: document.getElementById("itemSolicitado").value,
          quantidade: document.getElementById("quantidade").value,
          fotoData: base64Foto,
          fotoNome: nomeArquivo,
        };

        fetch(APP_SCRIPT_URL, {
          method: "POST",
          mode: "no-cors",
          headers: {
            "Content-Type": "application/json",
          },
          body: JSON.stringify(payload),
        })
          .then(() => {
            statusDiv.className = "status-message status-success";
            statusDiv.innerText = "Pedido enviado!";
            document.getElementById("cafeteriaForm").reset();
          })
          .catch((error) => {
            statusDiv.className = "status-message status-error";
            statusDiv.innerText = "Erro ao enviar: " + error.message;
          })
          .finally(() => {
            btnEnviar.disabled = false;
          });
      }