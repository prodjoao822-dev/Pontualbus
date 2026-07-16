import { useState, useMemo } from 'react';
import linhasData from '../data/linhas.json';

export function useLinhas() {
  const [busca, setBusca] = useState('');
  
  // Memoizamos a filtragem para não re-executar em re-renders desnecessários
  const linhasFiltradas = useMemo(() => {
    if (!busca.trim()) return linhasData;
    
    const termo = busca.toLowerCase().trim();
    return linhasData.filter((linha) => 
      linha.numero.toLowerCase().includes(termo) || 
      linha.nome.toLowerCase().includes(termo)
    );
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
