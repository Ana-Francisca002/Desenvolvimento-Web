/*

Operadores
- Atribuição: =; +=; -=; *=; /=; %=; **=.
- Aritméticos: +; -; *; /; % (módulo/resto da divisão); ** (potência).
- Comparação:
    - Igual (em valor): ==;
    - Estritamente igual (igual em valor e tipo): ===;
    - Diferente: !=;
    - Maior que e menor que: > e <;
    - Maior igual e menor igual: >= e <=.
- Lógicos: && (e); || (ou); !(não).
- Incremento e decremento: variavel++ (++variavel) e variavel--(--variavel).
- Condicional: condicao ? expressao1 : expressao2.
*/

let num = 11;
num % 2 == 0 ? console.log(`${num} é par.`) : console.log(`${num} é impar.`)

// alert("Bom dia"); -> exibe uma caixa de texto no navegador
// prompt("Digite o seu nome", "Seu nome foi armazenado"); -> exibe uma caixa a ser preenchida
// confirm("Dejesa prosseguir?") --> caixa de dialogo com Ok e Cancel

//Data objects

let agora = new Date();
console.log(agora);
console.log(agora.getFullYear()) //getFullYear(), getMonth(), getDate(), getDay(), getHours(), getMinutes, getSeconds(), getMilliseconds(), getTime(), getDay()