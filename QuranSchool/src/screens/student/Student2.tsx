import React from 'react';
import { View, Text, StyleSheet, ScrollView, TouchableOpacity, SafeAreaView, Dimensions } from 'react-native';

const G = "#15803D";
const G_LIGHT = "#F0F7F1";
const GOLD = "#D4AF37";
const SCREEN_WIDTH = Dimensions.get('window').width;

export default function QuranTrackerScreen() {
  // Mock data for the 114 Surah grid (showing numbers 85 to 114 like your UI mockup)
  const surahs = Array.from({ length: 30 }, (_, i) => 85 + i);

  // Mock data for the 56-day revision heatmap matrix (7 rows for days of the week, 8 columns)
  const heatmapRows = Array.from({ length: 7 }, () => 
    Array.from({ length: 8 }, () => Math.floor(Math.random() * 4)) // 0: empty, 1: light green, 2: medium, 3: dark green
  );

  const dayLabels = ['س', 'ح', 'ن', 'ث', 'ر', 'خ', 'ج'];

  return (
    <SafeAreaView style={styles.container}>
      <ScrollView showsVerticalScrollIndicator={false} contentContainerStyle={styles.scrollContent}>
        
        {/* Top Status Tabs */}
        <View style={styles.topTabsContainer}>
          <View style={[styles.tabBadge, styles.activeTab]}>
            <Text style={styles.activeTabText}>85 محفوظة 🟢</Text>
          </View>
          <View style={styles.tabBadge}>
            <Text style={styles.tabSubText}>12 قيد الحفظ 🟡</Text>
          </View>
          <View style={styles.tabBadge}>
            <Text style={styles.tabSubText}>17 لم تبدأ ⚪</Text>
          </View>
        </View>

        {/* Surah Selection Grid Section */}
        <View style={styles.sectionCard}>
          <Text style={styles.sectionTitle}>السور — ١١٤</Text>
          
          <View style={styles.surahGrid}>
            {surahs.map((num) => {
              // Highlight a few randomly to look like the mock design
              const isCompleted = num % 3 === 0; 
              return (
                <TouchableOpacity 
                  key={num} 
                  style={[
                    styles.surahBox, 
                    isCompleted && { backgroundColor: '#F9F9F9', borderColor: '#EAEAEA' }
                  ]}
                >
                  <Text style={[styles.surahNumber, isCompleted && { color: '#999' }]}>{num}</Text>
                </TouchableOpacity>
              );
            })}
          </View>
          
          {/* Pagination Indicators */}
          <View style={styles.paginationRow}>
            <View style={styles.dot} />
            <View style={[styles.dot, styles.activeDot]} />
            <View style={styles.dot} />
          </View>
        </View>

        {/* Revision Heatmap Activity Section */}
        <View style={styles.sectionCard}>
          <View style={styles.heatmapHeaderRow}>
            <Text style={styles.heatmapSubTitle}>آخر ٥٦ يوماً</Text>
            <Text style={styles.sectionTitle}>نشاط المراجعة</Text>
          </View>

          {/* Matrix Grid Row */}
          <View style={styles.heatmapWrapper}>
            {/* Heatmap Blocks */}
            <View style={styles.matrixContainer}>
              {heatmapRows.map((row, rowIndex) => (
                <View key={rowIndex} style={styles.matrixRow}>
                  {row.map((val, colIndex) => {
                    let cellColor = '#E8EBF0'; // Empty state default
                    if (val === 1) cellColor = '#A7F3D0';
                    if (val === 2) cellColor = '#34D399';
                    if (val === 3) cellColor = G;

                    return <View key={colIndex} style={[styles.heatmapCell, { backgroundColor: cellColor }]} />;
                  })}
                </View>
              ))}
            </View>

            {/* Days of Week Vertical Labels */}
            <View style={styles.daysLabelColumn}>
              {dayLabels.map((day, idx) => (
                <Text key={idx} style={styles.dayText}>{day}</Text>
              ))}
            </View>
          </View>

          {/* Heatmap Legend */}
          <View style={styles.legendRow}>
            <Text style={styles.legendText}>كثير</Text>
            <View style={[styles.miniCell, { backgroundColor: G }]} />
            <View style={[styles.miniCell, { backgroundColor: '#34D399' }]} />
            <View style={[styles.miniCell, { backgroundColor: '#A7F3D0' }]} />
            <View style={[styles.miniCell, { backgroundColor: '#E8EBF0' }]} />
            <Text style={styles.legendText}>قليل</Text>
          </View>
        </View>

      </ScrollView>
    </SafeAreaView>
  );
}

const styles = StyleSheet.create({
  container: { flex: 1, backgroundColor: '#F6F8FA' },
  scrollContent: { padding: 16, paddingBottom: 40 },
  
  topTabsContainer: { 
    flexDirection: 'row-reverse', 
    justifyContent: 'space-between', 
    marginBottom: 16, 
    marginTop: 10 
  },
  tabBadge: { 
    backgroundColor: '#FFF', 
    paddingVertical: 8, 
    paddingHorizontal: 12, 
    borderRadius: 20, 
    elevation: 1,
    shadowColor: '#000',
    shadowOpacity: 0.05,
    shadowRadius: 2,
    borderWidth: 1,
    borderColor: '#EFEFEF'
  },
  activeTab: { backgroundColor: G_LIGHT, borderColor: G },
  activeTabText: { color: G, fontSize: 12, fontWeight: 'bold' },
  tabSubText: { color: '#666', fontSize: 12 },

  sectionCard: { 
    backgroundColor: '#FFF', 
    borderRadius: 20, 
    padding: 16, 
    marginBottom: 16,
    elevation: 2,
    shadowColor: '#000',
    shadowOffset: { width: 0, height: 1 },
    shadowOpacity: 0.05,
    shadowRadius: 4,
  },
  sectionTitle: { fontSize: 16, fontWeight: 'bold', color: '#1A1A1A', textAlign: 'right', marginBottom: 14 },
  
  surahGrid: { 
    flexDirection: 'row', 
    flexWrap: 'wrap', 
    justifyContent: 'center',
    gap: 6
  },
  surahBox: { 
    width: (SCREEN_WIDTH - 80) / 6, 
    height: 40, 
    borderWidth: 1, 
    borderColor: '#DCDCDC', 
    borderRadius: 8, 
    justifyContent: 'center', 
    alignItems: 'center',
    backgroundColor: '#FFF'
  },
  surahNumber: { fontSize: 13, fontWeight: '600', color: '#333' },
  
  paginationRow: { flexDirection: 'row', justifyContent: 'center', alignItems: 'center', marginTop: 15, gap: 6 },
  dot: { width: 6, height: 6, borderRadius: 3, backgroundColor: '#DDD' },
  activeDot: { width: 14, backgroundColor: G, borderRadius: 3 },

  heatmapHeaderRow: { flexDirection: 'row-reverse', justifyContent: 'space-between', alignItems: 'center', marginBottom: 14 },
  heatmapSubTitle: { color: '#B8952E', fontSize: 12, fontWeight: '600' },
  
  heatmapWrapper: { flexDirection: 'row', justifyContent: 'flex-end', marginTop: 5 },
  matrixContainer: { marginRight: 10, gap: 4 },
  matrixRow: { flexDirection: 'row', gap: 4 },
  heatmapCell: { width: 28, height: 18, borderRadius: 3 },
  
  daysLabelColumn: { justifyContent: 'space-between', paddingVertical: 2 },
  dayText: { fontSize: 11, color: '#888', textAlign: 'center', width: 15 },

  legendRow: { flexDirection: 'row', justifyContent: 'flex-start', alignItems: 'center', marginTop: 15, gap: 4 },
  legendText: { fontSize: 11, color: '#999', marginHorizontal: 4 },
  miniCell: { width: 12, height: 12, borderRadius: 2 }
});