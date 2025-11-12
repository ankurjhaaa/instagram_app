import { View, Text, Image } from 'react-native'
import { Ionicons, Feather, MaterialCommunityIcons } from '@expo/vector-icons'

const Posts = () => {
    return (
        <View style={{ marginTop: 20, gap: 30 }}>
            <View>
                <View style={{ flexDirection: 'row', height: 40 }}>
                    <View style={{ width: '15%', alignItems: 'center' }}>
                        <Image source={require('../assets/profile.jpg')} style={{ width: 40, height: 40, resizeMode: 'contain', borderRadius: 40 }} />
                    </View>
                    <View style={{ width: '75%', margin: 2 }}>
                        <Text style={{ color: 'white', fontSize: 13 }}>Ankur Jha</Text>
                        <Text style={{ color: 'white', fontSize: 11 }}>Panther , Ranga . Galat Karam </Text>
                    </View>
                    <View style={{ width: '10%' }}>
                        <Text style={{ color: 'white', fontSize: 20 }}>⋮</Text>
                    </View>
                </View>
                <Image source={require('../assets/profile.jpg')} style={{ width: '100%', height: 400, resizeMode: 'cover', marginTop: 5 }} />
                <View style={{ flexDirection: 'row', height: 40, alignItems: 'center' }}>
                    <View style={{ width: '17%', flexDirection: 'row', alignItems: 'center', justifyContent: 'space-around', paddingInline: 8 }}>
                        <Ionicons name="heart-outline" size={25} color="white" />
                        <Text style={{ color: 'white', fontSize: 13 }}>24.5k</Text>
                    </View>
                    <View style={{ width: '17%', flexDirection: 'row', alignItems: 'center', justifyContent: 'space-around', paddingInline: 8 }}>
                        <Ionicons name="chatbubble-outline" size={23} color="white" />
                        <Text style={{ color: 'white', fontSize: 13 }}>540</Text>
                    </View>
                    <View style={{ width: '17%', flexDirection: 'row', alignItems: 'center', justifyContent: 'space-around', paddingInline: 8 }}>
                        <MaterialCommunityIcons name="repeat-variant" size={25} color="white" />
                        <Text style={{ color: 'white', fontSize: 13 }}>24.5k</Text>
                    </View>
                    <View style={{ width: '17%', flexDirection: 'row', alignItems: 'center', justifyContent: 'space-around', paddingInline: 8 }}>
                        <Ionicons name="paper-plane-outline" size={25} color="white" />
                        <Text style={{ color: 'white', fontSize: 13 }}>24.5k</Text>
                    </View>
                    <View style={{ width: '15%', flexDirection: 'row', alignItems: 'center', justifyContent: 'space-around', paddingInline: 8 }}>

                    </View>
                    <View style={{ width: '17%', flexDirection: 'row', alignItems: 'center', justifyContent: 'space-around', paddingInline: 8 }}>
                        <Ionicons name="bookmark-outline" size={25} color="white" />
                    </View>

                </View>
                <View style={{ flexDirection: 'row', height: 15, alignItems: 'center', paddingInline: 10 }}>
                    <Image source={require('../assets/profile.jpg')} style={{ width: 15, height: 15, resizeMode: 'contain', borderRadius: 40 }} />
                    <Text style={{ color: 'white', fontSize: 12, marginLeft: 5, fontWeight: 400 }}>Liked by kumar.sajnish and 21 others</Text>
                </View>
                <View style={{ flexDirection: 'row', height: 15, alignItems: 'center', paddingInline: 10, marginTop: 2 }}>
                    <Text style={{ color: 'white', fontSize: 12, fontWeight: 700 }}>trolls_official</Text>
                    <Text style={{ color: 'white', fontSize: 12, fontWeight: 400, marginLeft: 5 }}>5 doctors And you still think educat</Text>
                    <Text style={{ color: 'white', fontSize: 12, fontWeight: 200, marginLeft: 5 }}>... more</Text>
                </View>
                <View style={{ flexDirection: 'row', height: 12, alignItems: 'center', paddingInline: 10, marginTop: 5 }}>
                    <Text style={{ color: 'white', fontSize: 10, fontWeight: 300 }}>8 hours ago . see translation</Text>

                </View>
            </View>
            <View>
                <View style={{ flexDirection: 'row', height: 40 }}>
                    <View style={{ width: '15%', alignItems: 'center' }}>
                        <Image source={require('../assets/profile.jpg')} style={{ width: 40, height: 40, resizeMode: 'contain', borderRadius: 40 }} />
                    </View>
                    <View style={{ width: '75%', margin: 2 }}>
                        <Text style={{ color: 'white', fontSize: 13 }}>Ankur Jha</Text>
                        <Text style={{ color: 'white', fontSize: 11 }}>Panther , Ranga . Galat Karam </Text>
                    </View>
                    <View style={{ width: '10%' }}>
                        <Text style={{ color: 'white', fontSize: 20 }}>⋮</Text>
                    </View>
                </View>
                <Image source={require('../assets/profile.jpg')} style={{ width: '100%', height: 400, resizeMode: 'cover', marginTop: 5 }} />
                <View style={{ flexDirection: 'row', height: 40, alignItems: 'center' }}>
                    <View style={{ width: '17%', flexDirection: 'row', alignItems: 'center', justifyContent: 'space-around', paddingInline: 8 }}>
                        <Ionicons name="heart-outline" size={25} color="white" />
                        <Text style={{ color: 'white', fontSize: 13 }}>24.5k</Text>
                    </View>
                    <View style={{ width: '17%', flexDirection: 'row', alignItems: 'center', justifyContent: 'space-around', paddingInline: 8 }}>
                        <Ionicons name="chatbubble-outline" size={23} color="white" />
                        <Text style={{ color: 'white', fontSize: 13 }}>540</Text>
                    </View>
                    <View style={{ width: '17%', flexDirection: 'row', alignItems: 'center', justifyContent: 'space-around', paddingInline: 8 }}>
                        <MaterialCommunityIcons name="repeat-variant" size={25} color="white" />
                        <Text style={{ color: 'white', fontSize: 13 }}>24.5k</Text>
                    </View>
                    <View style={{ width: '17%', flexDirection: 'row', alignItems: 'center', justifyContent: 'space-around', paddingInline: 8 }}>
                        <Ionicons name="paper-plane-outline" size={25} color="white" />
                        <Text style={{ color: 'white', fontSize: 13 }}>24.5k</Text>
                    </View>
                    <View style={{ width: '15%', flexDirection: 'row', alignItems: 'center', justifyContent: 'space-around', paddingInline: 8 }}>

                    </View>
                    <View style={{ width: '17%', flexDirection: 'row', alignItems: 'center', justifyContent: 'space-around', paddingInline: 8 }}>
                        <Ionicons name="bookmark-outline" size={25} color="white" />
                    </View>

                </View>
                <View style={{ flexDirection: 'row', height: 15, alignItems: 'center', paddingInline: 10 }}>
                    <Image source={require('../assets/profile.jpg')} style={{ width: 15, height: 15, resizeMode: 'contain', borderRadius: 40 }} />
                    <Text style={{ color: 'white', fontSize: 12, marginLeft: 5, fontWeight: 400 }}>Liked by kumar.sajnish and 21 others</Text>
                </View>
                <View style={{ flexDirection: 'row', height: 15, alignItems: 'center', paddingInline: 10, marginTop: 2 }}>
                    <Text style={{ color: 'white', fontSize: 12, fontWeight: 700 }}>trolls_official</Text>
                    <Text style={{ color: 'white', fontSize: 12, fontWeight: 400, marginLeft: 5 }}>5 doctors And you still think educat</Text>
                    <Text style={{ color: 'white', fontSize: 12, fontWeight: 200, marginLeft: 5 }}>... more</Text>
                </View>
                <View style={{ flexDirection: 'row', height: 12, alignItems: 'center', paddingInline: 10, marginTop: 5 }}>
                    <Text style={{ color: 'white', fontSize: 10, fontWeight: 300 }}>8 hours ago . see translation</Text>

                </View>
            </View>
            <View>
                <View style={{ flexDirection: 'row', height: 40 }}>
                    <View style={{ width: '15%', alignItems: 'center' }}>
                        <Image source={require('../assets/profile.jpg')} style={{ width: 40, height: 40, resizeMode: 'contain', borderRadius: 40 }} />
                    </View>
                    <View style={{ width: '75%', margin: 2 }}>
                        <Text style={{ color: 'white', fontSize: 13 }}>Ankur Jha</Text>
                        <Text style={{ color: 'white', fontSize: 11 }}>Panther , Ranga . Galat Karam </Text>
                    </View>
                    <View style={{ width: '10%' }}>
                        <Text style={{ color: 'white', fontSize: 20 }}>⋮</Text>
                    </View>
                </View>
                <Image source={require('../assets/profile.jpg')} style={{ width: '100%', height: 400, resizeMode: 'cover', marginTop: 5 }} />
                <View style={{ flexDirection: 'row', height: 40, alignItems: 'center' }}>
                    <View style={{ width: '17%', flexDirection: 'row', alignItems: 'center', justifyContent: 'space-around', paddingInline: 8 }}>
                        <Ionicons name="heart-outline" size={25} color="white" />
                        <Text style={{ color: 'white', fontSize: 13 }}>24.5k</Text>
                    </View>
                    <View style={{ width: '17%', flexDirection: 'row', alignItems: 'center', justifyContent: 'space-around', paddingInline: 8 }}>
                        <Ionicons name="chatbubble-outline" size={23} color="white" />
                        <Text style={{ color: 'white', fontSize: 13 }}>540</Text>
                    </View>
                    <View style={{ width: '17%', flexDirection: 'row', alignItems: 'center', justifyContent: 'space-around', paddingInline: 8 }}>
                        <MaterialCommunityIcons name="repeat-variant" size={25} color="white" />
                        <Text style={{ color: 'white', fontSize: 13 }}>24.5k</Text>
                    </View>
                    <View style={{ width: '17%', flexDirection: 'row', alignItems: 'center', justifyContent: 'space-around', paddingInline: 8 }}>
                        <Ionicons name="paper-plane-outline" size={25} color="white" />
                        <Text style={{ color: 'white', fontSize: 13 }}>24.5k</Text>
                    </View>
                    <View style={{ width: '15%', flexDirection: 'row', alignItems: 'center', justifyContent: 'space-around', paddingInline: 8 }}>

                    </View>
                    <View style={{ width: '17%', flexDirection: 'row', alignItems: 'center', justifyContent: 'space-around', paddingInline: 8 }}>
                        <Ionicons name="bookmark-outline" size={25} color="white" />
                    </View>

                </View>
                <View style={{ flexDirection: 'row', height: 15, alignItems: 'center', paddingInline: 10 }}>
                    <Image source={require('../assets/profile.jpg')} style={{ width: 15, height: 15, resizeMode: 'contain', borderRadius: 40 }} />
                    <Text style={{ color: 'white', fontSize: 12, marginLeft: 5, fontWeight: 400 }}>Liked by kumar.sajnish and 21 others</Text>
                </View>
                <View style={{ flexDirection: 'row', height: 15, alignItems: 'center', paddingInline: 10, marginTop: 2 }}>
                    <Text style={{ color: 'white', fontSize: 12, fontWeight: 700 }}>trolls_official</Text>
                    <Text style={{ color: 'white', fontSize: 12, fontWeight: 400, marginLeft: 5 }}>5 doctors And you still think educat</Text>
                    <Text style={{ color: 'white', fontSize: 12, fontWeight: 200, marginLeft: 5 }}>... more</Text>
                </View>
                <View style={{ flexDirection: 'row', height: 12, alignItems: 'center', paddingInline: 10, marginTop: 5 }}>
                    <Text style={{ color: 'white', fontSize: 10, fontWeight: 300 }}>8 hours ago . see translation</Text>

                </View>
            </View>
            <View>
                <View style={{ flexDirection: 'row', height: 40 }}>
                    <View style={{ width: '15%', alignItems: 'center' }}>
                        <Image source={require('../assets/profile.jpg')} style={{ width: 40, height: 40, resizeMode: 'contain', borderRadius: 40 }} />
                    </View>
                    <View style={{ width: '75%', margin: 2 }}>
                        <Text style={{ color: 'white', fontSize: 13 }}>Ankur Jha</Text>
                        <Text style={{ color: 'white', fontSize: 11 }}>Panther , Ranga . Galat Karam </Text>
                    </View>
                    <View style={{ width: '10%' }}>
                        <Text style={{ color: 'white', fontSize: 20 }}>⋮</Text>
                    </View>
                </View>
                <Image source={require('../assets/profile.jpg')} style={{ width: '100%', height: 400, resizeMode: 'cover', marginTop: 5 }} />
                <View style={{ flexDirection: 'row', height: 40, alignItems: 'center' }}>
                    <View style={{ width: '17%', flexDirection: 'row', alignItems: 'center', justifyContent: 'space-around', paddingInline: 8 }}>
                        <Ionicons name="heart-outline" size={25} color="white" />
                        <Text style={{ color: 'white', fontSize: 13 }}>24.5k</Text>
                    </View>
                    <View style={{ width: '17%', flexDirection: 'row', alignItems: 'center', justifyContent: 'space-around', paddingInline: 8 }}>
                        <Ionicons name="chatbubble-outline" size={23} color="white" />
                        <Text style={{ color: 'white', fontSize: 13 }}>540</Text>
                    </View>
                    <View style={{ width: '17%', flexDirection: 'row', alignItems: 'center', justifyContent: 'space-around', paddingInline: 8 }}>
                        <MaterialCommunityIcons name="repeat-variant" size={25} color="white" />
                        <Text style={{ color: 'white', fontSize: 13 }}>24.5k</Text>
                    </View>
                    <View style={{ width: '17%', flexDirection: 'row', alignItems: 'center', justifyContent: 'space-around', paddingInline: 8 }}>
                        <Ionicons name="paper-plane-outline" size={25} color="white" />
                        <Text style={{ color: 'white', fontSize: 13 }}>24.5k</Text>
                    </View>
                    <View style={{ width: '15%', flexDirection: 'row', alignItems: 'center', justifyContent: 'space-around', paddingInline: 8 }}>

                    </View>
                    <View style={{ width: '17%', flexDirection: 'row', alignItems: 'center', justifyContent: 'space-around', paddingInline: 8 }}>
                        <Ionicons name="bookmark-outline" size={25} color="white" />
                    </View>

                </View>
                <View style={{ flexDirection: 'row', height: 15, alignItems: 'center', paddingInline: 10 }}>
                    <Image source={require('../assets/profile.jpg')} style={{ width: 15, height: 15, resizeMode: 'contain', borderRadius: 40 }} />
                    <Text style={{ color: 'white', fontSize: 12, marginLeft: 5, fontWeight: 400 }}>Liked by kumar.sajnish and 21 others</Text>
                </View>
                <View style={{ flexDirection: 'row', height: 15, alignItems: 'center', paddingInline: 10, marginTop: 2 }}>
                    <Text style={{ color: 'white', fontSize: 12, fontWeight: 700 }}>trolls_official</Text>
                    <Text style={{ color: 'white', fontSize: 12, fontWeight: 400, marginLeft: 5 }}>5 doctors And you still think educat</Text>
                    <Text style={{ color: 'white', fontSize: 12, fontWeight: 200, marginLeft: 5 }}>... more</Text>
                </View>
                <View style={{ flexDirection: 'row', height: 12, alignItems: 'center', paddingInline: 10, marginTop: 5 }}>
                    <Text style={{ color: 'white', fontSize: 10, fontWeight: 300 }}>8 hours ago . see translation</Text>

                </View>
            </View>
           
        </View>
    )
}

export default Posts