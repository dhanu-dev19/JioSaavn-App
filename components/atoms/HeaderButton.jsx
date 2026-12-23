import React from 'react'
import { Pressable,Text } from 'react-native'

function HeaderButton({ text, onPress, isActive, }) {
  return (

   <Pressable
      onPress={onPress}
      style={{
        backgroundColor: isActive ? '#ffffff' : '#373a42',
        paddingHorizontal: 16,
        paddingVertical: 10,
        borderRadius: 8,
      }}
    >
      <Text style={{
        color: isActive ? '#000000' : '#ffffff',
        fontWeight: '600',
      }}>
        {text}
      </Text>
    </Pressable>
  )
}

export default HeaderButton
