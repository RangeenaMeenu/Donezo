import { StatusBar } from 'expo-status-bar';
import { useState, useRef, useEffect } from 'react';
import {
  StyleSheet,
  Text,
  View,
  ScrollView,
  TouchableOpacity,
  TextInput,
  KeyboardAvoidingView,
  Platform,
} from 'react-native';

const ROW_HEIGHT = 46;
const HEADER_HEIGHT = 52;
let idCounter = 0;
function makeItem() {
  return { id: `item-${++idCounter}`, text: '', completed: false };
}

const DOT_COUNT = 24;

function DottedLine() {
  return (
    <View style={styles.dottedLine}>
      {Array.from({ length: DOT_COUNT }, (_, i) => (
        <View key={i} style={styles.dot} />
      ))}
    </View>
  );
}

export default function App() {
  const [items, setItems] = useState([]);
  const [cardHeight, setCardHeight] = useState(null);
  const hasInitialized = useRef(false);

  useEffect(() => {
    if (cardHeight == null || hasInitialized.current) return;
    hasInitialized.current = true;
    const count = Math.max(1, Math.floor((cardHeight - HEADER_HEIGHT) / ROW_HEIGHT));
    setItems(Array.from({ length: count }, () => makeItem()));
  }, [cardHeight]);

  const toggleItem = (id) => {
    setItems((prev) =>
      prev.map((item) =>
        item.id === id ? { ...item, completed: !item.completed } : item
      )
    );
  };

  const updateItemText = (id, text) => {
    setItems((prev) =>
      prev.map((item) => (item.id === id ? { ...item, text } : item))
    );
  };

  const addRow = () => {
    setItems((prev) => [...prev, makeItem()]);
  };

  return (
    <KeyboardAvoidingView
      style={styles.screen}
      behavior={Platform.OS === 'ios' ? 'padding' : undefined}
      keyboardVerticalOffset={Platform.OS === 'ios' ? 60 : 0}
    >
      <StatusBar style="dark" />
      <View
        style={styles.card}
        onLayout={(e) => setCardHeight(e.nativeEvent.layout.height)}
      >
        {/* Header: black bar with TO DO LIST */}
        <View style={styles.headerWrapper}>
          <View style={styles.headerBanner}>
            <Text style={styles.headerText}>TO DO LIST</Text>
          </View>
        </View>

        {/* List */}
        <ScrollView
          style={styles.listScroll}
          contentContainerStyle={styles.listContent}
          showsVerticalScrollIndicator={false}
          keyboardShouldPersistTaps="handled"
        >
          {items.map((item) => (
            <View key={item.id} style={styles.row}>
              <TouchableOpacity
                style={[styles.checkbox, item.completed && styles.checkboxChecked]}
                onPress={() => toggleItem(item.id)}
                activeOpacity={0.7}
              >
                {item.completed && <Text style={styles.checkmark}>✓</Text>}
              </TouchableOpacity>
              <View style={styles.inputWrapper}>
                <TextInput
                  style={[
                    styles.input,
                    item.completed && styles.inputChecked,
                  ]}
                  value={item.text}
                  onChangeText={(text) => updateItemText(item.id, text)}
                  placeholder=""
                  placeholderTextColor="transparent"
                  underlineColorAndroid="transparent"
                />
                <DottedLine />
              </View>
            </View>
          ))}
          <TouchableOpacity
            style={styles.addButton}
            onPress={addRow}
            activeOpacity={0.8}
          >
            <Text style={styles.addButtonText}>+ Add</Text>
          </TouchableOpacity>
        </ScrollView>
      </View>
    </KeyboardAvoidingView>
  );
}

const styles = StyleSheet.create({
  screen: {
    flex: 1,
    backgroundColor: '#f0f0f0',
    alignItems: 'center',
    justifyContent: 'flex-start',
    padding: 24,
  },
  card: {
    width: '100%',
    maxWidth: 400,
    marginTop: 16,
    backgroundColor: '#ffffff',
    borderWidth: 1,
    borderColor: '#000000',
    borderRadius: 12,
    overflow: 'hidden',
    flex: 1,
    minHeight: 400,
  },
  headerWrapper: {
    alignItems: 'center',
    marginTop: 16,
    marginHorizontal: 16,
  },
  headerBanner: {
    backgroundColor: '#000000',
    paddingVertical: 14,
    paddingHorizontal: 24,
    minWidth: 200,
    alignItems: 'center',
    justifyContent: 'center',
    borderRadius: 8,
    alignSelf: 'stretch',
  },
  headerText: {
    color: '#ffffff',
    fontSize: 18,
    fontWeight: '700',
    letterSpacing: 1.2,
  },
  listScroll: {
    flex: 1,
  },
  listContent: {
    padding: 16,
    paddingBottom: 24,
  },
  addButton: {
    backgroundColor: '#000000',
    paddingVertical: 14,
    alignItems: 'center',
    justifyContent: 'center',
    marginTop: 8,
    borderRadius: 10,
  },
  addButtonText: {
    color: '#ffffff',
    fontSize: 16,
    fontWeight: '600',
  },
  row: {
    flexDirection: 'row',
    alignItems: 'center',
    marginBottom: 18,
  },
  checkbox: {
    width: 20,
    height: 20,
    borderWidth: 1.5,
    borderColor: '#000000',
    marginRight: 12,
    alignItems: 'center',
    justifyContent: 'center',
    padding: 1,
  },
  checkboxChecked: {
    backgroundColor: '#000000',
  },
  checkmark: {
    color: '#ffffff',
    fontSize: 14,
    fontWeight: '700',
    textAlign: 'center',
    lineHeight: 16,
  },
  inputWrapper: {
    flex: 1,
  },
  input: {
    fontSize: 16,
    color: '#000000',
    paddingVertical: 4,
    paddingBottom: 2,
  },
  dottedLine: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
    paddingTop: 4,
    paddingBottom: 2,
  },
  dot: {
    width: 2,
    height: 2,
    borderRadius: 1,
    backgroundColor: '#999999',
  },
  inputChecked: {
    textDecorationLine: 'line-through',
    color: '#999999',
  },
});
