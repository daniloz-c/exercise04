/*
4. Elabore um script que leia dois números e imprima em uma tabela (gerada dinamicamente) o resultado das operações aritméticas soma, produto, divisão e resto da divisão (%) entre esses números.
*/

const btn = document.querySelector("#btnCalcular");
const tabela = document.querySelector("#tabela tbody");

btn.addEventListener('click', () => {
    let numero1 = Number(document.querySelector("#numero1").value);
    let numero2 = Number(document.querySelector('#numero2').value);

    if(!numero1 || !numero2 || numero2 === 0){
        alert("Valores inválidos");
        return;
    }

    let soma = numero1 + numero2;
    let multiplica = numero1 * numero2;
    let divide = numero1 / numero2;
    let resto = numero1 % numero2;

    tabela.innerHTML = "";
    
    // Cria uma nova linha
    const novaLinha = document.createElement("tr");
    novaLinha.innerHTML = `
        <td>Soma</td>
        <td>${soma}</td>
    `;
    tabela.appendChild(novaLinha);

    const novaLinha1 = document.createElement("tr");
    novaLinha1.innerHTML = `
        <td>Multiplicação</td>
        <td>${multiplica}</td>
    `;
    tabela.appendChild(novaLinha1);

    const novaLinha3 = document.createElement("tr");
    novaLinha3.innerHTML = `
        <td>Divisão</td>
        <td>${divide}</td>
    `;
    tabela.appendChild(novaLinha3);


    const novaLinha4 = document.createElement("tr");
    novaLinha4.innerHTML = `
        <td>Resto</td>
        <td>${resto}</td>
    `;
    tabela.appendChild(novaLinha4);
});






