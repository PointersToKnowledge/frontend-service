import React, { useState, useEffect } from 'react';
import GraphView from '../components/GraphView';
import { graphApi } from '../api/graph';
import { Node, Edge } from '../types';
import { Node as FlowNode, Edge as FlowEdge } from '@xyflow/react';

const GraphPage: React.FC = () => {
  const [nodes, setNodes] = useState<FlowNode[]>([]);
  const [edges, setEdges] = useState<FlowEdge[]>([]);
  const [loading, setLoading] = useState<boolean>(true);
  const [error, setError] = useState<string | null>(null);
  const [debugInfo, setDebugInfo] = useState<any>(null);

  useEffect(() => {
    const fetchGraphData = async () => {
      setLoading(true);
      try {
        const nodeData = await graphApi.getNodes();
        
        if (!nodeData || nodeData.length === 0) {
          console.log("No nodes returned from API");
          setDebugInfo({ nodeData });
          setNodes([]);
          setEdges([]);
          setLoading(false);
          return;
        }

        // Transform API nodes to ReactFlow format
        const flowNodes: FlowNode[] = nodeData.map((node: Node, index: number) => ({
          id: String(node.id), // Ensure ID is a string for ReactFlow
          type: 'default',
          data: {
            label: node.data?.label || `Node ${node.id}`,
            link: node.data?.link || '',
            tags: node.data?.tags || [],
            description: node.data?.description || ''
          },
          position: { 
            x: 300 + 200 * Math.cos(index * 2 * Math.PI / nodeData.length), 
            y: 300 + 200 * Math.sin(index * 2 * Math.PI / nodeData.length) 
          },
          draggable: true
        }));
        
        setNodes(flowNodes);
        
        // Fetch all connections for each node
        const edgePromises = nodeData.map((node: Node) => 
          graphApi.getConnections(node.id)
        );
        
        try {
          const edgesResults = await Promise.all(edgePromises);

          // Deduplicate edges using a Map with source-target as the key
          const uniqueEdgesMap = new Map();
          edgesResults.forEach(result => {
            if (Array.isArray(result)) {
              result.forEach(edge => {
                if (edge && edge.source && edge.target) {
                  // Create a unique key for this edge
                  const edgeKey = `${edge.source}-${edge.target}`;
                  
                  // Only add to map if not already present
                  if (!uniqueEdgesMap.has(edgeKey)) {
                    uniqueEdgesMap.set(edgeKey, edge);
                  }
                }
              });
            }
          });

          // Get unique edges array from the map
          const uniqueEdges = Array.from(uniqueEdgesMap.values());
          
          // Transform to ReactFlow edges format
          const flowEdges: FlowEdge[] = uniqueEdges.map((edge: Edge) => ({
            id: String(edge.id), // Ensure ID is a string
            source: String(edge.source),
            target: String(edge.target),
            type: 'default',
            animated: true,
          }));
          
          setEdges(flowEdges);

        } catch (edgeError) {
          console.error("Error fetching edges:", edgeError);
          // Continue with nodes even if edges fail
          setEdges([]);
        }
        
        setError(null);
        setDebugInfo({ 
          nodeData, 
          flowNodes, 
          flowEdges: edges
        });
      } catch (err) {
        console.error("Error fetching graph data:", err);
        setError('Failed to load graph data. Please try again later.');
        setDebugInfo({ error: err });
        
        // For testing: set sample nodes and edges when API fails
        setNodes([
          {
            id: 'fallback1',
            type: 'default',
            data: { label: 'Fallback Node 1', link: 'https://example.com/1' },
            position: { x: 100, y: 100 },
          },
          {
            id: 'fallback2',
            type: 'default',
            data: { label: 'Fallback Node 2', link: 'https://example.com/1' },
            position: { x: 300, y: 200 },
          }
        ]);
        
        setEdges([
          {
            id: 'fallback-edge',
            source: 'fallback1',
            target: 'fallback2',
          }
        ]);
      } finally {
        setLoading(false);
      }
    };

    fetchGraphData();
  }, []);

  return (
    <div>
      <h2>Knowledge Graph</h2>
      
      {loading ? (
        <p>Loading graph data...</p>
      ) : error ? (
        <div>
          <p style={{ color: 'red' }}>{error}</p>
          <button 
            onClick={() => window.location.reload()} 
            style={{ 
              padding: '0.5rem 1rem', 
              backgroundColor: '#09244b', 
              color: 'white', 
              border: 'none', 
              borderRadius: '4px', 
              cursor: 'pointer',
              marginTop: '1rem'
            }}
          >
            Retry
          </button>
        </div>
      ) : nodes.length === 0 ? (
        <div>
          <p>No links found. Add some links from the Links page to visualize your knowledge graph.</p>
          {debugInfo && (
            <details style={{ marginTop: '1rem', fontSize: '0.8rem' }}>
              <summary>Debug Information</summary>
              <pre>{JSON.stringify(debugInfo, null, 2)}</pre>
            </details>
          )}
        </div>
      ) : (
        <div>
          <div style={{ height: '70vh', border: '1px solid #ddd', borderRadius: '4px' }}>
            <GraphView initialNodes={nodes} initialEdges={edges} />
          </div>
          
          {debugInfo && (
            <details style={{ marginTop: '1rem', fontSize: '0.8rem' }}>
              <summary>Debug Information</summary>
              <pre>{JSON.stringify(debugInfo, null, 2)}</pre>
            </details>
          )}
        </div>
      )}
    </div>
  );
};

export default GraphPage;