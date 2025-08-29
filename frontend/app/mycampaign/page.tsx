"use client";
import { useReadContract, useWriteContract, useTransaction } from "wagmi";
import { contractAddress, contractABI } from "../../contractConfig";
import { formatEther } from "viem";
import { useState } from "react";
import { useAccount } from 'wagmi'
import { Plus, Wallet } from "lucide-react";
import { useRouter } from "next/navigation";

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
  const router = useRouter();
  const { address, isConnected } = useAccount();

  const [selectedCampaign, setSelectedCampaign] = useState<number | null>(null);
  const [showDonators, setShowDonators] = useState<number | null>(null);
 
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

  // Filter campaigns owned by the connected address
  const userCampaigns = campaignList.filter((campaign) => campaign.owner.toLowerCase() === address?.toLowerCase());

  if (isLoading) return (
    <div className="min-h-screen flex items-center justify-center">
      <div className="text-center text-lg font-semibold">Loading campaigns...</div>
    </div>
  );

  if (readError) return (
    <div className="min-h-screen flex items-center justify-center">
      <div className="text-center text-red-500 font-semibold">Error loading campaigns.</div>
    </div>
  );

  // If wallet is not connected
  if (!isConnected) {
    return (
      <div className="min-h-screen flex items-center justify-center bg-gray-50 px-4 sm:px-6 lg:px-8">
        <div className="max-w-md w-full space-y-8 bg-white shadow-2xl rounded-2xl p-8 text-center">
          <Wallet className="mx-auto h-16 w-16 text-blue-500" />
          <h2 className="text-2xl font-bold text-gray-800">Connect Your Wallet</h2>
          <p className="text-gray-600 mb-6">
            Please connect your wallet to view and create campaigns.
          </p>
          <button 
            onClick={() => router.push("/connect")} 
            className="w-full bg-blue-500 text-white py-3 rounded-lg hover:bg-blue-600 transition duration-300"
          >
            Connect Wallet
          </button>
        </div>
      </div>
    );
  }

  // If no campaigns exist for the user
  if (userCampaigns.length === 0) {
    return (
      <div className="min-h-screen flex items-center justify-center bg-gray-50 px-4 sm:px-6 lg:px-8">
        <div className="max-w-md w-full space-y-8 bg-white shadow-2xl rounded-2xl p-8 text-center">
          <Plus className="mx-auto h-16 w-16 text-blue-500" />
          <h2 className="text-2xl font-bold text-gray-800">No Campaigns Found</h2>
          <p className="text-gray-600 mb-6">
            You haven't created any campaigns yet. Start your crowdfunding journey now!
          </p>
          <button 
            onClick={() => router.push("/createcampaign")} 
            className="w-full bg-blue-500 text-white py-3 rounded-lg hover:bg-blue-600 transition duration-300 flex items-center justify-center gap-2"
          >
            <Plus className="h-5 w-5" />
            Create Campaign
          </button>
        </div>
      </div>
    );
  }

  return (
    <div className="max-w-7xl mx-auto px-4 py-8">
      <h2 className="text-3xl font-bold text-gray-800 mb-8 text-center">🚀 My Active Campaigns</h2>

      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6">
        {/* Create Campaign Card */}
        <div className="bg-white shadow-lg rounded-xl overflow-hidden border-black border-2">
          <h1 className="text-xl text-center py-3 underline font-bold">Create New Campaign</h1>
          <div className="flex flex-col items-center justify-center py-4">
            <button 
              onClick={() => router.push("/createcampaign")} 
              className="mt-2 px-4 py-2 bg-blue-500 text-white rounded-md hover:bg-blue-600"
            >
              <Plus size={50} className="text-gray-700 cursor-pointer" />
            </button>
          </div>
        </div>

        {/* User's Campaigns */}
        {userCampaigns.map((campaign, index) => {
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
                  <div className="flex items-center justify-center">
                    <button
                      onClick={() => setShowDonators(index)}
                      className="bg-blue-500 text-white px-4 py-2 rounded-lg hover:bg-blue-600"
                    >
                      View Donators
                    </button>

                    {showDonators !== null && (
                      <DonatorsList 
                        campaignId={showDonators} 
                        onClose={() => setShowDonators(null)} 
                      />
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

 function CreateCampaign() {
    const [id,setId]= useState();
    const [title, setTitle] = useState('');
    const [description, setDescription] = useState('');
    const [target, setTarget] = useState('');
    const [deadline, setDeadline] = useState('');
  
    const { writeContractAsync, isPending } = useWriteContract();
  
    const handleCreateCampaign = async () => {
      try {
        // Convert target to wei (assuming input is in ETH)
        const targetInWei = BigInt(parseFloat(target) * 10**18);
        
        // Ensure deadline is a valid timestamp
        const deadlineTimestamp = BigInt(deadline);
        
        const id = await writeContractAsync({
          address: contractAddress,
          abi: contractABI,
          functionName: 'createCampaign',
          args: [window.ethereum.selectedAddress, title, description, targetInWei, deadlineTimestamp],
        });
        
        // Reset form after successful creation
        setTitle('');
        setDescription('');
        setTarget('');
        setDeadline('');
        
      } catch (error) {
        console.error("Error creating campaign:", error);
      }
    };
  
    return (
      <div className="max-w-md mx-auto p-6 bg-white rounded-lg shadow-md text-black">
        <h2 className="text-2xl font-bold mb-4">Create Campaign</h2>
        <div className="space-y-4">
          <input 
            className="w-full p-2 border border-gray-300 rounded" 
            placeholder="Title" 
            value={title}
            onChange={(e) => setTitle(e.target.value)} 
          />
          <textarea 
            className="w-full p-2 border border-gray-300 rounded" 
            placeholder="Description" 
            value={description}
            onChange={(e) => setDescription(e.target.value)} 
            rows={4}
          />
          <input 
            className="w-full p-2 border border-gray-300 rounded" 
            placeholder="Target (ETH)" 
            type="number" 
            value={target}
            onChange={(e) => setTarget(e.target.value)} 
          />
          <input 
            className="w-full p-2 border border-gray-300 rounded" 
            placeholder="Deadline (Unix Timestamp)" 
            type="number" 
            value={deadline}
            onChange={(e) => setDeadline(e.target.value)} 
          />
          <button 
            className="w-full p-2 bg-blue-600 text-white rounded hover:bg-blue-700 disabled:bg-blue-300"
            onClick={handleCreateCampaign} 
            disabled={isPending || !title || !description || !target || !deadline}
          >
            {isPending ? 'Creating...' : 'Create Campaign'}
          </button>
        </div>
      </div>
    );
  }