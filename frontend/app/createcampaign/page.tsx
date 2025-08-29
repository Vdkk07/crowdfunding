"use client";
import { useReadContract, useWriteContract, useTransaction } from "wagmi";
import { contractAddress, contractABI } from "../../contractConfig";
import {  parseEther } from "viem";
import { useState } from "react";
import { useAccount } from "wagmi";
import { Plus, Coins, Target, CalendarDays, FileText } from "lucide-react";

type Campaign = {
  owner: string;
  title: string;
  description: string;
  target: bigint;
  deadline: bigint;
  amountCollected: bigint;
  image: string;
};

const Page = () => {
  const { address } = useAccount();
  const [form, setForm] = useState({
    title: "",
    description: "",
    target: "",
    deadline: ""
  });
  const [isCreating, setIsCreating] = useState(false);
  const [error, setError] = useState("");

  const { data: campaigns, isLoading, error: readError } = useReadContract({
    address: contractAddress,
    abi: contractABI,
    functionName: "getCampaigns",
  });

  const { writeContract } = useWriteContract();

  const handleCreateCampaign = async () => {
    if (!address) {
      setError("Please connect your wallet.");
      return;
    }
  
    try {
      setIsCreating(true);
      setError("");
  
      const deadlineTimestamp = Math.floor(new Date(form.deadline).getTime() / 1000);
      
      const targetValue = form.target.trim();
      if (!targetValue || isNaN(Number(targetValue))) {
        setError("Invalid target amount.");
        return;
      }
  
      await writeContract({
        address: contractAddress,
        abi: contractABI,
        functionName: "createCampaign",
        args: [address, form.title, form.description, parseEther(targetValue), BigInt(deadlineTimestamp)],
      });
  
      // Reset form after successful creation
      setForm({ title: "", description: "", target: "", deadline: "" });
    } catch (err) {
      console.error(err);
      setError("Failed to create campaign.");
    } finally {
      setIsCreating(false);
    }
  };

  return (
    <div className="min-h-screen flex items-center justify-center bg-gray-50 py-12 px-4 sm:px-6 lg:px-8">
      <div className="w-full max-w-md space-y-8">
        <div className="bg-white shadow-2xl rounded-2xl overflow-hidden border border-gray-100 p-6 transform transition-all duration-300 hover:shadow-xl">
          <div className="text-center mb-6">
            <h3 className="text-2xl font-extrabold text-gray-800 flex items-center justify-center gap-2">
              <Plus className="w-8 h-8 text-blue-500" />
              Create Campaign
            </h3>
            <p className="text-gray-500 mt-2">Launch your crowdfunding project</p>
          </div>
          
          <div className="space-y-4">
            <div className="relative">
              <input 
                type="text" 
                placeholder="Campaign Title" 
                className="w-full pl-10 pr-4 py-3 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-blue-500 transition duration-300"
                value={form.title} 
                onChange={(e) => setForm({ ...form, title: e.target.value })}
              />
              <FileText className="absolute left-3 top-1/2 transform -translate-y-1/2 text-gray-400" />
            </div>
            
            <div className="relative">
              <textarea 
                placeholder="Campaign Description" 
                className="w-full pl-10 pr-4 py-3 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-blue-500 transition duration-300 min-h-[120px]"
                value={form.description} 
                onChange={(e) => setForm({ ...form, description: e.target.value })}
              />
              <FileText className="absolute left-3 top-4 transform text-gray-400" />
            </div>
            
            <div className="relative">
              <input 
                type="number" 
                placeholder="Funding Target (ETH)" 
                className="w-full pl-10 pr-4 py-3 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-blue-500 transition duration-300"
                value={form.target} 
                onChange={(e) => setForm({ ...form, target: e.target.value })}
              />
              <Target className="absolute left-3 top-1/2 transform -translate-y-1/2 text-gray-400" />
            </div>
            
            <div className="relative">
              <input 
                type="date" 
                className="w-full pl-10 pr-4 py-3 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-blue-500 transition duration-300"
                value={form.deadline} 
                onChange={(e) => setForm({ ...form, deadline: e.target.value })}
              />
              <CalendarDays className="absolute left-3 top-1/2 transform -translate-y-1/2 text-gray-400" />
            </div>
            
            <button 
              onClick={handleCreateCampaign} 
              disabled={isCreating}
              className="w-full bg-blue-500 text-white py-3 rounded-lg hover:bg-blue-600 transition duration-300 ease-in-out transform hover:scale-[1.02] disabled:opacity-50 disabled:cursor-not-allowed flex items-center justify-center gap-2"
            >
              {isCreating ? (
                <>
                  <svg className="animate-spin h-5 w-5 mr-2" viewBox="0 0 24 24">
                    <circle className="opacity-25" cx="12" cy="12" r="10" stroke="currentColor" strokeWidth="4"></circle>
                    <path className="opacity-75" fill="currentColor" d="M4 12a8 8 0 018-8V0C5.373 0 0 5.373 0 12h4zm2 5.291A7.962 7.962 0 014 12H0c0 3.042 1.135 5.824 3 7.938l3-2.647z"></path>
                  </svg>
                  Creating...
                </>
              ) : (
                "Create Campaign"
              )}
            </button>
            
            {error && (
              <div className="bg-red-50 border border-red-200 text-red-600 px-4 py-3 rounded-lg text-center mt-4">
                {error}
              </div>
            )}
          </div>
        </div>
      </div>
    </div>
  );
};

export default Page;