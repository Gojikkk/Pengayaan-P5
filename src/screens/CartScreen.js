import { View, Text, FlatList, Button } from 'react-native';
import { useSelector, useDispatch } from 'react-redux';
import { removeItem, clearCart } from '../store/cartSlice';
import CartItem from '../components/CartItem';

export default function CartScreen() {
  const { items } = useSelector(state => state.cart);
  const dispatch = useDispatch();

  const total = items.reduce((sum, item) => sum + item.price * item.qty, 0);

  return (
    <View style={{ padding: 10 }}>
      <FlatList
        data={items}
        keyExtractor={(item) => item.id}
        renderItem={({ item }) => (
          <CartItem
            item={item}
            onRemove={(id) => dispatch(removeItem(id))}
          />
        )}
      />

      <Text style={{ fontWeight: 'bold', marginVertical: 10 }}>
        Total: Rp {total}
      </Text>

      <Button title="Clear Cart" onPress={() => dispatch(clearCart())} />
    </View>
  );
}