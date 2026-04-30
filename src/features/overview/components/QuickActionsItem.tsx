import { Pressable } from "react-native";
import { ThemedText } from "@/components/themed-text";
import { StyleSheet } from "react-native";
import { Colors } from "@/constants/theme";



interface ItemProp{
    icon: string
    issuccess?: boolean
}


export default function QuickActionsItem(  {icon , issuccess} : ItemProp ) {
    return (
        <Pressable
            key={`${icon}-${issuccess}`}
            style={[styles.item, issuccess && styles.itemSuccess]}>
            <ThemedText style={[styles.icon, issuccess && styles.iconSuccess]}>{icon}</ThemedText>
        </Pressable>
    )
}

const styles = StyleSheet.create({
item: {
    width: 44,
    height: 44,
    borderRadius: 12,
    backgroundColor: Colors.background,
    justifyContent: 'center',
    alignItems: 'center',
  },
  itemSuccess: {
    backgroundColor: 'rgba(39, 174, 96, 0.12)',
  },
  icon: {
    fontSize: 16,
    color: Colors.brandBlue,
    fontWeight: '700',
  },
  iconSuccess: {
    color: Colors.success,
  },
})