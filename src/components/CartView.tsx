import React, { useEffect, useState, useCallback } from 'react';
import { View, Text, StyleSheet, FlatList, TouchableOpacity, TextInput, Alert } from 'react-native';
import { CartItem, Product, CartTotals, PromoCode } from '../types/cart';
import { cartService } from '../services/cartService';

// Mock product data for demonstration
const MOCK_PRODUCTS: Product[] = [
  { id: 'p1', name: 'T-Shirt Basique', price: 25.00, imageUrl: 'https://via.placeholder.com/150/FF5733/FFFFFF?text=T-Shirt' },
  { id: 'p2', name: 'Jean Slim Fit', price: 60.00, imageUrl: 'https://via.placeholder.com/150/33FF57/FFFFFF?text=Jean' },
  { id: 'p3', name: 'Baskets Urbaines', price: 85.00, imageUrl: 'https://via.placeholder.com/150/3357FF/FFFFFF?text=Baskets' },
  { id: 'p4', name: 'Casquette Sport', price: 15.00, imageUrl: 'https://via.placeholder.com/150/FFFF33/000000?text=Casquette' }
];

const CartView: React.FC = () => {
  const [cartItems, setCartItems] = useState<CartItem[]>([]);
  const [cartTotals, setCartTotals] = useState<CartTotals | null>(null);
  const [promoCodeInput, setPromoCodeInput] = useState<string>('');
  const [appliedPromoCode, setAppliedPromoCode] = useState<PromoCode | null>(null);

  const fetchCartData = useCallback(async () => {
    const items = cartService.getCartItems();
    setCartItems(items);
    setCartTotals(cartService.getCartTotals());
    setAppliedPromoCode(cartService.getAppliedPromoCode());
  }, []);

  useEffect(() => {
    fetchCartData();
    // In a real app, you might want to subscribe to cart changes
    // For simplicity, we'll just fetch on mount and on actions.
  }, [fetchCartData]);

  const handleUpdateQuantity = async (productId: string, newQuantity: number) => {
    await cartService.updateItemQuantity(productId, newQuantity);
    fetchCartData();
  };

  const handleRemoveItem = async (productId: string) => {
    await cartService.removeItem(productId);
    fetchCartData();
  };

  const handleApplyPromoCode = async () => {
    if (!promoCodeInput) {
      Alert.alert('Erreur', 'Veuillez entrer un code promo.');
      return;
    }
    const success = await cartService.applyPromoCode(promoCodeInput);
    if (success) {
      Alert.alert('Succès', `Code promo '${promoCodeInput}' appliqué !`);
    } else {
      const currentSubtotal = cartService.calculateSubtotal(cartService.getCartItems());
      const promo = cartService.getAppliedPromoCode(); // Check if it was applied but then removed due to min value
      if (promo && promo.minOrderValue && currentSubtotal < promo.minOrderValue) {
        Alert.alert('Erreur', `Le code promo '${promoCodeInput}' nécessite un minimum de ${promo.minOrderValue}€ d'achat.`);
      } else {
        Alert.alert('Erreur', `Code promo '${promoCodeInput}' invalide ou non applicable.`);
      }
    }
    setPromoCodeInput('');
    fetchCartData();
  };

  const handleRemovePromoCode = async () => {
    await cartService.removePromoCode();
    Alert.alert('Succès', 'Code promo retiré.');
    fetchCartData();
  };

  const handleClearCart = async () => {
    Alert.alert(
      'Vider le panier',
      'Êtes-vous sûr de vouloir vider votre panier ?',
      [
        { text: 'Annuler', style: 'cancel' },
        { text: 'Vider', onPress: async () => { await cartService.clearCart(); fetchCartData(); } }
      ]
    );
  };

  const handleAddMockItem = async (product: Product) => {
    await cartService.addItem(product, 1);
    fetchCartData();
  };

  const renderCartItem = ({ item }: { item: CartItem }) => (
    <View style={styles.cartItem}>
      {/* <Image source={{ uri: item.product.imageUrl }} style={styles.productImage} /> */}
      <View style={styles.itemDetails}>
        <Text style={styles.itemName}>{item.product.name}</Text>
        <Text style={styles.itemPrice}>{item.product.price.toFixed(2)} €</Text>
      </View>
      <View style={styles.quantityControl}>
        <TouchableOpacity onPress={() => handleUpdateQuantity(item.product.id, item.quantity - 1)} style={styles.quantityButton}>
          <Text style={styles.quantityButtonText}>-</Text>
        </TouchableOpacity>
        <Text style={styles.itemQuantity}>{item.quantity}</Text>
        <TouchableOpacity onPress={() => handleUpdateQuantity(item.product.id, item.quantity + 1)} style={styles.quantityButton}>
          <Text style={styles.quantityButtonText}>+</Text>
        </TouchableOpacity>
      </View>
      <TouchableOpacity onPress={() => handleRemoveItem(item.product.id)} style={styles.removeButton}>
        <Text style={styles.removeButtonText}>X</Text>
      </TouchableOpacity>
    </View>
  );

  return (
    <View style={styles.container}>
      <Text style={styles.header}>Votre Panier</Text>

      {cartItems.length === 0 ? (
        <View style={styles.emptyCartContainer}>
          <Text style={styles.emptyCartText}>Votre panier est vide.</Text>
          <Text style={styles.emptyCartSubText}>Ajoutez des articles pour commencer vos achats !</Text>
          <View style={styles.mockProductContainer}>
            {MOCK_PRODUCTS.map(product => (
              <TouchableOpacity key={product.id} style={styles.addMockButton} onPress={() => handleAddMockItem(product)}>
                <Text style={styles.addMockButtonText}>Ajouter {product.name} ({product.price.toFixed(2)}€)</Text>
              </TouchableOpacity>
            ))}
          </View>
        </View>
      ) : (
        <FlatList
          data={cartItems}
          renderItem={renderCartItem}
          keyExtractor={(item) => item.product.id}
          ListFooterComponent={
            <View style={styles.summaryContainer}>
              <View style={styles.promoCodeSection}>
                <TextInput
                  style={styles.promoCodeInput}
                  placeholder="Code promo"
                  value={promoCodeInput}
                  onChangeText={setPromoCodeInput}
                  autoCapitalize="characters"
                />
                <TouchableOpacity style={styles.applyPromoButton} onPress={handleApplyPromoCode}>
                  <Text style={styles.applyPromoButtonText}>Appliquer</Text>
                </TouchableOpacity>
              </View>
              {appliedPromoCode && (
                <View style={styles.appliedPromoContainer}>
                  <Text style={styles.appliedPromoText}>Code promo appliqué: {appliedPromoCode.code}</Text>
                  <TouchableOpacity onPress={handleRemovePromoCode}>
                    <Text style={styles.removePromoText}>Retirer</Text>
                  </TouchableOpacity>
                </View>
              )}

              {cartTotals && (
                <View style={styles.totalsContainer}>
                  <View style={styles.totalRow}>
                    <Text style={styles.totalLabel}>Sous-total:</Text>
                    <Text style={styles.totalValue}>{cartTotals.subtotal.toFixed(2)} €</Text>
                  </View>
                  {cartTotals.discount > 0 && (
                    <View style={styles.totalRow}>
                      <Text style={styles.totalLabel}>Remise:</Text>
                      <Text style={styles.totalValueDiscount}>- {cartTotals.discount.toFixed(2)} €</Text>
                    </View>
                  )}
                  <View style={styles.totalRow}>
                    <Text style={styles.totalLabel}>Livraison:</Text>
                    <Text style={styles.totalValue}>{cartTotals.shipping === 0 ? 'Gratuit' : `${cartTotals.shipping.toFixed(2)} €`}</Text>
                  </View>
                  <View style={styles.totalRow}>
                    <Text style={styles.totalLabel}>TVA (20%):</Text>
                    <Text style={styles.totalValue}>{cartTotals.tax.toFixed(2)} €</Text>
                  </View>
                  <View style={[styles.totalRow, styles.grandTotalRow]}>
                    <Text style={styles.grandTotalLabel}>Total:</Text>
                    <Text style={styles.grandTotalValue}>{cartTotals.total.toFixed(2)} €</Text>
                  </View>
                </View>
              )}
              <TouchableOpacity style={styles.clearCartButton} onPress={handleClearCart}>
                <Text style={styles.clearCartButtonText}>Vider le panier</Text>
              </TouchableOpacity>
            </View>
          }
        />
      )}
    </View>
  );
};

const styles = StyleSheet.create({
  container: {
    flex: 1,
    padding: 16,
    backgroundColor: '#f8f8f8',
  },
  header: {
    fontSize: 28,
    fontWeight: 'bold',
    marginBottom: 20,
    color: '#333',
    textAlign: 'center',
  },
  emptyCartContainer: {
    flex: 1,
    justifyContent: 'center',
    alignItems: 'center',
    padding: 20,
  },
  emptyCartText: {
    fontSize: 20,
    color: '#555',
    marginBottom: 10,
  },
  emptyCartSubText: {
    fontSize: 16,
    color: '#777',
    textAlign: 'center',
    marginBottom: 20,
  },
  mockProductContainer: {
    width: '100%',
    marginTop: 20,
  },
  addMockButton: {
    backgroundColor: '#4CAF50',
    padding: 12,
    borderRadius: 8,
    marginBottom: 10,
    alignItems: 'center',
  },
  addMockButtonText: {
    color: '#fff',
    fontSize: 16,
    fontWeight: 'bold',
  },
  cartItem: {
    flexDirection: 'row',
    alignItems: 'center',
    backgroundColor: '#fff',
    padding: 15,
    borderRadius: 10,
    marginBottom: 10,
    shadowColor: '#000',
    shadowOffset: { width: 0, height: 1 },
    shadowOpacity: 0.1,
    shadowRadius: 2,
    elevation: 2,
  },
  productImage: {
    width: 60,
    height: 60,
    borderRadius: 5,
    marginRight: 15,
  },
  itemDetails: {
    flex: 1,
  },
  itemName: {
    fontSize: 18,
    fontWeight: '600',
    color: '#333',
  },
  itemPrice: {
    fontSize: 16,
    color: '#666',
    marginTop: 4,
  },
  quantityControl: {
    flexDirection: 'row',
    alignItems: 'center',
    marginHorizontal: 10,
  },
  quantityButton: {
    backgroundColor: '#e0e0e0',
    width: 30,
    height: 30,
    borderRadius: 15,
    justifyContent: 'center',
    alignItems: 'center',
  },
  quantityButtonText: {
    fontSize: 18,
    fontWeight: 'bold',
    color: '#555',
  },
  itemQuantity: {
    fontSize: 16,
    marginHorizontal: 10,
    color: '#333',
  },
  removeButton: {
    backgroundColor: '#ff6347',
    width: 30,
    height: 30,
    borderRadius: 15,
    justifyContent: 'center',
    alignItems: 'center',
    marginLeft: 10,
  },
  removeButtonText: {
    color: '#fff',
    fontSize: 16,
    fontWeight: 'bold',
  },
  summaryContainer: {
    marginTop: 20,
    padding: 15,
    backgroundColor: '#fff',
    borderRadius: 10,
    shadowColor: '#000',
    shadowOffset: { width: 0, height: 1 },
    shadowOpacity: 0.1,
    shadowRadius: 2,
    elevation: 2,
  },
  promoCodeSection: {
    flexDirection: 'row',
    marginBottom: 15,
  },
  promoCodeInput: {
    flex: 1,
    borderWidth: 1,
    borderColor: '#ddd',
    borderRadius: 8,
    paddingHorizontal: 12,
    marginRight: 10,
    fontSize: 16,
  },
  applyPromoButton: {
    backgroundColor: '#007bff',
    paddingVertical: 10,
    paddingHorizontal: 15,
    borderRadius: 8,
    justifyContent: 'center',
  },
  applyPromoButtonText: {
    color: '#fff',
    fontSize: 16,
    fontWeight: 'bold',
  },
  appliedPromoContainer: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
    backgroundColor: '#e6ffe6',
    padding: 10,
    borderRadius: 8,
    marginBottom: 15,
    borderWidth: 1,
    borderColor: '#aaffaa',
  },
  appliedPromoText: {
    fontSize: 15,
    color: '#28a745',
    fontWeight: 'bold',
  },
  removePromoText: {
    color: '#dc3545',
    fontSize: 14,
    textDecorationLine: 'underline',
  },
  totalsContainer: {
    borderTopWidth: 1,
    borderTopColor: '#eee',
    paddingTop: 15,
    marginTop: 15,
  },
  totalRow: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    marginBottom: 8,
  },
  totalLabel: {
    fontSize: 16,
    color: '#555',
  },
  totalValue: {
    fontSize: 16,
    fontWeight: '500',
    color: '#333',
  },
  totalValueDiscount: {
    fontSize: 16,
    fontWeight: '500',
    color: '#28a745',
  },
  grandTotalRow: {
    borderTopWidth: 1,
    borderTopColor: '#ddd',
    paddingTop: 10,
    marginTop: 10,
  },
  grandTotalLabel: {
    fontSize: 20,
    fontWeight: 'bold',
    color: '#333',
  },
  grandTotalValue: {
    fontSize: 20,
    fontWeight: 'bold',
    color: '#007bff',
  },
  clearCartButton: {
    backgroundColor: '#dc3545',
    padding: 15,
    borderRadius: 10,
    alignItems: 'center',
    marginTop: 20,
  },
  clearCartButtonText: {
    color: '#fff',
    fontSize: 18,
    fontWeight: 'bold',
  },
});

export default CartView;
