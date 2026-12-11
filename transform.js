export function transformarDados(dados) {
    const dadosTratados = dados
        .filter((item) => item.date && item.name)
        .map((item) => ({
            data: item.date,
            nome: item.name.trim(),
            tipo: item.type || "nacional",
            mes: item.date.slice(5,7)
        }));
    
    return dadosTratados;
}