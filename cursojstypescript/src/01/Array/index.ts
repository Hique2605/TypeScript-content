// ===========================================
// ARQUIVO DE EXEMPLOS DE ARRAYS EM TYPESCRIPT
// ===========================================

// 1. Declaração de arrays
let numeros: number[] = [1, 2, 3, 4, 5];
let nomes: string[] = ['Alice', 'Bob', 'Carol'];
let misto: (string | number | boolean)[] = [1, 'dois', true];

// 2. Usando Array<T>
let cores: Array<string> = ['vermelho', 'verde', 'azul'];
let numeros2: Array<number> = [10, 20, 30];

// 3. Tuplas (arrays com tipos fixos e posições fixas)
let tupla: [number, string, boolean] = [1, 'texto', true];

// 4. Acessando elementos
console.log(numeros[0]); // 1
numeros[1] = 10; // altera valor

// 5. Propriedades e métodos comuns
console.log(numeros.length); // tamanho do array
numeros.push(6); // adiciona ao final
numeros.pop(); // remove do final
numeros.shift(); // remove do início
numeros.unshift(0); // adiciona no início
console.log(numeros.includes(3)); // true ou false
console.log(numeros.indexOf(3)); // índice do elemento

// 6. Iteração
numeros.forEach((num) => console.log(num));

for (const num of numeros) {
  console.log(num);
}

for (let i = 0; i < numeros.length; i++) {
  console.log(numeros[i]);
}

// 7. Métodos de transformação
let dobrados = numeros.map((num) => num * 2);
let pares = numeros.filter((num) => num % 2 === 0);
let soma = numeros.reduce((acc, num) => acc + num, 0);

// 8. Spread operator
let novoArray = [...numeros, 100, 200]; // adiciona elementos
let copiaArray = [...numeros]; // cópia do array

// 9. Destructuring
let [primeiro, segundo, ...resto] = numeros;
console.log(primeiro, segundo, resto);

// 10. Arrays de objetos
type Pessoa = { nome: string; idade: number };
let pessoas: Pessoa[] = [
  { nome: 'Alice', idade: 25 },
  { nome: 'Bob', idade: 30 },
];

// Iterando e filtrando objetos
let maiores = pessoas.filter((p) => p.idade > 26);
pessoas.forEach((p) => console.log(p.nome));

// 11. Arrays readonly (imutáveis)
let readonlyArray: readonly number[] = [1, 2, 3];
// readonlyArray.push(4); // ❌ erro
// readonlyArray[0] = 10; // ❌ erro

// 12. Funções com arrays
function somaNumeros(nums: number[]): number {
  return nums.reduce((a, b) => a + b, 0);
}
console.log(somaNumeros([1, 2, 3, 4]));

// 13. Arrays genéricos
function criarArray<T>(...itens: T[]): T[] {
  return [...itens];
}
let arrayStrings = criarArray<string>('a', 'b', 'c');
let arrayNumbers = criarArray<number>(1, 2, 3);

// 14. Arrays multidimensionais
let matriz: number[][] = [
  [1, 2, 3],
  [4, 5, 6],
];
console.log(matriz[0][1]); // 2

// ===========================================
// FIM DO GUIA DE ARRAYS EM TYPESCRIPT
// ===========================================

export {Pessoa}