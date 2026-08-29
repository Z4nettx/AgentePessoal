import * as Crypto from 'expo-crypto';

// --- HASH DE SENHA (SHA-256 com salt) ---
// Função pura, sem SQL e sem React — mesmo padrão de responsabilidade de
// src/utils/extratoParser.js. É usada pelo UsuarioModel para nunca gravar
// senha em texto plano no SQLite.

function bytesParaHex(bytes) {
  return Array.from(bytes).map((b) => b.toString(16).padStart(2, '0')).join('');
}

// Gera "salt:hash". Se `saltExistente` for passado (ex: ao validar login),
// reaproveita o mesmo salt em vez de gerar um novo.
export async function hashSenha(senhaPlano, saltExistente = null) {
  const salt = saltExistente || bytesParaHex(await Crypto.getRandomBytesAsync(16));
  const hash = await Crypto.digestStringAsync(
    Crypto.CryptoDigestAlgorithm.SHA256,
    salt + senhaPlano
  );
  return `${salt}:${hash}`;
}

// Compara uma senha em texto plano com o valor "salt:hash" salvo no banco.
export async function verificarSenha(senhaPlano, senhaHashArmazenada) {
  if (!senhaHashArmazenada || !senhaHashArmazenada.includes(':')) return false;
  const [salt] = senhaHashArmazenada.split(':');
  const novoHash = await hashSenha(senhaPlano, salt);
  return novoHash === senhaHashArmazenada;
}
