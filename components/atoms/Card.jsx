import { useNavigation } from '@react-navigation/native';
import React from 'react'
import { Pressable,Image,Text,StyleSheet } from 'react-native'

function Card({item, cardSize,onPressItem}) {

  const navigation = useNavigation();
  return (
   <Pressable
            style={{ width: cardSize }}
            onPress={() => navigation.navigate("CardDetails",{item}) }
          >
            <Image
              source={{ uri: item.image }}
              style={[
                styles.coverImage,
                { width: cardSize, height: cardSize },
              ]}
            />
            <Text style={styles.musicTitle} numberOfLines={1}>
              {item.musictitle}
            </Text>
            {item.musicwriter ? (
              <Text style={styles.musicWriter} numberOfLines={1}>
                {item.musicwriter}
              </Text>
            ) : null}
          </Pressable>
  )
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



export default Card