import { useState, useEffect } from "react";
import { Link } from 'react-router-dom'; // 1. File ke bilkul upar yeh line lazmi import karein

import axios from 'axios';


const Feed = () => {
const [posts, setPosts] = useState([
   
])
useEffect(()=>{
    axios.get("http://localhost:3000/posts").then((res)=>{
        setPosts(res.data.posts)
        
    })
}, [] )

  return (
    <div className="min-h-screen bg-slate-950 text-slate-100 py-10 px-4 sm:px-6 lg:px-8">
        <div className="max-w-6xl mx-auto">
  {/* Header Section */}
        <div className="border-b border-slate-800 pb-5 mb-10 flex items-center justify-between">
          <div>
            <h1 className="text-3xl font-bold tracking-tight bg-gradient-to-r from-white to-slate-400 bg-clip-text text-transparent">
              Explore Feeds
            </h1>
            <p className="text-sm text-slate-400 mt-1">Discover latest updates from around the world.</p>
          </div>
          <div>
       <Link 
  to="/createpost" 
  className="px-5 py-2.5 text-sm font-semibold text-white bg-gradient-to-r from-indigo-600 to-violet-600 hover:from-indigo-500 hover:to-violet-500 rounded-xl shadow-lg shadow-indigo-600/20 active:scale-[0.98] transition-all duration-200 inline-flex items-center gap-2"
>
  {/* Chota sa Plus Icon professional look ke liye */}
  <svg xmlns="http://w3.org" fill="none" viewBox="0 0 24 24" strokeWidth={2} stroke="currentColor" className="w-4 h-4">
    <path strokeLinecap="round" strokeLinejoin="round" d="M12 4.5v15m7.5-7.5h-15" />
  </svg>
  Create Post
</Link>
          </div>
        </div>
            <section className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6 sm:gap-8">

                {
                posts.length > 0 ? (
                posts.map((post)=>(
                    <div key={post._id} 
                    className="group bg-slate-900 border border-slate-800/60 rounded-2xl overflow-hidden shadow-xl hover:shadow-indigo-500/5 hover:border-slate-700 transition-all duration-300 flex flex-col">

                     <div className="aspect-square w-full overflow-hidden bg-slate-950 relative">
                  <img 
                    src={post.Image} 
                    alt={post.caption || "Post Media"} 
                    className="w-full h-full object-cover group-hover:scale-[1.03] transition-transform duration-500 ease-out"
                  />
                </div>
                     {/* Content Area */}
                <div className="p-4 sm:p-5 flex-1 flex flex-col justify-between space-y-4">
                  <p className="text-sm sm:text-base text-slate-300 leading-relaxed font-normal break-words line-clamp-3">
                    {post.caption}
                  </p>
                  
                  {/* Subtle Footer Meta (Professional Look) */}
                  <div className="pt-3 border-t border-slate-800/80 flex items-center justify-between text-xs text-slate-500">
                    <span className="font-medium text-slate-400 hover:text-indigo-400 cursor-pointer transition-colors">
                      @anonymous
                    </span>
                    <span>Just now</span>
                  </div>
                </div>
                    </div>
                    ))):(


                    /* Empty State Container */
            <div className="col-span-full flex flex-col items-center justify-center py-20 text-center space-y-4 border border-dashed border-slate-800 rounded-2xl bg-slate-900/20">
              <div className="w-12 h-12 rounded-full bg-slate-900 flex items-center justify-center text-slate-500 border border-slate-800">
                <svg xmlns="http://w3.org" fill="none" viewBox="0 0 24 24" strokeWidth={1.5} stroke="currentColor" className="w-6 h-6">
                  <path strokeLinecap="round" strokeLinejoin="round" d="M2.25 15.75l5.159-5.159a2.25 2.25 0 013.182 0l5.159 5.159m-1.5-1.5l1.409-1.409a2.25 2.25 0 013.182 0l2.909 2.909m-18 3.75h16.5a1.5 1.5 0 001.5-1.5V6a1.5 1.5 0 00-1.5-1.5H3.75A1.5 1.5 0 002.25 6v12a1.5 1.5 0 001.5 1.5zm10.5-11.25h.008v.008h-.008V8.25zm.375 0a.375.375 0 11-.75 0 .375.375 0 01.75 0z" />
                </svg>
              </div>
              <h2 className="text-xl font-semibold text-slate-300">No Posts Available</h2>
              <p className="text-sm text-slate-500 max-w-xs">Be the first one to share a moment. Head over to the create page to publish your post.</p>
            </div>


                    )
                    }
            </section>
        </div>
    </div>
  )
}

export default Feed