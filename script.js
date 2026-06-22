
const URL = "COLE_AQUI_URL_DO_APPS_SCRIPT";

function login() {
  const user = document.getElementById("user").value;
  const pass = document.getElementById("pass").value;

  if (user === "admin" && pass === "1234") {
    localStorage.setItem("logado", "true");
    window.location.href = "dashboard.html";
  } else {
    alert("Usuário ou senha inválidos.");
  }
}

function logout() {
  localStorage.removeItem("logado");
  window.location.href = "index.html";
}

if (
  !window.location.pathname.includes("index.html") &&
  !window.location.pathname.endsWith("/")
) {
  if (localStorage.getItem("logado") !== "true") {
    window.location.href = "index.html";
  }
}

document.querySelectorAll("form").forEach(form => {
  form.addEventListener("submit", async (e) => {
    e.preventDefault();

    const dados = Object.fromEntries(new FormData(form));

    try {
      await fetch(URL, {
        method: "POST",
        body: JSON.stringify(dados)
      });

      alert("Dados salvos com sucesso!");
      form.reset();
    } catch (erro) {
      alert("Erro ao salvar.");
    }
  });
});

function gerarPDF(formId) {
  const { jsPDF } = window.jspdf;
  const doc = new jsPDF();

  const form = document.getElementById(formId);
  const dados = new FormData(form);

  let y = 20;

  doc.setFontSize(16);
  doc.text("Invernada Segurança e Vigilância", 20, 10);

  dados.forEach((valor, chave) => {
    doc.text(`${chave}: ${valor}`, 20, y);
    y += 10;
  });

  doc.save("relatorio.pdf");
}
