import React, { useCallback, useEffect } from 'react';
import { 
  ReactFlow,
  Background, 
  Controls, 
  Panel, 
  useNodesState, 
  useEdgesState, 
  addEdge,
  Node as FlowNode,
  Edge as FlowEdge,
  Connection,
  EdgeMouseHandler,
  MiniMap,
  MarkerType,
  ConnectionLineType
} from '@xyflow/react';
import '@xyflow/react/dist/style.css';
import { graphApi } from '../api/graph';

interface GraphViewProps {
  initialNodes: FlowNode[];
  initialEdges: FlowEdge[];
}

const GraphView: React.FC<GraphViewProps> = ({ initialNodes = [], initialEdges = [] }) => {
  const [nodes, setNodes, onNodesChange] = useNodesState(initialNodes);
  const [edges, setEdges, onEdgesChange] = useEdgesState(initialEdges);

  useEffect(() => {
    if (initialNodes.length > 0) {
      setNodes(initialNodes);
    }
    if (initialEdges.length > 0) {
      setEdges(initialEdges);
    }
  }, [initialNodes, initialEdges, setNodes, setEdges]);

  const onConnect = useCallback(async (params: Connection) => {
    try {
      if (params.source && params.target) {
        console.log("Creating connection:", params);
        await graphApi.createConnection(params.source, params.target);
        setEdges((eds) => addEdge({
          ...params,
          type: 'default',
          animated: true,
        }, eds));
      }
    } catch (error) {
      console.error('Failed to create connection:', error);
      alert('Failed to create connection. Please try again.');
    }
  }, [setEdges]);

  const onEdgeDelete = useCallback(async (edge: FlowEdge) => {
    try {
      if (edge.source && edge.target) {
        console.log("Deleting connection:", edge);
        await graphApi.deleteConnection(edge.source, edge.target);
        setEdges((eds) => eds.filter((e) => !(e.source === edge.source && e.target === edge.target)));
      }
    } catch (error) {
      console.error('Failed to delete connection:', error);
      alert('Failed to delete connection. Please try again.');
    }
  }, [setEdges]);

  const handleEdgeClick: EdgeMouseHandler = (_, edge) => {
    if (window.confirm('Delete this connection?')) {
      onEdgeDelete(edge);
    }
  };

  // Define node styles
  const nodeStyles = {
    background: '#f5f5f5',
    color: '#333',
    border: '1px solid #ddd',
    borderRadius: '4px',
    padding: '10px',
    width: 180,
  };

  // Create a default node layout for nodes positions
  useEffect(() => {
    if (nodes.length > 0) {
      const nodesWithoutPositions = nodes.filter(node => 
        !node.position || (node.position.x === 0 && node.position.y === 0)
      );
      
      if (nodesWithoutPositions.length > 0) {
        console.log("Applying default layout to nodes");
        const updatedNodes = nodes.map((node, index) => {
          if (!node.position || (node.position.x === 0 && node.position.y === 0)) {
            const angle = (index / nodes.length) * 2 * Math.PI;
            const radius = 200;
            const x = 400 + radius * Math.cos(angle);
            const y = 300 + radius * Math.sin(angle);
            
            return {
              ...node,
              position: { x, y },
              style: { ...nodeStyles }
            };
          }
          return node;
        });
        
        setNodes(updatedNodes);
      }
    }
  }, [nodes, setNodes]);

  return (
    <div style={{ width: '100%', height: '100%' }}>
      <ReactFlow
        nodes={nodes}
        edges={edges}
        onNodesChange={onNodesChange}
        onEdgesChange={onEdgesChange}
        onConnect={onConnect}
        onEdgeClick={handleEdgeClick}
        fitView
        fitViewOptions={{ padding: 0.2 }}
        defaultEdgeOptions={{
          type: 'default',
          animated: true,
          style: { stroke: '#666' },
          markerEnd: {  
            type: MarkerType.Arrow,
          },
        }}
        connectionLineStyle={{ stroke: '#999' }}
        connectionLineType={ConnectionLineType.Bezier}
        deleteKeyCode={['Backspace', 'Delete']}
        attributionPosition="bottom-right"
      >
        <Background color="#f0f0f0" gap={16} />
        <Controls />
        <MiniMap />
        <Panel position="top-left">
          <div style={{ 
            backgroundColor: 'white', 
            padding: '0.5rem', 
            borderRadius: '4px',
            boxShadow: '0 2px 4px rgba(0,0,0,0.1)'
          }}>
            <h3 style={{ margin: '0 0 0.5rem 0' }}>Knowledge Graph</h3>
            <p style={{ margin: '0', fontSize: '0.85rem' }}>
              Connect nodes by dragging from one handle to another.<br />
              Click on an edge to delete it.
            </p>
          </div>
        </Panel>
      </ReactFlow>
    </div>
  );
};

export default GraphView;