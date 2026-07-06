function calcularPerfil() {
    const hoursInput = document.getElementById('hoursInput');
    const booksInput = document.getElementById('booksInput');
    const resultado = document.getElementById('resultadoSimulacao');
    
    if (!hoursInput || !booksInput || !resultado) return;

    const horas = parseFloat(hoursInput.value);
    const livros = parseInt(booksInput.value);
    
    if (isNaN(horas) || horas < 0 || horas > 24 || isNaN(livros) || livros < 0) {
        resultado.style.display = 'block';
        resultado.style.borderLeftColor = '#f97316';
        resultado.innerHTML = '⚠️ <strong>Erro:</strong> Por favor, preencha os dois campos com valores válidos.';
        return;
    }

    resultado.style.display = 'block';

    if (horas <= 3 && livros >= 3) {
        resultado.style.borderLeftColor = '#22c55e';
        resultado.innerHTML = `🎯 <strong>Perfil Alta Performance (Equilibrado):</strong> Incrível! Seus dados batem com os melhores padrões da nossa pesquisa, como o <strong>Greick</strong> e o <strong>Murilo</strong>. Você mantém o celular sob controle (${horas}h) e consegue focar no seu desenvolvimento com ${livros} livro(s) por mês. Continue assim!`;
    } 
    else if (horas > 7 && livros === 0) {
        resultado.style.borderLeftColor = '#ef4444';
        resultado.innerHTML = `🚨 <strong>Perfil Hiperconectado (Zona de Risco):</strong> Alerta crítico! Seu padrão é idêntico ao do <strong>João (18h de tela)</strong> e do <strong>Gabriel Vinícius (12h de tela)</strong>. Passar mais de 7 horas nas redes drena sua energia cognitiva, resultando em zero livros lidos. Experimente aplicar as dicas de redução abaixo!`;
    } 
    else if (horas >= 4 && horas <= 7 && livros <= 1) {
        resultado.style.borderLeftColor = '#38bdf8';
        resultado.innerHTML = `⚖️ <strong>Perfil Moderado Padrão:</strong> Você está exatamente na média da nossa pesquisa escolar. Consegue ler cerca de ${livros} livro, mas gasta de 4 a 7 horas diárias no celular. Você não está no pior cenário, mas se reduzir uma horinha de tela por dia, seu foco vai disparar!`;
    } 
    else {
        resultado.style.borderLeftColor = '#a855f7';
        resultado.innerHTML = `📊 <strong>Perfil Misto Customizado:</strong> Seus hábitos mostram uma rotina única. Você consome ${horas}h de tela e mantém ${livros} livro(s) lidos. Lembre-se que reduzir o uso do celular perto do horário de dormir melhora drasticamente sua retenção e foco nas leituras!`;
    }
}