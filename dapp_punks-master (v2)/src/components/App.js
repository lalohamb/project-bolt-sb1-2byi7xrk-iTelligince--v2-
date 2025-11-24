import { useEffect, useState } from 'react'
import { Container, Row, Col } from 'react-bootstrap'
import Countdown from 'react-countdown'
import { ethers } from 'ethers'

// IMG
import preview from '../preview.png';

// Components
import Navigation from './Navigation';
import Data from './Data';
import Mint from './Mint';
import Loading from './Loading';

// ABIs: Import your contract ABIs here
import { NFT_ABI } from '../abis/NFT_ABI.js'

// Config: Import your network config here
import config from '../config.json';

function App() {
  const [provider, setProvider] = useState(null)
  const [nft, setNFT] = useState(null)

  const [account, setAccount] = useState(null)

  const [revealTime, setRevealTime] = useState(0)
  const [maxSupply, setMaxSupply] = useState(0)
  const [totalSupply, setTotalSupply] = useState(0)
  const [cost, setCost] = useState(0)
  const [balance, setBalance] = useState(0)

  const [isLoading, setIsLoading] = useState(true)

  const loadBlockchainData = async () => {
    // Check if MetaMask is installed
    if (typeof window.ethereum === 'undefined') {
      window.alert('Please install MetaMask!')
      return
    }

    let currentAccount = null
    let contractInstance = null

    try {
      // Initiate provider
      const provider = new ethers.providers.Web3Provider(window.ethereum)
      setProvider(provider)

      // Initiate contract
      contractInstance = new ethers.Contract(config[31337].nft.address, NFT_ABI, provider)
      setNFT(contractInstance)

      // Check if already connected
      let accounts = await window.ethereum.request({ method: 'eth_accounts' })
      
      // If not connected, request connection
      if (accounts.length === 0) {
        accounts = await window.ethereum.request({ method: 'eth_requestAccounts' })
      }
      
      if (accounts.length > 0) {
        currentAccount = ethers.utils.getAddress(accounts[0])
        setAccount(currentAccount)
      }

      // Fetch contract data
      console.log('Fetching contract data...')
      
      const allowMintingOn = await contractInstance.allowMintingOn()
      console.log('allowMintingOn:', allowMintingOn.toString())
      setRevealTime(allowMintingOn.toString() + '000')

      const maxSupplyResult = await contractInstance.maxSupply()
      console.log('maxSupply:', maxSupplyResult.toString())
      setMaxSupply(maxSupplyResult.toNumber())

      const totalSupplyResult = await contractInstance.totalSupply()
      console.log('totalSupply:', totalSupplyResult.toString())
      setTotalSupply(totalSupplyResult.toNumber())

      const costResult = await contractInstance.cost()
      console.log('cost:', costResult.toString())
      setCost(costResult)

      // Fetch account balance if account is connected
      if (currentAccount) {
        const balanceResult = await contractInstance.balanceOf(currentAccount)
        console.log('balance:', balanceResult.toString())
        setBalance(balanceResult.toNumber())
      }
      
      console.log('Contract data loaded successfully')

      setIsLoading(false)
    } catch (error) {
      if (error.code === 4001) {
        window.alert('Please connect to MetaMask!')
      } else {
        console.error('Error loading blockchain data:', error)
        window.alert('Error connecting to MetaMask')
      }
      setIsLoading(false)
    }
  }

  useEffect(() => {
    if (isLoading) {
      loadBlockchainData()
    }

    // Listen for account changes
    if (window.ethereum) {
      const handleAccountsChanged = (accounts) => {
        if (accounts.length > 0) {
          setAccount(ethers.utils.getAddress(accounts[0]))
          setIsLoading(true) // Reload data for new account
        } else {
          // User disconnected from MetaMask
          setAccount(null)
          setBalance(0)
          setIsLoading(false)
        }
      }

      const handleChainChanged = () => {
        window.location.reload() // Reload on network change
      }

      window.ethereum.on('accountsChanged', handleAccountsChanged)
      window.ethereum.on('chainChanged', handleChainChanged)
    }

    // Cleanup event listeners
    return () => {
      if (window.ethereum) {
        window.ethereum.removeAllListeners('accountsChanged')
        window.ethereum.removeAllListeners('chainChanged')
      }
    }
  }, [isLoading])


  return(
    <Container>
      <Navigation account={account} setAccount={setAccount} setIsLoading={setIsLoading} setBalance={setBalance} />

      <h1 className='my-4 text-center'>Easy Business NFT</h1>

      {isLoading ? (
        <Loading />
      ) : (
        <>
          <Row>
            <Col>
              {balance > 0 ? (
                <div className='text-center'>
                  <img
                    src={`https://gateway.pinata.cloud/ipfs/QmQPEMsfd1tJnqYPbnTQCjoa8vczfsV1FmqZWgRdNQ7z3g/${balance.toString()}.png`}
                    alt="Open Punk"
                    width="400px"
                    height="400px"
                  />
                </div>
              ) : (
                <img src={preview} alt="" />
              )}
            </Col>

            <Col>
              <div className='my-4 text-center'>
                <Countdown date={parseInt(revealTime)} className='h2' />
              </div>

              <Data
                maxSupply={maxSupply}
                totalSupply={totalSupply}
                cost={cost}
                balance={balance}
              />

              <Mint
                provider={provider}
                nft={nft}
                cost={cost}
                setIsLoading={setIsLoading}
              />
            </Col>

          </Row>
        </>
      )}
    </Container>
  )
}

export default App;
