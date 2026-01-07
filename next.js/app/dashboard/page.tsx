const Dashboard = () => {
  return (
    <div className="min-h-screen bg-gray-100 flex">
      Sidebar
      <aside className="w-64 bg-white shadow-md">
        <div className="p-6 text-xl font-bold text-blue-600">
          MyApp
        </div>
        <nav className="px-4 space-y-2">
          <div className="p-2 rounded-lg bg-blue-100 text-blue-700 font-medium">
            Dashboard
          </div>
          <div className="p-2 rounded-lg text-gray-600 hover:bg-gray-100 cursor-pointer">
            Profile
          </div>
          <div className="p-2 rounded-lg text-gray-600 hover:bg-gray-100 cursor-pointer">
            Settings
          </div>
          <div className="p-2 rounded-lg text-red-600 hover:bg-red-50 cursor-pointer">
            Logout
          </div>
        </nav>
      </aside>

      {/* Main Content */}
      <main className="flex-1 p-8">
        <h1 className="text-3xl font-bold text-gray-800 mb-6">
          Dashboard
        </h1>

        {/* Stats */}
        <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
          <div className="bg-white p-6 rounded-lg shadow">
            <h2 className="text-sm text-gray-500">Users</h2>
            <p className="text-2xl font-bold text-gray-800">1,250</p>
          </div>

          <div className="bg-white p-6 rounded-lg shadow">
            <h2 className="text-sm text-gray-500">Revenue</h2>
            <p className="text-2xl font-bold text-gray-800">$8,430</p>
          </div>

          <div className="bg-white p-6 rounded-lg shadow">
            <h2 className="text-sm text-gray-500">Orders</h2>
            <p className="text-2xl font-bold text-gray-800">320</p>
          </div>
        </div>
      </main>
    </div>
  )
};

export default Dashboard
