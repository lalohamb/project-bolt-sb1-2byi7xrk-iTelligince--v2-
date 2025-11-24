import { ethers } from 'ethers'

const Data = ({ maxSupply, totalSupply, cost, balance }) => {
  console.log('Data props:', { maxSupply, totalSupply, cost, balance })
  
  return(
    <div className='text-center'>
      <p><strong>Available to Mint:</strong> {maxSupply !== undefined && totalSupply !== undefined ? maxSupply - totalSupply : 'Loading...'}</p>
      <p><strong>Cost to Mint:</strong> {cost && cost.toString() !== '0' ? ethers.utils.formatUnits(cost, 'ether') + ' ETH' : 'Loading...'}</p>
      <p><strong>You own:</strong> {balance !== undefined ? balance.toString() : '0'}</p>
    </div>
  )
}

export default Data;
