import { View, Text, Image, KeyboardAvoidingView, Platform, Dimensions } from 'react-native'
import React from 'react'
import { SafeAreaView } from 'react-native-safe-area-context'
import { colors } from '@/constants/colors'
import usePersonaSelector from '@/store/persona-selector'
import MessageInput from '../../components/atoms/message-input'

export default function ChatInitalisation() {
  const { persona } = usePersonaSelector();
  return (
    <SafeAreaView style={{ flex: 1, backgroundColor: colors.white }}>
      <KeyboardAvoidingView
        behavior={Platform.OS === 'ios' ? 'padding' : 'height'}
        keyboardVerticalOffset={Platform.OS === 'ios' ? 100 : undefined}
        style={{
          flex: 1,
          width: Dimensions.get('window').width,
          paddingHorizontal: 16,
          alignItems: 'center',
          justifyContent: 'center',
        }}
      >

        <Image
          source={require('~/icon.png')}
          style={{
            width: 100,
            height: 100,
          }}
        />
        <Text style={{ fontWeight: '600', fontSize: 20, marginTop: 12, }}>Your Chat with {persona || "Chatbot"}</Text>
        <Text style={{ width: '50%', textAlign: 'center', opacity: 0.4, fontWeight: '400', fontSize: 16 }}>
          Send a message to start conversation
        </Text>
        <MessageInput />
      </KeyboardAvoidingView>
    </SafeAreaView>
  )
}