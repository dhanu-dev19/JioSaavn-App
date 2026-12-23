import React, { useCallback, useState } from 'react'
import { Text, TextInput, View,TouchableOpacity, StyleSheet ,FlatList,Image} from 'react-native'
import { SafeAreaView } from 'react-native-safe-area-context'
import Ionicons from 'react-native-vector-icons/Ionicons';
import { CHANNELS } from '../data/musicData';

function Search() {

  const [searchQuery, setSearchQuery] = useState('');

  const renderChannelItem  =  useCallback(({item}) => (
    <TouchableOpacity
      activeOpacity={0.85}
      style={[styles.card, { backgroundColor: item.color }]}
      onPress={() => console.log(item.title)}
    >
      <Text style={styles.cardTitle}>{item.title}</Text>
      <Image source={{ uri: item.image }} style={styles.cardImage} />
    </TouchableOpacity>
  ), [])

  console.log(renderChannelItem);
  return (
    <SafeAreaView style={styles.container}>
      <View style={styles.searchBar}>
        <Ionicons name="search-outline" size={22} color="#1f2937" />
        <TextInput
          style={styles.searchInput}
          placeholder="Music, Artists, and Podcasts Search"
          placeholderTextColor="#6b7280"
          value={searchQuery}
          onChangeText={setSearchQuery}
        />
        <TouchableOpacity onPress={() => console.log('Voice Search')}>
          <Ionicons name="mic-outline" size={22} color="#1f2937" />
        </TouchableOpacity>
      </View>


      <Text style={styles.sectionTitle}>Channel</Text>
      <FlatList
        data={CHANNELS}
        renderItem={renderChannelItem}
        keyExtractor={(item) => item.id}
        numColumns={2}
        columnWrapperStyle={styles.row}
        contentContainerStyle={styles.listContent}
        showsVerticalScrollIndicator={false}
      />
    </SafeAreaView>
  )
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: '#262930',
    paddingHorizontal: 14,
  },
  searchBar: {
    flexDirection: 'row',
    alignItems: 'center',
    backgroundColor: '#ffffff',
    borderRadius: 10,
    paddingHorizontal: 14,
    paddingVertical: 10,
    marginTop: 12,
    marginBottom: 20,
    gap: 10,
  },
  searchInput: {
    flex: 1,
    fontSize: 16,
    color: '#111827',
    paddingVertical: 0,
  },
  sectionTitle: {
    fontSize: 22,
    fontWeight: '700',
    color: '#ffffff',
    marginBottom: 14,
  },
  listContent: {
    paddingBottom: 24,
  },
  row: {
    justifyContent: 'space-between',
    marginBottom: 12,
  },
  card: {
    width: '48.5%',
    height: 118,
    borderRadius: 8,
    overflow: 'hidden',
    alignItems: 'center',
    paddingTop: 12,
  },
  cardTitle: {
    color: '#ffffff',
    fontSize: 16,
    fontWeight: '600',
    marginBottom: 8,
    zIndex: 1,
  },
  cardImage: {
    width: '68%',
    height: 74,
    borderRadius: 8,
    transform: [{ rotate: '-6deg' }],
    marginTop: 6,
  },
})

export default Search
