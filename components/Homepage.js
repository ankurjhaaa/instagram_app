import { View, Text } from 'react-native'
import React from 'react'
import Header from './Header'
import Status from './Status'
import Posts from './Posts'

const Homepage = () => {
    return (
        <View>
            <Header />
            <Status />
            <Posts />
        </View>
    )
}

export default Homepage