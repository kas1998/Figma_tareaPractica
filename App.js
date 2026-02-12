import React from 'react';
import { 
  SafeAreaView, 
  View, 
  Text, 
  StyleSheet, 
  StatusBar, 
  TouchableOpacity, 
  Platform, 
  Dimensions 
} from 'react-native';
import { Ionicons, MaterialCommunityIcons } from '@expo/vector-icons';

const PRIMARY = '#00a680';
const LIGHT_GRAY = '#E5E7EB';
const DARK_TEXT = '#1F2937';
const MEDIUM_GRAY = '#6B7280';
const WHITE = '#FFFFFF';

const { width } = Dimensions.get('window');

export default function App() {
  return (
    <SafeAreaView style={styles.safeArea}>
      <StatusBar barStyle="light-content" backgroundColor={PRIMARY} />
      {/* Header */}
      <View style={styles.header}>
        <Ionicons name="arrow-back" size={24} color={WHITE} style={styles.headerIcon} />
        <Text style={styles.headerText}>Check General</Text>
      </View>

      {/* Main Content */}
      <View style={styles.container}>
        {/* Titles */}
        <Text style={styles.title}>Tus resultados</Text>
        <Text style={styles.subtitle}>Análisis completo de tu salud</Text>

        {/* Score Card */}
        <View style={styles.scoreCard}>
          <View style={styles.checkCircle}>
            <Ionicons name="checkmark" size={32} color={PRIMARY} />
          </View>
          <Text style={styles.scoreNumber}>50</Text>
          <Text style={styles.scoreLabel}>Puntuación de salud</Text>
          <View style={styles.badge}>
            <Text style={styles.badgeText}>Normal</Text>
          </View>
        </View>

        {/* Data Summary Card */}
        <View style={styles.summaryCard}>
          <View style={styles.summaryHeader}>
            <MaterialCommunityIcons name="check-circle" size={20} color={PRIMARY} />
            <Text style={styles.summaryTitle}>Resumen de tus datos</Text>
          </View>
          <View style={styles.summaryRow}>
            <Text style={styles.summaryLabel}>IMC</Text>
            <Text style={styles.summaryValue}>39.9 - Obesidad</Text>
          </View>
          <View style={styles.summaryRow}>
            <Text style={styles.summaryLabel}>Horas de sueño</Text>
            <Text style={styles.summaryValue}>4h/noche</Text>
          </View>
          <View style={styles.summaryRow}>
            <Text style={styles.summaryLabel}>Hidratación</Text>
            <Text style={styles.summaryValue}>0 vasos/día</Text>
          </View>
          <View style={styles.summaryRow}>
            <Text style={styles.summaryLabel}>Actividad</Text>
            <Text style={styles.summaryValue}>Sedentario</Text>
          </View>
        </View>

        {/* Recommendation */}
        <View style={styles.recommendation}>
          <Text style={styles.recommendationTitle}>Recomendaciones personalizadas</Text>
          <Text style={styles.recommendationText}>TEXTO DE IA CON LA RECOMENDACION</Text>
        </View>
      </View>

      {/* Footer Buttons */}
      <View style={styles.footer}>
        <TouchableOpacity style={styles.buttonSecondary}>
          <Text style={styles.buttonSecondaryText}>Atras</Text>
        </TouchableOpacity>
        <TouchableOpacity style={styles.buttonPrimary}>
          <Text style={styles.buttonPrimaryText}>Continuar</Text>
        </TouchableOpacity>
      </View>
    </SafeAreaView>
  );
}

const styles = StyleSheet.create({
  safeArea: {
    flex: 1,
    backgroundColor: WHITE,
  },
  header: {
    flexDirection: 'row',
    alignItems: 'center',
    backgroundColor: PRIMARY,
    paddingTop: Platform.OS === 'android' ? StatusBar.currentHeight : 0,
    paddingHorizontal: 16,
    paddingBottom: 16,
    // Para cubrir el borde superior
  },
  headerIcon: {
    marginRight: 8,
  },
  headerText: {
    color: WHITE,
    fontSize: 18,
    fontWeight: '600',
    letterSpacing: 0.2,
  },
  container: {
    flex: 1,
    paddingHorizontal: 24,
    paddingTop: 24,
  },
  title: {
    color: DARK_TEXT,
    fontSize: 24,
    fontWeight: 'bold',
    marginBottom: 4,
  },
  subtitle: {
    color: MEDIUM_GRAY,
    fontSize: 16,
    fontWeight: '400',
    marginBottom: 24,
  },
  scoreCard: {
    backgroundColor: PRIMARY,
    borderRadius: 20,
    alignItems: 'center',
    paddingVertical: 24,
    marginBottom: 24,
    shadowColor: PRIMARY,
    shadowOffset: { width: 0, height: 8 },
    shadowOpacity: 0.15,
    shadowRadius: 16,
    elevation: 8,
  },
  checkCircle: {
    backgroundColor: WHITE,
    borderRadius: 32,
    width: 56,
    height: 56,
    alignItems: 'center',
    justifyContent: 'center',
    marginBottom: 8,
    shadowColor: PRIMARY,
    shadowOffset: { width: 0, height: 2 },
    shadowOpacity: 0.12,
    shadowRadius: 4,
    elevation: 2,
  },
  scoreNumber: {
    color: WHITE,
    fontSize: 40,
    fontWeight: 'bold',
    marginBottom: 4,
  },
  scoreLabel: {
    color: WHITE,
    fontSize: 16,
    fontWeight: '500',
    marginBottom: 8,
  },
  badge: {
    backgroundColor: 'rgba(255,255,255,0.2)',
    borderRadius: 12,
    paddingHorizontal: 16,
    paddingVertical: 4,
  },
  badgeText: {
    color: WHITE,
    fontSize: 14,
    fontWeight: '500',
  },
  summaryCard: {
    backgroundColor: WHITE,
    borderRadius: 16,
    padding: 16,
    marginBottom: 24,
    // Sombra para iOS
    shadowColor: '#000',
    shadowOffset: { width: 0, height: 4 },
    shadowOpacity: 0.12,
    shadowRadius: 8,
    // Elevación para Android
    elevation: 4,
  },
  summaryHeader: {
    flexDirection: 'row',
    alignItems: 'center',
    marginBottom: 12,
  },
  summaryTitle: {
    color: DARK_TEXT,
    fontSize: 16,
    fontWeight: '600',
    marginLeft: 6,
  },
  summaryRow: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    marginBottom: 6,
  },
  summaryLabel: {
    color: MEDIUM_GRAY,
    fontStyle: 'italic',
    fontSize: 15,
    fontWeight: '400',
  },
  summaryValue: {
    color: DARK_TEXT,
    fontSize: 15,
    fontWeight: '400',
  },
  recommendation: {
    marginBottom: 24,
  },
  recommendationTitle: {
    color: DARK_TEXT,
    fontSize: 16,
    fontWeight: '600',
    marginBottom: 4,
  },
  recommendationText: {
    color: MEDIUM_GRAY,
    fontSize: 15,
    fontWeight: '400',
  },
  footer: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    paddingHorizontal: 24,
    paddingBottom: Platform.OS === 'ios' ? 24 : 16,
    backgroundColor: WHITE,
  },
  buttonSecondary: {
    flex: 1,
    backgroundColor: LIGHT_GRAY,
    borderRadius: 12,
    height: 48,
    justifyContent: 'center',
    alignItems: 'center',
    marginRight: 12,
  },
  buttonSecondaryText: {
    color: DARK_TEXT,
    fontSize: 16,
    fontWeight: '500',
  },
  buttonPrimary: {
    flex: 1,
    backgroundColor: PRIMARY,
    borderRadius: 12,
    height: 48,
    justifyContent: 'center',
    alignItems: 'center',
    marginLeft: 12,
  },
  buttonPrimaryText: {
    color: WHITE,
    fontSize: 16,
    fontWeight: '500',
  },
});