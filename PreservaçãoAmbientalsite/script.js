// Efeito de digitação no título
document.addEventListener("DOMContentLoaded", function() {
  const title = document.getElementById("hero-title");
  const text = title.textContent;
  title.textContent = "";

  let i = 0;
  function typeWriter() {
    if (i < text.length) {
      title.textContent += text.charAt(i);
      i++;
      setTimeout(typeWriter, 100); // velocidade da digitação
    }
  }
  typeWriter();
});

// Função que anima os números (contador crescente)
function animateValue(id, start, end, duration, suffix) {
  const obj = document.getElementById(id);
  let startTimestamp = null;
  const step = (timestamp) => {
    if (!startTimestamp) startTimestamp = timestamp;
    const progress = Math.min((timestamp - startTimestamp) / duration, 1);
    const value = Math.floor(progress * (end - start) + start);
    obj.textContent = "+ " + value.toLocaleString() + " " + suffix;
    if (progress < 1) {
      window.requestAnimationFrame(step);
    }
  };
  window.requestAnimationFrame(step);
}

document.addEventListener("DOMContentLoaded", function() {
  // Seleciona imagens, dots e faixa
  const images = document.querySelectorAll(".faixa-imagem img");
  const dots = document.querySelectorAll(".dot");
  const faixa = document.querySelector(".faixa");
  let current = 0;

  // Dados e comentários sincronizados com cada imagem
  const dados = [
    { bloco: "dado1", contador: "contador1", valor: 10, sufixo: "milhões", comentario: "comentario1" },
    { bloco: "dado2", contador: "contador2", valor: 18, sufixo: "milhões/ano", comentario: "comentario2" },
    { bloco: "dado3", contador: "contador3", valor: 2, sufixo: "bilhões/ano", comentario: "comentario3" }
  ];

  // Flag para saber se a faixa está visível na tela
  let faixaVisible = false;
  const observer = new IntersectionObserver(entries => {
    entries.forEach(entry => {
      faixaVisible = entry.isIntersecting;
      if (faixaVisible) {
        const dado = dados[current];
        animateValue(dado.contador, 0, dado.valor, 1500, dado.sufixo);
      }
    });
  }, { threshold: 0.5 });
  observer.observe(faixa);

  // Função que troca imagem, dado e comentário
  function showImage(index) {
    // alterna imagens
    images.forEach((img, i) => {
      img.classList.remove("active");
      dots[i].classList.remove("active");
    });
    images[index].classList.add("active");
    dots[index].classList.add("active");

    // alterna dados e comentários
    dados.forEach(d => {
      document.getElementById(d.bloco).style.display = "none";
      if (d.comentario) {
        document.getElementById(d.comentario).style.display = "none";
      }
    });

    const dado = dados[index];
    document.getElementById(dado.bloco).style.display = "block";
    if (dado.comentario) {
      document.getElementById(dado.comentario).style.display = "block";
    }

    current = index;

    // dispara animação se a seção estiver visível
    if (faixaVisible) {
      animateValue(dado.contador, 0, dado.valor, 1000, dado.sufixo);
    }
  }

  // troca automática (tempo ajustado para leitura)
  setInterval(() => {
    let next = (current + 1) % images.length;
    showImage(next);
  }, 10000); // 10 segundos

  // clique nos dots
  dots.forEach((dot, i) => {
    dot.addEventListener("click", () => {
      showImage(i);
    });
  });

  // inicia com a primeira imagem
  showImage(0);
});
