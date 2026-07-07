import React, { useState } from 'react';

export default function MemorySimulator() {
  const [type, setType] = useState('MFT');
  const [totalMemory, setTotalMemory] = useState('1000');
  const [blockSize, setBlockSize] = useState('300');
  const [processes, setProcesses] = useState('275, 400, 290, 100');
  const [result, setResult] = useState(null);

  const handleSimulate = async () => {
    try {
      const response = await fetch('http://localhost:5001/api/simulate', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ totalMemory, blockSize, processes, type })
      });
      const data = await response.json();
      setResult(data);
    } catch (err) {
      console.error("Error communicating with simulation backend", err);
    }
  };

  return (
    <div style={{ padding: '24px', fontFamily: 'sans-serif', maxWidth: '900px', margin: '0 auto' }}>
      <h2>OS Memory Management Simulator (MFT / MVT)</h2>
      
      {/* Settings Panel */}
      <div style={{ display: 'flex', gap: '16px', marginBottom: '20px', flexWrap: 'wrap' }}>
        <label>
          <strong>Technique:</strong>
          <select value={type} onChange={(e) => { setType(e.target.value); setResult(null); }} style={{ marginLeft: '8px', padding: '4px' }}>
            <option value="MFT">MFT (Fixed Partitioning)</option>
            <option value="MVT">MVT (Dynamic Partitioning)</option>
          </select>
        </label>

        <label>
          <strong>Total Memory:</strong>
          <input type="number" value={totalMemory} onChange={e => setTotalMemory(e.target.value)} style={{ marginLeft: '8px', width: '80px', padding: '4px' }} />
        </label>

        {type === 'MFT' && (
          <label>
            <strong>Block Size:</strong>
            <input type="number" value={blockSize} onChange={e => setBlockSize(e.target.value)} style={{ marginLeft: '8px', width: '80px', padding: '4px' }} />
          </label>
        )}

        <label style={{ flexGrow: 1 }}>
          <strong>Process Sizes (Comma separated):</strong>
          <input type="text" value={processes} onChange={e => setProcesses(e.target.value)} style={{ marginLeft: '8px', width: '70%', padding: '4px' }} />
        </label>
      </div>

      <button onClick={handleSimulate} style={{ padding: '8px 16px', cursor: 'pointer', backgroundColor: '#007bff', color: '#fff', border: 'none', borderRadius: '4px' }}>
        Run Simulation
      </button>

      {/* Results Dashboard */}
      {result && (
        <div style={{ marginTop: '30px' }}>
          <h3>Simulation Summary ({result.type})</h3>
          
          <div style={{ display: 'flex', gap: '24px', marginBottom: '20px' }}>
            {result.type === 'MFT' ? (
              <>
                <p><strong>Total Blocks Created:</strong> {result.totalBlocks}</p>
                <p style={{ color: '#dc3545' }}><strong>Total Internal Fragmentation:</strong> {result.totalInternalFragmentation} Bytes</p>
                <p style={{ color: '#fd7e14' }}><strong>System Waste (Unblockable Memory):</strong> {result.externalFragmentation} Bytes</p>
              </>
            ) : (
              <>
                <p><strong>Total Allocated Memory:</strong> {result.totalAllocatedMemory} Bytes</p>
                <p style={{ color: '#dc3545' }}><strong>Total External Fragmentation:</strong> {result.externalFragmentation} Bytes</p>
              </>
            )}
          </div>

          <h4>Process Allocation Registry</h4>
          <table border="1" cellPadding="8" style={{ width: '100%', borderCollapse: 'collapse', textAlign: 'left' }}>
            <thead>
              <tr style={{ backgroundColor: '#f2f2f2' }}>
                <th>Process ID</th>
                <th>Required Size</th>
                <th>Status</th>
                {result.type === 'MFT' && <th>Assigned Block</th>}
                {result.type === 'MFT' && <th>Internal Fragmentation</th>}
              </tr>
            </thead>
            <tbody>
              {result.allocations.map((alloc) => (
                <tr key={alloc.procId} style={{ backgroundColor: alloc.status.startsWith('Allocated') ? '#e6f4ea' : '#fce8e6' }}>
                  <td>P{alloc.procId}</td>
                  <td>{alloc.size} Bytes</td>
                  <td><strong>{alloc.status}</strong></td>
                  {result.type === 'MFT' && <td>{alloc.blockId ? `Block ${alloc.blockId}` : '—'}</td>}
                  {result.type === 'MFT' && <td>{alloc.internalFragmentation !== undefined ? `${alloc.internalFragmentation} Bytes` : '—'}</td>}
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      )}
    </div>
  );
}