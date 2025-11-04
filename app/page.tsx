"use client"
import React, { useState } from 'react';
import { Paperclip, Smile, Link, Image, Edit2, MoreVertical, Trash2, ArrowLeft, Calendar } from 'lucide-react';

export default function ProjectTicket() {
  const [activeTab, setActiveTab] = useState('comments');

  return (
    <div className="min-h-screen bg-gray-100 p-4 md:p-8 flex items-center justify-center">
      <div className="w-full max-w-3xl bg-white rounded-2xl shadow-lg">
        {/* Header */}
        <div className="p-4 md:p-6 border-b border-gray-200">
          <div className="flex flex-col sm:flex-row sm:items-center sm:justify-between gap-4">
            <h1 className="text-2xl md:text-3xl font-bold text-gray-800">Project Ticket</h1>
            <div className="flex gap-3">
              <button className="px-6 py-2.5 border-2 border-gray-300 rounded-lg font-medium text-gray-700 hover:bg-gray-50 transition-colors">
                Draft
              </button>
              <button className="px-6 py-2.5 bg-blue-500 rounded-lg font-medium text-white hover:bg-blue-600 transition-colors">
                Save Ticket
              </button>
            </div>
          </div>
        </div>

        {/* Status and Actions */}
        <div className="p-4 md:p-6 border-b border-gray-200">
          <div className="flex flex-wrap items-center gap-3">
            <div className="flex items-center gap-2 px-4 py-2 bg-white border-2 border-gray-200 rounded-lg">
              <div className="w-5 h-5 bg-green-500 rounded-full flex items-center justify-center">
                <svg className="w-3 h-3 text-white" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={3} d="M5 13l4 4L19 7" />
                </svg>
              </div>
              <span className="font-medium text-gray-800">In Progress</span>
            </div>
            
            <div className="flex items-center gap-2 ml-auto">
              <button className="p-2 hover:bg-gray-100 rounded-lg transition-colors">
                <Paperclip className="w-5 h-5 text-gray-500" />
              </button>
              <button className="p-2 hover:bg-gray-100 rounded-lg transition-colors">
                <Smile className="w-5 h-5 text-gray-500" />
              </button>
              <button className="p-2 hover:bg-gray-100 rounded-lg transition-colors">
                <Link className="w-5 h-5 text-gray-500" />
              </button>
              <button className="p-2 hover:bg-gray-100 rounded-lg transition-colors">
                <Image className="w-5 h-5 text-gray-500" />
              </button>
              <button className="p-2 hover:bg-gray-100 rounded-lg transition-colors">
                <Edit2 className="w-5 h-5 text-gray-500" />
              </button>
              <button className="p-2 hover:bg-gray-100 rounded-lg transition-colors">
                <MoreVertical className="w-5 h-5 text-gray-500" />
              </button>
              <button className="p-2 hover:bg-gray-100 rounded-lg transition-colors">
                <Trash2 className="w-5 h-5 text-red-500" />
              </button>
            </div>
          </div>
        </div>

        {/* Project Details */}
        <div className="p-4 md:p-6 border-b border-gray-200">
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-6 md:gap-8">
            {/* Left Column */}
            <div className="space-y-6">
              <div>
                <label className="block text-sm text-gray-500 mb-2">Project name</label>
                <h2 className="text-xl md:text-2xl font-semibold text-gray-800">Revamp Payment</h2>
              </div>
              
              <div>
                <label className="block text-sm text-gray-500 mb-3">Assigned to</label>
                <div className="flex -space-x-3">
                  <img src="https://i.pravatar.cc/150?img=12" alt="Team member" className="w-10 h-10 rounded-full border-2 border-white" />
                  <img src="https://i.pravatar.cc/150?img=33" alt="Team member" className="w-10 h-10 rounded-full border-2 border-white" />
                  <img src="https://i.pravatar.cc/150?img=47" alt="Team member" className="w-10 h-10 rounded-full border-2 border-white" />
                </div>
              </div>
            </div>

            {/* Right Column */}
            <div className="space-y-6">
              <div>
                <label className="block text-sm text-gray-500 mb-2">Project Manager</label>
                <div className="flex items-center gap-3">
                  <img src="https://i.pravatar.cc/150?img=68" alt="Miguel Lorenzo" className="w-10 h-10 rounded-full" />
                  <span className="text-lg md:text-xl font-medium text-gray-800">Miguel Lorenzo</span>
                </div>
              </div>
              
              <div>
                <label className="block text-sm text-gray-500 mb-3">Timeline</label>
                <div className="flex items-center gap-2 text-gray-700">
                  <Calendar className="w-5 h-5 text-gray-500" />
                  <span className="text-base md:text-lg">12/12/2024 - 04/01/2025</span>
                </div>
              </div>
            </div>
          </div>
        </div>

        {/* Tabs */}
        <div className="border-b border-gray-200">
          <div className="flex gap-8 px-4 md:px-6">
            <button 
              onClick={() => setActiveTab('comments')}
              className={`relative py-4 font-medium transition-colors ${
                activeTab === 'comments' 
                  ? 'text-gray-800 border-b-4 border-yellow-400' 
                  : 'text-gray-500 hover:text-gray-800'
              }`}
            >
              Comments
              <span className="ml-2 px-2 py-0.5 bg-red-500 text-white text-xs rounded-full">1</span>
            </button>
            <button 
              onClick={() => setActiveTab('details')}
              className={`py-4 font-medium transition-colors ${
                activeTab === 'details' 
                  ? 'text-gray-800 border-b-4 border-yellow-400' 
                  : 'text-gray-500 hover:text-gray-800'
              }`}
            >
              Details
            </button>
            <button 
              onClick={() => setActiveTab('attachment')}
              className={`py-4 font-medium transition-colors ${
                activeTab === 'attachment' 
                  ? 'text-gray-800 border-b-4 border-yellow-400' 
                  : 'text-gray-500 hover:text-gray-800'
              }`}
            >
              Attachment
            </button>
          </div>
        </div>

        {/* Tab Content */}
        <div className="p-4 md:p-6">
          {activeTab === 'comments' && (
            <div className="flex gap-3 md:gap-4">
              <img src="https://i.pravatar.cc/150?img=59" alt="Insan Kamil" className="w-10 h-10 md:w-12 md:h-12 rounded-full flex-shrink-0" />
              
              <div className="flex-1 min-w-0">
                <div className="flex flex-col sm:flex-row sm:items-center gap-1 sm:gap-0 sm:justify-between mb-2">
                  <h3 className="font-semibold text-gray-800 text-lg">Insan Kamil</h3>
                  <button className="self-end sm:self-auto p-1 hover:bg-gray-100 rounded transition-colors">
                    <MoreVertical className="w-5 h-5 text-gray-500" />
                  </button>
                </div>
                
                <div className="flex flex-wrap items-center gap-2 text-sm text-gray-500 mb-4">
                  <span>Design Lead</span>
                  <span>•</span>
                  <span>Friday 3:12 PM</span>
                </div>
                
                <p className="text-gray-700 mb-4 text-base md:text-lg">
                  Hey guys, i updated the document ya.
                </p>
                
                <button className="flex items-center gap-2 px-4 py-2 border border-gray-300 rounded-lg hover:bg-gray-50 transition-colors">
                  <ArrowLeft className="w-4 h-4" />
                  <span className="font-medium">Reply</span>
                </button>
              </div>
            </div>
          )}

          {activeTab === 'details' && (
            <div className="space-y-4">
              <h3 className="text-xl font-semibold text-gray-800 mb-4">Project Details</h3>
              <div className="space-y-3">
                <div className="p-4 bg-gray-50 rounded-lg">
                  <p className="text-sm text-gray-500 mb-1">Description</p>
                  <p className="text-gray-700">This project involves revamping the payment system to improve user experience and add new payment methods.</p>
                </div>
                <div className="p-4 bg-gray-50 rounded-lg">
                  <p className="text-sm text-gray-500 mb-1">Priority</p>
                  <p className="text-gray-700 font-medium">High</p>
                </div>
                <div className="p-4 bg-gray-50 rounded-lg">
                  <p className="text-sm text-gray-500 mb-1">Status</p>
                  <p className="text-gray-700 font-medium">In Progress</p>
                </div>
              </div>
            </div>
          )}

          {activeTab === 'attachment' && (
            <div className="space-y-4">
              <h3 className="text-xl font-semibold text-gray-800 mb-4">Attachments</h3>
              <div className="border-2 border-dashed border-gray-300 rounded-lg p-8 text-center">
                <Paperclip className="w-12 h-12 text-gray-400 mx-auto mb-3" />
                <p className="text-gray-500">No attachments yet</p>
                <button className="mt-4 px-4 py-2 bg-blue-500 text-white rounded-lg hover:bg-blue-600 transition-colors">
                  Upload File
                </button>
              </div>
            </div>
          )}
        </div>
      </div>
    </div>
  );
}