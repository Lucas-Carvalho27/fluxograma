import { ReactFlow, Background, Controls } from '@xyflow/react';
import '@xyflow/react/dist/base.css';
import '@xyflow/react/dist/style.css';

const initialNodes = [
  {
    id: 'n1',
    position: { x: 0, y: 0 },
    data: { label: 'Node 1' },
    type: 'input',
  },
  {
    id: 'n2',
    position: { x: 100, y: 100 },
    data: { label: 'Node 2' },
  },
];

export default function App() {
  return (
    <div className="w-screen h-screen bg-gray-300">
      <h1 className="text-red-500">aaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaa</h1>
      <div style={{ width: '100%', height: '100vh' }}>
        <ReactFlow nodes={initialNodes}>
          <Background />
          <Controls />
        </ReactFlow>
      </div>
    </div>
  );
}
