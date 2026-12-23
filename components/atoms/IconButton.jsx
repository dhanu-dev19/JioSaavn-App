import React from 'react'
import { Pressable } from 'react-native'

function IconButton({style, onPress,Icon}) {
  return (
    <Pressable
     style={style}
     onPress={onPress}
    >
      {Icon}
    </Pressable>
  )
}

export default IconButton