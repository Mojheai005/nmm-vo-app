import React from 'react';
import { CreditCard, History, Settings, User, Zap } from 'lucide-react';

export const Profile: React.FC = () => {
  return (
    <div className="p-8 max-w-5xl mx-auto h-full overflow-y-auto">
      <h1 className="text-3xl font-bold text-gray-900 mb-2">My Account</h1>
      <p className="text-gray-500 mb-10">Manage your subscription, credits, and account settings.</p>
      
      <div className="grid grid-cols-1 md:grid-cols-3 gap-8 mb-12">
         {/* Usage Card */}
         <div className="col-span-2 bg-white rounded-2xl border border-gray-200 p-8 shadow-sm relative overflow-hidden">
            <div className="absolute top-0 right-0 p-8 opacity-10">
               <Zap className="w-32 h-32" />
            </div>
            <h2 className="text-lg font-bold mb-6">Subscription Usage</h2>
            
            <div className="mb-8">
               <div className="flex justify-between text-sm font-medium mb-2">
                  <span>Characters used</span>
                  <span className="text-gray-900">85 / 10,000</span>
               </div>
               <div className="w-full bg-gray-100 rounded-full h-3 overflow-hidden">
                  <div className="bg-gradient-to-r from-green-400 to-green-600 h-3 rounded-full w-[1%]"></div>
               </div>
               <p className="text-xs text-gray-400 mt-2">Resets in 28 days</p>
            </div>

            <div className="grid grid-cols-3 gap-6">
               <div className="p-4 bg-gray-50 rounded-xl border border-gray-100">
                  <div className="text-2xl font-bold text-gray-900">10k</div>
                  <div className="text-xs text-gray-500 font-medium uppercase tracking-wide mt-1">Total Credits</div>
               </div>
               <div className="p-4 bg-gray-50 rounded-xl border border-gray-100">
                  <div className="text-2xl font-bold text-gray-900">9,915</div>
                  <div className="text-xs text-gray-500 font-medium uppercase tracking-wide mt-1">Remaining</div>
               </div>
               <div className="p-4 bg-gray-50 rounded-xl border border-gray-100">
                  <div className="text-2xl font-bold text-gray-900">Free</div>
                  <div className="text-xs text-gray-500 font-medium uppercase tracking-wide mt-1">Current Plan</div>
               </div>
            </div>
         </div>

         {/* Plan Details */}
         <div className="bg-gray-900 rounded-2xl p-8 text-white flex flex-col justify-between shadow-xl shadow-gray-200">
            <div>
               <div className="w-12 h-12 bg-white/10 rounded-xl flex items-center justify-center mb-6">
                  <User className="w-6 h-6 text-white" />
               </div>
               <h2 className="text-xl font-bold mb-2">Free Plan</h2>
               <p className="text-gray-400 text-sm">Perfect for hobbyists and trying out the API.</p>
            </div>
            <button className="w-full py-3 bg-white text-black font-bold rounded-full hover:bg-gray-100 transition-colors">
               Upgrade Plan
            </button>
         </div>
      </div>

      {/* Transactions / History */}
      <h2 className="text-xl font-bold mb-6">Credit History</h2>
      <div className="bg-white border border-gray-200 rounded-2xl overflow-hidden">
         <table className="w-full text-left">
            <thead className="bg-gray-50 border-b border-gray-200">
               <tr>
                  <th className="px-6 py-4 text-xs font-bold text-gray-500 uppercase tracking-wider">Date</th>
                  <th className="px-6 py-4 text-xs font-bold text-gray-500 uppercase tracking-wider">Type</th>
                  <th className="px-6 py-4 text-xs font-bold text-gray-500 uppercase tracking-wider">Amount</th>
                  <th className="px-6 py-4 text-xs font-bold text-gray-500 uppercase tracking-wider">Status</th>
               </tr>
            </thead>
            <tbody className="divide-y divide-gray-100">
               <tr className="hover:bg-gray-50">
                  <td className="px-6 py-4 text-sm text-gray-900">Oct 24, 2023</td>
                  <td className="px-6 py-4 text-sm text-gray-600">Monthly Allocation</td>
                  <td className="px-6 py-4 text-sm font-medium text-green-600">+10,000</td>
                  <td className="px-6 py-4">
                     <span className="px-2 py-1 rounded-full bg-green-100 text-green-700 text-xs font-bold">Completed</span>
                  </td>
               </tr>
            </tbody>
         </table>
         <div className="p-8 text-center text-gray-400 text-sm">
            No more transactions to show.
         </div>
      </div>
    </div>
  );
};