import React, { useState, useEffect } from 'react';
import { View, StyleSheet, ScrollView } from 'react-native';
import {
  Text,
  TextInput,
  Button,
  Title,
  Divider,
  Slider,
} from 'react-native-paper';

const PropertyPanel = ({ node, onUpdate, onClose }) => {
  const [data, setData] = useState(node?.data || {});

  useEffect(() => {
    if (node) {
      setData(node.data || {});
    }
  }, [node]);

  if (!node) {
    return (
      <View style={styles.container}>
        <Text>Select a node to edit properties</Text>
      </View>
    );
  }

  const handleSave = () => {
    onUpdate(data);
    onClose();
  };

  const renderProperties = () => {
    switch (node.type) {
      case 'message':
        return (
          <>
            <TextInput
              label="Message Text"
              value={data.message || ''}
              onChangeText={(text) => setData({ ...data, message: text })}
              mode="outlined"
              multiline
              numberOfLines={4}
              style={styles.input}
            />
          </>
        );

      case 'ai_response':
        return (
          <>
            <TextInput
              label="AI Prompt"
              value={data.prompt || ''}
              onChangeText={(text) => setData({ ...data, prompt: text })}
              mode="outlined"
              multiline
              numberOfLines={4}
              style={styles.input}
            />
            <Text style={styles.sliderLabel}>
              Temperature: {(data.temperature || 0.7).toFixed(2)}
            </Text>
            <Slider
              value={data.temperature || 0.7}
              onValueChange={(value) => setData({ ...data, temperature: value })}
              minimumValue={0}
              maximumValue={1}
              step={0.1}
              style={styles.slider}
            />
            <TextInput
              label="Max Length"
              value={String(data.maxLength || 100)}
              onChangeText={(text) =>
                setData({ ...data, maxLength: parseInt(text) || 100 })
              }
              mode="outlined"
              keyboardType="number-pad"
              style={styles.input}
            />
          </>
        );

      case 'user_input':
        return (
          <>
            <TextInput
              label="Placeholder"
              value={data.placeholder || ''}
              onChangeText={(text) => setData({ ...data, placeholder: text })}
              mode="outlined"
              style={styles.input}
            />
            <TextInput
              label="Variable Name"
              value={data.variable || ''}
              onChangeText={(text) => setData({ ...data, variable: text })}
              mode="outlined"
              style={styles.input}
            />
          </>
        );

      case 'branch':
        return (
          <>
            <TextInput
              label="Condition"
              value={data.condition || ''}
              onChangeText={(text) => setData({ ...data, condition: text })}
              mode="outlined"
              multiline
              numberOfLines={3}
              style={styles.input}
              placeholder="e.g., user_input contains 'yes'"
            />
          </>
        );

      default:
        return <Text>No properties available for this node type</Text>;
    }
  };

  return (
    <ScrollView style={styles.container}>
      <Title>{node.type.charAt(0).toUpperCase() + node.type.slice(1)} Properties</Title>
      <Divider style={styles.divider} />

      {renderProperties()}

      <View style={styles.buttons}>
        <Button mode="outlined" onPress={onClose} style={styles.button}>
          Cancel
        </Button>
        <Button mode="contained" onPress={handleSave} style={styles.button}>
          Save
        </Button>
      </View>
    </ScrollView>
  );
};

const styles = StyleSheet.create({
  container: {
    flex: 1,
  },
  input: {
    marginBottom: 16,
  },
  divider: {
    marginVertical: 16,
  },
  sliderLabel: {
    marginBottom: 8,
    color: '#666',
  },
  slider: {
    marginBottom: 16,
  },
  buttons: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    marginTop: 24,
  },
  button: {
    flex: 1,
    marginHorizontal: 4,
  },
});

export default PropertyPanel;
