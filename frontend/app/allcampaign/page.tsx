"use client";
import { useReadContract, useWriteContract, useTransaction } from "wagmi";
import { contractAddress, contractABI } from "../../contractConfig";
import { formatEther, parseEther } from "viem";
import { useState } from "react";

// Define types for the campaign data
type Campaign = {
  owner: string;
  title: string;
  description: string;
  target: bigint;
  deadline: bigint;
  amountCollected: bigint;
  image: string;
};

export default function Page() {
  const [selectedCampaign, setSelectedCampaign] = useState<number | null>(null);
  const [showDonators, setShowDonators] = useState<number | null>(null);
  const [amount, setAmount] = useState("");
  const [error, setError] = useState("");
  const [success, setSuccess] = useState(false);

  const { data: campaigns, isLoading, error: readError } = useReadContract({
    address: contractAddress,
    abi: contractABI,
    functionName: "getCampaigns",
  });
   // Cast to campaign array and ensure it's an array
   const campaignList = campaigns
   ? (Array.isArray(campaigns) ? campaigns : Object.values(campaigns)) as Campaign[]
   : [];
   console.log(campaignList)

  const { writeContract, isPending: isWritePending } = useWriteContract();
  const { isLoading: isTransactionLoading, isSuccess: isTransactionSuccess } = useTransaction({
  //  hash: selectedCampaign !== null ? campaignList[selectedCampaign] : undefined,
    query: { enabled: !!selectedCampaign },
  });

  // Handle donation
  const handleDonate = async (index: number) => {
    setError("");
    setSuccess(false);
    setSelectedCampaign(index);
    
    if (!amount) {
      setError("Please enter an amount to donate.");
      return;
    }

    try {
      const amountInWei = parseEther(amount);
      await writeContract({
        address: contractAddress,
        abi: contractABI,
        functionName: "donateToCampaign",
        args: [BigInt(index)],
        value: amountInWei,
      });
      if(isTransactionSuccess)
      setSuccess(true);
      setAmount("");
    } catch (err) {
      setError("Transaction failed. Please try again.");
      console.error("Donation error:", err);
    }
  };

  if (isLoading) return <div className="text-center text-lg font-semibold">Loading...</div>;
  if (readError) return <div className="text-center text-red-500 font-semibold">Error loading campaigns.</div>;

  return (
    <div className="max-w-7xl mx-auto px-4">
      <h2 className="text-3xl font-bold text-gray-800 mb-8 text-center mt-5">🚀 Active Campaigns</h2>

      {campaigns && campaignList.length > 0 ? (
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6">
          {campaignList.map((campaign: Campaign, index: number) => {
            const placeholderImage = "https://imgs.search.brave.com/MkE_1FcH8Yp0DFNYjgWgjZVon-JQy4xzVb_MPGkF4_A/rs:fit:860:0:0:0/g:ce/aHR0cHM6Ly9tZWRp/YS5pc3RvY2twaG90/by5jb20vaWQvOTc1/MTIxODgyL3Bob3Rv/L3Blb3BsZS1pbnNl/cnRpbmctY29pbnMt/aW50by1waWdneWJh/bmsuanBnP3M9NjEy/eDYxMiZ3PTAmaz0y/MCZjPWdqd2lXNXdJ/bm8yQkJUNnJmQVB0/c2Jhd0pxeTRjclFE/YXBSTWNWa3FIblk9";

            return (
              <div key={index} className="bg-white shadow-lg rounded-xl overflow-hidden border-black border-2">
                <div className="h-48 bg-gray-200">
                  <img src={campaign.image || placeholderImage} alt="Campaign" className="w-full h-full object-cover" />
                </div>
                <div className="p-5">
                  <h3 className="text-xl font-semibold text-gray-900 mb-2">{campaign.title}</h3>
                  <p className="text-gray-600 mb-4 line-clamp-2">{campaign.description}</p>

                  <div className="space-y-2 text-sm">
                    <p className="flex justify-between">
                      <span className="font-medium text-gray-700">Owner:</span>
                      <span className="text-gray-500 truncate" title={campaign.owner}>
                        {campaign.owner.substring(0, 6)}...{campaign.owner.slice(-4)}
                      </span>
                    </p>
                    <p className="flex justify-between">
                      <span className="font-medium text-gray-700">Target:</span>
                      <span className="text-gray-800">{formatEther(campaign.target)} ETH</span>
                    </p>
                    <p className="flex justify-between">
                      <span className="font-medium text-gray-700">Collected:</span>
                      <span className="text-gray-800">{formatEther(campaign.amountCollected)} ETH</span>
                    </p>
                    <p className="flex justify-between">
                      <span className="font-medium text-gray-700">Deadline:</span>
                      <span className="text-gray-500">
                        {new Date(Number(campaign.deadline) * 1000).toLocaleDateString()}
                      </span>
                    </p>
                    <div className="w-full bg-gray-300 rounded-full h-3 mt-2">
                      <div
                        className="bg-gradient-to-r from-blue-500 to-blue-700 h-3 rounded-full"
                        style={{ width: `${Math.min((Number(campaign.amountCollected) * 100) / Number(campaign.target), 100)}%` }}
                      ></div>
                    </div>
                  </div>
                  <div className="mt-4 flex flex-col space-y-2">
                    <input
                      min={0}
                      type="number"
                      step="0.001"
                      placeholder="Amount (ETH)"
                      value={amount}
                      onChange={(e) => setAmount(e.target.value)}
                      className="w-full p-2 border border-gray-300 rounded"
                    />
                    <button
                      onClick={() => handleDonate(index)}
                      className="px-4 py-2 bg-green-600 text-white rounded-lg font-medium hover:bg-green-700 transition"
                      disabled={isWritePending || isTransactionLoading}
                    >
                      {isWritePending || isTransactionLoading ? "Processing..." : "Donate"}
                    </button>
                    <div className="flex items-center justify-center">
                  <button
                          onClick={() => setShowDonators(index)} // Change 1 to the actual campaign ID
                           className="bg-blue-500 text-white px-4 py-2 rounded-lg hover:bg-blue-600"
                      >
                      View Donators
                    </button>

                     {showDonators !== null && (
                   <DonatorsList campaignId={showDonators} onClose={() => setShowDonators(null)} />
                  )}
                        </div>
                    
                  </div>
                  {error && <div className="text-red-600 text-sm">{error}</div>}
                  {success && <div className="text-green-600 text-sm">Donation successful!</div>}
                </div>
              </div>
            );
          })}
        </div>
      ) : (
        <div className="text-center text-gray-500 py-10 text-lg">No campaigns found.</div>
      )}
    </div>
  );
}



function DonatorsList({ campaignId, onClose }: { campaignId: number; onClose: () => void }) {
    const { data, isLoading, error } = useReadContract({
      address: contractAddress,
      abi: contractABI,
      functionName: "getDonators",
      args: [BigInt(campaignId)],
    });
  
    const { data: campaignData } = useReadContract({
      address: contractAddress,
      abi: contractABI,
      functionName: "getCampaign",
      args: [BigInt(campaignId)],
    });
  
    const campaign = campaignData as { title?: string } | undefined;
    const donatorsData = (data ?? []) as [string[], bigint[]];
    const donators = donatorsData[0] ?? [];
    const donations = donatorsData[1] ?? [];
  
    const donatorsList = donators.map((address, index) => ({
      address,
      amount: donations[index] ?? BigInt(0),
    }));
  
    return (
      <div className="fixed inset-0 flex items-center justify-center bg-black/50 backdrop-blur-sm z-50">
        <div className="bg-white p-6 rounded-lg shadow-xl w-full max-w-lg">
          <div className="flex justify-between items-center mb-4">
            <h2 className="text-xl font-bold">
              Donators for Campaign #{campaignId}
              {campaign?.title && <span className="text-gray-600"> - {campaign.title}</span>}
            </h2>
            <button
              onClick={onClose}
              className="px-3 py-1 bg-red-500 text-white rounded-lg hover:bg-red-600"
            >
              Close
            </button>
          </div>
  
          {isLoading ? (
            <div className="text-center py-4">Loading donators...</div>
          ) : error ? (
            <div className="text-center py-4 text-red-600">Error fetching donators</div>
          ) : donatorsList.length > 0 ? (
            <div className="overflow-x-auto">
              <table className="min-w-full border">
                <thead className="bg-gray-100">
                  <tr>
                    <th className="px-4 py-2 text-left text-sm font-semibold">Address</th>
                    <th className="px-4 py-2 text-left text-sm font-semibold">Amount</th>
                  </tr>
                </thead>
                <tbody>
                  {donatorsList.map((donator, index) => (
                    <tr key={index} className="border-t">
                      <td className="px-4 py-2 text-sm font-mono">
                        {donator.address.substring(0, 6)}...{donator.address.slice(-4)}
                      </td>
                      <td className="px-4 py-2 text-sm">{formatEther(donator.amount)} ETH</td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
          ) : (
            <div className="text-center py-4 text-gray-500">No donators found.</div>
          )}
        </div>
      </div>
    );
  }



 