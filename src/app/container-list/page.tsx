'use client';

import { useState } from 'react';

export default function ContainerList() {
  const [showContextMenu, setShowContextMenu] = useState(false);
  const [contextMenuPosition, setContextMenuPosition] = useState({ x: 0, y: 0 });

  const handleRowRightClick = (e: React.MouseEvent) => {
    e.preventDefault();
    setContextMenuPosition({ x: e.clientX, y: e.clientY });
    setShowContextMenu(true);
  };

  const contextMenuItems = [
    { icon: '📋', text: 'Tạo bản copy' },
    { icon: '👁️', text: 'Xem chi tiết' },
    { icon: '🖨️', text: 'In phiếu' },
    { icon: '📝', text: 'Cập nhật thông tin bản khai' },
    { icon: '✅', text: 'Xác nhận nhập cont' },
    { icon: '💰', text: 'Áp phí nhập đầu' },
    { icon: '📦', text: 'Xuất cont' },
    { icon: '💸', text: 'Áp phí đầu xuất' },
    { icon: '🚚', text: 'Xác nhận giao hàng' },
    { icon: '🔄', text: 'Đổi nhà vận chuyển' },
    { icon: '💳', text: 'Xác nhận thanh toán' },
    { icon: '🗑️', text: 'Xóa bản tạm khai' },
    { icon: '📊', text: 'Xem lịch sử giao dịch' },
  ];

  return (
    <div className="min-h-screen flex bg-white text-[#222]">
      {/* Sidebar */}
      <aside className="w-[280px] border-r border-black/15 p-6 hidden md:block h-screen">
        <div className="text-lg font-semibold mb-6">Tổng quan</div>
        <nav className="space-y-4 text-[15px]">
          <div className="flex items-center gap-3 py-2">
            <img src="/images/icons/overview.svg" alt="Overview" className="h-6 w-6" />
            <a href="/" className="hover:text-blue-600">Tổng quan</a>
          </div>
          <div className="flex items-center gap-3 py-2 bg-blue-50 rounded-lg px-3">
            <img src="/images/icons/container-list.svg" alt="Container List" className="h-6 w-6" />
            <span className="text-blue-600 font-medium">Danh sách cont</span>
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

      {/* Main Content */}
      <main className="flex-1 p-6 md:p-8 space-y-6">
        {/* Header */}
        <div className="flex flex-col lg:flex-row lg:items-center lg:justify-between gap-4">
          <div className="flex items-center gap-4">
            <h1 className="text-2xl font-bold">Danh Sách Container của năm</h1>
            <input 
              type="number" 
              defaultValue="2025" 
              className="border rounded-lg px-4 py-2 w-20 text-center font-semibold"
            />
          </div>
          <div className="flex gap-3">
            <button className="border border-gray-300 rounded-lg px-6 py-2 hover:bg-gray-50">
              Lọc dữ liệu
            </button>
            <button className="bg-blue-600 text-white rounded-lg px-6 py-2 hover:bg-blue-700">
              Tạo cont nhập mới
            </button>
          </div>
        </div>

        {/* Status Cards */}
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-5 gap-4">
          {[
            { title: "Cont chờ nhập", count: "1", color: "bg-blue-500" },
            { title: "Cont chờ áp phí", count: "1", color: "bg-green-500" },
            { title: "Cont đang giao", count: "0", color: "bg-orange-500" },
            { title: "Cont chờ xuất", count: "1", color: "bg-red-500" },
            { title: "Cont chờ xác nhận", count: "1", color: "bg-purple-500" },
          ].map((card, index) => (
            <div key={index} className="bg-white border rounded-lg p-4">
              <div className="flex items-center justify-between">
                <div>
                  <div className="text-2xl font-bold">{card.count}</div>
                  <div className="text-sm text-gray-600">{card.title}</div>
                </div>
                <div className={`w-3 h-3 rounded-full ${card.color}`}></div>
              </div>
            </div>
          ))}
        </div>

        {/* Data Table */}
        <div className="bg-white border rounded-lg overflow-hidden">
          <div className="overflow-x-auto">
            <table className="w-full text-sm">
              <thead className="bg-gray-50 border-b">
                <tr>
                  <th className="px-4 py-3 text-left font-semibold">STT</th>
                  <th className="px-4 py-3 text-left font-semibold">Trạng thái</th>
                  <th className="px-4 py-3 text-left font-semibold">Số cont</th>
                  <th className="px-4 py-3 text-left font-semibold">Số cont đã</th>
                  <th className="px-4 py-3 text-left font-semibold">Ngày nhập</th>
                  <th className="px-4 py-3 text-left font-semibold">Công nhập</th>
                  <th className="px-4 py-3 text-left font-semibold">Ngày xuất</th>
                  <th className="px-4 py-3 text-left font-semibold">Công xuất</th>
                  <th className="px-4 py-3 text-left font-semibold">Công ty</th>
                  <th className="px-4 py-3 text-left font-semibold">Chủ hàng</th>
                  <th className="px-4 py-3 text-left font-semibold">Đơn vị VC</th>
                  <th className="px-4 py-3 text-left font-semibold">Số hiệu PTVC</th>
                  <th className="px-4 py-3 text-left font-semibold">Số bill</th>
                  <th className="px-4 py-3 text-left font-semibold">Ngày nhận</th>
                  <th className="px-4 py-3 text-left font-semibold">Tổng kiện nhập</th>
                  <th className="px-4 py-3 text-left font-semibold">Tổng kiện xuất</th>
                  <th className="px-4 py-3 text-left font-semibold">Tổng trị giá bill</th>
                  <th className="px-4 py-3 text-left font-semibold">Tổng trị giá nhập</th>
                  <th className="px-4 py-3 text-left font-semibold">Tổng trị giá xuất</th>
                  <th className="px-4 py-3 text-left font-semibold">Tiền tộ GD</th>
                  <th className="px-4 py-3 text-left font-semibold">Chi phí nhập cont</th>
                  <th className="px-4 py-3 text-left font-semibold">Chi phí xuất cont</th>
                  <th className="px-4 py-3 text-left font-semibold">Chi phí VC</th>
                  <th className="px-4 py-3 text-left font-semibold">Xuất xứ</th>
                  <th className="px-4 py-3 text-left font-semibold">Ngày tàu</th>
                  <th className="px-4 py-3 text-left font-semibold">Người gửi chứng từ</th>
                  <th className="px-4 py-3 text-left font-semibold">Số VB kiểm dịch</th>
                  <th className="px-4 py-3 text-left font-semibold">Ngày kiểm</th>
                  <th className="px-4 py-3 text-left font-semibold">Ngày gia hạn kiến</th>
                </tr>
              </thead>
              <tbody>
                <tr 
                  className="border-b hover:bg-gray-50 cursor-pointer"
                  onContextMenu={handleRowRightClick}
                  onClick={() => window.location.href = '/container-details'}
                >
                  <td className="px-4 py-3">...</td>
                  <td className="px-4 py-3">
                    <span className="px-2 py-1 bg-blue-100 text-blue-800 rounded text-xs">Chờ nhập</span>
                  </td>
                  <td className="px-4 py-3">CONT001</td>
                  <td className="px-4 py-3">CONT001-OLD</td>
                  <td className="px-4 py-3">01/01/2025</td>
                  <td className="px-4 py-3">Công ty A</td>
                  <td className="px-4 py-3">-</td>
                  <td className="px-4 py-3">-</td>
                  <td className="px-4 py-3">KALONG</td>
                  <td className="px-4 py-3">Nguyễn Văn A</td>
                  <td className="px-4 py-3">VC001</td>
                  <td className="px-4 py-3">PTVC001</td>
                  <td className="px-4 py-3">BILL001</td>
                  <td className="px-4 py-3">01/01/2025</td>
                  <td className="px-4 py-3">100</td>
                  <td className="px-4 py-3">0</td>
                  <td className="px-4 py-3">$10,000</td>
                  <td className="px-4 py-3">$10,000</td>
                  <td className="px-4 py-3">$0</td>
                  <td className="px-4 py-3">$500</td>
                  <td className="px-4 py-3">$200</td>
                  <td className="px-4 py-3">$0</td>
                  <td className="px-4 py-3">$300</td>
                  <td className="px-4 py-3">China</td>
                  <td className="px-4 py-3">15/01/2025</td>
                  <td className="px-4 py-3">Nguyễn Văn B</td>
                  <td className="px-4 py-3">VB001</td>
                  <td className="px-4 py-3">02/01/2025</td>
                  <td className="px-4 py-3">-</td>
                </tr>
                {/* Empty rows for demonstration */}
                {Array.from({ length: 10 }).map((_, index) => (
                  <tr 
                    key={index} 
                    className="border-b hover:bg-gray-50 cursor-pointer"
                    onClick={() => window.location.href = '/container-details'}
                  >
                    <td className="px-4 py-3" colSpan={30}>&nbsp;</td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        </div>

        {/* Context Menu */}
        {showContextMenu && (
          <div 
            className="fixed bg-white border rounded-lg shadow-lg py-2 z-50 min-w-[250px]"
            style={{ 
              left: contextMenuPosition.x, 
              top: contextMenuPosition.y 
            }}
            onMouseLeave={() => setShowContextMenu(false)}
          >
            {contextMenuItems.map((item, index) => (
              <div 
                key={index}
                className="flex items-center gap-3 px-4 py-2 hover:bg-gray-100 cursor-pointer"
                onClick={() => setShowContextMenu(false)}
              >
                <span className="text-lg">{item.icon}</span>
                <span className="text-sm">{item.text}</span>
              </div>
            ))}
          </div>
        )}
      </main>

      {/* Footer */}
      <footer className="bg-white border-t p-4 text-center text-sm text-gray-600">
        Công ty TNHH XNK KALONG
      </footer>
    </div>
  );
}
