import React,{useState} from 'react';

import {
  View,
  Text,
  StyleSheet,
  Image,
  ScrollView,
  Pressable
} from 'react-native';

import { SafeAreaView } from 'react-native-safe-area-context';
import IconButton from '../components/atoms/IconButton';
import Ionicons from 'react-native-vector-icons/Ionicons';
import Title from '../components/atoms/Title';

function CardDetails({ route, navigation }) {

  const { item } = route.params ?? {};

  const {image,musictitle,musicwriter} = item ?? {};

  const [liked, setLiked] = useState()

  return (
    <SafeAreaView style={styles.container}>
        <View style={styles.header}>
          <IconButton
            onPress={() => navigation.goBack()}
            Icon={
              <Ionicons name="chevron-back" size={26} color="#fff"
              />
            }
          />
          <Title
            style={styles.headerTitle}
            text="Now Playing"
          />

          <Ionicons
            name="ellipsis-vertical"
            size={24}
            color="#fff"
          />

        </View>


        <View style={styles.imageContainer}>

          <Image
            source={{ uri: image }}
            style={styles.image}
            resizeMode="cover"
          />

        </View>

        <View style={styles.musicInfo}>
          <View style={styles.textContainer}>
            <Text style={styles.musicTitle}>
              {musictitle}
            </Text>
            <Text style={styles.musicWriter}>
              {musicwriter}
            </Text>
          </View>
          <Pressable onPress={() => setLiked(!liked)}>
              <Ionicons
            name={liked ?"heart":"heart-outline"}
            size={30}
            color={liked ? '#E91E63' : '#555555'}
          />
          </Pressable>


        </View>


        <View style={styles.progressContainer}>
          <View style={styles.progressBar}>
            <View style={styles.progress} />
          </View>

          <View style={styles.timeContainer}>
            <Text style={styles.timeText}>0:00</Text>
            <Text style={styles.timeText}>4:15</Text>
          </View>

        </View>

        <View style={styles.controls}>

          <Ionicons name="play-skip-back" size={30} color="#fff" />
          <View style={styles.playButton}>
            <Ionicons name="play" size={32} color="#fff" />
          </View>
          <Ionicons name="play-skip-forward" size={30} color="#fff" />
        </View>
    </SafeAreaView>
  );
}

const styles = StyleSheet.create({

  container: {
    flex: 1,
    backgroundColor: '#151515',
  },

  header: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'space-between',
    paddingHorizontal: 18,
    paddingVertical: 15,
  },

  headerTitle: {
    color: '#fff',
    fontSize: 18,
    fontWeight: '700',
  },

  imageContainer: {
    alignItems: 'center',
    justifyContent: 'center',
    paddingHorizontal: 25,
    marginTop: 25,
  },

  image: {
    width: '100%',
    aspectRatio: 1,
    borderRadius: 18,
  },

  musicInfo: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'space-between',
    marginHorizontal: 25,
    marginTop: 35,
  },

  textContainer: {
    flex: 1,
    gap: 7,
  },

  musicTitle: {
    color: '#fff',
    fontSize: 24,
    fontWeight: 'bold',
  },

  musicWriter: {
    color: '#aaa',
    fontSize: 16,
  },

  progressContainer: {
    marginHorizontal: 25,
    marginTop: 35,
  },

  progressBar: {
    height: 4,
    backgroundColor: '#555',
    borderRadius: 10,
  },

  progress: {
    width: '0%',
    height: 4,
    backgroundColor: '#3eba42',
    borderRadius: 10,
  },

  timeContainer: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    marginTop: 10,
  },

  timeText: {
    color: '#999',
    fontSize: 12,
  },

  controls: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'space-around',
    marginTop: 40,
    marginHorizontal: 15,
    marginBottom: 35,
  },

  playButton: {
    width: 65,
    height: 65,
    borderRadius: 40,
    backgroundColor: '#3eba42',
    alignItems: 'center',
    justifyContent: 'center',
  },

});

export default CardDetails;