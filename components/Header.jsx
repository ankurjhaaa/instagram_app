import { View, Text, StyleSheet, Image, Pressable } from 'react-native'
import { Ionicons, Feather } from '@expo/vector-icons'

const Header = () => {
  return (
    <View style={{ marginTop: 35, padding: 5, flexDirection: 'row', justifyContent: 'space-between' }} >
      <Image
        source={require('../assets/image.png')}
        style={{ width: 120, height: 40, resizeMode: 'contain' }}
      />
      <View>
        <Pressable style={{ flexDirection: 'row', gap: 10 }} >
          <Ionicons name="heart-outline" size={30} color="white" />
          <Ionicons name="chatbubble-outline" size={30} color="white" />
        </Pressable>
      </View>
    </View>
  )
}

export default Header