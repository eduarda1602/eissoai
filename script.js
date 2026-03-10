const btnSim = document.getElementById("btnSim");
const btnNao = document.getElementById("btnNao");

btnSim.addEventListener("click", aceitar);
btnNao.addEventListener("mouseover", desviar);
btnNao.addEventListener("click", desviar);


function aceitar(){
    alert("voce aceitou namorar comigo!:)");
    location.href = "https://youtube.com/shorts/3M3wrc2KfGY?si=85_ocv8Ca3ymVDLV";
}

function desviar(){
    btnNao.styler.position="absolute";
    btnNao.style.bottom = geraPosicao(10,90);
    btnNao.style.left= geraPosicao(10,90);

    console.log("opa desviei...");

}

function geraPosicao(min, max){
    return (Math.random() * (max - min) + min ) + "%";
}
