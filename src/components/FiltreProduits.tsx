import React, { useState, useEffect } from 'react';
import { View, Text, StyleSheet, TextInput, TouchableOpacity, ScrollView } from 'react-native';
import { Picker } from '@react-native-picker/picker';

/**
 * @interface FilterCriteria
 * Définit la structure des critères de filtrage et de tri.
 */
export interface FilterCriteria {
  category: string | null;
  minPrice: number | null;
  maxPrice: number | null;
  sortOption: 'none' | 'name_asc' | 'name_desc' | 'price_asc' | 'price_desc';
}

/**
 * @interface FiltreProduitsProps
 * Définit les props pour le composant FiltreProduits.
 */
interface FiltreProduitsProps {
  /** Liste des catégories disponibles pour le filtrage. */
  categories: string[];
  /** Callback appelé lorsque les filtres sont appliqués ou réinitialisés. */
  onApplyFilters: (filters: FilterCriteria) => void;
  /** Critères de filtrage initiaux pour pré-remplir le formulaire (optionnel). */
  initialFilters?: FilterCriteria;
}

/**
 * Composant FiltreProduits
 * Permet de filtrer et de trier un catalogue de produits par catégorie, plage de prix et option de tri.
 */
const FiltreProduits: React.FC<FiltreProduitsProps> = ({ categories, onApplyFilters, initialFilters }) => {
  // États locaux pour gérer les sélections de l'utilisateur
  const [selectedCategory, setSelectedCategory] = useState<string | null>(initialFilters?.category || null);
  const [minPrice, setMinPrice] = useState<string>(initialFilters?.minPrice?.toString() || '');
  const [maxPrice, setMaxPrice] = useState<string>(initialFilters?.maxPrice?.toString() || '');
  const [sortOption, setSortOption] = useState<FilterCriteria['sortOption']>(initialFilters?.sortOption || 'none');

  // Met à jour les états locaux si les filtres initiaux changent (par exemple, si le parent réinitialise les filtres)
  useEffect(() => {
    setSelectedCategory(initialFilters?.category || null);
    setMinPrice(initialFilters?.minPrice?.toString() || '');
    setMaxPrice(initialFilters?.maxPrice?.toString() || '');
    setSortOption(initialFilters?.sortOption || 'none');
  }, [initialFilters]);

  /**
   * Gère l'application des filtres. Parse les valeurs et appelle le callback onApplyFilters.
   */
  const handleApplyFilters = () => {
    const parsedMinPrice = minPrice ? parseFloat(minPrice) : null;
    const parsedMaxPrice = maxPrice ? parseFloat(maxPrice) : null;

    onApplyFilters({
      category: selectedCategory,
      minPrice: parsedMinPrice && !isNaN(parsedMinPrice) ? parsedMinPrice : null,
      maxPrice: parsedMaxPrice && !isNaN(parsedMaxPrice) ? parsedMaxPrice : null,
      sortOption,
    });
  };

  /**
   * Réinitialise tous les filtres à leurs valeurs par défaut et appelle le callback onApplyFilters.
   */
  const handleResetFilters = () => {
    setSelectedCategory(null);
    setMinPrice('');
    setMaxPrice('');
    setSortOption('none');
    onApplyFilters({
      category: null,
      minPrice: null,
      maxPrice: null,
      sortOption: 'none',
    });
  };

  return (
    <ScrollView style={styles.container} contentContainerStyle={styles.contentContainer}>
      <Text style={styles.header}>Filtrer et Trier les Produits</Text>

      {/* Section de filtrage par catégorie */}
      <View style={styles.filterSection}>
        <Text style={styles.label}>Catégorie :</Text>
        <View style={styles.pickerContainer}>
          <Picker
            selectedValue={selectedCategory}
            onValueChange={(itemValue) => setSelectedCategory(itemValue)}
            style={styles.picker}
            itemStyle={styles.pickerItem}
          >
            <Picker.Item label="Toutes les catégories" value={null} />
            {categories.map((cat) => (
              <Picker.Item key={cat} label={cat} value={cat} />
            ))}
          </Picker>
        </View>
      </View>

      {/* Section de filtrage par plage de prix */}
      <View style={styles.filterSection}>
        <Text style={styles.label}>Plage de Prix :</Text>
        <View style={styles.priceInputsContainer}>
          <TextInput
            style={styles.priceInput}
            keyboardType="numeric"
            placeholder="Min"
            value={minPrice}
            onChangeText={setMinPrice}
            accessibilityLabel="Prix minimum"
          />
          <Text style={styles.priceSeparator}>-</Text>
          <TextInput
            style={styles.priceInput}
            keyboardType="numeric"
            placeholder="Max"
            value={maxPrice}
            onChangeText={setMaxPrice}
            accessibilityLabel="Prix maximum"
          />
        </View>
      </View>

      {/* Section d'options de tri */}
      <View style={styles.filterSection}>
        <Text style={styles.label}>Trier par :</Text>
        <View style={styles.pickerContainer}>
          <Picker
            selectedValue={sortOption}
            onValueChange={(itemValue: FilterCriteria['sortOption']) => setSortOption(itemValue)}
            style={styles.picker}
            itemStyle={styles.pickerItem}
          >
            <Picker.Item label="Aucun" value="none" />
            <Picker.Item label="Nom (A-Z)" value="name_asc" />
            <Picker.Item label="Nom (Z-A)" value="name_desc" />
            <Picker.Item label="Prix (Croissant)" value="price_asc" />
            <Picker.Item label="Prix (Décroissant)" value="price_desc" />
          </Picker>
        </View>
      </View>

      {/* Boutons d'action */}
      <View style={styles.buttonContainer}>
        <TouchableOpacity style={styles.applyButton} onPress={handleApplyFilters} accessibilityLabel="Appliquer les filtres">
          <Text style={styles.buttonText}>Appliquer les Filtres</Text>
        </TouchableOpacity>
        <TouchableOpacity style={styles.resetButton} onPress={handleResetFilters} accessibilityLabel="Réinitialiser les filtres">
          <Text style={styles.buttonText}>Réinitialiser</Text>
        </TouchableOpacity>
      </View>
    </ScrollView>
  );
};

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: '#f8f8f8',
  },
  contentContainer: {
    padding: 20,
    paddingBottom: 40, // Add some padding at the bottom for scrollability
  },
  header: {
    fontSize: 24,
    fontWeight: 'bold',
    marginBottom: 25,
    color: '#333',
    textAlign: 'center',
  },
  filterSection: {
    marginBottom: 20,
    backgroundColor: '#fff',
    borderRadius: 10,
    padding: 15,
    shadowColor: '#000',
    shadowOffset: { width: 0, height: 1 },
    shadowOpacity: 0.1,
    shadowRadius: 2,
    elevation: 3,
  },
  label: {
    fontSize: 16,
    fontWeight: '600',
    marginBottom: 10,
    color: '#555',
  },
  pickerContainer: {
    borderColor: '#ddd',
    borderWidth: 1,
    borderRadius: 8,
    overflow: 'hidden', // Ensures the picker's content respects border radius
    backgroundColor: '#f9f9f9',
  },
  picker: {
    height: 50,
    width: '100%',
    color: '#333',
  },
  pickerItem: {
    fontSize: 16, // Adjust font size for picker items if needed
  },
  priceInputsContainer: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'space-between',
  },
  priceInput: {
    flex: 1,
    height: 45,
    borderColor: '#ddd',
    borderWidth: 1,
    borderRadius: 8,
    paddingHorizontal: 15,
    fontSize: 16,
    backgroundColor: '#f9f9f9',
    color: '#333',
  },
  priceSeparator: {
    marginHorizontal: 10,
    fontSize: 18,
    color: '#777',
  },
  buttonContainer: {
    flexDirection: 'row',
    justifyContent: 'space-around',
    marginTop: 30,
    marginBottom: 20,
  },
  applyButton: {
    backgroundColor: '#007bff',
    paddingVertical: 12,
    paddingHorizontal: 25,
    borderRadius: 25,
    alignItems: 'center',
    flex: 1,
    marginRight: 10,
    shadowColor: '#007bff',
    shadowOffset: { width: 0, height: 4 },
    shadowOpacity: 0.3,
    shadowRadius: 5,
    elevation: 5,
  },
  resetButton: {
    backgroundColor: '#dc3545',
    paddingVertical: 12,
    paddingHorizontal: 25,
    borderRadius: 25,
    alignItems: 'center',
    flex: 1,
    marginLeft: 10,
    shadowColor: '#dc3545',
    shadowOffset: { width: 0, height: 4 },
    shadowOpacity: 0.3,
    shadowRadius: 5,
    elevation: 5,
  },
  buttonText: {
    color: '#fff',
    fontSize: 16,
    fontWeight: 'bold',
  },
});

export default FiltreProduits;
