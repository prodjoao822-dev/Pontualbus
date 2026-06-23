import { View, Text } from 'react-native';
import { useLocalSearchParams } from 'expo-router';

export default function DetalheLinhaScreen() {
  const { id } = useLocalSearchParams();

  return (
    <View>
      <Text>Detalhe da Linha {id}</Text>
    </View>
  );
}
