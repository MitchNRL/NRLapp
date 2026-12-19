import { View } from 'react-native';
import Svg, { Defs, RadialGradient, Rect, Stop } from 'react-native-svg';
import { router } from 'expo-router';
import { space } from '@/theme';
import { Call000, SosFrame } from '@/components/Sos';
import { SosHold } from '@/components/Job';
import { Text } from '@/components/ui';

/** Step 1: hold for 2 seconds. Nothing is sent until the driver chooses what happened. */
export default function SosStart() {
  return (
    <SosFrame label="Emergency" onClose={() => router.dismiss()} bottom={<Call000 />}>
      <Svg pointerEvents="none" width={520} height={520} style={{ position: 'absolute', alignSelf: 'center', top: 150 }}>
        <Defs>
          <RadialGradient id="glow" cx="50%" cy="50%" r="50%">
            <Stop offset="0" stopColor="#E5333B" stopOpacity={0.28} /><Stop offset="1" stopColor="#E5333B" stopOpacity={0} />
          </RadialGradient>
        </Defs>
        <Rect x="0" y="0" width="520" height="520" fill="url(#glow)" />
      </Svg>
      <Text variant="heading" color="#FFFFFF" style={{ marginTop: space[8] }}>Need help now?</Text>
      <Text variant="bodyLg" color="rgba(255,255,255,0.72)" style={{ marginTop: 8 }}>Hold the button. Nothing is sent until you choose what happened.</Text>
      <View style={{ marginTop: space[8] }}><SosHold onTrigger={() => router.push('/sos/category')} /></View>
      <Text variant="body" color="rgba(255,255,255,0.6)" style={{ textAlign: 'center', marginTop: space[6] }}>Goes to 24/7 dispatch and the fleet manager{'\n'}with your name, run and location.</Text>
    </SosFrame>
  );
}
