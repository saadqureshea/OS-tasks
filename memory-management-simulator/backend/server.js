const express = require('express');
const cors = require('cors');

const app = express();
app.use(cors());
app.use(express.json());

// MFT Allocation Logic
function runMFT(totalMemory, blockSize, processes) {
  const totalBlocks = Math.floor(totalMemory / blockSize);
  const remainingSystemWaste = totalMemory % blockSize; // Memory left over that couldn't form a full block
  
  // Track state of each block: null means free, otherwise holds process ID
  let blocks = Array(totalBlocks).fill(null).map((_, idx) => ({
    id: idx + 1,
    size: blockSize,
    allocatedTo: null,
    internalFragmentation: 0
  }));

  const allocationResult = processes.map((procSize, index) => {
    const procId = index + 1;
    
    if (procSize > blockSize) {
      return { procId, size: procSize, status: "Rejected (Size exceeds block limit)", blockId: null };
    }

    // Find the first empty block
    const freeBlock = blocks.find(b => b.allocatedTo === null);
    if (freeBlock) {
      freeBlock.allocatedTo = procId;
      freeBlock.internalFragmentation = blockSize - procSize;
      return { procId, size: procSize, status: "Allocated", blockId: freeBlock.id, internalFragmentation: freeBlock.internalFragmentation };
    } else {
      return { procId, size: procSize, status: "Blocked (No free blocks available)", blockId: null };
    }
  });

  const totalInternalFragmentation = blocks.reduce((acc, b) => acc + b.internalFragmentation, 0);

  return {
    type: 'MFT',
    totalBlocks,
    blocks,
    allocations: allocationResult,
    totalInternalFragmentation,
    externalFragmentation: remainingSystemWaste
  };
}

// MVT Allocation Logic
function runMVT(totalMemory, processes) {
  let remainingMemory = totalMemory;
  
  const allocationResult = processes.map((procSize, index) => {
    const procId = index + 1;
    
    if (remainingMemory >= procSize) {
      remainingMemory -= procSize;
      return { procId, size: procSize, status: "Allocated", remainingMemoryAfter: remainingMemory };
    } else {
      return { procId, size: procSize, status: "Blocked (Insufficient Memory)", remainingMemoryAfter: remainingMemory };
    }
  });

  return {
    type: 'MVT',
    allocations: allocationResult,
    totalAllocatedMemory: totalMemory - remainingMemory,
    externalFragmentation: remainingMemory // Leftover contiguous space that couldn't fit the next process
  };
}

// API Endpoint
app.post('/api/simulate', (req, res) => {
  const { totalMemory, blockSize, processes, type } = req.body;

  const mem = parseInt(totalMemory);
  const procArray = processes.split(',').map(p => parseInt(p.trim())).filter(p => !isNaN(p));

  if (type === 'MFT') {
    const bs = parseInt(blockSize);
    return res.json(runMFT(mem, bs, procArray));
  } else {
    return res.json(runMVT(mem, procArray));
  }
});

const PORT = 5001;
app.listen(PORT, () => console.log(`Server running on port ${PORT}`));