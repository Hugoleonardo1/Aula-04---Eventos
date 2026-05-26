function DarkLightMode() {
    if (document.body.classList.contains("Botao1")) {
        document.body.classList.replace("Botao1", "Botao2");
    } else {
        document.body.classList.replace("Botao2", "Botao1");
    }
}
