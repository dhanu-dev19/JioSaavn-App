import React from "react"
import { TouchableOpacity,Text } from "react-native"

function ButtonUI({name,icon,textStyle,OpacityStyle,activeOpacity }){
    return(
       <TouchableOpacity activeOpacity={activeOpacity} style={OpacityStyle} onPress={() => console.log('Go Pro')}>
              {icon}
        <Text style={textStyle}>{name}</Text>
      </TouchableOpacity>
    )
  }

export default ButtonUI