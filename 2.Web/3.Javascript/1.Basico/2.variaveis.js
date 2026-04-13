/* Regras 
    - Não podemos ter variáveis com palavras reservadas
    - Variáveis precisam ter nomes significativos
    - Não podemos começar o nome de uma variável com um número
    - Nomes de variáveis não podem conter espaços ou traços
    - Utilizamos camelCase
    - Case-sensitive
    - Não se pode redeclarar variáveis com let
    - USE LET AO INVÉS DE VAR.
 */

let nome1 = "João";
var nome2 = "Ana";
const pais = "Brasil";

console.log(pais);

console.log(typeof 'Ana') // string
console.log(typeof 5) // number
console.log(typeof true) // boolean
console.log(typeof null) // object type
console.log(typeof undefined) // undefined



/*
Boa prática:
In this material, we will use camelCase variables(camelWithOneHump). We use CamelCase(CamelWithTwoHump) to declare classes, we will discuss about classes and objects in other section.
*/

var name = "Juliano";
var name = "Lucio"; //var não é indicado para ser usado pq ele sobrescreve a variavel anterior