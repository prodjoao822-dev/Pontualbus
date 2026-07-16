import { View, Text, StyleSheet } from 'react-native';

export default function LinhaCard({
  numero,
  nome,
  minutosParaChegar,
  jaPassou,
  proximoHorario,
}) {

  function renderizarStatus() {

    if (jaPassou) {
      return (
        <Text style={styles.proximo}>
          Já passou • Próximo: {proximoHorario}
        </Text>
      );
    }

    return (
      <Text style={styles.chegando}>
        Chega em {minutosParaChegar} min
      </Text>
    );

  }

  return (

    <View style={styles.card}>

      <View style={styles.informacoes}>

        <Text style={styles.numero}>
          {numero}
        </Text>

        <Text style={styles.nome}>
          {nome}
        </Text>

      </View>

      <View style={styles.status}>

        {renderizarStatus()}

      </View>

    </View>

  );

}

const styles = StyleSheet.create({

  card: {
    backgroundColor: '#FFFFFF',
    borderRadius: 12,
    padding: 16,
    marginVertical: 8,
    marginHorizontal: 16,

    shadowColor: '#000',
    shadowOpacity: 0.08,
    shadowRadius: 6,
    elevation: 3,
  },

  informacoes: {
    marginBottom: 10,
  },

  numero: {
    fontSize: 22,
    fontWeight: 'bold',
    color: '#1E293B',
  },

  nome: {
    fontSize: 16,
    color: '#64748B',
    marginTop: 2,
  },

  status: {
    marginTop: 6,
  },

  chegando: {
    color: '#16A34A',
    fontWeight: '600',
  },

  proximo: {
    color: '#EA580C',
    fontWeight: '600',
  },

});