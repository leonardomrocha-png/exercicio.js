function calcularfrete(valorcompra, taxa) {
    let valorfrete = valorcompra * taxa / 100;
    return valorfrete;
}

let frete = calcularfrete(180, 8);
console.log(`O valor do frete: R$ ${frete}}`);
