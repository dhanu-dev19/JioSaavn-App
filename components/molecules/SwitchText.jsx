import React from 'react'
import { View,Text, Switch,StyleSheet } from 'react-native'
function SwitchText({onValueChange, value=false,text="Default"}) {
  return (
      <View style={styles.switchRow}>
            <Text style={styles.switchTitle}>{text}</Text>
            <Switch
              trackColor={{ false: '#525660', true: '#1db992' }}
              thumbColor="#ffffff"
              value={value}
              onValueChange={onValueChange}
            />
          </View>
  )
}

const styles = StyleSheet.create({
  switchRow: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
    paddingHorizontal: 18,
    paddingVertical: 16,
    borderBottomWidth: StyleSheet.hairlineWidth,
    borderBottomColor: '#454a56',
  },
  switchTitle: {
    color: '#f3f4f6',
    fontSize: 16,
    fontWeight: '600',
  },
})
export default SwitchText
