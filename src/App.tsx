import React, { useState } from 'react';
import { 
  TrendingUp, 
  ShoppingBag, 
  Star, 
  Store,
  LayoutDashboard,
  ShoppingCart,
  Users,
  MapPin,
  UtensilsCrossed,
  BarChart3,
  Settings,
  Search,
  Bell,
  MoreHorizontal,
  CheckCircle,
  Clock,
  Truck,
  Drumstick
} from 'lucide-react';
import { AreaChart, Area, XAxis, YAxis, CartesianGrid, Tooltip, ResponsiveContainer } from 'recharts';

export default function Dashboard() {
  const [timeframe, setTimeframe] = useState('Last 7 days');

  const salesData = [
    { day: 'Mon', sales: 3500 },
    { day: 'Tue', sales: 4200 },
    { day: 'Wed', sales: 3900 },
    { day: 'Thu', sales: 5400 },
    { day: 'Fri', sales: 4800 },
    { day: 'Sat', sales: 6200 },
    { day: 'Sun', sales: 5800 }
  ];

  const topProducts = [
    { name: 'Pollo a la Brasa', orders: 248, revenue: 2890, icon: '🍗', color: 'bg-red-500' },
    { name: 'Ají de Gallina', orders: 186, revenue: 1650, icon: '🍛', color: 'bg-yellow-500' },
    { name: 'Arroz Chaufa', orders: 142, revenue: 1240, icon: '🍚', color: 'bg-orange-400' }
  ];

  const recentOrders = [
    { id: '#ORD-2024-001', customer: 'Maria Santos', amount: 28.50, status: 'Completed', statusColor: 'text-green-600', bgColor: 'bg-green-50', icon: CheckCircle },
    { id: '#ORD-2024-002', customer: 'Carlos Mendez', amount: 45.20, status: 'Preparing', statusColor: 'text-yellow-600', bgColor: 'bg-yellow-50', icon: Clock },
    { id: '#ORD-2024-003', customer: 'Ana Rodriguez', amount: 32.75, status: 'Delivery', statusColor: 'text-blue-600', bgColor: 'bg-blue-50', icon: Truck }
  ];

  const branchPerformance = [
    { name: 'Miraflores', orders: 156, percentage: 85, color: 'bg-red-500' },
    { name: 'San Isidro', orders: 142, percentage: 78, color: 'bg-yellow-500' },
    { name: 'Barranco', orders: 98, percentage: 65, color: 'bg-green-500' }
  ];

  const menuItems = [
    { name: 'Dashboard', icon: LayoutDashboard, active: true },
    { name: 'Orders', icon: ShoppingCart, active: false },
    { name: 'Customers', icon: Users, active: false },
    { name: 'Branches', icon: MapPin, active: false },
    { name: 'Menu', icon: UtensilsCrossed, active: false },
    { name: 'Analytics', icon: BarChart3, active: false },
    { name: 'Settings', icon: Settings, active: false }
  ];

  return (
    <div className="flex h-screen bg-gray-50">
      {/* Sidebar */}
      <div className="w-64 bg-white border-r border-gray-200 flex flex-col">
        {/* Logo Section */}
        <div className="p-6 border-b border-gray-200">
          <div className="flex items-center gap-3 mb-4">
            <div className="w-12 h-12 bg-gradient-to-br from-red-500 to-red-600 rounded-xl flex items-center justify-center">
              <Drumstick className="w-6 h-6 text-white" />
            </div>
            <div>
              <h2 className="font-bold text-gray-900">Pollos</h2>
              <h2 className="font-bold text-gray-900">Copacabana</h2>
            </div>
          </div>
          <div className="flex items-center gap-3">
            <div className="w-10 h-10 bg-gradient-to-br from-blue-400 to-purple-500 rounded-full flex items-center justify-center text-white font-semibold">
              CR
            </div>
            <div>
              <p className="font-semibold text-sm text-gray-900">Carlos Rodriguez</p>
              <p className="text-xs text-gray-500">Manager</p>
            </div>
          </div>
        </div>

        {/* Menu Items */}
        <nav className="flex-1 p-4">
          {menuItems.map((item) => {
            const Icon = item.icon;
            return (
              <button
                key={item.name}
                className={`w-full flex items-center gap-3 px-4 py-3 rounded-lg mb-1 transition-colors ${
                  item.active
                    ? 'bg-red-600 text-white'
                    : 'text-gray-600 hover:bg-gray-100'
                }`}
              >
                <Icon className="w-5 h-5" />
                <span className="font-medium">{item.name}</span>
              </button>
            );
          })}
        </nav>
      </div>

      {/* Main Content */}
      <div className="flex-1 overflow-auto">
        {/* Header */}
        <div className="bg-white border-b border-gray-200 px-8 py-4">
          <div className="flex items-center justify-between">
            <h1 className="text-3xl font-bold text-gray-900">Dashboard</h1>
            <div className="flex items-center gap-4">
              <div className="relative">
                <Search className="w-5 h-5 text-gray-400 absolute left-3 top-1/2 -translate-y-1/2" />
                <input
                  type="text"
                  placeholder="Search..."
                  className="pl-10 pr-4 py-2 border border-gray-200 rounded-lg focus:outline-none focus:ring-2 focus:ring-red-500 w-64"
                />
              </div>
              <button className="relative p-2 hover:bg-gray-100 rounded-lg">
                <Bell className="w-6 h-6 text-gray-600" />
                <span className="absolute top-1 right-1 w-2 h-2 bg-red-500 rounded-full"></span>
              </button>
            </div>
          </div>
        </div>

        {/* Content */}
        <div className="p-8">
          {/* Metrics Cards */}
          <div className="grid grid-cols-4 gap-6 mb-8">
            <div className="bg-white rounded-xl p-6 border border-gray-200">
              <div className="flex items-start justify-between mb-4">
                <div>
                  <p className="text-gray-600 text-sm mb-1">Total Sales</p>
                  <h3 className="text-3xl font-bold text-gray-900">Bs24,890</h3>
                  <p className="text-green-600 text-sm font-medium mt-1 flex items-center gap-1">
                    <TrendingUp className="w-4 h-4" />
                    12.5%
                  </p>
                </div>
                <div className="w-12 h-12 bg-red-50 rounded-lg flex items-center justify-center">
                  <span className="text-2xl">$</span>
                </div>
              </div>
            </div>

            <div className="bg-white rounded-xl p-6 border border-gray-200">
              <div className="flex items-start justify-between mb-4">
                <div>
                  <p className="text-gray-600 text-sm mb-1">Orders Today</p>
                  <h3 className="text-3xl font-bold text-gray-900">486</h3>
                  <p className="text-green-600 text-sm font-medium mt-1 flex items-center gap-1">
                    <TrendingUp className="w-4 h-4" />
                    8.2%
                  </p>
                </div>
                <div className="w-12 h-12 bg-yellow-50 rounded-lg flex items-center justify-center">
                  <ShoppingBag className="w-6 h-6 text-yellow-600" />
                </div>
              </div>
            </div>

            <div className="bg-white rounded-xl p-6 border border-gray-200">
              <div className="flex items-start justify-between mb-4">
                <div>
                  <p className="text-gray-600 text-sm mb-1">Customer Rating</p>
                  <h3 className="text-3xl font-bold text-gray-900">4.8</h3>
                  <p className="text-green-600 text-sm font-medium mt-1 flex items-center gap-1">
                    <TrendingUp className="w-4 h-4" />
                    0.3
                  </p>
                </div>
                <div className="w-12 h-12 bg-blue-50 rounded-lg flex items-center justify-center">
                  <Star className="w-6 h-6 text-blue-600 fill-blue-600" />
                </div>
              </div>
            </div>

            <div className="bg-white rounded-xl p-6 border border-gray-200">
              <div className="flex items-start justify-between mb-4">
                <div>
                  <p className="text-gray-600 text-sm mb-1">Active Branches</p>
                  <h3 className="text-3xl font-bold text-gray-900">12</h3>
                  <p className="text-gray-600 text-sm mt-1">All operational</p>
                </div>
                <div className="w-12 h-12 bg-green-50 rounded-lg flex items-center justify-center">
                  <Store className="w-6 h-6 text-green-600" />
                </div>
              </div>
            </div>
          </div>

          {/* Sales Overview and Top Products */}
          <div className="grid grid-cols-3 gap-6 mb-8">
            <div className="col-span-2 bg-white rounded-xl p-6 border border-gray-200">
              <div className="flex items-center justify-between mb-6">
                <h3 className="text-xl font-bold text-gray-900">Sales Overview</h3>
                <div className="flex items-center gap-4">
                  <select
                    value={timeframe}
                    onChange={(e) => setTimeframe(e.target.value)}
                    className="px-4 py-2 border border-gray-200 rounded-lg focus:outline-none focus:ring-2 focus:ring-red-500"
                  >
                    <option>Last 7 days</option>
                    <option>Last 30 days</option>
                    <option>Last 3 months</option>
                  </select>
                  <button className="p-2 hover:bg-gray-100 rounded-lg">
                    <MoreHorizontal className="w-5 h-5 text-gray-600" />
                  </button>
                </div>
              </div>
              <ResponsiveContainer width="100%" height={300}>
                <AreaChart data={salesData}>
                  <defs>
                    <linearGradient id="salesGradient" x1="0" y1="0" x2="0" y2="1">
                      <stop offset="5%" stopColor="#ef4444" stopOpacity={0.3}/>
                      <stop offset="95%" stopColor="#ef4444" stopOpacity={0.05}/>
                    </linearGradient>
                  </defs>
                  <CartesianGrid strokeDasharray="3 3" stroke="#f0f0f0" />
                  <XAxis dataKey="day" stroke="#9ca3af" />
                  <YAxis stroke="#9ca3af" />
                  <Tooltip />
                  <Area 
                    type="monotone" 
                    dataKey="sales" 
                    stroke="#ef4444" 
                    strokeWidth={2}
                    fill="url(#salesGradient)" 
                  />
                </AreaChart>
              </ResponsiveContainer>
            </div>

            <div className="bg-white rounded-xl p-6 border border-gray-200">
              <h3 className="text-xl font-bold text-gray-900 mb-6">Top Products</h3>
              <div className="space-y-4">
                {topProducts.map((product) => (
                  <div key={product.name} className="flex items-center justify-between">
                    <div className="flex items-center gap-3 flex-1">
                      <div className={`w-10 h-10 ${product.color} rounded-lg flex items-center justify-center text-xl`}>
                        {product.icon}
                      </div>
                      <div className="flex-1">
                        <p className="font-semibold text-gray-900 text-sm">{product.name}</p>
                        <p className="text-xs text-gray-500">{product.orders} orders</p>
                      </div>
                    </div>
                    <p className="font-bold text-red-600">bs{product.revenue.toLocaleString()}</p>
                  </div>
                ))}
              </div>
            </div>
          </div>

          {/* Recent Orders and Branch Performance */}
          <div className="grid grid-cols-2 gap-6">
            <div className="bg-white rounded-xl p-6 border border-gray-200">
              <h3 className="text-xl font-bold text-gray-900 mb-6">Recent Orders</h3>
              <div className="space-y-4">
                {recentOrders.map((order) => {
                  const StatusIcon = order.icon;
                  return (
                    <div key={order.id} className="flex items-center justify-between">
                      <div className="flex items-center gap-4">
                        <div className={`w-12 h-12 ${order.bgColor} rounded-xl flex items-center justify-center`}>
                          <StatusIcon className={`w-5 h-5 ${order.statusColor}`} />
                        </div>
                        <div>
                          <p className="font-semibold text-gray-900">{order.id}</p>
                          <p className="text-sm text-gray-500">{order.customer}</p>
                        </div>
                      </div>
                      <div className="text-right">
                        <p className="font-bold text-gray-900">Bs{order.amount.toFixed(2)}</p>
                        <p className={`text-sm font-medium ${order.statusColor}`}>{order.status}</p>
                      </div>
                    </div>
                  );
                })}
              </div>
            </div>

            <div className="bg-white rounded-xl p-6 border border-gray-200">
              <h3 className="text-xl font-bold text-gray-900 mb-6">Branch Performance</h3>
              <div className="space-y-6">
                {branchPerformance.map((branch) => (
                  <div key={branch.name}>
                    <div className="flex items-center justify-between mb-2">
                      <div>
                        <p className="font-semibold text-gray-900">{branch.name}</p>
                        <p className="text-sm text-gray-500">{branch.orders} orders today</p>
                      </div>
                      <p className="font-bold text-gray-900">{branch.percentage}%</p>
                    </div>
                    <div className="w-full bg-gray-100 rounded-full h-2">
                      <div
                        className={`${branch.color} h-2 rounded-full transition-all`}
                        style={{ width: `${branch.percentage}%` }}
                      ></div>
                    </div>
                  </div>
                ))}
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}