import React from 'react'
import { Pressable,Text } from 'react-native'

function Button({
  style,
  onPress,
  text,
  textStyle,
  Icon,
  isActive
}) {
  return (
      <Pressable
          style={style}
          onPress={onPress}
          >
       <Text style={textStyle}>{text}</Text>
       {Icon}
  </Pressable>
  )
}

export default Button