import FlowParser from './flowParser';
import InferenceEngine from '../models/InferenceEngine';

class ChatEngine {
  constructor(project) {
    this.parser = new FlowParser(project);
    this.currentNode = null;
    this.context = {};
    this.messageHistory = [];
    this.inferenceEngine = new InferenceEngine();
  }

  async start() {
    const startNode = this.parser.getStartNode();
    if (!startNode) {
      throw new Error('No start node found');
    }

    this.currentNode = startNode;
    const nextNode = this.parser.getNextNode(startNode.id);

    if (nextNode && nextNode.type === 'message') {
      this.currentNode = nextNode;
      return nextNode.data.message;
    }

    return 'Hello! How can I help you?';
  }

  async processMessage(userMessage) {
    this.messageHistory.push({ role: 'user', content: userMessage });
    this.context.lastUserMessage = userMessage;

    if (!this.currentNode) {
      return "I'm sorry, the conversation flow is not set up correctly.";
    }

    let nextNode = this.parser.getNextNode(this.currentNode.id);

    while (nextNode) {
      this.currentNode = nextNode;

      switch (nextNode.type) {
        case 'message':
          const message = this.replaceVariables(nextNode.data.message);
          this.messageHistory.push({ role: 'bot', content: message });
          nextNode = this.parser.getNextNode(nextNode.id);
          if (!nextNode || nextNode.type === 'user_input') {
            return message;
          }
          break;

        case 'ai_response':
          try {
            const aiResponse = await this.getAIResponse(nextNode.data);
            this.messageHistory.push({ role: 'bot', content: aiResponse });
            nextNode = this.parser.getNextNode(nextNode.id);
            return aiResponse;
          } catch (error) {
            console.error('AI response error:', error);
            return "I'm having trouble generating a response. Please try again.";
          }

        case 'user_input':
          this.context[nextNode.data.variable || 'user_input'] = userMessage;
          nextNode = this.parser.getNextNode(nextNode.id);
          break;

        case 'branch':
          const condition = nextNode.data.condition || '';
          const conditionResult = this.parser.evaluateCondition(condition, {
            userMessage,
            ...this.context,
          });
          nextNode = this.parser.getNextNodeByCondition(
            nextNode.id,
            conditionResult
          );
          break;

        case 'end':
          return 'Thank you for chatting! This conversation has ended.';

        default:
          nextNode = this.parser.getNextNode(nextNode.id);
          break;
      }
    }

    return 'I understand. Is there anything else you would like to know?';
  }

  async getAIResponse(nodeData) {
    const prompt = this.replaceVariables(nodeData.prompt || '');
    const fullPrompt = this.buildPrompt(prompt);

    try {
      const response = await this.inferenceEngine.generate(fullPrompt, {
        temperature: nodeData.temperature || 0.7,
        maxLength: nodeData.maxLength || 100,
      });

      return response || this.getFallbackResponse(prompt);
    } catch (error) {
      console.error('Inference error:', error);
      return this.getFallbackResponse(prompt);
    }
  }

  buildPrompt(basePrompt) {
    let prompt = basePrompt;

    const recentHistory = this.messageHistory.slice(-4);
    if (recentHistory.length > 0) {
      const historyText = recentHistory
        .map((msg) => `${msg.role === 'user' ? 'User' : 'Assistant'}: ${msg.content}`)
        .join('\n');
      prompt = `${historyText}\nAssistant: ${basePrompt}\n`;
    }

    return prompt;
  }

  getFallbackResponse(prompt) {
    const fallbacks = [
      'That is an interesting question. Could you tell me more?',
      'I understand. Please continue.',
      'Thank you for sharing that. What else would you like to know?',
      'I appreciate your input. How can I help you further?',
      'That makes sense. Is there anything specific you would like to discuss?',
    ];

    return fallbacks[Math.floor(Math.random() * fallbacks.length)];
  }

  replaceVariables(text) {
    let result = text;

    Object.keys(this.context).forEach((key) => {
      const regex = new RegExp(`\\{${key}\\}`, 'g');
      result = result.replace(regex, this.context[key]);
    });

    return result;
  }

  reset() {
    this.currentNode = null;
    this.context = {};
    this.messageHistory = [];
  }
}

export default ChatEngine;
