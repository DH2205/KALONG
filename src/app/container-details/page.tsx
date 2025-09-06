'use client';

import { useState } from 'react';

export default function ContainerDetails() {
  const [activeTab, setActiveTab] = useState('general');
  const [currentStep, setCurrentStep] = useState(1);
  const [formData, setFormData] = useState({
    general: { filled: false },
    import: { filled: false },
    importFees: { filled: false },
    export: { filled: false },
    exportFees: { filled: false }
  });
  const [goodsData, setGoodsData] = useState([
    { id: 1, itemCode: '', itemName: '', billPackages: '', packageUnit: 'PCS', billQuantity: '', quantityUnit: 'KG', unitPrice: '', transactionValue: '', currencyValue: '', itemType: 'Electronics', containerType: '20ft' },
    { id: 2, itemCode: '', itemName: '', billPackages: '', packageUnit: 'PCS', billQuantity: '', quantityUnit: 'KG', unitPrice: '', transactionValue: '', currencyValue: '', itemType: 'Textiles', containerType: '40ft' },
  ]);

  const addGoodsRow = () => {
    const newId = goodsData.length + 1;
    setGoodsData([...goodsData, {
      id: newId,
      itemCode: '',
      itemName: '',
      billPackages: '',
      packageUnit: 'PCS',
      billQuantity: '',
      quantityUnit: 'KG',
      unitPrice: '',
      transactionValue: '',
      currencyValue: '',
      itemType: 'Electronics',
      containerType: '20ft'
    }]);
  };

  const handleTabClick = (tabId: string) => {
    setActiveTab(tabId);
    
    // Update current step based on tab clicked
    const stepMap: { [key: string]: number } = {
      'general': 1,
      'import': 2,
      'import-fees': 3,
      'export': 4,
      'export-fees': 5
    };
    setCurrentStep(stepMap[tabId] || 1);
  };

  const checkFormCompletion = () => {
    // Check if all required forms are filled
    const allFilled = Object.values(formData).every(section => section.filled);
    return allFilled;
  };

  const isExportButtonEnabled = checkFormCompletion();

  const tabs = [
    { id: 'general', label: 'Thông tin chung cont', active: true },
    { id: 'import', label: 'Thông tin nhập', active: false },
    { id: 'import-fees', label: 'Phí đầu nhập', active: false },
    { id: 'export', label: 'Thông tin xuất', active: false },
    { id: 'export-fees', label: 'Phí xuất', active: false },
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
      <main className="flex-1 p-6 md:p-8">
        {/* Header */}
        <div className="mb-6">
          <h1 className="text-3xl font-bold text-blue-600 mb-4">Thông tin Cont</h1>
          
          {/* Progress Steps */}
          <div className="flex items-center gap-4 mb-6">
            {[1, 2, 3, 4, 5].map((step) => (
              <div key={step} className="flex items-center">
                <div className={`w-8 h-8 rounded-full flex items-center justify-center text-sm font-semibold ${
                  step === currentStep ? 'bg-green-500 text-white' : 'bg-gray-300 text-gray-600'
                }`}>
                  {step}
                </div>
                {step < 5 && (
                  <div className={`w-12 h-1 ml-2 ${
                    step < currentStep ? 'bg-green-500' : 'bg-gray-300'
                  }`}></div>
                )}
              </div>
            ))}
          </div>

          {/* Tabs */}
          <div className="flex gap-2 mb-6">
            {tabs.map((tab) => (
              <button
                key={tab.id}
                onClick={() => handleTabClick(tab.id)}
                className={`px-4 py-2 rounded-lg text-sm font-medium ${
                  tab.id === activeTab
                    ? 'bg-blue-100 text-blue-700 border-2 border-blue-300'
                    : 'bg-gray-100 text-gray-600 hover:bg-gray-200'
                }`}
              >
                {tab.label}
              </button>
            ))}
          </div>
        </div>

        {/* Form Content */}
        {activeTab === 'general' && (
          <div className="space-y-6">
            {/* General Information Section */}
            <div className="bg-white border rounded-lg p-6">
              <div className="flex justify-between items-center mb-4">
                <h3 className="text-lg font-semibold">Thông tin chung</h3>
                <button 
                  onClick={() => setFormData(prev => ({ ...prev, general: { filled: !prev.general.filled } }))}
                  className={`px-4 py-2 rounded-lg text-sm ${
                    formData.general.filled 
                      ? 'bg-green-100 text-green-700 border border-green-300' 
                      : 'bg-gray-100 text-gray-700 border border-gray-300'
                  }`}
                >
                  {formData.general.filled ? '✓ Hoàn thành' : 'Đánh dấu hoàn thành'}
                </button>
              </div>
              <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-4">
                <div>
                  <label className="block text-sm font-medium mb-1">Số bill</label>
                  <input type="text" className="w-full border rounded-lg px-3 py-2" placeholder="Nhập số bill" />
                </div>
                <div>
                  <label className="block text-sm font-medium mb-1">Xuất xứ</label>
                  <select className="w-full border rounded-lg px-3 py-2">
                    <option>Chọn xuất xứ</option>
                    <option>China</option>
                    <option>USA</option>
                    <option>Japan</option>
                  </select>
                </div>
                <div>
                  <label className="block text-sm font-medium mb-1">GW Bill</label>
                  <input type="text" className="w-full border rounded-lg px-3 py-2 bg-gray-100" placeholder="Auto-calculated" readOnly />
                </div>
                <div>
                  <label className="block text-sm font-medium mb-1">Số VB kiểm dịch</label>
                  <input type="text" className="w-full border rounded-lg px-3 py-2" placeholder="Nhập số VB kiểm dịch" />
                </div>
                <div>
                  <label className="block text-sm font-medium mb-1">Số tờ khai nhập</label>
                  <input type="text" className="w-full border rounded-lg px-3 py-2" placeholder="Nhập số tờ khai nhập" />
                </div>
                <div>
                  <label className="block text-sm font-medium mb-1">Người gửi chứng từ</label>
                  <input type="text" className="w-full border rounded-lg px-3 py-2" placeholder="Nhập tên người gửi" />
                </div>
                <div>
                  <label className="block text-sm font-medium mb-1">Số cont</label>
                  <input type="text" className="w-full border rounded-lg px-3 py-2" placeholder="Nhập số cont" />
                </div>
                <div>
                  <label className="block text-sm font-medium mb-1">Số Seal</label>
                  <input type="text" className="w-full border rounded-lg px-3 py-2" placeholder="Nhập số seal" />
                </div>
                <div>
                  <label className="block text-sm font-medium mb-1">Số kiện bill</label>
                  <input type="text" className="w-full border rounded-lg px-3 py-2 bg-gray-100" placeholder="Auto-calculated" readOnly />
                </div>
                <div>
                  <label className="block text-sm font-medium mb-1">Ngày kiểm dịch</label>
                  <input type="date" className="w-full border rounded-lg px-3 py-2" />
                </div>
                <div>
                  <label className="block text-sm font-medium mb-1">Ngày tờ khai</label>
                  <input type="date" className="w-full border rounded-lg px-3 py-2" />
                </div>
                <div>
                  <label className="block text-sm font-medium mb-1">Điện thoại</label>
                  <input type="tel" className="w-full border rounded-lg px-3 py-2" placeholder="Nhập số điện thoại" />
                </div>
                <div>
                  <label className="block text-sm font-medium mb-1">Hãng VC</label>
                  <select className="w-full border rounded-lg px-3 py-2">
                    <option>Chọn hãng vận chuyển</option>
                    <option>Fast Logistics</option>
                    <option>Express Transport</option>
                  </select>
                </div>
                <div>
                  <label className="block text-sm font-medium mb-1">Chủ hàng</label>
                  <select className="w-full border rounded-lg px-3 py-2">
                    <option>Chọn chủ hàng</option>
                    <option>ABC Company</option>
                    <option>XYZ Trading</option>
                  </select>
                </div>
                <div>
                  <label className="block text-sm font-medium mb-1">Ngày lên tàu</label>
                  <input type="date" className="w-full border rounded-lg px-3 py-2" />
                </div>
                <div>
                  <label className="block text-sm font-medium mb-1">Ngày gia hạn kiểm dịch</label>
                  <input type="date" className="w-full border rounded-lg px-3 py-2" />
                </div>
                <div>
                  <label className="block text-sm font-medium mb-1">Loại tiền tệ GD</label>
                  <select className="w-full border rounded-lg px-3 py-2">
                    <option>Chọn loại tiền tệ</option>
                    <option>USD</option>
                    <option>VND</option>
                    <option>EUR</option>
                  </select>
                </div>
                <div>
                  <label className="block text-sm font-medium mb-1">Tỷ giá quy đổi VND</label>
                  <input type="text" className="w-full border rounded-lg px-3 py-2" placeholder="Nhập tỷ giá" />
                </div>
              </div>
            </div>

            {/* Goods Information Section */}
            <div className="bg-white border rounded-lg p-6">
              <div className="flex justify-between items-center mb-4">
                <h3 className="text-lg font-semibold">Thông tin hàng hóa theo bill</h3>
                <button 
                  onClick={addGoodsRow}
                  className="bg-blue-600 text-white px-4 py-2 rounded-lg hover:bg-blue-700"
                >
                  Thêm hàng hóa
                </button>
              </div>
              <div className="overflow-x-auto">
                <table className="w-full text-sm">
                  <thead className="bg-gray-50">
                    <tr>
                      <th className="px-3 py-2 text-left font-semibold">STT</th>
                      <th className="px-3 py-2 text-left font-semibold">Mã hàng</th>
                      <th className="px-3 py-2 text-left font-semibold">Tên hàng</th>
                      <th className="px-3 py-2 text-left font-semibold">Số kiện theo bill</th>
                      <th className="px-3 py-2 text-left font-semibold">ĐVT Kiện</th>
                      <th className="px-3 py-2 text-left font-semibold">Số lượng bill</th>
                      <th className="px-3 py-2 text-left font-semibold">DVT Số lượng</th>
                      <th className="px-3 py-2 text-left font-semibold">Đơn theo giá</th>
                      <th className="px-3 py-2 text-left font-semibold">Trị giá theo tiền GD</th>
                      <th className="px-3 py-2 text-left font-semibold">Trị giá theo tiền</th>
                      <th className="px-3 py-2 text-left font-semibold">Loại hàng</th>
                      <th className="px-3 py-2 text-left font-semibold">Loại cont chứa hàng</th>
                    </tr>
                  </thead>
                  <tbody>
                    {goodsData.map((item) => (
                      <tr key={item.id} className="border-b">
                        <td className="px-3 py-2">{item.id}</td>
                        <td className="px-3 py-2">
                          <input type="text" className="w-full border rounded px-2 py-1" defaultValue={item.itemCode} />
                        </td>
                        <td className="px-3 py-2">
                          <input type="text" className="w-full border rounded px-2 py-1" defaultValue={item.itemName} />
                        </td>
                        <td className="px-3 py-2">
                          <input type="text" className="w-full border rounded px-2 py-1" defaultValue={item.billPackages} />
                        </td>
                        <td className="px-3 py-2">
                          <select className="w-full border rounded px-2 py-1" defaultValue={item.packageUnit}>
                            <option value="PCS">PCS</option>
                            <option value="BOX">BOX</option>
                            <option value="KG">KG</option>
                          </select>
                        </td>
                        <td className="px-3 py-2">
                          <input type="text" className="w-full border rounded px-2 py-1" defaultValue={item.billQuantity} />
                        </td>
                        <td className="px-3 py-2">
                          <select className="w-full border rounded px-2 py-1" defaultValue={item.quantityUnit}>
                            <option value="KG">KG</option>
                            <option value="TON">TON</option>
                            <option value="PCS">PCS</option>
                          </select>
                        </td>
                        <td className="px-3 py-2">
                          <input type="text" className="w-full border rounded px-2 py-1" defaultValue={item.unitPrice} />
                        </td>
                        <td className="px-3 py-2">
                          <input type="text" className="w-full border rounded px-2 py-1" defaultValue={item.transactionValue} />
                        </td>
                        <td className="px-3 py-2">
                          <input type="text" className="w-full border rounded px-2 py-1" defaultValue={item.currencyValue} />
                        </td>
                        <td className="px-3 py-2">
                          <select className="w-full border rounded px-2 py-1" defaultValue={item.itemType}>
                            <option value="Electronics">Electronics</option>
                            <option value="Textiles">Textiles</option>
                            <option value="Machinery">Machinery</option>
                          </select>
                        </td>
                        <td className="px-3 py-2">
                          <select className="w-full border rounded px-2 py-1" defaultValue={item.containerType}>
                            <option value="20ft">20ft</option>
                            <option value="40ft">40ft</option>
                            <option value="45ft">45ft</option>
                          </select>
                        </td>
                      </tr>
                    ))}
                  </tbody>
                </table>
              </div>
            </div>
          </div>
        )}

        {/* Import Information Tab */}
        {activeTab === 'import' && (
          <div className="space-y-6">
            {/* Container Import Information Section */}
            <div className="bg-white border rounded-lg p-6">
              <div className="flex justify-between items-center mb-4">
                <h3 className="text-lg font-semibold">Thông tin nhập cont</h3>
                <button 
                  onClick={() => setFormData(prev => ({ ...prev, import: { filled: !prev.import.filled } }))}
                  className={`px-4 py-2 rounded-lg text-sm ${
                    formData.import.filled 
                      ? 'bg-green-100 text-green-700 border border-green-300' 
                      : 'bg-gray-100 text-gray-700 border border-gray-300'
                  }`}
                >
                  {formData.import.filled ? '✓ Hoàn thành' : 'Đánh dấu hoàn thành'}
                </button>
              </div>
              <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-4">
                <div>
                  <label className="block text-sm font-medium mb-1">Ngày hạ cảng</label>
                  <input type="date" className="w-full border rounded-lg px-3 py-2" />
                </div>
                <div>
                  <label className="block text-sm font-medium mb-1">GW hạ cảng</label>
                  <input type="text" className="w-full border rounded-lg px-3 py-2" placeholder="Nhập GW hạ cảng" />
                </div>
                <div>
                  <label className="block text-sm font-medium mb-1">Ngày cầm điện</label>
                  <input type="text" className="w-full border rounded-lg px-3 py-2 bg-gray-100" placeholder="Auto-calculated" readOnly />
                </div>
                <div>
                  <label className="block text-sm font-medium mb-1">Số kiện thực tế</label>
                  <input type="text" className="w-full border rounded-lg px-3 py-2 bg-gray-100" placeholder="Auto-calculated" readOnly />
                </div>
                <div>
                  <label className="block text-sm font-medium mb-1">Cảng hạ</label>
                  <input type="text" className="w-full border rounded-lg px-3 py-2" placeholder="Nhập cảng hạ" />
                </div>
                <div>
                  <label className="block text-sm font-medium mb-1">Số lượng thực tế</label>
                  <input type="text" className="w-full border rounded-lg px-3 py-2 bg-gray-100" placeholder="Auto-calculated" readOnly />
                </div>
                <div>
                  <label className="block text-sm font-medium mb-1">Ngày đối cont</label>
                  <input type="date" className="w-full border rounded-lg px-3 py-2" />
                </div>
                <div>
                  <label className="block text-sm font-medium mb-1">Số cont đổi</label>
                  <input type="text" className="w-full border rounded-lg px-3 py-2" placeholder="Nhập số cont đổi" />
                </div>
              </div>
            </div>

            {/* Actual Imported Goods Information Section */}
            <div className="bg-white border rounded-lg p-6">
              <div className="flex justify-between items-center mb-4">
                <h3 className="text-lg font-semibold">Thông tin hàng nhập thực tế</h3>
                <button 
                  onClick={addGoodsRow}
                  className="bg-blue-600 text-white px-4 py-2 rounded-lg hover:bg-blue-700"
                >
                  Thêm hàng hóa
                </button>
              </div>
              <div className="overflow-x-auto">
                <table className="w-full text-sm">
                  <thead className="bg-gray-50">
                    <tr>
                      <th className="px-3 py-2 text-left font-semibold">STT</th>
                      <th className="px-3 py-2 text-left font-semibold">Mã hàng</th>
                      <th className="px-3 py-2 text-left font-semibold">Tên hàng</th>
                      <th className="px-3 py-2 text-left font-semibold">Số kiện thực tế</th>
                      <th className="px-3 py-2 text-left font-semibold">ĐVT Kiện</th>
                      <th className="px-3 py-2 text-left font-semibold">ĐVT Số lượng</th>
                      <th className="px-3 py-2 text-left font-semibold">Trị giá thực tế theo VND</th>
                      <th className="px-3 py-2 text-left font-semibold">Trị giá thực tế theo tiền tệ</th>
                      <th className="px-3 py-2 text-left font-semibold">Trị giá thực tế theo VND</th>
                      <th className="px-3 py-2 text-left font-semibold">Loại hàng</th>
                      <th className="px-3 py-2 text-left font-semibold">Loại cont chứa hàng</th>
                    </tr>
                  </thead>
                  <tbody>
                    {goodsData.map((item) => (
                      <tr key={item.id} className="border-b">
                        <td className="px-3 py-2">{item.id}</td>
                        <td className="px-3 py-2">
                          <input type="text" className="w-full border rounded px-2 py-1 bg-gray-100" defaultValue={item.itemCode} readOnly />
                        </td>
                        <td className="px-3 py-2">
                          <input type="text" className="w-full border rounded px-2 py-1 bg-gray-100" defaultValue={item.itemName} readOnly />
                        </td>
                        <td className="px-3 py-2">
                          <input type="text" className="w-full border rounded px-2 py-1" defaultValue={item.billPackages} />
                        </td>
                        <td className="px-3 py-2">
                          <select className="w-full border rounded px-2 py-1 bg-gray-100" defaultValue={item.packageUnit} disabled>
                            <option value="PCS">PCS</option>
                            <option value="BOX">BOX</option>
                            <option value="KG">KG</option>
                          </select>
                        </td>
                        <td className="px-3 py-2">
                          <select className="w-full border rounded px-2 py-1 bg-gray-100" defaultValue={item.quantityUnit} disabled>
                            <option value="KG">KG</option>
                            <option value="TON">TON</option>
                            <option value="PCS">PCS</option>
                          </select>
                        </td>
                        <td className="px-3 py-2">
                          <input type="text" className="w-full border rounded px-2 py-1 bg-gray-100" defaultValue={item.transactionValue} readOnly />
                        </td>
                        <td className="px-3 py-2">
                          <input type="text" className="w-full border rounded px-2 py-1 bg-gray-100" defaultValue={item.currencyValue} readOnly />
                        </td>
                        <td className="px-3 py-2">
                          <input type="text" className="w-full border rounded px-2 py-1 bg-gray-100" defaultValue={item.transactionValue} readOnly />
                        </td>
                        <td className="px-3 py-2">
                          <select className="w-full border rounded px-2 py-1 bg-gray-100" defaultValue={item.itemType} disabled>
                            <option value="Electronics">Electronics</option>
                            <option value="Textiles">Textiles</option>
                            <option value="Machinery">Machinery</option>
                          </select>
                        </td>
                        <td className="px-3 py-2">
                          <select className="w-full border rounded px-2 py-1 bg-gray-100" defaultValue={item.containerType} disabled>
                            <option value="20ft">20ft</option>
                            <option value="40ft">40ft</option>
                            <option value="45ft">45ft</option>
                          </select>
                        </td>
                      </tr>
                    ))}
                  </tbody>
                </table>
              </div>
            </div>
          </div>
        )}

        {/* Import Fees Tab */}
        {activeTab === 'import-fees' && (
          <div className="space-y-6">
            {/* Container Import Cost Information Section */}
            <div className="bg-white border rounded-lg p-6">
              <div className="flex justify-between items-center mb-4">
                <h3 className="text-lg font-semibold">Thông tin chi phí cont nhập</h3>
                <button 
                  onClick={() => setFormData(prev => ({ ...prev, importFees: { filled: !prev.importFees.filled } }))}
                  className={`px-4 py-2 rounded-lg text-sm ${
                    formData.importFees.filled 
                      ? 'bg-green-100 text-green-700 border border-green-300' 
                      : 'bg-gray-100 text-gray-700 border border-gray-300'
                  }`}
                >
                  {formData.importFees.filled ? '✓ Hoàn thành' : 'Đánh dấu hoàn thành'}
                </button>
              </div>
              <div className="overflow-x-auto">
                <table className="w-full text-sm">
                  <thead className="bg-gray-50">
                    <tr>
                      <th className="px-3 py-2 text-left font-semibold">STT</th>
                      <th className="px-3 py-2 text-left font-semibold">Loại phí</th>
                      <th className="px-3 py-2 text-left font-semibold">Nội dung chi tiết</th>
                      <th className="px-3 py-2 text-left font-semibold">Chi phí</th>
                      <th className="px-3 py-2 text-left font-semibold">Loại tiền thanh toán</th>
                      <th className="px-3 py-2 text-left font-semibold">Chi phí quy đổi theo loại tiền giao dịch</th>
                      <th className="px-3 py-2 text-left font-semibold">Hình thức</th>
                      <th className="px-3 py-2 text-left font-semibold">Ghi chú</th>
                    </tr>
                  </thead>
                  <tbody>
                    {[
                      { id: 1, feeType: 'Import Fee', content: 'Container handling fee', cost: '500', currency: 'USD', convertedCost: '12,000,000', method: 'Bank Transfer', notes: 'Standard import fee' },
                      { id: 2, feeType: 'Storage Fee', content: 'Port storage charges', cost: '200', currency: 'USD', convertedCost: '4,800,000', method: 'Cash', notes: 'Daily storage rate' },
                      { id: 3, feeType: 'Customs Fee', content: 'Customs clearance charges', cost: '300', currency: 'USD', convertedCost: '7,200,000', method: 'Bank Transfer', notes: 'Government fees' },
                    ].map((item) => (
                      <tr key={item.id} className="border-b">
                        <td className="px-3 py-2">{item.id}</td>
                        <td className="px-3 py-2">
                          <select className="w-full border rounded px-2 py-1">
                            <option value="Import Fee">Import Fee</option>
                            <option value="Storage Fee">Storage Fee</option>
                            <option value="Customs Fee">Customs Fee</option>
                            <option value="Handling Fee">Handling Fee</option>
                            <option value="Documentation Fee">Documentation Fee</option>
                          </select>
                        </td>
                        <td className="px-3 py-2">
                          <input type="text" className="w-full border rounded px-2 py-1 bg-gray-100" defaultValue={item.content} readOnly />
                        </td>
                        <td className="px-3 py-2">
                          <input type="text" className="w-full border rounded px-2 py-1" defaultValue={item.cost} />
                        </td>
                        <td className="px-3 py-2">
                          <select className="w-full border rounded px-2 py-1">
                            <option value="USD">USD</option>
                            <option value="VND">VND</option>
                            <option value="EUR">EUR</option>
                            <option value="CNY">CNY</option>
                          </select>
                        </td>
                        <td className="px-3 py-2">
                          <input type="text" className="w-full border rounded px-2 py-1" defaultValue={item.convertedCost} />
                        </td>
                        <td className="px-3 py-2">
                          <select className="w-full border rounded px-2 py-1">
                            <option value="Bank Transfer">Bank Transfer</option>
                            <option value="Cash">Cash</option>
                            <option value="Credit Card">Credit Card</option>
                            <option value="Check">Check</option>
                          </select>
                        </td>
                        <td className="px-3 py-2">
                          <input type="text" className="w-full border rounded px-2 py-1" defaultValue={item.notes} />
                        </td>
                      </tr>
                    ))}
                  </tbody>
                </table>
              </div>
              <div className="mt-4 flex justify-end">
                <button 
                  onClick={() => {
                    // Add new row logic here
                    console.log('Add new fee row');
                  }}
                  className="bg-blue-600 text-white px-4 py-2 rounded-lg hover:bg-blue-700"
                >
                  Thêm chi phí
                </button>
              </div>
            </div>
          </div>
        )}

        {/* Export Information Tab */}
        {activeTab === 'export' && (
          <div className="space-y-6">
            {/* Shipping Information Section */}
            <div className="bg-white border rounded-lg p-6">
              <div className="flex justify-between items-center mb-4">
                <h3 className="text-lg font-semibold">Thông tin vận chuyển</h3>
                <button 
                  onClick={() => setFormData(prev => ({ ...prev, export: { filled: !prev.export.filled } }))}
                  className={`px-4 py-2 rounded-lg text-sm ${
                    formData.export.filled 
                      ? 'bg-green-100 text-green-700 border border-green-300' 
                      : 'bg-gray-100 text-gray-700 border border-gray-300'
                  }`}
                >
                  {formData.export.filled ? '✓ Hoàn thành' : 'Đánh dấu hoàn thành'}
                </button>
              </div>
              <div className="overflow-x-auto">
                <table className="w-full text-sm">
                  <thead className="bg-gray-50">
                    <tr>
                      <th className="px-3 py-2 text-left font-semibold">STT</th>
                      <th className="px-3 py-2 text-left font-semibold">Chủ PTVC</th>
                      <th className="px-3 py-2 text-left font-semibold">Loại PTVC</th>
                      <th className="px-3 py-2 text-left font-semibold">Số lượng PTVC</th>
                      <th className="px-3 py-2 text-left font-semibold">Số hiệu PTVC</th>
                      <th className="px-3 py-2 text-left font-semibold">Tuyến đường</th>
                      <th className="px-3 py-2 text-left font-semibold">Phí vận chuyển</th>
                      <th className="px-3 py-2 text-left font-semibold">Trị giá hàng VC</th>
                      <th className="px-3 py-2 text-left font-semibold">Phí bồi thường</th>
                      <th className="px-3 py-2 text-left font-semibold">Tổng thu (Tiền hàng + bồi thường)</th>
                      <th className="px-3 py-2 text-left font-semibold">Trạng thái</th>
                      <th className="px-3 py-2 text-left font-semibold">Đổi PTVC</th>
                    </tr>
                  </thead>
                  <tbody>
                    {[
                      { id: 1, carrierOwner: 'Fast Logistics', carrierType: 'Truck', quantity: '2', carrierNumber: 'TR001', route: 'HCM-HN', shippingFee: '1,500,000', goodsValue: '50,000,000', compensationFee: '0', totalRevenue: '51,500,000', status: 'Kết thúc lịch trình', changeCarrier: 'Thực hiện' },
                      { id: 2, carrierOwner: 'Express Transport', carrierType: 'Container', quantity: '1', carrierNumber: 'CT001', route: 'HCM-DN', shippingFee: '2,000,000', goodsValue: '30,000,000', compensationFee: '500,000', totalRevenue: '32,500,000', status: 'CH Thành công', changeCarrier: 'Thực hiện' },
                    ].map((item) => (
                      <tr key={item.id} className="border-b">
                        <td className="px-3 py-2">{item.id}</td>
                        <td className="px-3 py-2">
                          <select className="w-full border rounded px-2 py-1">
                            <option value="Fast Logistics">Fast Logistics</option>
                            <option value="Express Transport">Express Transport</option>
                            <option value="Global Shipping">Global Shipping</option>
                          </select>
                        </td>
                        <td className="px-3 py-2">
                          <select className="w-full border rounded px-2 py-1">
                            <option value="Truck">Truck</option>
                            <option value="Container">Container</option>
                            <option value="Ship">Ship</option>
                            <option value="Air">Air</option>
                          </select>
                        </td>
                        <td className="px-3 py-2">
                          <input type="text" className="w-full border rounded px-2 py-1" defaultValue={item.quantity} />
                        </td>
                        <td className="px-3 py-2">
                          <input type="text" className="w-full border rounded px-2 py-1" defaultValue={item.carrierNumber} />
                        </td>
                        <td className="px-3 py-2">
                          <input type="text" className="w-full border rounded px-2 py-1" defaultValue={item.route} />
                        </td>
                        <td className="px-3 py-2">
                          <input type="text" className="w-full border rounded px-2 py-1 bg-gray-100" defaultValue={item.shippingFee} readOnly />
                        </td>
                        <td className="px-3 py-2">
                          <input type="text" className="w-full border rounded px-2 py-1 bg-gray-100" defaultValue={item.goodsValue} readOnly />
                        </td>
                        <td className="px-3 py-2">
                          <input type="text" className="w-full border rounded px-2 py-1 bg-gray-100" defaultValue={item.compensationFee} readOnly />
                        </td>
                        <td className="px-3 py-2">
                          <input type="text" className="w-full border rounded px-2 py-1 bg-gray-100" defaultValue={item.totalRevenue} readOnly />
                        </td>
                        <td className="px-3 py-2">
                          <span className="px-2 py-1 bg-green-100 text-green-800 rounded text-xs">{item.status}</span>
                        </td>
                        <td className="px-3 py-2">
                          <button className="text-blue-600 hover:text-blue-800 text-sm font-medium">
                            {item.changeCarrier}
                          </button>
                        </td>
                      </tr>
                    ))}
                  </tbody>
                </table>
              </div>
              <div className="mt-4 flex justify-end">
                <button 
                  onClick={() => {
                    console.log('Add new shipping row');
                  }}
                  className="bg-blue-600 text-white px-4 py-2 rounded-lg hover:bg-blue-700"
                >
                  Thêm vận chuyển
                </button>
              </div>
            </div>

            {/* Goods Shipped Information Section */}
            <div className="bg-white border rounded-lg p-6">
              <div className="flex justify-between items-center mb-4">
                <h3 className="text-lg font-semibold">Thông tin hàng hóa được vận chuyển</h3>
                <button 
                  onClick={() => {
                    console.log('Add new goods row');
                  }}
                  className="bg-blue-600 text-white px-4 py-2 rounded-lg hover:bg-blue-700"
                >
                  Thêm hàng hóa
                </button>
              </div>
              <div className="overflow-x-auto">
                <table className="w-full text-sm">
                  <thead className="bg-gray-50">
                    <tr>
                      <th className="px-3 py-2 text-left font-semibold">STT</th>
                      <th className="px-3 py-2 text-left font-semibold">Mã hàng</th>
                      <th className="px-3 py-2 text-left font-semibold">Tên hàng</th>
                      <th className="px-3 py-2 text-left font-semibold">Số kiện vận chuyển</th>
                      <th className="px-3 py-2 text-left font-semibold">ĐVT Kiện</th>
                      <th className="px-3 py-2 text-left font-semibold">Số lượng vận chuyển</th>
                      <th className="px-3 py-2 text-left font-semibold">ĐVT Số lượng</th>
                      <th className="px-3 py-2 text-left font-semibold">Trị giá hàng hóa vận chuyển theo tiền tệ GD</th>
                      <th className="px-3 py-2 text-left font-semibold">Trị giá hàng hóa vận chuyển theo tiền tệ VND</th>
                      <th className="px-3 py-2 text-left font-semibold">Trị giá phí vận chuyển theo tiền tệ GD</th>
                      <th className="px-3 py-2 text-left font-semibold">Trị giá phí vận chuyển theo VND</th>
                      <th className="px-3 py-2 text-left font-semibold">Trị giá bồi thường theo tiền tệ giao dịch</th>
                      <th className="px-3 py-2 text-left font-semibold">Trị giá phí bồi thường theo VND</th>
                      <th className="px-3 py-2 text-left font-semibold">Loại cont chứa hàng</th>
                    </tr>
                  </thead>
                  <tbody>
                    {[
                      { id: 1, itemCode: 'ITEM001', itemName: 'Electronics', shippedPackages: '100', packageUnit: 'PCS', shippedQuantity: '500', quantityUnit: 'KG', goodsValueGD: '25,000', goodsValueVND: '600,000,000', shippingFeeGD: '1,500', shippingFeeVND: '36,000,000', compensationGD: '0', compensationVND: '0', containerType: '20ft' },
                    ].map((item) => (
                      <tr key={item.id} className="border-b">
                        <td className="px-3 py-2">{item.id}</td>
                        <td className="px-3 py-2">
                          <input type="text" className="w-full border rounded px-2 py-1" defaultValue={item.itemCode} />
                        </td>
                        <td className="px-3 py-2">
                          <input type="text" className="w-full border rounded px-2 py-1" defaultValue={item.itemName} />
                        </td>
                        <td className="px-3 py-2">
                          <input type="text" className="w-full border rounded px-2 py-1" defaultValue={item.shippedPackages} />
                        </td>
                        <td className="px-3 py-2">
                          <select className="w-full border rounded px-2 py-1 bg-gray-100" defaultValue={item.packageUnit} disabled>
                            <option value="PCS">PCS</option>
                            <option value="BOX">BOX</option>
                            <option value="KG">KG</option>
                          </select>
                        </td>
                        <td className="px-3 py-2">
                          <input type="text" className="w-full border rounded px-2 py-1" defaultValue={item.shippedQuantity} />
                        </td>
                        <td className="px-3 py-2">
                          <select className="w-full border rounded px-2 py-1 bg-gray-100" defaultValue={item.quantityUnit} disabled>
                            <option value="KG">KG</option>
                            <option value="TON">TON</option>
                            <option value="PCS">PCS</option>
                          </select>
                        </td>
                        <td className="px-3 py-2">
                          <input type="text" className="w-full border rounded px-2 py-1" defaultValue={item.goodsValueGD} />
                        </td>
                        <td className="px-3 py-2">
                          <input type="text" className="w-full border rounded px-2 py-1" defaultValue={item.goodsValueVND} />
                        </td>
                        <td className="px-3 py-2">
                          <input type="text" className="w-full border rounded px-2 py-1" defaultValue={item.shippingFeeGD} />
                        </td>
                        <td className="px-3 py-2">
                          <input type="text" className="w-full border rounded px-2 py-1" defaultValue={item.shippingFeeVND} />
                        </td>
                        <td className="px-3 py-2">
                          <input type="text" className="w-full border rounded px-2 py-1" defaultValue={item.compensationGD} />
                        </td>
                        <td className="px-3 py-2">
                          <input type="text" className="w-full border rounded px-2 py-1" defaultValue={item.compensationVND} />
                        </td>
                        <td className="px-3 py-2">
                          <select className="w-full border rounded px-2 py-1">
                            <option value="20ft">20ft</option>
                            <option value="40ft">40ft</option>
                            <option value="45ft">45ft</option>
                          </select>
                        </td>
                      </tr>
                    ))}
                  </tbody>
                </table>
              </div>
            </div>
          </div>
        )}

        {/* Export Fees Tab */}
        {activeTab === 'export-fees' && (
          <div className="space-y-6">
            {/* Container Export Cost Information Section */}
            <div className="bg-white border rounded-lg p-6">
              <div className="flex justify-between items-center mb-4">
                <h3 className="text-lg font-semibold">Thông tin chi phí cont xuất</h3>
                <button 
                  onClick={() => setFormData(prev => ({ ...prev, exportFees: { filled: !prev.exportFees.filled } }))}
                  className={`px-4 py-2 rounded-lg text-sm ${
                    formData.exportFees.filled 
                      ? 'bg-green-100 text-green-700 border border-green-300' 
                      : 'bg-gray-100 text-gray-700 border border-gray-300'
                  }`}
                >
                  {formData.exportFees.filled ? '✓ Hoàn thành' : 'Đánh dấu hoàn thành'}
                </button>
              </div>
              <div className="overflow-x-auto">
                <table className="w-full text-sm">
                  <thead className="bg-gray-50">
                    <tr>
                      <th className="px-3 py-2 text-left font-semibold">STT</th>
                      <th className="px-3 py-2 text-left font-semibold">Loại phí</th>
                      <th className="px-3 py-2 text-left font-semibold">Nội dung chi tiết</th>
                      <th className="px-3 py-2 text-left font-semibold">Chi phí</th>
                      <th className="px-3 py-2 text-left font-semibold">Loại tiền thanh toán</th>
                      <th className="px-3 py-2 text-left font-semibold">Chi phí quy đổi theo loại tiền giao dịch</th>
                      <th className="px-3 py-2 text-left font-semibold">Hình thức</th>
                      <th className="px-3 py-2 text-left font-semibold">Ghi chú</th>
                    </tr>
                  </thead>
                  <tbody>
                    {[
                      { id: 1, feeType: 'Export Fee', content: 'Container export handling fee', cost: '800', currency: 'USD', convertedCost: '19,200,000', method: 'Bank Transfer', notes: 'Standard export fee' },
                      { id: 2, feeType: 'Documentation Fee', content: 'Export documentation charges', cost: '150', currency: 'USD', convertedCost: '3,600,000', method: 'Cash', notes: 'Document processing fee' },
                      { id: 3, feeType: 'Customs Fee', content: 'Export customs clearance charges', cost: '400', currency: 'USD', convertedCost: '9,600,000', method: 'Bank Transfer', notes: 'Government export fees' },
                    ].map((item) => (
                      <tr key={item.id} className="border-b">
                        <td className="px-3 py-2">{item.id}</td>
                        <td className="px-3 py-2">
                          <select className="w-full border rounded px-2 py-1">
                            <option value="Export Fee">Export Fee</option>
                            <option value="Documentation Fee">Documentation Fee</option>
                            <option value="Customs Fee">Customs Fee</option>
                            <option value="Handling Fee">Handling Fee</option>
                            <option value="Storage Fee">Storage Fee</option>
                          </select>
                        </td>
                        <td className="px-3 py-2">
                          <input type="text" className="w-full border rounded px-2 py-1 bg-gray-100" defaultValue={item.content} readOnly />
                        </td>
                        <td className="px-3 py-2">
                          <input type="text" className="w-full border rounded px-2 py-1" defaultValue={item.cost} />
                        </td>
                        <td className="px-3 py-2">
                          <select className="w-full border rounded px-2 py-1">
                            <option value="USD">USD</option>
                            <option value="VND">VND</option>
                            <option value="EUR">EUR</option>
                            <option value="CNY">CNY</option>
                          </select>
                        </td>
                        <td className="px-3 py-2">
                          <input type="text" className="w-full border rounded px-2 py-1" defaultValue={item.convertedCost} />
                        </td>
                        <td className="px-3 py-2">
                          <select className="w-full border rounded px-2 py-1">
                            <option value="Bank Transfer">Bank Transfer</option>
                            <option value="Cash">Cash</option>
                            <option value="Credit Card">Credit Card</option>
                            <option value="Check">Check</option>
                          </select>
                        </td>
                        <td className="px-3 py-2">
                          <input type="text" className="w-full border rounded px-2 py-1" defaultValue={item.notes} />
                        </td>
                      </tr>
                    ))}
                  </tbody>
                </table>
              </div>
              <div className="mt-4 flex justify-end">
                <button 
                  onClick={() => {
                    console.log('Add new export fee row');
                  }}
                  className="bg-blue-600 text-white px-4 py-2 rounded-lg hover:bg-blue-700"
                >
                  Thêm dòng
                </button>
              </div>
            </div>
          </div>
        )}

        {/* Other Tabs Content */}
        {activeTab !== 'general' && activeTab !== 'import' && activeTab !== 'import-fees' && activeTab !== 'export' && activeTab !== 'export-fees' && (
          <div className="bg-white border rounded-lg p-6">
            <h3 className="text-lg font-semibold mb-4">
              {tabs.find(tab => tab.id === activeTab)?.label}
            </h3>
            <p className="text-gray-600">Nội dung cho tab {tabs.find(tab => tab.id === activeTab)?.label} sẽ được thêm vào đây.</p>
          </div>
        )}

        {/* Action Buttons */}
        <div className="flex gap-4 mt-8">
          <button className="bg-blue-600 text-white px-6 py-2 rounded-lg hover:bg-blue-700">
            Lưu
          </button>
          <button className="bg-gray-600 text-white px-6 py-2 rounded-lg hover:bg-gray-700">
            In
          </button>
          <button className="bg-green-600 text-white px-6 py-2 rounded-lg hover:bg-green-700">
            XN hoàn thành nhập
          </button>
          <button 
            className={`px-6 py-2 rounded-lg ${
              isExportButtonEnabled 
                ? 'bg-orange-600 text-white hover:bg-orange-700' 
                : 'bg-gray-400 text-gray-200 cursor-not-allowed'
            }`}
            disabled={!isExportButtonEnabled}
          >
            Xuất cont
          </button>
          <button className="bg-red-600 text-white px-6 py-2 rounded-lg hover:bg-red-700">
            Xóa
          </button>
          <button className="bg-gray-500 text-white px-6 py-2 rounded-lg hover:bg-gray-600">
            Thoát
          </button>
        </div>
      </main>
    </div>
  );
}
