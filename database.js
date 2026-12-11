import Database from "better-sqlite3";

const db = new Database("dados.db");
// db.x: serve como um sql dentro de um arquivo .js
export function salvarEConsultar(dadosTratados) { // db.exec: cria tabelas
    db.exec(`  
        CREATE TABLE IF NOT EXISTS feriados (
            data TEXT PRIMARY KEY,
            nome TEXT NOT NULL,
            tipo TEXT,
            mes TEXT
        )
    `);
//db.prepare + .run(): insere dados
    const inserir = db.prepare (`
        INSERT OR IGNORE INTO feriados (data, nome, tipo, mes)
        VALUES (?, ?, ?, ?)
    `);
    
    for (const item of dadosTratados) {
        inserir.run(item.data, item.nome, item.tipo, item.mes);
    }
// db.prepare + .all(): consulta dados
    const totalPorMes = db.prepare(`
        SELECT mes, COUNT(*) AS quantidade
        FROM feriados
        GROUP BY mes
        ORDER BY mes ASC
    `).all();
    
    const feriadosNacionais = db.prepare(`
        SELECT data, nome
        FROM feriados
        WHERE tipo = ?
        ORDER BY data ASC
    `).all("nacional"); // mostrar feriados nacionais, nacional preenche ?

    return {
        totalInseridos: dadosTratados.length, totalPorMes, feriadosNacionais
    };
} 