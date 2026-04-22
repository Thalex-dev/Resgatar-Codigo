let codigo_input = document.getElementById("codigo");
let btn = document.getElementById("cdg_btn");
let codigo1 = "Euteamomaisquetudo123";
let entrando_msg = document.getElementById("entrando_msg");


//cor do botao entrar
codigo_input.addEventListener("input", ()=> {
    if (codigo_input.value === codigo1) {
        btn.classList.add("cdg_true");
    } else {
        btn.classList.remove("cdg_true");
    }; 
});


//funcao que verifica o código no input
function verificar_cdg() {
    if (codigo_input.value === codigo1) {
        console.log("Acertou o codigo!");
        entrando_msg.style.visibility = "visible";

        setTimeout(() => {
            window.location.href = "surpresa.html";
        }, 2000);

    } else{
        console.log("errou");
    };
};
btn.addEventListener("click", verificar_cdg);