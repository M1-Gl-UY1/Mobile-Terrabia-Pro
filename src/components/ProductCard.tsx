import { AlertCircle, ChartBar, Eye, Pencil } from 'lucide-react-native';
import React from 'react';
import { View, Text, StyleSheet, Image, TouchableOpacity } from 'react-native';

// Définition des types TypeScript (facultatif mais bonne pratique)
export interface ProductCardProps {
  name: string;
  imageUrl: string;
  stock: number;
  orders: number; 
  interaction: number; 
}

const ProductCard = ({ name, imageUrl, stock, orders, interaction }:ProductCardProps) => {

    
  const accentColor = '#FF8C00'; 

  return (
    <View style={styles.card}>
      
      {/* 1. Colonne de l'Image et du Bouton Preview */}
      <View style={styles.imageColumn}>
        <Image 
          source={{ uri: imageUrl }} 
          style={styles.productImage} 
          accessibilityLabel={`Image de ${name}`}
        />
        <TouchableOpacity style={[styles.previewButton, { borderColor: accentColor }]}>
        <Eye size={16} color={accentColor} />
          <Text style={[styles.previewText, { color: accentColor }]}>Preview</Text>
        </TouchableOpacity>
      </View>

      {/* 2. Colonne des Détails du Produit */}
      <View style={styles.detailsColumn}>
        <Text style={styles.productName}>Nom : {name}</Text>
        
        {/* Lignes de Données */}
        <View style={styles.dataRow}>
          <Text style={styles.dataLabel}>Stock</Text>
          <Text style={[styles.dataValue, { color: accentColor }]}>{stock.toString().padStart(2, '0')}</Text>
        </View>

        <View style={styles.dataRow}>
          <Text style={styles.dataLabel}>Commandes</Text>
          <Text style={[styles.dataValue, { color: accentColor }]}>{orders.toString().padStart(2, '0')}</Text>
        </View>

        <View style={styles.dataRow}>
          <Text style={styles.dataLabel}>Interaction</Text>
          <Text style={[styles.dataValue, { color: accentColor }]}>{interaction.toString().padStart(2, '0')}</Text>
        </View>
      </View>
      
      {/* 3. Colonne des Actions/Icônes */}
      <View style={styles.actionsColumn}>
        <TouchableOpacity style={styles.actionIcon}>
          <ChartBar size={24} color="#666" />
        </TouchableOpacity>
        
        <TouchableOpacity style={styles.actionIcon}>
          <Pencil size={24} color="#666" />
        </TouchableOpacity>
        
        {/* L'icône d'alerte semble être inactive ou de couleur plus claire */}
        <TouchableOpacity style={styles.actionIcon}>
          <AlertCircle size={24} color="#ccc" /> 
        </TouchableOpacity>
      </View>
    </View>
  );
};

const styles = StyleSheet.create({
  card: {
    flexDirection: 'row',
    backgroundColor: 'white',
    borderRadius: 8,
    padding: 10,
    margin: 10,
    shadowColor: '#000',
    shadowOffset: { width: 0, height: 2 },
    shadowOpacity: 0.1,
    shadowRadius: 4,
    elevation: 3,
    alignItems: 'center',
    minHeight: 120,
  },
  // --- Colonne de l'Image ---
  imageColumn: {
    alignItems: 'center',
    marginRight: 15,
    width: 90, // Largeur fixe pour la colonne image
  },
  productImage: {
    width: 80,
    height: 80,
    borderRadius: 8,
    marginBottom: 5,
    // La couleur orange est un filtre, pour simuler cela j'utilise le style de l'image
    backgroundColor: '#FF8C00', 
    opacity: 0.6, 
  },
  previewButton: {
    flexDirection: 'row',
    alignItems: 'center',
    paddingHorizontal: 8,
    paddingVertical: 3,
    borderRadius: 4,
    borderWidth: 1,
    backgroundColor: 'transparent',
  },
  previewText: {
    fontSize: 12,
    fontWeight: '600',
    marginLeft: 4,
  },
  // --- Colonne des Détails (Nom et Stats) ---
  detailsColumn: {
    flex: 1, // Prend l'espace restant
    justifyContent: 'space-between',
    paddingVertical: 5,
  },
  productName: {
    fontWeight: 'bold',
    fontSize: 14,
    marginBottom: 8,
    color: '#333',
  },
  dataRow: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    marginBottom: 4,
    alignItems: 'center',
  },
  dataLabel: {
    fontSize: 12,
    color: '#666',
    width: 80, // Largeur fixe pour aligner les valeurs
  },
  dataValue: {
    fontSize: 14,
    fontWeight: '700',
    textAlign: 'right',
  },
  // --- Colonne des Actions (Icônes) ---
  actionsColumn: {
    flexDirection: 'column',
    justifyContent: 'space-around',
    alignSelf: 'stretch',
    paddingLeft: 10,
  },
  actionIcon: {
    width: 35,
    height: 35,
    justifyContent: 'center',
    alignItems: 'center',
    marginVertical: 4,
    borderRadius: 4,
    backgroundColor: '#f2f2f2', // Couleur de fond gris clair pour les icônes
  },
});

export default ProductCard;