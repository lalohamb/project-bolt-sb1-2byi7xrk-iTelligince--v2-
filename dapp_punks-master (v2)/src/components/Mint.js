import { useState } from 'react';
import Form from 'react-bootstrap/Form';
import Button from 'react-bootstrap/Button';
import Spinner from 'react-bootstrap/Spinner';

const Mint = ({ provider, nft, cost, setIsLoading }) => {
  const [isWaiting, setIsWaiting] = useState(false)

  const mintHandler = async (e) => {
    e.preventDefault()
    setIsWaiting(true)

    try {
      // Check if MetaMask is connected
      if (!window.ethereum) {
        window.alert('Please install MetaMask!')
        setIsWaiting(false)
        return
      }

      const accounts = await window.ethereum.request({ method: 'eth_accounts' })
      if (accounts.length === 0) {
        window.alert('Please connect your MetaMask wallet!')
        setIsWaiting(false)
        return
      }

      const signer = await provider.getSigner()
      const transaction = await nft.connect(signer).mint(1, { value: cost })
      await transaction.wait()
      
      window.alert('NFT minted successfully!')
    } catch (error) {
      console.error('Minting error:', error)
      
      if (error.code === 4001) {
        window.alert('Transaction rejected by user')
      } else if (error.code === -32603) {
        window.alert('Transaction failed - check your balance or try again')
      } else {
        window.alert('Transaction failed: ' + (error.message || 'Unknown error'))
      }
    }

    setIsWaiting(false)
    setIsLoading(true)
  }

  return(
    <Form onSubmit={mintHandler} style={{ maxWidth: '450px', margin: '50px auto' }}>
      {isWaiting ? (
        <Spinner animation="border" style={{ display: 'block', margin: '0 auto' }} />
      ) : (
        <Form.Group>
          <Button 
            variant="primary" 
            type="submit" 
            style={{ width: '100%' }}
            disabled={typeof window.ethereum === 'undefined'}
          >
            {typeof window.ethereum === 'undefined' ? 'Install MetaMask' : 'Mint'}
          </Button>
        </Form.Group>
      )}

    </Form>
  )
}

export default Mint;
