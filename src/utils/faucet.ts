export async function claimFaucet(wallet: string) {

  const res = await fetch("/api/claim", {
    method: "POST",
    headers: {
      "Content-Type": "application/json"
    },
    body: JSON.stringify({
      walletAddress: wallet
    })
  });

  return res.json();
}