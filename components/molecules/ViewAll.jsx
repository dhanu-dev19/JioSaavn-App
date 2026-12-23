import React, { useCallback } from 'react';
import { View, Text, FlatList, Image, StyleSheet, Pressable } from 'react-native';
import { SafeAreaView } from 'react-native-safe-area-context';
import Ionicons from 'react-native-vector-icons/Ionicons';
import Title from '../atoms/Title';
import IconButton from '../atoms/IconButton';

function ViewAll({ route, navigation }) {

  const { title = 'All Songs', data = [] } = route.params?? {};


  const renderViewAll = useCallback(({item}) => {

    return(

      <View style={styles.card}>
        <Image source={{uri:item.image}} style={styles.image}/>
        <Text style={styles.songTitle} numberOfLines={1}>{item.musictitle}</Text>
      </View>

    )
  },[])

  return (
    <SafeAreaView style={styles.container}>

      <View style={styles.header}>
        <IconButton onPress={() => navigation.goBack()}
        Icon={ <Ionicons name="arrow-back" size={24} color="#fff" />}
          />
        <Title style={styles.title} text={title}/>
      </View>

      <FlatList
        data={data}
        keyExtractor={(item) => item.id}
        numColumns={2}
        contentContainerStyle={styles.list}
        renderItem={renderViewAll}
      />
    </SafeAreaView>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: '#242427'
  },
  header: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: 12,
    paddingHorizontal: 14,
    paddingVertical: 12,
  },
  title: {
    color: '#fff',
    fontSize: 20,
    fontWeight: '700'
  },
  list: { paddingHorizontal: 10 },
  card: { flex: 1, margin: 6 },
  image: { width: '100%', height: 150, borderRadius: 8 },
  songTitle: { color: '#fff', marginTop: 6, fontSize: 14, fontWeight: '500' },
});

export default ViewAll;