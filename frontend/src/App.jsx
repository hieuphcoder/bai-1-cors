import { useState } from 'react'

const API_BASE_URL = 'http://localhost:8080/api/orders'
const DEMO_TOKEN = 'demo-token-123'

export default function App() {
  const [withToken, setWithToken] = useState(false)
  const [productName, setProductName] = useState('Chuột Logitech MX Master 3S')
  const [quantity, setQuantity] = useState(1)
  const [status, setStatus] = useState({ type: 'idle', message: 'Sẵn sàng gọi API sang Spring Boot (8080)...' })
  const [data, setData] = useState(null)

  const buildHeaders = (isJsonBody = false) => {
    const headers = {}
    if (isJsonBody) {
      headers['Content-Type'] = 'application/json'
    }
    if (withToken) {
      headers['Authorization'] = `Bearer ${DEMO_TOKEN}`
    }
    return headers
  }

  const handleGetOrders = async () => {
    setStatus({ type: 'loading', message: 'Đang gửi GET /api/orders...' })
    try {
      const res = await fetch(API_BASE_URL, {
        method: 'GET',
        headers: buildHeaders(false),
      })
      if (!res.ok) {
        throw new Error(`HTTP ${res.status} (${res.statusText || 'Unauthorized/Error'})`)
      }
      const json = await res.json()
      setData(json)
      setStatus({ type: 'success', message: `GET thành công! Nhận về ${json.length} đơn hàng.` })
    } catch (err) {
      setData(null)
      setStatus({
        type: 'error',
        message: `Thất bại: ${err.message} — Hãy mở DevTools (F12) -> Tab Console & Network để xem chi tiết!`,
      })
    }
  }

  const handleCreateOrder = async (e) => {
    e.preventDefault()
    setStatus({ type: 'loading', message: 'Đang gửi POST /api/orders (kích hoạt Preflight OPTIONS)...' })
    try {
      const res = await fetch(API_BASE_URL, {
        method: 'POST',
        headers: buildHeaders(true),
        body: JSON.stringify({ productName, quantity: Number(quantity) }),
      })
      if (!res.ok) {
        throw new Error(`HTTP ${res.status} (${res.statusText || 'Unauthorized/Error'})`)
      }
      const json = await res.json()
      setData(json)
      setStatus({ type: 'success', message: `POST thành công! Đã tạo đơn #${json.id}.` })
    } catch (err) {
      setData(null)
      setStatus({
        type: 'error',
        message: `Thất bại: ${err.message} — Hãy mở DevTools (F12) -> Tab Console & Network để xem chi tiết!`,
      })
    }
  }

  return (
    <div className="page">
      <div className="card">
        <div className="top-badge">Debug Cùng Hiệu • Bài 01</div>
        <h1>ReactJS (5173) ⇄ Spring Boot (8080)</h1>
        <p className="subtitle">
          Mở Chrome DevTools (<code>F12</code>) → Tab <strong>Console</strong> và{' '}
          <strong>Network</strong> để quan sát lỗi CORS và request <code>OPTIONS</code>.
        </p>

        <label className="toggle-box">
          <input
            type="checkbox"
            checked={withToken}
            onChange={(e) => setWithToken(e.target.checked)}
          />
          <span>
            Gửi kèm Header <code>Authorization: Bearer {DEMO_TOKEN}</code>
          </span>
        </label>

        <form className="order-form" onSubmit={handleCreateOrder}>
          <div className="inputs">
            <input
              type="text"
              value={productName}
              onChange={(e) => setProductName(e.target.value)}
              placeholder="Tên sản phẩm..."
              required
            />
            <input
              type="number"
              min="1"
              value={quantity}
              onChange={(e) => setQuantity(e.target.value)}
              style={{ width: '90px' }}
              required
            />
          </div>

          <div className="actions">
            <button type="button" className="btn btn-get" onClick={handleGetOrders}>
              GET /api/orders
            </button>
            <button type="submit" className="btn btn-post">
              POST /api/orders (JSON)
            </button>
          </div>
        </form>

        <div className={`status status-${status.type}`}>{status.message}</div>

        {data && (
          <pre className="json-box">{JSON.stringify(data, null, 2)}</pre>
        )}
      </div>
    </div>
  )
}
