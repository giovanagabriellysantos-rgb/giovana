// Configurações do ecossistema sustentável
const LIMITES_UMIDADE = {
    critico: 30, // Abaixo disso, a planta sofre (precisa irrigar)
    ideal: 60,   // Umidade perfeita para o solo
    maximo: 80   // Evitar desperdício de água e encharcamento
};

// Função que simula a leitura do sensor IoT da fazenda
function lerSensorSolo() {
    // Retorna uma porcentagem aleatória de umidade entre 20% e 90%
    return Math.floor(Math.random() * (90 - 20 + 1)) + 20;
}

// Função que toma a decisão com base no equilíbrio Produção vs. Meio Ambiente
function gerenciarIrrigacao() {
    const umidadeAtual = lerSensorSolo();
    console.log(`[Sensor] Umidade atual do solo: ${umidadeAtual}%`);

    if (umidadeAtual < LIMITES_UMIDADE.critico) {
        console.log("🚨 ALERTA: Solo muito seco! Ativando sistema de irrigação gotejamento (foco em economia de água).");
    } else if (umidadeAtual >= LIMITES_UMIDADE.critico && umidadeAtual < LIMITES_UMIDADE.ideal) {
        console.log("🌱 NOTA: Umidade moderada. Monitorando, sem necessidade de gastar água ainda.");
    } else if (umidadeAtual >= LIMITES_UMIDADE.ideal && umidadeAtual <= LIMITES_UMIDADE.maximo) {
        console.log("✅ SUSTENTÁVEL: Solo no nível ideal. Produção segura, recursos preservados.");
    } else {
        console.log("🌧️ ATENÇÃO: Solo já está muito úmido. Risco de desperdício de água ou lixiviação do solo.");
    }
}

// Executa a simulação
console.log("--- Iniciando Monitoramento AgroSustentável ---");
gerenciarIrrigacao();