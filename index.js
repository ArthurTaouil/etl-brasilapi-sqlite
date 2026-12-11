import {fetchDados} from "./extract.js"
import {transformarDados} from "./transform.js"
import {salvarEConsultar} from "./database.js"

const url = "https://brasilapi.com.br/api/feriados/v1/2026";

async function executarETL() {
    try {
        const dadosBrutos = await fetchDados(url); // espera a API responder
        const dadosLimpos = transformarDados(dadosBrutos); // recebe lista bruta e devolve lista filtrada
        const resultadoBanco = salvarEConsultar(dadosLimpos); // grava no SQLite e devolve resumos
    
        console.log(`Total processado: ${resultadoBanco.totalInseridos}`);
        console.table(resultadoBanco.totalPorMes);
    }
    catch (erro) {
        console.error("Erro ao executar o pipeline:", erro.message);
    }
}

executarETL();