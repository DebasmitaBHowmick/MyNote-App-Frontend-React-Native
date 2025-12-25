import { useRef } from 'react';
import { Text, Pressable, Animated, View } from 'react-native';
import LinearGradient from 'react-native-linear-gradient';
import styles from '../styles/NoteCardStyles';

interface Props {
  time: string;
  title: string;
  description: string;
  colors: string[];
  onPress?: () => void;
  isDirty?: boolean;
 isBookMarked?: boolean;
 onToggleBookmark?: () => void;
}

export default function NoteCard({ time,title,description,colors,onPress,isDirty, isBookMarked, onToggleBookmark}: Props) {
  const scale = useRef(new Animated.Value(1)).current;

  const onPressIn = () => {
    Animated.spring(scale, {
      toValue: 0.96,
      useNativeDriver: true,
    }).start();
  };

  const onPressOut = () => {
    Animated.spring(scale, {
      toValue: 1,
      friction: 4,
      useNativeDriver: true,
    }).start();
  };

  return (
    
      <Pressable
        onPressIn={onPressIn}
        onPressOut={onPressOut}
        onPress={onPress}>
        <Animated.View style={{ transform: [{ scale }] }}>
          <LinearGradient colors={colors} style={styles.card}>
            {/* Sync Badge */}
            {isDirty && (
              <View style={styles.syncBadge}>
                <Text style={styles.syncBadgeText}>Pending</Text>
              </View>
            )}

            <Text style={styles.time}>{time}</Text>
            <Text style={styles.title}>{title}</Text>
            <Text style={styles.desc}>{description}</Text>
           
            {/* Bookmark Star */}
            <Pressable style={styles.starButton} onPress={onToggleBookmark}>
              <Text style={styles.star}>
                {isBookMarked ? '★' : '☆'}
              </Text>
            </Pressable>
           
          </LinearGradient>
        </Animated.View>
      </Pressable>
    
  );
}
