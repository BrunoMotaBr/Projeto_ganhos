const { Pool } = require('pg');
const Senha = process.env.SENHA_API;

const headersCors = {
    'Access-Control-Allow-Origin': '*',
    'Access-Control-Allow-Methods': 'GET, POST, DELETE, OPTIONS',
    'Access-Control-Allow-Headers': 'Content-Type , x-api-key'
};

const pool = new Pool({
    connectionString: process.env.DATABASE_URL,
    ssl: {
        rejectUnauthorized: false
    }
});

module.exports = async (req, res) => {
    Object.entries(headersCors).forEach(([chave, valor]) => {
        res.setHeader(chave, valor);
    });

    if (req.method === 'OPTIONS') {
        return res.status(200).end();
    }
    const senhaEnviada = req.headers['x-api-key'];

    if (senhaEnviada !== Senha) {
        return res.status(401).json({
            error: 'Acesso não autorizado. Senha incorreta.'
        });
    }
    try {
        if (req.method === 'GET') {
            const { rows } = await pool.query(
                'SELECT * FROM faturamento_diario ORDER BY dia DESC'
            );

            return res.status(200).json(rows);
        }

        if (req.method === 'POST') {
            const {
                dia,
                uber = 0,
                noventa_nove = 0,
                indrive = 0,
                outros = 0,
                kms_rodados = 0,
                valor_combustivel = 0,
                valor_litro = 0,
                quantidade_litros = 0,
                horas_trabalhadas = 0,
                total_dia = 0,
                obs = ""
            } = req.body;

            if (!dia) {
                return res.status(400).json({
                    error: 'A data é obrigatória.'
                });
            }

            const query = `
                INSERT INTO faturamento_diario (
                    dia,
                    uber,
                    noventa_nove,
                    indrive,
                    outros,
                    kms_rodados,
                    valor_combustivel,
                    valor_litro,
                    quantidade_litros,
                    horas_trabalhadas,
                    total_dia,
                    obs
                )
                VALUES ($1, $2, $3, $4, $5, $6, $7, $8, $9, $10, $11, $12)
                RETURNING *
            `;

            const valores = [
                dia,
                uber,
                noventa_nove,
                indrive,
                outros,
                kms_rodados,
                valor_combustivel,
                valor_litro,
                quantidade_litros,
                horas_trabalhadas,
                total_dia,
                obs || ""
            ];

            const { rows } = await pool.query(query, valores);

            return res.status(201).json(rows[0]);
        }

        if(req.method === 'DELETE'){
            const {id} = req.body;

            if (!id) {
                return res.status(400).json({ error: 'ID é obrigatório.' });
            }

            const resultado = await pool.query(
                'DELETE FROM faturamento_diario WHERE id = ($1);', [id]
            );

            if (resultado.rowCount === 0) {
                return res.status(404).json({ error: 'Registro não encontrado.' });
            }

            return res.status(200).json({ ok: true });

        }

        if(req.method === 'PUT'){
            const {
                id,
                dia,
                uber = 0,
                noventa_nove = 0,
                indrive = 0,
                outros = 0,
                kms_rodados = 0,
                valor_combustivel = 0,
                valor_litro = 0,
                quantidade_litros = 0,
                horas_trabalhadas = 0,
                total_dia = 0,
                obs = ""
            } = req.body;

            if (!id) {
                return res.status(400).json({ error: 'ID é obrigatório.' });
            }

            const query = `
                UPDATE faturamento_diario
                SET
                    dia = $2,
                    uber = $3,
                    noventa_nove = $4,
                    indrive = $5,
                    outros = $6,
                    kms_rodados = $7,
                    valor_combustivel = $8,
                    valor_litro = $9,
                    quantidade_litros = $10,
                    horas_trabalhadas = $11,
                    total_dia = $12,
                    obs = $13
                WHERE id = $1
                RETURNING *
            `;

            const valores = [
                id,
                dia,
                uber,
                noventa_nove,
                indrive,
                outros,
                kms_rodados,
                valor_combustivel,
                valor_litro,
                quantidade_litros,
                horas_trabalhadas,
                total_dia,
                obs || ""
            ];

            const { rows } = await pool.query(query, valores);

            if (rows.length === 0) {
                return res.status(404).json({ error: 'Registro não encontrado.' });
            }

            return res.status(200).json(rows[0]);
        }

        return res.status(405).json({
            error: 'Método não permitido.'
        });
    } catch (error) {
        console.error('Erro na API:', error);

        return res.status(500).json({
            error: 'Erro interno ao processar os ganhos.'
        });
    }
};
