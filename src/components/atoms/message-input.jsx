import { View, TextInput, Dimensions } from 'react-native'
import React from 'react'
import { colors } from '../../constants/colors'
import { Image } from 'lucide-react-native'

export default function MessageInput() {
  return (
    <View
      style={{
        flexDirection: 'row',
        width: Dimensions.get('window').width,
        position: 'absolute',
        bottom: 0,
        left: 0,
        alignItems: 'center',
        gap: 12,
        backgroundColor: colors.white,
        paddingHorizontal: 16,
        paddingVertical: 8,
        // borderWidth: 1,
      }}
    >
      <Image size={24} opacity={0.8} />
      <TextInput
        style={{
          flex: 1,
          borderWidth: 1,
          borderColor: colors.gray.light,
          borderRadius: 12,
          paddingHorizontal: 8,
          paddingVertical: 12,
          fontSize: 16,
          color: colors.black,
        }}
      />
    </View>
  )
}