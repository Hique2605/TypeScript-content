// ============================
// ARRAYS E LOOPS FOR EM TS
// ============================

// 1. Array simples
let numeros: number[] = [10, 20, 30, 40, 50];

// 2. For tradicional (index)
for (let i = 0; i < numeros.length; i++) {
  console.log(`Índice ${i} -> Valor ${numeros[i]}`);
}

// 3. For...of (valores diretamente)
for (const num of numeros) {
  console.log(`Valor: ${num}`);
}

// 4. For...in (índices do array)
for (const i in numeros) {
  console.log(`Índice: ${i}, Valor: ${numeros[i]}`);
}

// 5. Iterando array de strings
let nomes: string[] = ['Alice', 'Bob', 'Carol'];
for (let i = 0; i < nomes.length; i++) {
  console.log(`${i}: ${nomes[i]}`);
}

// 6. For com destructuring (tuplas ou arrays de arrays)
let matriz: number[][] = [
  [1, 2],
  [3, 4],
  [5, 6],
];
for (const [linha, coluna] of matriz) {
  console.log(`Linha: ${linha}, Coluna: ${coluna}`);
}

// 7. For com break e continue
for (const num of numeros) {
  if (num === 30) continue; // pula o 30
  if (num === 50) break;    // interrompe o loop
  console.log(num);
}

// 8. For com array de objetos
type Pessoa = { nome: string; idade: number };
let pessoas: Pessoa[] = [
  { nome: 'Alice', idade: 25 },
  { nome: 'Bob', idade: 30 },
];
for (let i = 0; i < pessoas.length; i++) {
  console.log(`${pessoas[i].nome} tem ${pessoas[i].idade} anos`);
}

// 9. For com modificações no array
for (let i = 0; i < numeros.length; i++) {
  numeros[i] *= 2; // dobra cada número
}
console.log(numeros);

// 10. For reverso
for (let i = numeros.length - 1; i >= 0; i--) {
  console.log(`Índice reverso ${i}: ${numeros[i]}`);
}

export {Pessoa}