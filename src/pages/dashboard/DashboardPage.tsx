import React, { useEffect, useRef } from 'react';
import ApexCharts from 'apexcharts';
import type { ApexOptions } from 'apexcharts';

/* ─── Helper: Render ApexChart via ref (React 19 compatible) ───── */
function useChart(options: ApexOptions) {
  const ref = useRef<HTMLDivElement>(null);
  useEffect(() => {
    if (!ref.current) return;
    const chart = new ApexCharts(ref.current, options);
    chart.render();
    return () => { chart.destroy(); };
  }, [options]);
  return ref;
}

/* ─── Stat Cards Data ──────────────────────────────────────────── */
const stats = [
  { title: 'Total Revenue', value: '$84,235.00', change: '+12.5%', changeUp: true, icon: 'ri-money-dollar-circle-line', color: 'primary' },
  { title: 'Total Orders', value: '14,892', change: '+8.2%', changeUp: true, icon: 'ri-shopping-bag-line', color: 'secondary' },
  { title: 'Total Customers', value: '3,672', change: '+3.1%', changeUp: true, icon: 'ri-group-line', color: 'warning' },
  { title: 'Conversion Rate', value: '2.4%', change: '-1.2%', changeUp: false, icon: 'ri-pie-chart-line', color: 'danger' },
];

/* ─── Revenue Chart Options ────────────────────────────────────── */
const revenueOptions: ApexOptions = {
  chart: { type: 'bar', height: 320, toolbar: { show: false }, fontFamily: "'Poppins', sans-serif" },
  plotOptions: { bar: { columnWidth: '45%', borderRadius: 4, borderRadiusApplication: 'end' } },
  colors: ['rgb(92,103,247)', 'rgba(92,103,247,0.15)'],
  dataLabels: { enabled: false },
  stroke: { show: true, width: 2, colors: ['transparent'] },
  series: [
    { name: 'Revenue', data: [44000, 55000, 57000, 56000, 61000, 58000, 63000, 60000, 66000, 78000, 84000, 90000] },
    { name: 'Expenses', data: [35000, 41000, 36000, 26000, 45000, 48000, 52000, 53000, 41000, 55000, 60000, 62000] },
  ],
  xaxis: {
    categories: ['Jan', 'Feb', 'Mar', 'Apr', 'May', 'Jun', 'Jul', 'Aug', 'Sep', 'Oct', 'Nov', 'Dec'],
    labels: { style: { colors: '#6e829f', fontSize: '11px' } },
    axisBorder: { show: false }, axisTicks: { show: false },
  },
  yaxis: { labels: { style: { colors: '#6e829f', fontSize: '11px' }, formatter: (val) => `$${val / 1000}k` } },
  grid: { borderColor: 'rgb(236,243,251)', strokeDashArray: 3 },
  legend: { show: true, position: 'top', horizontalAlign: 'right', markers: { size: 5, shape: 'circle' } },
  tooltip: { y: { formatter: (val) => `$${val.toLocaleString()}` } },
};

/* ─── Donut Chart Options ──────────────────────────────────────── */
const donutOptions: ApexOptions = {
  chart: { type: 'donut', height: 310, fontFamily: "'Poppins', sans-serif" },
  labels: ['Desktop', 'Mobile', 'Tablet', 'Others'],
  colors: ['#5c67f7', '#21ce9e', '#0ea5e8', '#ff6358'],
  legend: { position: 'bottom', fontSize: '12px', markers: { size: 5 } },
  series: [4250, 2890, 1200, 602],
  plotOptions: {
    pie: { donut: { size: '70%', labels: { show: true, total: { show: true, label: 'Total', fontSize: '14px', fontWeight: 600, formatter: () => '8,942' } } } },
  },
  dataLabels: { enabled: false },
  stroke: { width: 0 },
};

/* ─── Recent Orders Data ───────────────────────────────────────── */
const orders = [
  { id: '#SPK-1234', customer: 'Michael Chen', product: 'Laptop Pro', amount: '$1,299.00', status: 'Completed', badge: 'bg-success-transparent' },
  { id: '#SPK-1235', customer: 'Sarah Wilson', product: 'Wireless Mouse', amount: '$49.99', status: 'Pending', badge: 'bg-warning-transparent' },
  { id: '#SPK-1236', customer: 'James Brown', product: 'USB-C Hub', amount: '$79.99', status: 'Shipped', badge: 'bg-info-transparent' },
  { id: '#SPK-1237', customer: 'Emily Davis', product: 'Keyboard K1', amount: '$159.00', status: 'Completed', badge: 'bg-success-transparent' },
  { id: '#SPK-1238', customer: 'David Lee', product: 'Monitor 27"', amount: '$449.00', status: 'Cancelled', badge: 'bg-danger-transparent' },
  { id: '#SPK-1239', customer: 'Lisa Wang', product: 'Webcam HD', amount: '$89.00', status: 'Completed', badge: 'bg-success-transparent' },
];

/* ─── Main Dashboard Component ─────────────────────────────────── */
const DashboardPage: React.FC = () => {
  const revenueChartRef = useChart(revenueOptions);
  const donutChartRef = useChart(donutOptions);

  return (
    <>
      {/* Page Header */}
      <div className="my-4 page-header-breadcrumb d-flex align-items-center justify-content-between flex-wrap gap-2">
        <div>
          <h1 className="page-title fw-medium fs-18 mb-0">Dashboard</h1>
          <div>
            <nav>
              <ol className="breadcrumb mb-0">
                <li className="breadcrumb-item"><a href="/">Home</a></li>
                <li className="breadcrumb-item active" aria-current="page">Dashboard</li>
              </ol>
            </nav>
          </div>
        </div>
      </div>

      {/* Stat Cards */}
      <div className="grid grid-cols-12 gap-x-6">
        {stats.map((stat, i) => (
          <div key={i} className="xxl:col-span-3 xl:col-span-3 col-span-12 sm:col-span-6">
            <div className="box">
              <div className="box-body">
                <div className="flex items-start justify-between">
                  <div>
                    <span className="block text-[0.75rem] text-[#8c9097] dark:text-white/50 mb-1">{stat.title}</span>
                    <h4 className="font-semibold text-[1.5rem] mb-0">{stat.value}</h4>
                  </div>
                  <div className={`avatar avatar-md avatar-rounded bg-${stat.color}/10`}>
                    <i className={`${stat.icon} text-[1.25rem] text-${stat.color}`}></i>
                  </div>
                </div>
                <div className="flex items-center mt-3">
                  <span className={`badge ${stat.changeUp ? 'bg-success-transparent' : 'bg-danger-transparent'} me-2`}>
                    <i className={`ri-arrow-${stat.changeUp ? 'up' : 'down'}-s-line align-middle me-1`}></i>
                    {stat.change}
                  </span>
                  <span className="text-[0.75rem] text-[#8c9097] dark:text-white/50">this month</span>
                </div>
              </div>
            </div>
          </div>
        ))}
      </div>

      {/* Revenue Chart + Donut */}
      <div className="grid grid-cols-12 gap-x-6">
        <div className="xxl:col-span-8 col-span-12">
          <div className="box">
            <div className="box-header justify-between">
              <div className="box-title">Revenue Overview</div>
            </div>
            <div className="box-body">
              <div ref={revenueChartRef}></div>
            </div>
          </div>
        </div>
        <div className="xxl:col-span-4 col-span-12">
          <div className="box">
            <div className="box-header">
              <div className="box-title">Sessions by Device</div>
            </div>
            <div className="box-body">
              <div ref={donutChartRef}></div>
            </div>
          </div>
        </div>
      </div>

      {/* Recent Orders Table */}
      <div className="grid grid-cols-12 gap-x-6">
        <div className="xxl:col-span-12 col-span-12">
          <div className="box">
            <div className="box-header justify-between">
              <div className="box-title">Recent Orders</div>
              <a href="#" className="text-primary text-[0.75rem]">View All →</a>
            </div>
            <div className="box-body p-0">
              <div className="table-responsive">
                <table className="table whitespace-nowrap table-bordered min-w-full">
                  <thead>
                    <tr className="border-b border-defaultborder">
                      <th scope="col" className="text-start">Order ID</th>
                      <th scope="col" className="text-start">Customer</th>
                      <th scope="col" className="text-start">Product</th>
                      <th scope="col" className="text-start">Amount</th>
                      <th scope="col" className="text-start">Status</th>
                    </tr>
                  </thead>
                  <tbody>
                    {orders.map((order) => (
                      <tr key={order.id} className="border-b border-defaultborder">
                        <td><span className="text-primary font-medium">{order.id}</span></td>
                        <td>
                          <div className="flex items-center gap-2">
                            <span className="avatar avatar-xs avatar-rounded bg-primary/10 text-primary">{order.customer.split(' ').map(n => n[0]).join('')}</span>
                            <span className="font-medium">{order.customer}</span>
                          </div>
                        </td>
                        <td className="text-[#8c9097]">{order.product}</td>
                        <td className="font-semibold">{order.amount}</td>
                        <td><span className={`badge ${order.badge}`}>{order.status}</span></td>
                      </tr>
                    ))}
                  </tbody>
                </table>
              </div>
            </div>
          </div>
        </div>
      </div>
    </>
  );
};

export default DashboardPage;
