function gerarRegistroDeAtividades(atividades) {
  // 1. Usamos o parâmetro 'atividades', não uma variável externa
  // 2. Encadeamos os métodos .trim() e .toUpperCase()
  let descricaoFormatada = atividades.trim().toUpperCase();

  // 3. 'Date' começa com letra maiúscula e a linha termina com ponto e vírgula
  let idUnico = new Date().getTime() + Math.floor(Math.random() * 1000);


  const dataRegistro = new Date();
  const dataFormatada = dataRegistro.toLocaleDateString();
  const horaFormatada = dataRegistro.toLocaleTimeString();


  console.log("--Novo Registro--");
  console.log("ID:", idUnico);
  console.log("Atividade:", descricaoFormatada);
  console.log("Data: ", dataFormatada)
  console.log("Hora:", horaFormatada);
  console.log("------------------");
}

gerarRegistroDeAtividades("  envio de email ");
function calcularMedia(numeros) {
    let soma = 0;
    for (let i = 0; i < numeros.length; i++) {
        soma += numeros[i];
    }
}
let media = soma/numeros.length