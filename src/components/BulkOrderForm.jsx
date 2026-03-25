import React from 'react';

const BulkOrderForm = () => {
  const handleSubmit = (e) => {
    e.preventDefault();
    // Simulate submission
    alert('Thank you for your inquiry. Our sales team will contact you shortly.');
  };

  return (
    <section className="min-h-screen py-24 px-6 flex items-center justify-center bg-black relative z-20">
      <div className="w-full max-w-2xl bg-white/5 border border-white/10 backdrop-blur-xl rounded-3xl p-10 md:p-16">
        <h2 className="text-4xl md:text-5xl font-bold tracking-tight text-white mb-4">Bulk Orders</h2>
        <p className="text-gray-400 text-lg mb-10">Equip your entire team with the magic of Earpods. Fill out the form below to inquire about corporate pricing.</p>
        
        <form onSubmit={handleSubmit} className="space-y-6">
          <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
            <div className="space-y-2">
              <label htmlFor="name" className="text-sm font-medium text-gray-300">Full Name</label>
              <input 
                type="text" 
                id="name" 
                required
                className="w-full bg-white/5 border border-white/10 rounded-xl px-4 py-3 text-white focus:outline-none focus:ring-2 focus:ring-blue-500 transition-colors"
                placeholder="Jane Doe"
              />
            </div>
            <div className="space-y-2">
              <label htmlFor="company" className="text-sm font-medium text-gray-300">Company Name</label>
              <input 
                type="text" 
                id="company" 
                required
                className="w-full bg-white/5 border border-white/10 rounded-xl px-4 py-3 text-white focus:outline-none focus:ring-2 focus:ring-blue-500 transition-colors"
                placeholder="Acme Corp"
              />
            </div>
          </div>
          
          <div className="space-y-2">
            <label htmlFor="email" className="text-sm font-medium text-gray-300">Work Email</label>
            <input 
              type="email" 
              id="email" 
              required
              className="w-full bg-white/5 border border-white/10 rounded-xl px-4 py-3 text-white focus:outline-none focus:ring-2 focus:ring-blue-500 transition-colors"
              placeholder="jane@acme.com"
            />
          </div>
          
          <div className="space-y-2">
            <label htmlFor="quantity" className="text-sm font-medium text-gray-300">Estimated Quantity</label>
            <select 
              id="quantity" 
              className="w-full bg-[#111] border border-white/10 rounded-xl px-4 py-3 text-white focus:outline-none focus:ring-2 focus:ring-blue-500 transition-colors appearance-none"
            >
              <option value="10-50">10 - 50 units</option>
              <option value="51-200">51 - 200 units</option>
              <option value="201-500">201 - 500 units</option>
              <option value="500+">500+ units</option>
            </select>
          </div>
          
          <button 
            type="submit"
            className="w-full bg-white text-black font-semibold tracking-wide py-4 rounded-xl mt-8 hover:bg-gray-200 transition-colors duration-200"
          >
            Inquire Now
          </button>
        </form>
      </div>
    </section>
  );
};

export default BulkOrderForm;
