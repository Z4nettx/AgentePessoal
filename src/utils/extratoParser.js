// --- PARSERS DE EXTRATO (OFX e CSV) ---

export function parseOFX(ofxString) {
  const transactions = [];
  const blocks = ofxString.split(/<STMTTRN>/i);

  for (let i = 1; i < blocks.length; i++) {
    const block = blocks[i].split(/<\/STMTTRN>/i)[0];

    const dtMatch = block.match(/<DTPOSTED>([^<\r\n]+)/i);
    let dateStr = new Date().toISOString().split('T')[0];
    if (dtMatch) {
      const raw = dtMatch[1].trim();
      if (raw.length >= 8) {
        dateStr = `${raw.substring(0, 4)}-${raw.substring(4, 6)}-${raw.substring(6, 8)}`;
      }
    }

    const amtMatch = block.match(/<TRNAMT>([^<\r\n]+)/i);
    let amount = 0;
    if (amtMatch) {
      amount = parseFloat(amtMatch[1].trim().replace(',', '.'));
    }

    const memoMatch = block.match(/<MEMO>([^<\r\n]+)/i);
    const nameMatch = block.match(/<n>([^<\r\n]+)/i);
    let description = memoMatch ? memoMatch[1].trim() : (nameMatch ? nameMatch[1].trim() : 'Transação Extrato');

    let categoria = 'Outros';
    const descUpper = description.toUpperCase();
    if (descUpper.includes('MERCADO') || descUpper.includes('SUPERMERCADO') || descUpper.includes('PADARIA') || descUpper.includes('IFOOD')) categoria = 'Alimentação';
    else if (descUpper.includes('PIX') || descUpper.includes('TRANSFER')) categoria = 'Transferência';
    else if (descUpper.includes('SALARIO') || descUpper.includes('RENDIMENTO') || descUpper.includes('PROVENTO')) categoria = 'Renda';
    else if (descUpper.includes('POSTO') || descUpper.includes('UBER') || descUpper.includes('COMBUSTIVEL')) categoria = 'Transporte';
    else if (descUpper.includes('FARMACIA') || descUpper.includes('DROGARIA')) categoria = 'Saúde';
    else if (descUpper.includes('AMAZON') || descUpper.includes('SHOPPING') || descUpper.includes('LOJA')) categoria = 'Lazer/Compras';

    const tipo = amount >= 0 ? 'RECEITA' : 'DESPESA';

    transactions.push({
      descricao: description,
      valor: Math.abs(amount),
      tipo: tipo,
      categoria: categoria,
      data: dateStr,
      origem: 'OFX'
    });
  }
  return transactions;
}

export function parseCSV(csvString) {
  const transactions = [];
  const lines = csvString.split(/\r?\n/);
  for (let line of lines) {
    if (!line.trim()) continue;
    const parts = line.split(/[,;]/);
    if (parts.length >= 3) {
      let date = parts[0].trim();
      let desc = parts[1].trim();
      let valStr = parts[2].trim().replace('R$', '').replace(' ', '').replace(',', '.');
      let val = parseFloat(valStr);
      if (!isNaN(val)) {
        let dateFormatted = date.includes('/') ? date.split('/').reverse().join('-') : date;
        transactions.push({
          descricao: desc || 'Importado CSV',
          valor: Math.abs(val),
          tipo: val >= 0 ? 'RECEITA' : 'DESPESA',
          categoria: 'Geral',
          data: dateFormatted,
          origem: 'CSV'
        });
      }
    }
  }
  return transactions;
}

// Decide automaticamente qual parser usar com base no conteúdo do arquivo/texto
export function parseExtrato(conteudo) {
  if (conteudo.includes('<OFX>') || conteudo.includes('<STMTTRN>')) {
    return parseOFX(conteudo);
  }
  return parseCSV(conteudo);
}
