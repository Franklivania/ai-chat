import { View, Text } from 'react-native'
import { colors } from '@/constants/colors'
import { MessageCircleMore } from 'lucide-react-native';
import { StyleSheet } from 'react-native';
import MaskedView from '@react-native-masked-view/masked-view';
import { LinearGradient } from 'expo-linear-gradient';
import { Link } from 'expo-router';
import { Button } from '@/components/ui/button';

export default function OnboardingScreen() {

  return (
    <View style={{ position: 'relative', flex: 1, backgroundColor: colors.white }}>
      <View style={{ position: 'relative', flex: 0.6, backgroundColor: colors.peach.primary }}>
        <View style={{
          position: 'absolute',
          width: '130%',
          height: 372,
          backgroundColor: colors.white,
          borderRadius: '100%',
          marginHorizontal: 'auto',
          top: '83%',
          left: '50%',
          transform: [
            { translateX: '-50%' }
          ],
        }}
        />
      </View>
      <View style={{ position: 'relative', flex: 0.5, alignItems: 'center', gap: 12, }}>

        <MaskedView
          style={{ flex: 1, flexDirection: 'row', height: '100%', marginTop: -120, }}
          maskElement={
            <View style={{ flex: 1, justifyContent: 'center', alignItems: 'center', backgroundColor: 'transparent', }}>
              <Text style={{ fontWeight: 'bold', fontSize: 32, textAlign: 'center', color: colors.black }}>
                Build Meaningful Connections.
              </Text>
            </View>
          }
        >
          <LinearGradient
            colors={[colors.black, colors.black, colors.peach.dark, colors.peach.primary]}
            start={{ x: 0, y: 0 }}
            end={{ x: 0, y: 0.8 }}
            style={{ flex: 1 }}
          />
        </MaskedView>

        <View style={{ width: '100%', flex: 0.5, position: 'relative', alignItems: 'center', gap: 12, marginTop: -100, }}>
          <Text style={{ width: '90%', fontSize: 16, textAlign: 'center', }}>Meet and chat with various AI personalities - who share and imitate real conversation</Text>

          <Link asChild href={{ pathname: '/(onboarding)/select-persona' }}>
            <Button fullWidth haptic style={{ width: '90%', gap: 12, borderRadius: 20, }}>
              <MessageCircleMore size={24} color={colors.white} />
              <Text style={{ color: colors.white, fontWeight: 'semibold', fontSize: 16, textAlign: 'center', }}>Start Chatting</Text>
            </Button>
          </Link>
        </View>
      </View>

      <View style={{ flexDirection: 'row', width: '85%', columnGap: 4, marginBottom: 32, flexWrap: 'wrap', alignItems: 'center', justifyContent: 'center', marginHorizontal: 'auto' }}>
        <Text style={[styles.text, styles.text1]}>By continuing, you agree to our</Text>
        <Text style={[styles.text, styles.text2]}>Terms of Service</Text>
        <Text style={[styles.text, styles.text1]}>and</Text>
        <Text style={[styles.text, styles.text2]}>Privacy Policy</Text>
      </View>
    </View >
  )
}

const styles = StyleSheet.create({
  text: {
    fontSize: 16,
    fontWeight: 'medium',
  },
  text1: {
    color: colors.peach.dark,
  },
  text2: {
    color: colors.peach.primary
  }
})