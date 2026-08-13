function calcularvalorconta(consumo, tarifa) {
    let valorconta = consumo * tarifa;
    return valorconta;
}

function adicionarTaxa(valorconta, taxa) {
    let valorfinal = valorconta + taxa / 100;
    return valorconta = valortaxa;
}

let valorconta = calcularvalorconta(150, 0.8);
let valorfinal = adicionarTaxa(valorconta, 5);

console.log(`O valor da conta de energia é R$ ${valorfinal.toFixed(2)}`);    
