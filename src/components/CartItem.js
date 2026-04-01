import { View, Text, Button, StyleSheet } from 'react-native';

export default function CartItem({ item, onRemove }) {
  return (
    <View style={styles.card}>
      <Text>{item.name}</Text>
      <Text>Qty: {item.qty}</Text>
      <Text>Total: Rp {item.qty * item.price}</Text>
      <Button title="Remove" onPress={() => onRemove(item.id)} />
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
});