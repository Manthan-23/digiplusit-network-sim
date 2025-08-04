


import React, { useEffect, useRef, useState } from 'react';
import { Network } from 'vis-network';
import { io } from 'socket.io-client';
import './Network.css';

const socket = io('http://localhost:5000'); 

const NetworkSim = () => {
  const containerRef = useRef(null);
  const networkRef = useRef(null);
  const [nodesMap, setNodesMap] = useState({});

  useEffect(() => {
    const nodes = [
      { id: 1, label: "Node A" },
      { id: 2, label: "Node B" },
      { id: 3, label: "Node C" },
      { id: 4, label: "Node D" },
      { id: 5, label: "Node E" },
    ];

    const edges = [
      { from: 1, to: 2 },
      { from: 1, to: 3 },
      { from: 2, to: 4 },
      { from: 3, to: 4 },
      { from: 3, to: 5 },
      { from: 4, to: 5 },
    ];

    const data = { nodes, edges };
    const options = {
      nodes: {
        shape: "dot",
        size: 25,
        color: "#007bff",
        font: {
          color: "#000",
        },
      },
    };

    const network = new Network(containerRef.current, data, options);
    networkRef.current = network;

    const map = {};
    nodes.forEach(n => map[n.id] = n);
    setNodesMap(map);

    socket.on('packet', ({ from, to }) => {
      const edgeId = `packet-${from}-${to}`;
      const tempEdge = { id: edgeId, from, to, color: { color: 'red' }, width: 3, arrows: 'to' };
      network.body.data.edges.add(tempEdge);

      setTimeout(() => {
        network.body.data.edges.remove(edgeId);
      }, 900);
    });

    socket.on('transmission-complete', () => {
      alert("Packet transmission complete!");
    });

    socket.on('transmission-error', (msg) => {
      alert(msg);
    });

  }, []);

  const startSimulation = () => {
    const from = 1; 
    const to = 5;
    socket.emit('start-simulation', { from, to });
  };

  return (
    <div>
      <h2>Network Simulation</h2>
      <div id="mynetwork" ref={containerRef} style={{ height: '500px', border: '1px solid black' }}></div>
      <button onClick={startSimulation}>Start Simulation (A → E)</button>
    </div>
  );
};

export default NetworkSim;
