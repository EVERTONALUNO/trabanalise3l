function calcularPerfil() {
    const hoursInput = document.getElementById('hoursInput');
    const booksInput = document.getElementById('booksInput');
    const resultado = document.getElementById('resultadoSimulacao');
    
    if (!hoursInput || !booksInput || !resultado) return;

    const horas = parseFloat(hoursInput.value);
    const livros = parseInt(booksInput.value);
    
    // Validação de segurança dos campos
    if (isNaN(horas) || horas < 0 || horas > 24 || isNaN(livros) || livros < 0) {
        resultado.style.display = 'block';
        resultado.style.borderLeftColor = '#f97316'; /* accent-orange */
        resultado.innerHTML = '⚠️ <strong>Erro:</strong> Por favor, preencha os dois campos com valores válidos.';
        return;
    }

    resultado.style.display = 'block';

    // LÓGICA DA CIÊNCIA DE DADOS BASEADA NOS ALUNOS REAIS
    if (horas <= 3 && livros >= 3) {
        // Perfil idêntico ao Greick ou Murilo
        resultado.style.borderLeftColor = '#22c55e'; /* Verde */
        resultado.innerHTML = `🎯 <strong>Perfil Alta Performance (Equilibrado):</strong> Incrível! Seus dados batem com os melhores padrões da nossa pesquisa, como o <strong>Greick</strong> e o <strong>Murilo</strong>. Você mantém o celular sob controle (${horas}h) e consegue focar no seu desenvolvimento com ${livros} livro(s) por mês. Continue assim!`;
    } 
    else if (horas > 7 && livros === 0) {
        // Perfil idêntico ao João, Joaquim ou Gabriel Vinicius
        resultado.style.borderLeftColor = '#ef4444'; /* Vermelho */
        resultado.innerHTML = `🚨 <strong>Perfil Hiperconectado (Zona de Risco):</strong> Alerta crítico! Seu padrão é idêntico ao do <strong>João (18h de tela)</strong> e do <strong>Gabriel Vinícius (12h de tela)</strong>. Passar mais de 7 horas nas redes drena sua energia cognitiva, resultando em zero livros lidos. Experimente aplicar as dicas de redução abaixo!`;
    } 
    else if (horas >= 4 && horas <= 7 && livros <= 1) {
        // Perfil da grande maioria da turma (Andrei, Daniel Moreno, Caio)
        resultado.style.borderLeftColor = '#38bdf8'; /* Azul */
        resultado.innerHTML = `⚖️ <strong>Perfil Moderado Padrão:</strong> Você está exatamente na média da nossa pesquisa escolar. Consegue ler cerca de ${livros} livro, mas gasta de 4 a 7 horas diárias no celular. Você não está no pior cenário, mas se reduzir 1 horinha de tela por dia, seu rendimento e foco vão disparar!`;
    } 
    else {
        // Casos mistos fora da curva normal
        resultado.style.borderLeftColor = '#a855f7'; /* Roxo */
        resultado.innerHTML = `📊 <strong>Perfil Misto customizado:</strong> Seus hábitos mostram uma rotina única. Você consome ${horas}h de tela e mantém ${livros} livro(s) lidos. Lembre-se que, de acordo com nossa análise de dados, quanto menor o uso do celular perto do horário de dormir, maior será sua retenção e foco nas próximas leituras!`;
    }
}