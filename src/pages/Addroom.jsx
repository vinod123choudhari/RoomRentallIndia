import React from 'react'

const Addroom = () => {
   return (
    <div className="container mx-auto p-4">
      <h2 className="text-2xl font-bold mb-4">Add New Room</h2>
      <form className="space-y-4 max-w-lg mx-auto">
        <input placeholder="Title" className="w-full p-2 border rounded" />
        <input placeholder="Location" className="w-full p-2 border rounded" />
        <input placeholder="Price per month" className="w-full p-2 border rounded" />
        <textarea placeholder="Description" className="w-full p-2 border rounded"></textarea>
        <button className="w-full bg-blue-600 text-white p-2 rounded">Save</button>
      </form>
    </div>
  );
}

export default Addroom
