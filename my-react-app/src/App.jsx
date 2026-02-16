import React, { useState, useEffect } from 'react';
import './App.css'; // 1. นำเข้าไฟล์ CSS

function App() {
  const [products, setProducts] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState(null);
  const [selectedProduct, setSelectedProduct] = useState(null);

  useEffect(() => {
    const url = "https://script.google.com/macros/s/AKfycbwv6liw11i4RrPRIBxWIaaJT_tN-p2RGRugD85vE-Yw0Tc1F9yESVwEBJrOHOHKCXE/exec"; 

    fetch(url)
      .then(res => {
        if (!res.ok) throw new Error(`HTTP error! status: ${res.status}`);
        return res.json();
      })
      .then(data => {
        if (Array.isArray(data)) {
          setProducts(data);
        } else if (data && typeof data === 'object') {
          const potentialArray = data.data || data.records || data.items;
          if (Array.isArray(potentialArray)) {
            setProducts(potentialArray);
          }
        }
        setLoading(false);
      })
      .catch(err => {
        setError(err.message);
        setLoading(false);
      });
  }, []);

  if (loading) return <div className="loading-screen"><h1>⏳ กำลังโหลดข้อมูล...</h1></div>;
  if (error) return <div className="error-screen"><h1 style={{ color: 'red' }}>❌ เกิดข้อผิดพลาด: {error}</h1></div>;

  return (
    <div className="app-container">
      {/* --- Navbar --- */}
      <nav className="navbar">
        <div className="nav-logo-section">
          <img src="/logoZ4.png" alt="Logo" className="nav-logo" /> 
          <h1 className="nav-title">Peemai Shop</h1>
        </div>
        <div className="nav-contact">
          <p>📞 โทร: 094-670-2121</p>
          <p> Facebook: Peemai Shop</p>
          <p>💬 Line ID: peemai01_shop</p>
        </div>
      </nav>

     <div className="main-content">
        
        <div className="product-grid">
          {products.map((item, index) => (
            <div key={index} className="product-card">

              <img 
                 src={item.image || 'https://via.placeholder.com/200'} 
                 alt={item.name} 
                 className="product-image" 
                 onClick={() => setSelectedProduct(item)} // ✅ คลิกที่รูปเพื่อเปิด Modal
                 style={{ cursor: 'pointer' }}           // ✅ เปลี่ยนเมาส์เป็นรูปมือเมื่อชี้ที่รูป
               />


              <h2 className="product-name">{item.name}</h2>
              <p className="product-price">ราคา: {item.price} บาท</p>
              
              <div className="product-actions">
                {/* 2. เมื่อกดปุ่ม ให้เอาข้อมูลสินค้าชิ้นนี้ไปใส่ใน selectedProduct */}
               <button 
                   className="btn-detail" 
                   onClick={() => setSelectedProduct(item)}
                   style={{ 
                   backgroundColor: '#E0B0FF', // สีม่วงอ่อน (Mauve)
                   color: '#4B0082',           // สีตัวอักษรม่วงเข้มเพื่อให้ตัดกันและอ่านง่าย
                   border: 'none',             // เอาเส้นขอบออก (ถ้าต้องการ)
                   padding: '10px',
                   borderRadius: '5px',
                   cursor: 'pointer',
                   fontWeight: 'bold'
                  }}
                   >
                    ดูรายละเอียด
                </button>
               

                  <div className="order-buttons">
                    <button 
                       className="btn-line" 
                       onClick={() => window.open('https://line.me/ti/p/59vDfPaWa', '_blank')}
                        title="สั่งซื้อผ่าน Line"
                         >
                           Line
                    </button>
    
                    <button 
                      className="btn-messenger" 
                       onClick={() => window.open('https://messenger.com/t/khedkhean', '_blank')}
                       title="สั่งซื้อผ่าน Messenger"
                       >
                           FB
                     </button>
    
                     <button 
                        className="btn-telegram" 
                        onClick={() => window.open('https://t.me/jaslada', '_blank')}
                        title="สั่งซื้อผ่าน Telegram"
                         >
                           TG
                           </button>
                 </div>

              </div>
            </div>
          ))}
        </div>
      </div>

      {/* --- 3. ส่วนประกอบ Modal --- */}
      {selectedProduct && (
        <div className="modal-overlay" onClick={() => setSelectedProduct(null)}>
          <div className="modal-content" onClick={(e) => e.stopPropagation()}>
            <button className="close-button" onClick={() => setSelectedProduct(null)}>&times;</button>
            <div className="modal-body">
              <img src={selectedProduct.image} alt={selectedProduct.name} className="modal-image" />
              <div className="modal-info">
                <h2>{selectedProduct.name}</h2>
                <p className="modal-price">ราคา: {selectedProduct.price} บาท</p>
                <p className="modal-description">{selectedProduct.description}</p>
                <div className="buy-options"style={{ display: 'flex', gap: '10px', flexWrap: 'wrap', justifyContent: 'center' }} >
                  <button 
                    className="btn-buy-line" 
                     style={{ backgroundColor: '#06C755', color: 'white', border: 'none' }}
                     onClick={() => window.open('https://line.me/ti/p/@peemai_shop', '_blank')}
                    >
                      สั่งซื้อผ่าน Line
                  </button>
    
                   <button 
                   className="btn-buy-messenger" 
                      style={{ backgroundColor: '#144debff', color: 'white', border: 'none' }}
                   onClick={() => window.open('https://messenger.com/t/khedkhean', '_blank')}>
                     สั่งซื้อผ่าน Messenger
                   </button>
    
                    <button 
                         className="btn-buy-telegram" 
                             style={{ backgroundColor: '#a7cbe4ff', color: 'red', border: 'none' }}
                         onClick={() => window.open('https://t.me/jaslada', '_blank')}>
                          สั่งซื้อผ่าน Telegram
                     </button>
                 </div>
              </div>
            </div>
          </div>
        </div>
      )}
    </div>
  );
}

             

export default App;