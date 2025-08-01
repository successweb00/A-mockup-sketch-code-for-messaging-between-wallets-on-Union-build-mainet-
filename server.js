const express = require('express');
const { Union } = require('@union/sdk'); // Hypothetical Union SDK import
const ethers = require('ethers');
const bodyParser = require('body-parser');

const app = express();
app.use(bodyParser.json());

// Initialize Union SDK (replace with actual testnet config)
const union = new Union({
  chainId: 1, // Example: Union testnet chain ID
  provider: 'https://testnet-rpc.union.build', // Replace with actual RPC
});

// Mock profile storage (in practice, fetch from blockchain)
const profiles = {
  '0x123...abc': { nickname: 'Alice', wallet: '0x123...abc' },
  '0x456...def': { nickname: 'Bob', wallet: '0x456...def' },
};

// Send message using Union's message-passing
async function sendMessage(senderWallet, receiverWallet, content) {
  try {
    // Authenticate sender (simplified; use wallet signature in production)
    const wallet = new ethers.Wallet('YOUR_PRIVATE_KEY'); // Replace with sender's key
    const signedMessage = await wallet.signMessage(content);

    // Use Union SDK to send message (hypothetical API)
    const tx = await union.sendMessage({
      sourceChain: 'union-testnet',
      destinationChain: 'union-testnet', // Same chain for simplicity
      sender: senderWallet,
      receiver: receiverWallet,
      payload: { content, signature: signedMessage },
    });

    await tx.wait();
    return { status: 'success', txHash: tx.hash };
  } catch (error) {
    console.error('Error sending message:', error);
    return { status: 'error', message: error.message };
  }
}

// Fetch messages for a user (mock; query blockchain in production)
async function getMessages(wallet) {
  // In practice, query Union's message logs or a chain indexer
  return [
    { from: '0x456...def', content: 'Hey Alice!', timestamp: Date.now() },
  ];
}

// API: Get all profiles
app.get('/profiles', (req, res) => {
  res.json(Object.values(profiles));
});

// API: Send message
app.post('/send-message', async (req, res) => {
  const { senderWallet, receiverWallet, content } = req.body;
  const result = await sendMessage(senderWallet, receiverWallet, content);
  res.json(result);
});

// API: Get messages for a user
app.get('/messages/:wallet', async (req, res) => {
  const messages = await getMessages(req.params.wallet);
  res.json(messages);
});

// Start server
app.listen(3000, () => console.log('Server running on http://localhost:3000'));