import React from 'react';
import {
  View,
  Text,
  FlatList,
  Image,
  StyleSheet,
  Pressable,
} from 'react-native';
import Ionicons from 'react-native-vector-icons/Ionicons';
import Card from '../atoms/Card';
import { useNavigation } from '@react-navigation/native';

function MusicSection({
  title,
  data=[],
  onPressItem,
  onPressViewAll,
  cardSize = 150,
  showViewAll = false,
}) {

  const navigation = useNavigation();



  return (
    <View style={styles.sectionContainer}>
      {title || showViewAll ? (
        <View style={styles.headerRow}>

          {title ? <Text style={styles.sectionTitle}>{title}</Text> : <View />}

          {showViewAll ? (
            <Pressable style={styles.viewAllButton} onPress={() => navigation.navigate('ViewAll', { title, data })}>
              <Text style={styles.viewAllText}>View All</Text>
              <Ionicons name="chevron-forward" size={16} color="#d1d5db" />
            </Pressable>
          ) : null}
        </View>
      ) : null}

      <FlatList
        horizontal
        showsHorizontalScrollIndicator={false}
        data={data}
        keyExtractor={(item) => item.id}
        ListEmptyComponent={()=>(<Text style={{color:'#fff', fontSize:15
        }}>List is Empty</Text>)}
        contentContainerStyle={styles.listContent}
        ItemSeparatorComponent={() => <View style={styles.separator} />}
        renderItem={({ item }) => (
          <Card item={item} cardSize={cardSize}/>
        )}
      />
    </View>
  );
}

const styles = StyleSheet.create({
  sectionContainer: {
    marginTop: 18,
  },
  headerRow: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
    paddingHorizontal: 14,
    marginBottom: 12,
  },
  sectionTitle: {
    color: '#ffffff',
    fontSize: 22,
    fontWeight: '700',
  },
  viewAllButton: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: 2,
  },
  viewAllText: {
    color: '#d1d5db',
    fontSize: 14,
    fontWeight: '600',
  },
  listContent: {
    paddingHorizontal: 14,
  },
  separator: {
    width: 14,
  },
  coverImage: {
    borderRadius: 8,
    backgroundColor: '#373a42',
    marginBottom: 8,
  },
  musicTitle: {
    color: '#f3f4f6',
    fontSize: 15,
    fontWeight: '600',
  },
  musicWriter: {
    color: '#9ca3af',
    fontSize: 13,
    marginTop: 2,
  },
});

export default MusicSection;