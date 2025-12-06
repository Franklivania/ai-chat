import { View, Text, Image, FlatList, Pressable } from 'react-native'
import { SafeAreaView } from 'react-native-safe-area-context'
import { colors } from '@/constants/colors'
import persona from '@/data/persona.json'
import { persona_images } from '@/data/images'
import { ArrowRight } from 'lucide-react-native'
import { useState } from 'react'
import { mediumHaptics } from '@/lib/haptic'
import BackButton from '@/components/atoms/back-button'
import { Button } from '@/components/ui/button'
import { Link } from 'expo-router'
import usePersonaSelector from '@/store/persona-selector'

export default function SelectPersona() {
  const [selected, setSelected] = useState("Aristocrat");
  // const { setPersona } = usePersonaSelector();

  return (
    <SafeAreaView style={{ flex: 1, backgroundColor: colors.white, paddingHorizontal: 16 }}>
      <Image
        source={require('~/images/blur-bg.png')}
        style={{
          position: 'absolute',
          width: 420,
          height: 420,
          top: '50%',
          left: 0,
          transform: [
            { translateY: '-50%' }
          ],
          opacity: 0.4
        }}
      />
      <View style={{ flex: 1, marginVertical: 8, gap: 24, }}>
        <View style={{ flexDirection: 'row', alignItems: 'center', }}>
          <BackButton />
          <Text style={{ fontWeight: '600', fontSize: 24, textAlign: 'center', color: colors.peach.dark, marginLeft: 55 }}>Select Persona</Text>
        </View>

        <FlatList
          data={persona}
          keyExtractor={(item) => item.name}
          contentContainerStyle={{
            gap: 12
          }}
          renderItem={({ item }) => {
            const isActive = item.role === selected;

            return (
              <Pressable
                key={item.name}
                style={{
                  flexDirection: 'row',
                  alignItems: 'center',
                  gap: 24,
                  paddingVertical: 12,
                  backgroundColor: colors.peach.light,
                  borderRadius: 12,
                }}
                onPress={() => {
                  mediumHaptics();
                  setSelected(item.role)
                }}
              >
                <Image
                  source={persona_images[item.image]}
                  style={{
                    width: 52,
                    height: 52,
                  }}
                />

                <View>
                  <Text style={{ fontSize: 18, fontWeight: 'semibold', }}>{item.name}</Text>
                  <Text style={{ opacity: 0.5 }}>{item.role}</Text>
                </View>

                <View
                  style={{
                    position: 'relative',
                    marginLeft: 'auto',
                    marginRight: 12,
                    width: 22,
                    height: 22,
                    borderWidth: 1,
                    borderColor: isActive ? colors.peach.primary : colors.black,
                    alignItems: 'center',
                    justifyContent: 'center',
                    borderRadius: 999,
                  }}
                >
                  {isActive && (
                    <View
                      style={{
                        width: 12,
                        height: 12,
                        backgroundColor: colors.peach.primary,
                        borderRadius: 999,
                      }}
                    />
                  )}
                </View>
              </Pressable>
            )
          }}
        />

        <Link href={{ pathname: '/(chat)' }} asChild style={{ width: '100%' }}>
          <Button haptic fullWidth style={{ borderRadius: 20 }}>
            <Text style={{ color: colors.white, fontWeight: 'medium' }}>Continue with Persona</Text>
            <ArrowRight color={colors.white} />
          </Button>
        </Link>
      </View>
    </SafeAreaView >
  )
}