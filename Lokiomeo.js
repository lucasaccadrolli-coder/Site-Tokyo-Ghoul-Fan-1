const botaoTema = document.getElementById("toggleTema");
botaoTema.addEventListener("click", () => {
    document.body.classList.toggle("ghoul");
});
function ativarOlhoGhoul() {
    const imagens = document.querySelectorAll("img");
    imagens.forEach(img => {
        img.style.filter = "drop-shadow(0 0 15px red) saturate(200%)";
        img.style.transform = "scale(1.05)";
        img.style.transition = "0.5s";
    });
}
function desativarOlhoGhoul() {
    const imagens = document.querySelectorAll("img");
    imagens.forEach(img => {
        img.style.filter = "";   
        img.style.transform = "";
        img.style.transition = "0.5s";
    });
}
const titulos = document.querySelectorAll("h1, h2");

titulos.forEach(titulo => {
    titulo.addEventListener("dblclick", () => {
        titulo.style.color = "#b30000";
        titulo.style.textShadow = "0 0 10px red";
    });
});

    const imagens = document.querySelectorAll(".personagem img");

    imagens.forEach(img => {
       
        img.addEventListener("mouseover", () => {
            img.style.transform = "scale(1.1)";
            img.style.filter = "drop-shadow(0 0 15px red) saturate(180%)";
            img.style.border = "3px solid #b30000";
            img.style.transition = "0.3s";
        });

        img.addEventListener("mouseout", () => {
        img.style.transform = "scale(1)";
    img.style.filter = "none";
    img.style.border = "none";
        });
    });
function aumentarImagens() {
    const imagens = document.querySelectorAll(".personagem img");
    imagens.forEach(img => {
        img.style.transform = "scale(1.2)";   
        img.style.transition = "0.5s";        
        img.style.filter = "drop-shadow(0 0 15px red) saturate(180%)";
    });
}

function diminuirImagens() {
    const imagens = document.querySelectorAll(".personagem img");
    imagens.forEach(img => {
        img.style.transform = "scale(1)";  
        img.style.filter = "none";
    });
}

document.addEventListener("keydown", (event) => {
    if (event.key === "w" || event.key === "W") { 
        aumentarImagens();
    }
    if (event.key === "s" || event.key === "S") { 
        diminuirImagens();
    }
});
