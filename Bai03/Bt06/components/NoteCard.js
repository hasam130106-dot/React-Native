
import React, { useRef } from 'react';
import {
  View,
  Text,
  TouchableOpacity,
  StyleSheet,
  PanResponder,
} from 'react-native';

export default function NoteCard({
  note,
  onEdit,
  onDelete,
  onFavorite,
  onCopy,
}) {
  const responder = useRef(
    PanResponder.create({
      onMoveShouldSetPanResponder: (_, gesture) =>
        Math.abs(gesture.dx) > 15 &&
        Math.abs(gesture.dx) > Math.abs(gesture.dy),

      onPanResponderRelease: (_, gesture) => {
        if (gesture.dx < -70) {
          onDelete(note.id);
        } else if (gesture.dx > 70) {
          onFavorite(note.id);
        }
      },
    })
  );

  return (
    <View
      style={styles.card}
      {...responder.current.panHandlers}
    >
      <View style={styles.content}>
        <TouchableOpacity
          style={styles.noteText}
          onPress={() => onEdit(note)}
        >
          <Text style={styles.title}>
            {note.title}
            {note.important ? ' ⭐' : ''}
          </Text>

          <Text style={styles.description} numberOfLines={2}>
            {note.content}
          </Text>
        </TouchableOpacity>

        <View style={styles.actions}>
          <TouchableOpacity onPress={() => onCopy(note.content)}>
            <Text style={styles.action}>Sao chép</Text>
          </TouchableOpacity>

          <TouchableOpacity onPress={() => onEdit(note)}>
            <Text style={styles.action}>Sửa</Text>
          </TouchableOpacity>

          <TouchableOpacity onPress={() => onDelete(note.id)}>
            <Text style={styles.delete}>Xóa</Text>
          </TouchableOpacity>
        </View>
      </View>
    </View>
  );
}

const styles = StyleSheet.create({
  card: {
    backgroundColor: '#FFF',
    borderRadius: 12,
    marginBottom: 12,
    padding: 15,
    borderLeftWidth: 4,
    borderLeftColor: '#1769AA',
    elevation: 2,
  },
  content: {
    gap: 12,
  },
  noteText: {
    flex: 1,
  },
  title: {
    fontSize: 17,
    fontWeight: 'bold',
    color: '#263746',
  },
  description: {
    color: '#777',
    marginTop: 6,
    lineHeight: 20,
  },
  actions: {
    flexDirection: 'row',
    justifyContent: 'flex-end',
    gap: 18,
  },
  action: {
    color: '#1769AA',
    fontWeight: '600',
  },
  delete: {
    color: '#E53935',
    fontWeight: '600',
  },
});
