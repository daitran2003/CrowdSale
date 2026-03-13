## Run Project

Install dependencies:

npm install

Start development server:

npm run dev

Open: http://localhost:3000

##  Data Flow

### 1. Wallet Connection

User clicks **Connect Wallet**

↓
Frontend requests wallet access from **MetaMask**

↓
MetaMask returns **wallet address + ETH balance**

↓
Frontend stores wallet information in state

---

### 2. Claim Faucet Token

User clicks **Claim Free Token**

↓
Frontend sends request to API:

POST /api/claim

↓
Faucet server reads:

* TOKEN_ADDRESS
* PRIVATE_KEY
* SEPOLIA_RPC_URL

↓
Server creates transaction:

token.transfer(userAddress, amount)

↓
Transaction sent to **Sepolia Network**

↓
User receives ERC20 tokens

---

### 3. Buy ICO Token

User selects an ICO package

↓
Frontend calls Crowdsale smart contract

buyTokenByETH()
or
buyTokenByUSDT()

↓
MetaMask asks user to confirm transaction

↓
Transaction is broadcast to **Sepolia**

↓
Crowdsale contract transfers tokens to buyer

---

### 4. Transaction Feedback

Transaction hash returned

↓
Frontend displays success modal

↓
User can check transaction on Sepolia explorer
