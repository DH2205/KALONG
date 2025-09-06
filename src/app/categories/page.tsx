'use client';

export default function Categories() {
  const categoriesData = {
    origin: [
      { id: 1, countryCode: 'CN', countryName: 'China' },
      { id: 2, countryCode: 'US', countryName: 'United States' },
      { id: 3, countryCode: 'JP', countryName: 'Japan' },
      { id: 4, countryCode: 'KR', countryName: 'South Korea' },
    ],
    currency: [
      { id: 1, currencyCode: 'USD', name: 'US Dollar' },
      { id: 2, currencyCode: 'VND', name: 'Vietnamese Dong' },
      { id: 3, currencyCode: 'CNY', name: 'Chinese Yuan' },
      { id: 4, currencyCode: 'EUR', name: 'Euro' },
    ],
    port: [
      { id: 1, portCode: 'SGN', portName: 'Ho Chi Minh Port' },
      { id: 2, portCode: 'HPH', portName: 'Hai Phong Port' },
      { id: 3, portCode: 'SHA', portName: 'Shanghai Port' },
      { id: 4, portCode: 'LAX', portName: 'Los Angeles Port' },
    ],
    unit: [
      { id: 1, unitCode: 'KG', unitName: 'Kilogram' },
      { id: 2, unitCode: 'TON', unitName: 'Ton' },
      { id: 3, unitCode: 'PCS', unitName: 'Pieces' },
      { id: 4, unitCode: 'BOX', unitName: 'Box' },
    ],
    item: [
      { id: 1, itemCode: 'ITEM001', itemName: 'Electronics', unit: 'PCS', type: 'Electronics' },
      { id: 2, itemCode: 'ITEM002', itemName: 'Textiles', unit: 'KG', type: 'Textiles' },
      { id: 3, itemCode: 'ITEM003', itemName: 'Machinery', unit: 'TON', type: 'Machinery' },
      { id: 4, itemCode: 'ITEM004', itemName: 'Food Products', unit: 'BOX', type: 'Food' },
    ],
    consignor: [
      { id: 1, consignorCode: 'CONS001', consignorName: 'ABC Company Ltd.', phone: '0123456789' },
      { id: 2, consignorCode: 'CONS002', consignorName: 'XYZ Trading Co.', phone: '0987654321' },
      { id: 3, consignorCode: 'CONS003', consignorName: 'Global Import Ltd.', phone: '0555123456' },
    ],
    shippingUnit: [
      { id: 1, unitCode: 'SHIP001', unitName: 'Fast Logistics Co.', phone: '0123456789' },
      { id: 2, unitCode: 'SHIP002', unitName: 'Express Transport Ltd.', phone: '0987654321' },
      { id: 3, unitCode: 'SHIP003', unitName: 'Global Shipping Inc.', phone: '0555123456' },
    ],
    exchangeRate: [
      { id: 1, originalCurrency: 'USD', rate: '24,000', convertedCurrency: 'VND' },
      { id: 2, originalCurrency: 'CNY', rate: '3,200', convertedCurrency: 'VND' },
      { id: 3, originalCurrency: 'EUR', rate: '26,000', convertedCurrency: 'VND' },
    ],
    feeType: [
      { id: 1, feeTypeCode: 'FEE001', description: 'Import Fee' },
      { id: 2, feeTypeCode: 'FEE002', description: 'Export Fee' },
      { id: 3, feeTypeCode: 'FEE003', description: 'Storage Fee' },
      { id: 4, feeTypeCode: 'FEE004', description: 'Handling Fee' },
    ],
  };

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
          <div className="flex items-center gap-3 py-2">
            <img src="/images/icons/report.svg" alt="Report" className="h-6 w-6" />
            <a href="/reports" className="hover:text-blue-600">Báo cáo</a>
          </div>
          <div className="flex items-center gap-3 py-2 bg-blue-50 rounded-lg px-3">
            <img src="/images/icons/category.svg" alt="Category" className="h-6 w-6" />
            <span className="text-blue-600 font-medium">Danh mục</span>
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
        <h1 className="text-3xl font-bold mb-8">Danh sách danh mục để sử dụng</h1>
        
        <div className="grid grid-cols-1 lg:grid-cols-2 xl:grid-cols-3 gap-6">
          {/* Danh mục xuất xứ */}
          <div className="bg-white border rounded-lg p-4">
            <h3 className="text-lg font-semibold mb-4">Danh mục xuất xứ</h3>
            <div className="overflow-x-auto">
              <table className="w-full text-sm">
                <thead className="bg-gray-50">
                  <tr>
                    <th className="px-3 py-2 text-left font-semibold">STT</th>
                    <th className="px-3 py-2 text-left font-semibold">Mã nước</th>
                    <th className="px-3 py-2 text-left font-semibold">Tên nước</th>
                  </tr>
                </thead>
                <tbody>
                  {categoriesData.origin.map((item) => (
                    <tr key={item.id} className="border-b">
                      <td className="px-3 py-2">{item.id}</td>
                      <td className="px-3 py-2">{item.countryCode}</td>
                      <td className="px-3 py-2">{item.countryName}</td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
          </div>

          {/* Danh mục tiền tệ */}
          <div className="bg-white border rounded-lg p-4">
            <h3 className="text-lg font-semibold mb-4">Danh mục tiền tệ</h3>
            <div className="overflow-x-auto">
              <table className="w-full text-sm">
                <thead className="bg-gray-50">
                  <tr>
                    <th className="px-3 py-2 text-left font-semibold">STT</th>
                    <th className="px-3 py-2 text-left font-semibold">Mã tiền tệ</th>
                    <th className="px-3 py-2 text-left font-semibold">Tên</th>
                  </tr>
                </thead>
                <tbody>
                  {categoriesData.currency.map((item) => (
                    <tr key={item.id} className="border-b">
                      <td className="px-3 py-2">{item.id}</td>
                      <td className="px-3 py-2">{item.currencyCode}</td>
                      <td className="px-3 py-2">{item.name}</td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
          </div>

          {/* Danh mục cảng */}
          <div className="bg-white border rounded-lg p-4">
            <h3 className="text-lg font-semibold mb-4">Danh mục cảng</h3>
            <div className="overflow-x-auto">
              <table className="w-full text-sm">
                <thead className="bg-gray-50">
                  <tr>
                    <th className="px-3 py-2 text-left font-semibold">STT</th>
                    <th className="px-3 py-2 text-left font-semibold">Mã cảng</th>
                    <th className="px-3 py-2 text-left font-semibold">Tên cảng</th>
                  </tr>
                </thead>
                <tbody>
                  {categoriesData.port.map((item) => (
                    <tr key={item.id} className="border-b">
                      <td className="px-3 py-2">{item.id}</td>
                      <td className="px-3 py-2">{item.portCode}</td>
                      <td className="px-3 py-2">{item.portName}</td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
          </div>

          {/* Danh mục đơn vị tính */}
          <div className="bg-white border rounded-lg p-4">
            <h3 className="text-lg font-semibold mb-4">Danh mục đơn vị tính</h3>
            <div className="overflow-x-auto">
              <table className="w-full text-sm">
                <thead className="bg-gray-50">
                  <tr>
                    <th className="px-3 py-2 text-left font-semibold">STT</th>
                    <th className="px-3 py-2 text-left font-semibold">Mã đơn vị</th>
                    <th className="px-3 py-2 text-left font-semibold">Tên đơn vị</th>
                  </tr>
                </thead>
                <tbody>
                  {categoriesData.unit.map((item) => (
                    <tr key={item.id} className="border-b">
                      <td className="px-3 py-2">{item.id}</td>
                      <td className="px-3 py-2">{item.unitCode}</td>
                      <td className="px-3 py-2">{item.unitName}</td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
          </div>

          {/* Danh mục mã hàng */}
          <div className="bg-white border rounded-lg p-4">
            <h3 className="text-lg font-semibold mb-4">Danh mục mã hàng</h3>
            <div className="overflow-x-auto">
              <table className="w-full text-sm">
                <thead className="bg-gray-50">
                  <tr>
                    <th className="px-3 py-2 text-left font-semibold">STT</th>
                    <th className="px-3 py-2 text-left font-semibold">Mã hàng</th>
                    <th className="px-3 py-2 text-left font-semibold">Tên hàng</th>
                    <th className="px-3 py-2 text-left font-semibold">Đơn vị tính</th>
                    <th className="px-3 py-2 text-left font-semibold">Loại hàng</th>
                  </tr>
                </thead>
                <tbody>
                  {categoriesData.item.map((item) => (
                    <tr key={item.id} className="border-b">
                      <td className="px-3 py-2">{item.id}</td>
                      <td className="px-3 py-2">{item.itemCode}</td>
                      <td className="px-3 py-2">{item.itemName}</td>
                      <td className="px-3 py-2">
                        <select className="border rounded px-2 py-1 text-xs">
                          <option>{item.unit}</option>
                          <option>KG</option>
                          <option>TON</option>
                          <option>PCS</option>
                        </select>
                      </td>
                      <td className="px-3 py-2">
                        <select className="border rounded px-2 py-1 text-xs">
                          <option>{item.type}</option>
                          <option>Electronics</option>
                          <option>Textiles</option>
                          <option>Machinery</option>
                        </select>
                      </td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
          </div>

          {/* Danh mục chủ hàng */}
          <div className="bg-white border rounded-lg p-4">
            <h3 className="text-lg font-semibold mb-4">Danh mục chủ hàng</h3>
            <div className="overflow-x-auto">
              <table className="w-full text-sm">
                <thead className="bg-gray-50">
                  <tr>
                    <th className="px-3 py-2 text-left font-semibold">STT</th>
                    <th className="px-3 py-2 text-left font-semibold">Mã chủ hàng</th>
                    <th className="px-3 py-2 text-left font-semibold">Tên chủ hàng</th>
                    <th className="px-3 py-2 text-left font-semibold">Điện thoại</th>
                  </tr>
                </thead>
                <tbody>
                  {categoriesData.consignor.map((item) => (
                    <tr key={item.id} className="border-b">
                      <td className="px-3 py-2">{item.id}</td>
                      <td className="px-3 py-2">{item.consignorCode}</td>
                      <td className="px-3 py-2">{item.consignorName}</td>
                      <td className="px-3 py-2">{item.phone}</td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
          </div>

          {/* Danh mục đơn vị vận chuyển */}
          <div className="bg-white border rounded-lg p-4">
            <h3 className="text-lg font-semibold mb-4">Danh mục đơn vị vận chuyển</h3>
            <div className="overflow-x-auto">
              <table className="w-full text-sm">
                <thead className="bg-gray-50">
                  <tr>
                    <th className="px-3 py-2 text-left font-semibold">STT</th>
                    <th className="px-3 py-2 text-left font-semibold">Mã đơn vị</th>
                    <th className="px-3 py-2 text-left font-semibold">Tên đơn vị</th>
                    <th className="px-3 py-2 text-left font-semibold">Điện thoại</th>
                  </tr>
                </thead>
                <tbody>
                  {categoriesData.shippingUnit.map((item) => (
                    <tr key={item.id} className="border-b">
                      <td className="px-3 py-2">{item.id}</td>
                      <td className="px-3 py-2">{item.unitCode}</td>
                      <td className="px-3 py-2">{item.unitName}</td>
                      <td className="px-3 py-2">{item.phone}</td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
          </div>

          {/* Danh mục tỷ giá quy đổi */}
          <div className="bg-white border rounded-lg p-4">
            <h3 className="text-lg font-semibold mb-4">Danh mục tỷ giá quy đổi</h3>
            <div className="overflow-x-auto">
              <table className="w-full text-sm">
                <thead className="bg-gray-50">
                  <tr>
                    <th className="px-3 py-2 text-left font-semibold">STT</th>
                    <th className="px-3 py-2 text-left font-semibold">Mã tiền tệ gốc</th>
                    <th className="px-3 py-2 text-left font-semibold">Tỷ giá</th>
                    <th className="px-3 py-2 text-left font-semibold">Mã tiền tệ được quy đổi</th>
                  </tr>
                </thead>
                <tbody>
                  {categoriesData.exchangeRate.map((item) => (
                    <tr key={item.id} className="border-b">
                      <td className="px-3 py-2">{item.id}</td>
                      <td className="px-3 py-2">{item.originalCurrency}</td>
                      <td className="px-3 py-2">{item.rate}</td>
                      <td className="px-3 py-2">{item.convertedCurrency}</td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
          </div>

          {/* Danh mục loại phí */}
          <div className="bg-white border rounded-lg p-4">
            <h3 className="text-lg font-semibold mb-4">Danh mục loại phí</h3>
            <div className="overflow-x-auto">
              <table className="w-full text-sm">
                <thead className="bg-gray-50">
                  <tr>
                    <th className="px-3 py-2 text-left font-semibold">STT</th>
                    <th className="px-3 py-2 text-left font-semibold">Mã loại phí</th>
                    <th className="px-3 py-2 text-left font-semibold">Tên mô tả</th>
                  </tr>
                </thead>
                <tbody>
                  {categoriesData.feeType.map((item) => (
                    <tr key={item.id} className="border-b">
                      <td className="px-3 py-2">{item.id}</td>
                      <td className="px-3 py-2">{item.feeTypeCode}</td>
                      <td className="px-3 py-2">{item.description}</td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
          </div>
        </div>
      </main>
    </div>
  );
}
