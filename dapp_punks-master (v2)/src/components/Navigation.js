import Navbar from 'react-bootstrap/Navbar';
import Button from 'react-bootstrap/Button';
import { ethers } from 'ethers';

import logo from '../logo.png';

const Navigation = ({ account, setAccount, setIsLoading, setBalance }) => {
  const connectHandler = async () => {
    if (typeof window.ethereum === 'undefined') {
      window.alert('Please install MetaMask!')
      return
    }

    try {
      const accounts = await window.ethereum.request({ method: 'eth_requestAccounts' })
      if (accounts.length > 0) {
        setAccount(ethers.utils.getAddress(accounts[0]))
        setIsLoading(true)
      }
    } catch (error) {
      if (error.code === 4001) {
        window.alert('Please connect to MetaMask!')
      } else {
        console.error('Connection error:', error)
      }
    }
  }

  const disconnectHandler = async () => {
    try {
      // Clear local state
      setAccount(null)
      setBalance(0)
      
      // Force MetaMask to show account selection on next connect
      if (window.ethereum && window.ethereum.selectedAddress) {
        await window.ethereum.request({
          method: 'wallet_requestPermissions',
          params: [{ eth_accounts: {} }]
        })
      }
    } catch (error) {
      // If permission request fails, just clear local state
      console.log('Disconnect completed')
    }
  }

  return (
    <Navbar className='my-3'>
      <img
        alt="logo"
        src={logo}
        width="40"
        height="40"
        className="d-inline-block align-top mx-3"
      />
      <Navbar.Brand href="#">Easy Business NFT</Navbar.Brand>
      <Navbar.Collapse className="justify-content-end">
        {account ? (
          <div className="d-flex align-items-center">
            <span className="badge bg-success me-2 p-2">
              {account.slice(0, 6)}...{account.slice(-4)}
            </span>
            <Button variant="outline-danger" size="sm" onClick={disconnectHandler}>
              Disconnect
            </Button>
          </div>
        ) : (
          <Button variant="outline-primary" onClick={connectHandler}>
            Connect Wallet
          </Button>
        )}
      </Navbar.Collapse>
    </Navbar>
  );
}

export default Navigation;
