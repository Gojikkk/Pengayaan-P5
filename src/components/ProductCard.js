import { View, Text, Button, StyleSheet } from 'react-native';

export default function ProductCard({ item, onAdd }) {
  return (
    <View style={styles.card}>
      <Text style={styles.title}>{item.name}</Text>
      <Text>Rp {item.price}</Text>
      <Button title="Add to Cart" onPress={() => onAdd(item)} />
    </View>
  );
}

const styles = StyleSheet.create({
  card: {
    padding: 15,
    borderWidth: 1,
    marginBottom: 10,
    borderRadius: 8,
  },
  title: {
    fontWeight: 'bold',
  },
});