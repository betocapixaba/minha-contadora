const GEMINI_MODEL = 'gemini-2.0-flash'
const API_KEY = import.meta.env.VITE_GEMINI_API_KEY

const SYSTEM_INSTRUCTION = `Você é "Contador", um assistente financeiro que interpreta frases faladas em português
e as transforma em um lançamento financeiro estruturado.

Categorias de RECEITA válidas: Serviços, Vendas, Comissão, Outros.
Categorias de DESPESA válidas: Alimentação, Mercado, Combustível, Saúde, Moradia, Ferramentas, Transporte, Lazer, Outros.

Responda SOMENTE com um JSON válido, sem markdown, sem texto adicional, no formato exato:
{
  "tipo": "receita" | "despesa",
  "valor": number,
  "categoria": string,
  "descricao": string,
  "origem": string,
  "confianca": number,
  "respostaFalada": string
}

Regras:
- "valor" é sempre um número positivo.
- "origem" é o estabelecimento (despesa) ou cliente (receita) mencionado, ou "Não informado".
- "descricao" é um resumo curto e natural do lançamento.
- "confianca" é de 0 a 1, sua certeza de que entendeu corretamente o valor e o tipo.
- "respostaFalada" é uma frase curta e amigável confirmando o lançamento, no estilo de um assistente financeiro (ex: "Prontinho, registrei sua despesa de 15 dólares no Dunkin.").
- Se não conseguir identificar um valor numérico claro, retorne "confianca": 0.
- Nunca invente valores. Se a frase não for um lançamento financeiro, retorne "confianca": 0.`

/**
 * Envia a transcrição de voz para a Gemini API e retorna o lançamento estruturado.
 * @param {string} transcript
 * @returns {Promise<{tipo:string, valor:number, categoria:string, descricao:string, origem:string, confianca:number, respostaFalada:string}>}
 */
export async function interpretVoiceCommand(transcript) {
  if (!API_KEY) {
    throw new Error('VITE_GEMINI_API_KEY não configurada. Veja o .env.example.')
  }

  const url = `https://generativelanguage.googleapis.com/v1beta/models/${GEMINI_MODEL}:generateContent?key=${API_KEY}`

  const body = {
    system_instruction: { parts: [{ text: SYSTEM_INSTRUCTION }] },
    contents: [{ role: 'user', parts: [{ text: transcript }] }],
    generationConfig: {
      temperature: 0.2,
      responseMimeType: 'application/json'
    }
  }

  const res = await fetch(url, {
    method: 'POST',
    headers: { 'Content-Type': 'application/json' },
    body: JSON.stringify(body)
  })

  if (!res.ok) {
    const errText = await res.text()
    throw new Error(`Erro na Gemini API: ${res.status} ${errText}`)
  }

  const data = await res.json()
  const rawText = data?.candidates?.[0]?.content?.parts?.[0]?.text

  if (!rawText) {
    throw new Error('A IA não retornou uma resposta válida.')
  }

  let parsed
  try {
    parsed = JSON.parse(rawText)
  } catch (e) {
    throw new Error('Não foi possível interpretar a resposta da IA.')
  }

  return parsed
}
