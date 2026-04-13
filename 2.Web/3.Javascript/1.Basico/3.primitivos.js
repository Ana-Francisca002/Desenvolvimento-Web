/* 
PRIMITIVOS (Não modificáveis)

1. string: todo dado que estiver entre aspas ou crases
2. number: número (inteiro ou decimal)
3. boleano: verdadeiro ou falso
4. undefined: variável que não aponta para nenhum lugar na memória
5. null: vc setou para que a var não aponte para nenhum lugar na memória
6. symbol: vamos ver isso mais para a frente

NÃO PRIMITIVOS (Modificáveis)

1. Arrays
2. Objetos
*/

let idade = 21;
const nome = "Ana Francisca";
let altura = 1.70;

console.log(idade, nome, altura);

let pi = Math.PI; // math é um método que fornece funções interessantes para os números
console.log(pi);

let string = "Javascript"; // temos vários metodos para as strings, vou mostrar só alguns
console.log(string.length);
console.log(string.toUpperCase());