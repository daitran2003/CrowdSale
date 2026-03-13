import type { NextApiRequest, NextApiResponse } from "next";
import { ethers } from "ethers";
const provider = new ethers.JsonRpcProvider(process.env.SEPOLIA_RPC_URL);

const wallet = new ethers.Wallet(
  process.env.PRIVATE_KEY as string,
  provider
);

const tokenAddress = process.env.TOKEN_ADDRESS as string;

const abi = [
  "function transfer(address to,uint amount) public returns(bool)"
];

const contract = new ethers.Contract(
  tokenAddress,
  abi,
  wallet
);

export default async function handler(
  req: NextApiRequest,
  res: NextApiResponse
) {

  if (req.method !== "POST") {
    return res.status(405).end();
  }

  const { walletAddress } = req.body;

  try {

    const tx = await contract.transfer(
      walletAddress,
      ethers.parseUnits("100",18)
    );

    await tx.wait();

    res.status(200).json({
      success:true,
      tx:tx.hash
    });

  } catch(err:any){

    res.status(500).json({
      success:false,
      error:err.message
    });

  }

}