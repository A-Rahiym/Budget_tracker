import { View } from "react-native";
import { ThemedText } from "@/components/themed-text";
import { Spacing } from "@/constants/theme";
import { StyleSheet, Image } from "react-native";
import { Colors } from "@/constants/theme";



export function Header() {
  return (<View style={styles.row}>
    <View style={styles.brandWrap}>
      <View style={styles.avatarFrame}>
        <Image source={require('@/assets/images/profile.png')} style={styles.avatar} />
      </View>
      <ThemedText style={styles.brand}>Sovereign Ledger</ThemedText>
    </View>
    <View style={styles.bell}>
      <Image source={require('@/assets/images/miniIcons/bell.png')} style={styles.icon} />
    </View>
  </View>);
}

const styles = StyleSheet.create({
   row: {
      flexDirection: 'row',
      justifyContent: 'space-between',
      alignItems: 'center',
      marginHorizontal: Spacing.four,
      marginVertical: Spacing.two,
    },
    brandWrap: {
      flexDirection: 'row',
      alignItems: 'center',
      gap: Spacing.two,
    },
    avatarFrame: {
      width: 28,
      height: 28,
      borderRadius: 14,
      overflow: 'hidden',
      backgroundColor: Colors.surface,
    },
    avatar: {
      width: '100%',
      height: '100%',
    },
    brand: {
      marginVertical: Spacing.two,
  
      color: Colors.brandBlue,
      fontWeight: '700',
      fontSize: 18,
      letterSpacing: -0.3,
    },
    bell: {
      width: 30,
      height: 30,
      borderRadius: 10,
      backgroundColor: Colors.surface,
      justifyContent: 'center',
      alignItems: 'center',
    },
    bellGlyph: {
      color: Colors.brandBlue,
      fontSize: 18,
      fontWeight: '700',
    },
});