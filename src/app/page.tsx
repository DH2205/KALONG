export default function Home() {
  return (
    <div className="min-h-screen flex bg-white text-[#222]">
      {/* Sidebar */}
      <aside className="w-[280px] border-r border-black/15 p-6 hidden md:block">
        <div className="text-lg font-semibold mb-6">Tổng quan</div>
        <nav className="space-y-4 text-[15px]">
          <div className="flex items-center gap-3 py-2 bg-blue-50 rounded-lg px-3">
            <img src="/images/icons/overview.svg" alt="Overview" className="h-6 w-6" />
            <span className="text-blue-600 font-medium">Tổng quan</span>
          </div>
          <div className="flex items-center gap-3 py-2">
            <img src="/images/icons/container-list.svg" alt="Container List" className="h-6 w-6" />
            <a href="/container-list" className="hover:text-blue-600">Danh sách cont</a>
          </div>
          <div className="flex items-center gap-3 py-2">
            <img src="/images/icons/supplies.svg" alt="Supplies" className="h-6 w-6" />
            <a href="/supplies" className="hover:text-blue-600">Vật tư</a>
          </div>
          <div className="flex items-center gap-3 py-2">
            <img src="/images/icons/report.svg" alt="Report" className="h-6 w-6" />
            <a href="/reports" className="hover:text-blue-600">Báo cáo</a>
          </div>
          <div className="flex items-center gap-3 py-2">
            <img src="/images/icons/category.svg" alt="Category" className="h-6 w-6" />
            <a href="/categories" className="hover:text-blue-600">Danh mục</a>
          </div>
          <div className="flex items-center gap-3 py-2">
            <img src="/images/icons/system.svg" alt="System" className="h-6 w-6" />
            <a href="/system" className="hover:text-blue-600">Hệ thống</a>
          </div>
          <div className="flex items-center gap-3 py-2">
            <img src="/images/icons/logout.svg" alt="Logout" className="h-6 w-6" />
            <a href="/logout" className="hover:text-blue-600">Log Out</a>
          </div>
        </nav>
      </aside>

      {/* Main */}
      <main className="flex-1 p-6 md:p-8 space-y-6">
        {/* Header filters */}
        <div className="flex flex-wrap items-center gap-4 text-[16px]">
          <span className="font-semibold text-lg">Thống kê:</span>
          <select className="border rounded px-4 py-2 text-[15px]">
            <option>Tất cả</option>
          </select>
          <input type="date" className="border rounded px-4 py-2 text-[15px]" defaultValue="2025-01-01" />
          <input type="date" className="border rounded px-4 py-2 text-[15px]" defaultValue="2025-01-01" />
        </div>

        {/* Top stat cards */}
        <section className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
          {[
            { title: "Đã nhập", value1: "1.520", label1: "Cont", change: "23%", value2: "15.520", label2: "Cont", color: "text-blue-600" },
            { title: "Đã xuất", value1: "1.120", label1: "Cont", change: "21%", value2: "15.520", label2: "USD", color: "text-green-600" },
            { title: "Đang xuất", value1: "15", label1: "Cont", change: "25%", value2: "1.520", label2: "Cont", color: "text-indigo-600" },
            { title: "Chưa xuất", value1: "11", label1: "Cont", change: "23%", value2: "1.520", label2: "Cont", color: "text-blue-600" },
          ].map((c, i) => (
            <div key={i} className="border rounded-lg p-6 space-y-4">
              <div className="font-semibold text-lg">{c.title}</div>
              <div className="flex items-end justify-between">
                <div className={`text-4xl font-bold ${c.color}`}>{c.value1}</div>
                <div className="text-right text-[14px] opacity-70">
                  <div>{c.label1}</div>
                  <div className="text-green-600 font-semibold">{c.change}</div>
                </div>
              </div>
              <div className="flex items-end justify-between">
                <div className="text-3xl font-semibold">{c.value2}</div>
                <div className="text-right text-[14px] opacity-70">{c.label2}</div>
              </div>
            </div>
          ))}
        </section>

        {/* Secondary cards */}
        <section className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
          {/* Chi phí */}
          <div className="border rounded-lg p-6 space-y-4">
            <div className="font-semibold text-blue-600 text-lg">Chi phí</div>
            <div className="flex items-end justify-between">
              <div className="text-4xl font-bold">1.520</div>
              <div className="text-right text-[14px] opacity-70">
                <div>USD</div>
                <div className="text-green-600 font-semibold">23%</div>
              </div>
            </div>
            <div className="text-[14px] opacity-70">Tổng trị giá Tiền hàng</div>
            <div className="flex items-end justify-between">
              <div className="text-3xl font-semibold">15.520</div>
              <div className="text-right text-[14px] opacity-70">
                <div>USD</div>
                <div className="text-green-600 font-semibold">23%</div>
              </div>
            </div>
            <div className="text-[14px] opacity-70">Tổng chi phí đầu nhập</div>
          </div>

          {/* Công nợ hoàn thành */}
          <div className="border rounded-lg p-6 space-y-4">
            <div className="font-semibold text-green-600 text-lg">Công nợ hoàn thành</div>
            <div className="flex items-end justify-between">
              <div className="text-4xl font-bold">1.520</div>
              <div className="text-right text-[14px] opacity-70">
                <div>USD</div>
                <div className="text-green-600 font-semibold">23%</div>
              </div>
            </div>
            <div className="text-[14px] opacity-70">Tổng trị giá Tiền hàng</div>
            <div className="flex items-end justify-between">
              <div className="text-3xl font-semibold">15.520</div>
              <div className="text-right text-[14px] opacity-70">
                <div>USD</div>
                <div className="text-gray-500">0%</div>
              </div>
            </div>
            <div className="text-[14px] opacity-70">Tổng chi phí làm hàng</div>
          </div>

          {/* Công nợ chờ thu */}
          <div className="border rounded-lg p-6 space-y-4">
            <div className="font-semibold text-orange-600 text-lg">Công nợ chờ thu</div>
            <div className="flex items-end justify-between">
              <div className="text-4xl font-bold">1.320</div>
              <div className="text-right text-[14px] opacity-70">
                <div>USD</div>
                <div className="text-gray-500">0%</div>
              </div>
            </div>
            <div className="text-[14px] opacity-70">Tổng trị giá Tiền hàng</div>
            <div className="flex items-end justify-between">
              <div className="text-3xl font-semibold">0</div>
              <div className="text-right text-[14px] opacity-70">
                <div>USD</div>
                <div className="text-gray-500">0%</div>
              </div>
            </div>
            <div className="text-[14px] opacity-70">Tổng giá trị bồi thường</div>
            <div className="flex items-end justify-between">
              <div className="text-3xl font-semibold">520</div>
              <div className="text-right text-[14px] opacity-70">
                <div>USD</div>
                <div className="text-gray-500">0%</div>
              </div>
            </div>
            <div className="text-[14px] opacity-70">Tổng chi phí làm hàng</div>
          </div>

          {/* Lợi nhuận */}
          <div className="border rounded-lg p-6 space-y-4">
            <div className="font-semibold text-green-600 text-lg">Lợi nhuận</div>
            <div className="flex items-end justify-between">
              <div className="text-5xl font-extrabold text-green-600">1.520</div>
              <div className="text-right text-[14px] opacity-70">
                <div>USD</div>
              </div>
            </div>
            <div className="text-green-600 text-[16px] font-semibold">23%</div>
          </div>
        </section>

        {/* Charts */}
        <section className="grid grid-cols-1 lg:grid-cols-3 gap-6 items-start">
          {/* Bar chart */}
          <div className="border rounded-lg p-6">
            <div className="flex items-center gap-6 text-[14px] mb-4">
              <div className="flex items-center gap-2"><span className="h-3 w-3 rounded-full bg-blue-600 inline-block" />Cont nhập</div>
              <div className="flex items-center gap-2"><span className="h-3 w-3 rounded-full bg-gray-700 inline-block" />Cont xuất</div>
            </div>
            <svg viewBox="0 0 400 200" className="w-full h-72">
              <line x1="30" y1="10" x2="30" y2="180" stroke="#999" strokeWidth="2" />
              <line x1="30" y1="180" x2="390" y2="180" stroke="#999" strokeWidth="2" />
              {[
                { x: 60, a: 60, b: 40 },
                { x: 110, a: 90, b: 70 },
                { x: 160, a: 110, b: 85 },
                { x: 210, a: 140, b: 110 },
                { x: 260, a: 160, b: 120 },
                { x: 310, a: 150, b: 130 },
              ].map((d, i) => (
                <g key={i}>
                  <rect x={d.x - 15} y={180 - d.a} width="20" height={d.a} fill="#2563eb" />
                  <rect x={d.x + 5} y={180 - d.b} width="20" height={d.b} fill="#374151" />
                  <text x={d.x - 18} y="195" fontSize="12" className="fill-gray-600">Ngày {i + 1}</text>
                </g>
              ))}
            </svg>
          </div>

          {/* Pie charts */}
          {["#10b981", "#8b5cf6"].map((base, idx) => (
            <div key={idx} className="border rounded-lg p-6 flex items-center justify-center">
              <svg viewBox="0 0 200 200" className="w-80 h-80">
                <circle cx="100" cy="100" r="80" fill="#f3f4f6" />
                <path d="M100,100 L100,20 A80,80 0 0,1 180,100 Z" fill={base} />
                <path d="M100,100 L180,100 A80,80 0 0,1 115,180 Z" fill="#f59e0b" />
                <path d="M100,100 L115,180 A80,80 0 0,1 20,120 Z" fill="#3b82f6" />
                <path d="M100,100 L20,120 A80,80 0 0,1 100,20 Z" fill="#9333ea" />
              </svg>
            </div>
          ))}
        </section>
      </main>
    </div>
  );
}
