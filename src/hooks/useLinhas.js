import { useState, useMemo } from 'react';
import linhasData from '../data/linhas.json';
import paradasData from '../data/paradas.json';

export function useLinhas() {
  const [busca, setBusca] = useState('');
  
  // Busca inteligente: busca por nome/numero da linha OU por terminal/parada
  const linhasFiltradas = useMemo(() => {
    if (!busca.trim()) return linhasData;
    
    const termo = busca.toLowerCase().trim();
    
    // 1. Achar linhas diretas (por nome ou numero ou destino)
    const matchesDiretos = linhasData.filter((linha) => 
      linha.numero.toLowerCase().includes(termo) || 
      linha.nome.toLowerCase().includes(termo) ||
      linha.destino.toLowerCase().includes(termo)
    );
    
    // 2. Achar paradas/terminais que batem com o termo
    const paradasMatches = paradasData.filter(p => p.nome.toLowerCase().includes(termo));
    const idsLinhasParadas = new Set();
    paradasMatches.forEach(p => {
      p.linhas.forEach(linhaId => idsLinhasParadas.add(linhaId));
    });
    
    // 3. Adicionar linhas das paradas aos resultados (sem duplicar)
    const matchesIndiretos = linhasData.filter(l => 
      idsLinhasParadas.has(l.id) && !matchesDiretos.some(md => md.id === l.id)
    );
    
    return [...matchesDiretos, ...matchesIndiretos];
  }, [busca]);

  const getLinhaById = (id) => {
    return linhasData.find((l) => l.id === id);
  };

  return {
    busca,
    setBusca,
    linhas: linhasFiltradas,
    todasAsLinhas: linhasData,
    getLinhaById,
  };
}

