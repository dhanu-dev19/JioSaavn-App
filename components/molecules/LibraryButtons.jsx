import React from 'react'
import { View,TouchableOpacity,Text, StyleSheet } from 'react-native'
import Ionicons from 'react-native-vector-icons/Ionicons';


function LibraryButtons({Icon,name,
  arrowIcon,
  Count,button}) {
  return (
    <TouchableOpacity style={styles.rowItem} onPress={() => console.log('Liked Songs')}>
            <View style={styles.rowLeft}>
              {Icon}
              <Text style={styles.rowText}>{name}</Text>
            </View>
            <View style={styles.rowRight}>
              {button}
            {Count >= 0 && <Text style={styles.countText}>{Count}</Text>}
              <Ionicons name="chevron-forward" size={18} color="#9ca3af" />
            </View>
          </TouchableOpacity>
  )
}

const styles = StyleSheet.create({
   rowItem: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
    paddingHorizontal: 18,
    paddingVertical: 15,
    borderBottomWidth: StyleSheet.hairlineWidth,
    borderBottomColor: '#454a56',
  },
  lastRowItem: {
    borderBottomWidth: 0,
  },
  rowLeft: {
    flexDirection: 'row',
    alignItems: 'center',
  },
  rowIcon: {
    width: 30,
  },
  rowRight: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: 10,
  },
  rowText: {
    color: '#f3f4f6',
    fontSize: 16,
    fontWeight: '500',
    marginLeft: 8,
  },
  countText: {
    color: '#9ca3af',
    fontSize: 14,
    minWidth: 16,
    textAlign: 'right',
  },

})
export default LibraryButtons
