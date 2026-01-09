class FlowParser {
  constructor(project) {
    this.nodes = project.nodes || [];
    this.connections = project.connections || [];
    this.nodeMap = new Map();

    this.nodes.forEach(node => {
      this.nodeMap.set(node.id, node);
    });
  }

  getStartNode() {
    return this.nodes.find(node => node.type === 'start');
  }

  getNextNode(currentNodeId) {
    const connection = this.connections.find(conn => conn.from === currentNodeId);
    if (connection) {
      return this.nodeMap.get(connection.to);
    }
    return null;
  }

  getNextNodeByCondition(currentNodeId, condition) {
    const currentNode = this.nodeMap.get(currentNodeId);

    if (currentNode.type === 'branch') {
      const connections = this.connections.filter(conn => conn.from === currentNodeId);

      if (condition) {
        const trueConnection = connections.find(conn => conn.label === 'true');
        if (trueConnection) {
          return this.nodeMap.get(trueConnection.to);
        }
      } else {
        const falseConnection = connections.find(conn => conn.label === 'false');
        if (falseConnection) {
          return this.nodeMap.get(falseConnection.to);
        }
      }
    }

    return this.getNextNode(currentNodeId);
  }

  validateFlow() {
    const errors = [];

    if (!this.getStartNode()) {
      errors.push('Flow must have a start node');
    }

    const disconnectedNodes = this.nodes.filter(node => {
      if (node.type === 'start') return false;
      const hasIncoming = this.connections.some(conn => conn.to === node.id);
      return !hasIncoming;
    });

    if (disconnectedNodes.length > 0) {
      errors.push(`${disconnectedNodes.length} disconnected nodes found`);
    }

    this.nodes.forEach(node => {
      if (node.type === 'message' && !node.data?.message) {
        errors.push(`Message node ${node.id} has no message`);
      }
      if (node.type === 'ai_response' && !node.data?.prompt) {
        errors.push(`AI Response node ${node.id} has no prompt`);
      }
    });

    return {
      valid: errors.length === 0,
      errors,
    };
  }

  evaluateCondition(condition, context) {
    try {
      const lowerCondition = condition.toLowerCase();
      const contextStr = JSON.stringify(context).toLowerCase();

      if (lowerCondition.includes('contains')) {
        const parts = lowerCondition.split('contains');
        if (parts.length === 2) {
          const searchTerm = parts[1].trim().replace(/['"]/g, '');
          return contextStr.includes(searchTerm);
        }
      }

      if (lowerCondition.includes('equals')) {
        const parts = lowerCondition.split('equals');
        if (parts.length === 2) {
          const value = parts[1].trim().replace(/['"]/g, '');
          return contextStr === value;
        }
      }

      return false;
    } catch (error) {
      console.error('Error evaluating condition:', error);
      return false;
    }
  }

  toJSON() {
    return {
      nodes: this.nodes,
      connections: this.connections,
    };
  }
}

export default FlowParser;
