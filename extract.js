export async function fetchDados(url) {
    try { 
        const resposta = await fetch(url);

        if(!resposta.ok) { // verificar se há falha na requisicao da url, se sim retorna o status
            throw new Error(`Falha. Requisicao HTTP status ${resposta.status}`); 
        }
    
    const dados = await resposta.json();
    
    if(!Array.isArray(dados)) { // verificar se o dado retornado é o formato esperado
        throw new Error("A resposta nao retornou uma lista");
    }

    return dados;
    }
    catch (erro) {
        console.error("Erro na etapa de extracao:", erro.message);
        return null;
    }
}