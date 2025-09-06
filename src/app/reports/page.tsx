'use client';

import { useState } from 'react';

export default function Reports() {
  const [selectedReportType, setSelectedReportType] = useState('thong-tin-cont');
  const [fromDate, setFromDate] = useState('2025-01-01');
  const [toDate, setToDate] = useState('2025-01-01');
  const [reportType, setReportType] = useState('all');

  const reportTypes = [
    { id: 'thong-tin-cont', name: 'Thông tin cont', description: 'Báo cáo tổng quan theo thông tin cont' },
    { id: 'thong-tin-hang-hoa', name: 'Thông tin hàng hóa', description: 'Báo cáo thông tin hàng hóa theo đơn vị vận chuyển' },
    { id: 'nhap-xuat-ton', name: 'Nhập xuất tồn', description: 'Báo cáo nhập xuất tồn' },
    { id: 'cong-no', name: 'Công nợ', description: 'Báo cáo công nợ theo chủ hàng' },
  ];

  const getReportTitle = () => {
    const report = reportTypes.find(r => r.id === selectedReportType);
    return report ? report.description : 'Báo cáo';
  };

  const getReportData = () => {
    switch (selectedReportType) {
      case 'thong-tin-cont':
        return {
          summaryHeaders: ['STT', 'Số cont', 'Số cont đối', 'Số VB KD', 'Số bill', 'Ngày nhận bill', 'Số TK nhập', 'Chủ hàng', 'Công ty', 'Cảng nhập', 'Cảng xuất', 'GW bill', 'GW nhập', 'Số kiện bill', 'Số kiện nhập', 'Ngày nhập', 'GW xuất', 'Số kiện xuất', 'Ngày xuất', 'Trạng thái nhập', 'Trạng thái xuất'],
          summaryData: [
            ['1', 'ABC12345', '', 'ADFH/1253', '', '15/07/2025', '12345478', 'CTY KA LONG', 'TBD', 'HP', 'VG', '5000', '5000', '500', '500', '15/07/2025', '5000', '500', '17/07/2025', 'Hoàn thành', 'Hoàn thành'],
            ['2', 'AFD12445', 'AOPJ2369', 'AASH/1253', '', '15/07/2025', '15624538', 'CTY KA LONG', 'TBD', 'HP', '', '8000', '8000', '800', '800', '15/07/2025', '', '', '', 'Hoàn thành', 'Chờ xuất']
          ],
          detailHeaders: ['STT', 'Mã cont', 'Loại phí', 'Nội dung chi tiết', 'Chi phí', 'Loại tiền', 'Tỷ giá', 'Thành tiền', 'Ghi chú'],
          detailData: [
            ['1', 'CONT001', 'Phí nhập', 'Phí vận chuyển', '100.000', 'VND', '1', '100.000', 'Ghi chú'],
            ['2', 'CONT001', 'Phí xuất', 'Phí xử lý', '150.000', 'VND', '1', '150.000', 'Ghi chú']
          ]
        };
      case 'thong-tin-hang-hoa':
        return {
          summaryHeaders: ['STT', 'Số cont', 'Số cont đổi', 'Số bill', 'ĐV vận chuyển', 'Số hiệu PTVC', 'Tuyến đường VC', 'GW bill', 'GW nhập', 'GW xuất', 'Số kiện bill', 'Số kiện nhập', 'Số kiện xuất', 'Loại cont', 'Số TK nhập', 'Chủ hàng', 'Công ty', 'Cảng nhập', 'Xuất xứ', 'Số seal', 'Cảng xuất', 'Số tờ khai xuất', 'Ngày cầm điện', 'Ngày đổi cont', 'Ngày xuất', 'Ngày hoàn thành nhập', 'Ngày hoàn thành xuất'],
          summaryData: [
            ['1', 'ABC12 345', 'ADFH/1 253', 'A TUNG', '29GC-3 652', 'VG-NN', '5000', '5000', '5000', '500', '500', '500', '40', '11241 515', 'CTY KA LONG', 'TBD', 'HP', 'HK', 'AH14 538', 'VG', '53652', '15/07/2025', '17/07/2025', '16/07/2025', '18/07/2025']
          ],
          detailHeaders: ['STT', 'Mã hàng', 'Tên hàng', 'Số kiện', 'ĐVT', 'Số lượng', 'Đơn giá', 'Thành tiền', 'Ghi chú'],
          detailData: [
            ['1', 'MH001', 'Hàng hóa A', '100', 'PCS', '500', '50.000', '5.000.000', 'Ghi chú'],
            ['2', 'MH002', 'Hàng hóa B', '200', 'KG', '1000', '30.000', '30.000.000', 'Ghi chú']
          ]
        };
      case 'nhap-xuat-ton':
        return {
          summaryHeaders: ['STT', 'Số cont', 'Số cont đối', 'Mã hàng', 'Tên hàng', 'Loại hàng', 'GW bill', 'GW nhập', 'GW xuất', 'GW tồn', 'Số kiện bill', 'Số kiện nhập', 'Số kiện xuất', 'Số kiện tồn', 'Loại cont nhập', 'ĐV vận chuyển', 'Loại cont xuất', 'Chủ hàng', 'Công ty', 'Ngày nhập', 'Ngày xuất'],
          summaryData: [
            ['1', 'ABC12345', '', 'MH-DL01', 'Sườn bò Anh', 'Đông lạnh', '5000', '5000', '5000', '0', '500', '500', '500', '0', '40', 'A TUNG', '40', 'CTY KA LONG', 'TBD', '15/07/2025', '']
          ],
          detailHeaders: ['STT', 'Mã hàng', 'Tên hàng', 'Số lượng nhập', 'Số lượng xuất', 'Số lượng tồn', 'Đơn giá', 'Thành tiền', 'Ghi chú'],
          detailData: [
            ['1', 'MH-DL01', 'Sườn bò Anh', '500', '500', '0', '100.000', '50.000.000', 'Ghi chú']
          ]
        };
      case 'cong-no':
        return {
          summaryHeaders: ['STT', 'Số cont', 'Số cont đối', 'Ngày nhập', 'Ngày xuất', 'Chủ hàng', 'Chi phí nhập 1', 'Chi phí nhập n', 'Chi phí xuất 1', 'Chi phí xuất n', 'Phí vận chuyển', 'Thu 1', 'Thu n', 'Lợi nhuận'],
          summaryData: [
            ['1', 'ABC12435', '', '15/07/2025', '17/07/2025', 'AKIN', '500', '500', '100', '100', '7000', '200', '1100', '500']
          ],
          detailHeaders: ['STT', 'Chủ hàng', 'Tổng chi phí', 'Tổng thu', 'Lợi nhuận', 'Tỷ lệ %', 'Ghi chú'],
          detailData: [
            ['1', 'AKIN', '8.200', '1.300', '500', '6.1%', 'Ghi chú']
          ]
        };
      default:
        return { summaryHeaders: [], summaryData: [], detailHeaders: [], detailData: [] };
    }
  };

  const reportData = getReportData();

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
          <div className="flex items-center gap-3 py-2">
            <img src="/images/icons/container-list.svg" alt="Container List" className="h-6 w-6" />
            <a href="/container-list" className="hover:text-blue-600">Danh sách cont</a>
          </div>
          <div className="flex items-center gap-3 py-2">
            <img src="/images/icons/supplies.svg" alt="Supplies" className="h-6 w-6" />
            <a href="/supplies" className="hover:text-blue-600">Vật tư</a>
          </div>
          <div className="flex items-center gap-3 py-2 bg-blue-50 rounded-lg px-3">
            <img src="/images/icons/report.svg" alt="Report" className="h-6 w-6" />
            <span className="text-blue-600 font-medium">Báo cáo</span>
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
      <main className="flex-1 p-6 md:p-8">
        {/* Header */}
        <div className="mb-6">
          <h1 className="text-3xl font-bold text-blue-600 mb-2">Báo cáo</h1>
          <h2 className="text-xl font-semibold text-gray-800">{getReportTitle()}</h2>
        </div>

        {/* Report Type Selection */}
        <div className="mb-6">
          <h3 className="text-lg font-semibold mb-4">Chọn loại báo cáo</h3>
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-4">
            {reportTypes.map((report) => (
              <div
                key={report.id}
                onClick={() => setSelectedReportType(report.id)}
                className={`p-4 border-2 rounded-lg cursor-pointer transition-all ${
                  selectedReportType === report.id
                    ? 'border-blue-500 bg-blue-50'
                    : 'border-gray-200 hover:border-gray-300'
                }`}
              >
                <div className="font-semibold text-lg mb-2">{report.name}</div>
                <div className="text-sm text-gray-600">{report.description}</div>
              </div>
            ))}
          </div>
        </div>

        {/* Filters */}
        <div className="bg-white border rounded-lg p-6 mb-6">
          <h3 className="text-lg font-semibold mb-4">Bộ lọc dữ liệu</h3>
          <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
            <div>
              <label className="block text-sm font-medium mb-1">Từ ngày</label>
              <input
                type="date"
                value={fromDate}
                onChange={(e) => setFromDate(e.target.value)}
                className="w-full border rounded-lg px-3 py-2"
              />
            </div>
            <div>
              <label className="block text-sm font-medium mb-1">Đến ngày</label>
              <input
                type="date"
                value={toDate}
                onChange={(e) => setToDate(e.target.value)}
                className="w-full border rounded-lg px-3 py-2"
              />
            </div>
            <div>
              <label className="block text-sm font-medium mb-1">Loại báo cáo</label>
              <select
                value={reportType}
                onChange={(e) => setReportType(e.target.value)}
                className="w-full border rounded-lg px-3 py-2"
              >
                <option value="all">Tất cả</option>
                <option value="summary">Tổng hợp</option>
                <option value="detail">Chi tiết</option>
              </select>
            </div>
          </div>
          <div className="mt-4">
            <button className="bg-blue-600 text-white px-6 py-2 rounded-lg hover:bg-blue-700">
              Xem báo cáo
            </button>
          </div>
        </div>

        {/* Summary Report */}
        <div className="bg-white border rounded-lg p-6 mb-6">
          <h3 className="text-lg font-semibold mb-4">Báo cáo tổng hợp</h3>
          <div className="overflow-x-auto">
            <table className="w-full text-sm">
              <thead className="bg-gray-50">
                <tr>
                  {reportData.summaryHeaders.map((header, index) => (
                    <th key={index} className="px-3 py-2 text-left font-semibold border-b">
                      {header}
                    </th>
                  ))}
                </tr>
              </thead>
              <tbody>
                {reportData.summaryData.map((row, rowIndex) => (
                  <tr key={rowIndex} className="border-b hover:bg-gray-50">
                    {row.map((cell, cellIndex) => (
                      <td key={cellIndex} className="px-3 py-2">
                        {cell}
                      </td>
                    ))}
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
          <div className="mt-4 flex justify-between items-center">
            <div className="text-sm text-gray-600">1-10 of 100</div>
            <div className="flex gap-2">
              <button className="px-3 py-1 border rounded hover:bg-gray-50">←</button>
              <button className="px-3 py-1 border rounded hover:bg-gray-50">→</button>
            </div>
          </div>
        </div>

        {/* Detailed Report */}
        <div className="bg-white border rounded-lg p-6 mb-6">
          <h3 className="text-lg font-semibold mb-4">Báo cáo chi tiết</h3>
          <div className="overflow-x-auto">
            <table className="w-full text-sm">
              <thead className="bg-gray-50">
                <tr>
                  {reportData.detailHeaders.map((header, index) => (
                    <th key={index} className="px-3 py-2 text-left font-semibold border-b">
                      {header}
                    </th>
                  ))}
                </tr>
              </thead>
              <tbody>
                {reportData.detailData.map((row, rowIndex) => (
                  <tr key={rowIndex} className="border-b hover:bg-gray-50">
                    {row.map((cell, cellIndex) => (
                      <td key={cellIndex} className="px-3 py-2">
                        {cell}
                      </td>
                    ))}
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
          <div className="mt-4 flex justify-between items-center">
            <div className="text-sm text-gray-600">1-10 of 100</div>
            <div className="flex gap-2">
              <button className="px-3 py-1 border rounded hover:bg-gray-50">←</button>
              <button className="px-3 py-1 border rounded hover:bg-gray-50">→</button>
            </div>
          </div>
        </div>


        {/* Action Buttons */}
        <div className="flex gap-4 mt-8">
          <button className="bg-blue-600 text-white px-6 py-2 rounded-lg hover:bg-blue-700">
            Lưu
          </button>
          <button className="bg-blue-600 text-white px-6 py-2 rounded-lg hover:bg-blue-700">
            In
          </button>
          <button className="bg-gray-500 text-white px-6 py-2 rounded-lg hover:bg-gray-600">
            XN hoàn thành nhập
          </button>
          <button className="bg-gray-500 text-white px-6 py-2 rounded-lg hover:bg-gray-600">
            Xuất cont
          </button>
          <button className="bg-blue-600 text-white px-6 py-2 rounded-lg hover:bg-blue-700">
            Xóa
          </button>
          <button className="bg-blue-600 text-white px-6 py-2 rounded-lg hover:bg-blue-700">
            Thoát
          </button>
        </div>
      </main>
    </div>
  );
}
