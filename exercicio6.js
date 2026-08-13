function verificarEstoque(quantidade){

if (quantidade > 0) {
    return "Produto disponível";
} else {
    return "Produto esgotado";
}
}

console.log(verificarEstoque(12));
console.log(verificarEstoque(0));
