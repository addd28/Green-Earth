import React, { useState, useEffect } from 'react';

const App = () => {
  const [isScrolled, setIsScrolled] = useState(false);

  // Theo dõi sự kiện cuộn chuột
  useEffect(() => {
    const handleScroll = () => {
      if (window.scrollY > 50) {
        setIsScrolled(true);
      } else {
        setIsScrolled(false);
      }
    };

    window.addEventListener('scroll', handleScroll);
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  return (
    <div className="min-h-screen bg-gray-100">
      {/* --- NAVBAR --- */}
      <nav
        className={`fixed top-0 left-0 w-full z-50 transition-all duration-500 ease-in-out ${
          isScrolled 
            ? 'bg-white py-3 shadow-lg' 
            : 'bg-transparent py-6'
        }`}
      >
        <div className="container mx-auto px-6 flex items-center justify-between">
          {/* Logo - Co giãn theo isScrolled */}
          <div className="flex-shrink-0 cursor-pointer">
            <h1 className={`font-black tracking-tighter transition-all duration-500 ${
              isScrolled ? 'text-2xl text-green-600' : 'text-4xl text-white'
            }`}>
              GREEN EARTH
            </h1>
          </div>

          {/* Menu Links */}
          <div className="hidden md:flex space-x-8 items-center">
            {['Issues', 'Get Involved', 'News', 'About'].map((item) => (
              <a
                key={item}
                href="#"
                className={`text-sm font-bold uppercase tracking-widest transition-colors duration-300 ${
                  isScrolled ? 'text-gray-800 hover:text-green-600' : 'text-white hover:text-green-400'
                }`}
              >
                {item}
              </a>
            ))}
            <button className="bg-green-500 hover:bg-green-600 text-white font-bold py-2 px-6 rounded-full transition-transform active:scale-95">
              DONATE
            </button>
          </div>
        </div>
      </nav>

      {/* --- HERO SECTION (Để test nền trong suốt) --- */}
      <section className="relative h-screen flex items-center justify-center overflow-hidden">
        {/* Lớp nền giả lập ảnh của Greenpeace */}
        <div className="absolute inset-0 bg-[url('https://images.unsplash.com/photo-1464822759023-fed622ff2c3b?auto=format&fit=crop&q=80&w=2070')] bg-cover bg-center">
          <div className="absolute inset-0 bg-black/40"></div>
        </div>
        
        <div className="relative z-10 text-center px-4">
          <h2 className="text-white text-5xl md:text-7xl font-bold mb-6 italic">
            Nature Doesn't Need People. <br /> People Need Nature.
          </h2>
          <p className="text-white text-xl max-w-2xl mx-auto mb-8">
            Hãy cùng Green Earth bảo vệ hành tinh xanh bằng những hành động thiết thực ngay hôm nay.
          </p>
          <button className="border-2 border-white text-white hover:bg-white hover:text-black transition-all font-bold py-3 px-10 rounded-sm">
            KHÁM PHÁ CHIẾN DỊCH
          </button>
        </div>
      </section>

      {/* --- CONTENT SECTION (Để test cuộn trang) --- */}
      <section className="py-20 bg-white">
        <div className="container mx-auto px-6">
          <div className="max-w-4xl mx-auto text-center">
            <h3 className="text-3xl font-bold text-gray-900 mb-10">Tại sao chúng ta cần hành động?</h3>
            <div className="grid grid-cols-1 md:grid-cols-3 gap-10">
              <div className="p-6 bg-gray-50 rounded-xl">
                <div className="text-4xl mb-4">🌊</div>
                <h4 className="font-bold mb-2">Làm sạch đại dương</h4>
                <p className="text-gray-600 text-sm">Loại bỏ rác thải nhựa đang đe dọa hệ sinh thái biển.</p>
              </div>
              <div className="p-6 bg-gray-50 rounded-xl">
                <div className="text-4xl mb-4">🌳</div>
                <h4 className="font-bold mb-2">Trồng rừng xanh</h4>
                <p className="text-gray-600 text-sm">Phục hồi lá phổi xanh của Trái Đất thông qua các dự án trồng cây.</p>
              </div>
              <div className="p-6 bg-gray-50 rounded-xl">
                <div className="text-4xl mb-4">☀️</div>
                <h4 className="font-bold mb-2">Năng lượng sạch</h4>
                <p className="text-gray-600 text-sm">Thúc đẩy sử dụng năng lượng tái tạo thay thế nhiên liệu hóa thạch.</p>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Thêm một khoảng trống dài để kéo xuống thoải mái */}
      <section className="h-[1000px] bg-gray-200 flex items-center justify-center">
        <p className="text-gray-400 font-medium">Cuộn lên để thấy Navbar trở lại trong suốt...</p>
      </section>      <section className="h-[1000px] bg-gray-200 flex items-center justify-center">
        <p className="text-gray-400 font-medium">Cuộn lên để thấy Navbar trở lại trong suốt...</p>
      </section>      <section className="h-[1000px] bg-gray-200 flex items-center justify-center">
        <p className="text-gray-400 font-medium">Cuộn lên để thấy Navbar trở lại trong suốt...</p>
      </section>      <section className="h-[1000px] bg-gray-200 flex items-center justify-center">
        <p className="text-gray-400 font-medium">Cuộn lên để thấy Navbar trở lại trong suốt...</p>
      </section>      <section className="h-[1000px] bg-gray-200 flex items-center justify-center">
        <p className="text-gray-400 font-medium">Cuộn lên để thấy Navbar trở lại trong suốt...</p>
      </section>      <section className="h-[1000px] bg-gray-200 flex items-center justify-center">
        <p className="text-gray-400 font-medium">Cuộn lên để thấy Navbar trở lại trong suốt...</p>
      </section>      <section className="h-[1000px] bg-gray-200 flex items-center justify-center">
        <p className="text-gray-400 font-medium">Cuộn lên để thấy Navbar trở lại trong suốt...</p>
      </section>      <section className="h-[1000px] bg-gray-200 flex items-center justify-center">
        <p className="text-gray-400 font-medium">Cuộn lên để thấy Navbar trở lại trong suốt...</p>
      </section>      <section className="h-[1000px] bg-gray-200 flex items-center justify-center">
        <p className="text-gray-400 font-medium">Cuộn lên để thấy Navbar trở lại trong suốt...</p>
      </section>      <section className="h-[1000px] bg-gray-200 flex items-center justify-center">
        <p className="text-gray-400 font-medium">Cuộn lên để thấy Navbar trở lại trong suốt...</p>
      </section>      <section className="h-[1000px] bg-gray-200 flex items-center justify-center">
        <p className="text-gray-400 font-medium">Cuộn lên để thấy Navbar trở lại trong suốt...</p>
      </section>      <section className="h-[1000px] bg-gray-200 flex items-center justify-center">
        <p className="text-gray-400 font-medium">Cuộn lên để thấy Navbar trở lại trong suốt...</p>
      </section>      <section className="h-[1000px] bg-gray-200 flex items-center justify-center">
        <p className="text-gray-400 font-medium">Cuộn lên để thấy Navbar trở lại trong suốt...</p>
      </section>      <section className="h-[1000px] bg-gray-200 flex items-center justify-center">
        <p className="text-gray-400 font-medium">Cuộn lên để thấy Navbar trở lại trong suốt...</p>
      </section>      <section className="h-[1000px] bg-gray-200 flex items-center justify-center">
        <p className="text-gray-400 font-medium">Cuộn lên để thấy Navbar trở lại trong suốt...</p>
      </section>      <section className="h-[1000px] bg-gray-200 flex items-center justify-center">
        <p className="text-gray-400 font-medium">Cuộn lên để thấy Navbar trở lại trong suốt...</p>
      </section>      <section className="h-[1000px] bg-gray-200 flex items-center justify-center">
        <p className="text-gray-400 font-medium">Cuộn lên để thấy Navbar trở lại trong suốt...</p>
      </section>      <section className="h-[1000px] bg-gray-200 flex items-center justify-center">
        <p className="text-gray-400 font-medium">Cuộn lên để thấy Navbar trở lại trong suốt...</p>
      </section>      <section className="h-[1000px] bg-gray-200 flex items-center justify-center">
        <p className="text-gray-400 font-medium">Cuộn lên để thấy Navbar trở lại trong suốt...</p>
      </section>      <section className="h-[1000px] bg-gray-200 flex items-center justify-center">
        <p className="text-gray-400 font-medium">Cuộn lên để thấy Navbar trở lại trong suốt...</p>
      </section>      <section className="h-[1000px] bg-gray-200 flex items-center justify-center">
        <p className="text-gray-400 font-medium">Cuộn lên để thấy Navbar trở lại trong suốt...</p>
      </section>      <section className="h-[1000px] bg-gray-200 flex items-center justify-center">
        <p className="text-gray-400 font-medium">Cuộn lên để thấy Navbar trở lại trong suốt...</p>
      </section>      <section className="h-[1000px] bg-gray-200 flex items-center justify-center">
        <p className="text-gray-400 font-medium">Cuộn lên để thấy Navbar trở lại trong suốt...</p>
      </section>      <section className="h-[1000px] bg-gray-200 flex items-center justify-center">
        <p className="text-gray-400 font-medium">Cuộn lên để thấy Navbar trở lại trong suốt...</p>
      </section>      <section className="h-[1000px] bg-gray-200 flex items-center justify-center">
        <p className="text-gray-400 font-medium">Cuộn lên để thấy Navbar trở lại trong suốt...</p>
      </section>      <section className="h-[1000px] bg-gray-200 flex items-center justify-center">
        <p className="text-gray-400 font-medium">Cuộn lên để thấy Navbar trở lại trong suốt...</p>
      </section>      <section className="h-[1000px] bg-gray-200 flex items-center justify-center">
        <p className="text-gray-400 font-medium">Cuộn lên để thấy Navbar trở lại trong suốt...</p>
      </section>      <section className="h-[1000px] bg-gray-200 flex items-center justify-center">
        <p className="text-gray-400 font-medium">Cuộn lên để thấy Navbar trở lại trong suốt...</p>
      </section>      <section className="h-[1000px] bg-gray-200 flex items-center justify-center">
        <p className="text-gray-400 font-medium">Cuộn lên để thấy Navbar trở lại trong suốt...</p>
      </section>      <section className="h-[1000px] bg-gray-200 flex items-center justify-center">
        <p className="text-gray-400 font-medium">Cuộn lên để thấy Navbar trở lại trong suốt...</p>
      </section>      <section className="h-[1000px] bg-gray-200 flex items-center justify-center">
        <p className="text-gray-400 font-medium">Cuộn lên để thấy Navbar trở lại trong suốt...</p>
      </section>      <section className="h-[1000px] bg-gray-200 flex items-center justify-center">
        <p className="text-gray-400 font-medium">Cuộn lên để thấy Navbar trở lại trong suốt...</p>
      </section>      <section className="h-[1000px] bg-gray-200 flex items-center justify-center">
        <p className="text-gray-400 font-medium">Cuộn lên để thấy Navbar trở lại trong suốt...</p>
      </section>      <section className="h-[1000px] bg-gray-200 flex items-center justify-center">
        <p className="text-gray-400 font-medium">Cuộn lên để thấy Navbar trở lại trong suốt...</p>
      </section>      <section className="h-[1000px] bg-gray-200 flex items-center justify-center">
        <p className="text-gray-400 font-medium">Cuộn lên để thấy Navbar trở lại trong suốt...</p>
      </section>      <section className="h-[1000px] bg-gray-200 flex items-center justify-center">
        <p className="text-gray-400 font-medium">Cuộn lên để thấy Navbar trở lại trong suốt...</p>
      </section>      <section className="h-[1000px] bg-gray-200 flex items-center justify-center">
        <p className="text-gray-400 font-medium">Cuộn lên để thấy Navbar trở lại trong suốt...</p>
      </section>      <section className="h-[1000px] bg-gray-200 flex items-center justify-center">
        <p className="text-gray-400 font-medium">Cuộn lên để thấy Navbar trở lại trong suốt...</p>
      </section>      <section className="h-[1000px] bg-gray-200 flex items-center justify-center">
        <p className="text-gray-400 font-medium">Cuộn lên để thấy Navbar trở lại trong suốt...</p>
      </section>      <section className="h-[1000px] bg-gray-200 flex items-center justify-center">
        <p className="text-gray-400 font-medium">Cuộn lên để thấy Navbar trở lại trong suốt...</p>
      </section>      <section className="h-[1000px] bg-gray-200 flex items-center justify-center">
        <p className="text-gray-400 font-medium">Cuộn lên để thấy Navbar trở lại trong suốt...</p>
      </section>      <section className="h-[1000px] bg-gray-200 flex items-center justify-center">
        <p className="text-gray-400 font-medium">Cuộn lên để thấy Navbar trở lại trong suốt...</p>
      </section>      <section className="h-[1000px] bg-gray-200 flex items-center justify-center">
        <p className="text-gray-400 font-medium">Cuộn lên để thấy Navbar trở lại trong suốt...</p>
      </section>      <section className="h-[1000px] bg-gray-200 flex items-center justify-center">
        <p className="text-gray-400 font-medium">Cuộn lên để thấy Navbar trở lại trong suốt...</p>
      </section>      <section className="h-[1000px] bg-gray-200 flex items-center justify-center">
        <p className="text-gray-400 font-medium">Cuộn lên để thấy Navbar trở lại trong suốt...</p>
      </section>      <section className="h-[1000px] bg-gray-200 flex items-center justify-center">
        <p className="text-gray-400 font-medium">Cuộn lên để thấy Navbar trở lại trong suốt...</p>
      </section>      <section className="h-[1000px] bg-gray-200 flex items-center justify-center">
        <p className="text-gray-400 font-medium">Cuộn lên để thấy Navbar trở lại trong suốt...</p>
      </section>      <section className="h-[1000px] bg-gray-200 flex items-center justify-center">
        <p className="text-gray-400 font-medium">Cuộn lên để thấy Navbar trở lại trong suốt...</p>
      </section>      <section className="h-[1000px] bg-gray-200 flex items-center justify-center">
        <p className="text-gray-400 font-medium">Cuộn lên để thấy Navbar trở lại trong suốt...</p>
      </section>      <section className="h-[1000px] bg-gray-200 flex items-center justify-center">
        <p className="text-gray-400 font-medium">Cuộn lên để thấy Navbar trở lại trong suốt...</p>
      </section>      <section className="h-[1000px] bg-gray-200 flex items-center justify-center">
        <p className="text-gray-400 font-medium">Cuộn lên để thấy Navbar trở lại trong suốt...</p>
      </section>      <section className="h-[1000px] bg-gray-200 flex items-center justify-center">
        <p className="text-gray-400 font-medium">Cuộn lên để thấy Navbar trở lại trong suốt...</p>
      </section>      <section className="h-[1000px] bg-gray-200 flex items-center justify-center">
        <p className="text-gray-400 font-medium">Cuộn lên để thấy Navbar trở lại trong suốt...</p>
      </section>      <section className="h-[1000px] bg-gray-200 flex items-center justify-center">
        <p className="text-gray-400 font-medium">Cuộn lên để thấy Navbar trở lại trong suốt...</p>
      </section>      <section className="h-[1000px] bg-gray-200 flex items-center justify-center">
        <p className="text-gray-400 font-medium">Cuộn lên để thấy Navbar trở lại trong suốt...</p>
      </section>      <section className="h-[1000px] bg-gray-200 flex items-center justify-center">
        <p className="text-gray-400 font-medium">Cuộn lên để thấy Navbar trở lại trong suốt...</p>
      </section>      <section className="h-[1000px] bg-gray-200 flex items-center justify-center">
        <p className="text-gray-400 font-medium">Cuộn lên để thấy Navbar trở lại trong suốt...</p>
      </section>      <section className="h-[1000px] bg-gray-200 flex items-center justify-center">
        <p className="text-gray-400 font-medium">Cuộn lên để thấy Navbar trở lại trong suốt...</p>
      </section>      <section className="h-[1000px] bg-gray-200 flex items-center justify-center">
        <p className="text-gray-400 font-medium">Cuộn lên để thấy Navbar trở lại trong suốt...</p>
      </section>      <section className="h-[1000px] bg-gray-200 flex items-center justify-center">
        <p className="text-gray-400 font-medium">Cuộn lên để thấy Navbar trở lại trong suốt...</p>
      </section>      <section className="h-[1000px] bg-gray-200 flex items-center justify-center">
        <p className="text-gray-400 font-medium">Cuộn lên để thấy Navbar trở lại trong suốt...</p>
      </section>      <section className="h-[1000px] bg-gray-200 flex items-center justify-center">
        <p className="text-gray-400 font-medium">Cuộn lên để thấy Navbar trở lại trong suốt...</p>
      </section>      <section className="h-[1000px] bg-gray-200 flex items-center justify-center">
        <p className="text-gray-400 font-medium">Cuộn lên để thấy Navbar trở lại trong suốt...</p>
      </section>      <section className="h-[1000px] bg-gray-200 flex items-center justify-center">
        <p className="text-gray-400 font-medium">Cuộn lên để thấy Navbar trở lại trong suốt...</p>
      </section>      <section className="h-[1000px] bg-gray-200 flex items-center justify-center">
        <p className="text-gray-400 font-medium">Cuộn lên để thấy Navbar trở lại trong suốt...</p>
      </section>      <section className="h-[1000px] bg-gray-200 flex items-center justify-center">
        <p className="text-gray-400 font-medium">Cuộn lên để thấy Navbar trở lại trong suốt...</p>
      </section>      <section className="h-[1000px] bg-gray-200 flex items-center justify-center">
        <p className="text-gray-400 font-medium">Cuộn lên để thấy Navbar trở lại trong suốt...</p>
      </section>      <section className="h-[1000px] bg-gray-200 flex items-center justify-center">
        <p className="text-gray-400 font-medium">Cuộn lên để thấy Navbar trở lại trong suốt...</p>
      </section>      <section className="h-[1000px] bg-gray-200 flex items-center justify-center">
        <p className="text-gray-400 font-medium">Cuộn lên để thấy Navbar trở lại trong suốt...</p>
      </section>      <section className="h-[1000px] bg-gray-200 flex items-center justify-center">
        <p className="text-gray-400 font-medium">Cuộn lên để thấy Navbar trở lại trong suốt...</p>
      </section>      <section className="h-[1000px] bg-gray-200 flex items-center justify-center">
        <p className="text-gray-400 font-medium">Cuộn lên để thấy Navbar trở lại trong suốt...</p>
      </section>      <section className="h-[1000px] bg-gray-200 flex items-center justify-center">
        <p className="text-gray-400 font-medium">Cuộn lên để thấy Navbar trở lại trong suốt...</p>
      </section>      <section className="h-[1000px] bg-gray-200 flex items-center justify-center">
        <p className="text-gray-400 font-medium">Cuộn lên để thấy Navbar trở lại trong suốt...</p>
      </section>      <section className="h-[1000px] bg-gray-200 flex items-center justify-center">
        <p className="text-gray-400 font-medium">Cuộn lên để thấy Navbar trở lại trong suốt...</p>
      </section>      <section className="h-[1000px] bg-gray-200 flex items-center justify-center">
        <p className="text-gray-400 font-medium">Cuộn lên để thấy Navbar trở lại trong suốt...</p>
      </section>      <section className="h-[1000px] bg-gray-200 flex items-center justify-center">
        <p className="text-gray-400 font-medium">Cuộn lên để thấy Navbar trở lại trong suốt...</p>
      </section>      <section className="h-[1000px] bg-gray-200 flex items-center justify-center">
        <p className="text-gray-400 font-medium">Cuộn lên để thấy Navbar trở lại trong suốt...</p>
      </section>      <section className="h-[1000px] bg-gray-200 flex items-center justify-center">
        <p className="text-gray-400 font-medium">Cuộn lên để thấy Navbar trở lại trong suốt...</p>
      </section>      <section className="h-[1000px] bg-gray-200 flex items-center justify-center">
        <p className="text-gray-400 font-medium">Cuộn lên để thấy Navbar trở lại trong suốt...</p>
      </section>      <section className="h-[1000px] bg-gray-200 flex items-center justify-center">
        <p className="text-gray-400 font-medium">Cuộn lên để thấy Navbar trở lại trong suốt...</p>
      </section>      <section className="h-[1000px] bg-gray-200 flex items-center justify-center">
        <p className="text-gray-400 font-medium">Cuộn lên để thấy Navbar trở lại trong suốt...</p>
      </section>      <section className="h-[1000px] bg-gray-200 flex items-center justify-center">
        <p className="text-gray-400 font-medium">Cuộn lên để thấy Navbar trở lại trong suốt...</p>
      </section>      <section className="h-[1000px] bg-gray-200 flex items-center justify-center">
        <p className="text-gray-400 font-medium">Cuộn lên để thấy Navbar trở lại trong suốt...</p>
      </section>      <section className="h-[1000px] bg-gray-200 flex items-center justify-center">
        <p className="text-gray-400 font-medium">Cuộn lên để thấy Navbar trở lại trong suốt...</p>
      </section>      <section className="h-[1000px] bg-gray-200 flex items-center justify-center">
        <p className="text-gray-400 font-medium">Cuộn lên để thấy Navbar trở lại trong suốt...</p>
      </section>      <section className="h-[1000px] bg-gray-200 flex items-center justify-center">
        <p className="text-gray-400 font-medium">Cuộn lên để thấy Navbar trở lại trong suốt...</p>
      </section>      <section className="h-[1000px] bg-gray-200 flex items-center justify-center">
        <p className="text-gray-400 font-medium">Cuộn lên để thấy Navbar trở lại trong suốt...</p>
      </section>      <section className="h-[1000px] bg-gray-200 flex items-center justify-center">
        <p className="text-gray-400 font-medium">Cuộn lên để thấy Navbar trở lại trong suốt...</p>
      </section>      <section className="h-[1000px] bg-gray-200 flex items-center justify-center">
        <p className="text-gray-400 font-medium">Cuộn lên để thấy Navbar trở lại trong suốt...</p>
      </section>      <section className="h-[1000px] bg-gray-200 flex items-center justify-center">
        <p className="text-gray-400 font-medium">Cuộn lên để thấy Navbar trở lại trong suốt...</p>
      </section>      <section className="h-[1000px] bg-gray-200 flex items-center justify-center">
        <p className="text-gray-400 font-medium">Cuộn lên để thấy Navbar trở lại trong suốt...</p>
      </section>      <section className="h-[1000px] bg-gray-200 flex items-center justify-center">
        <p className="text-gray-400 font-medium">Cuộn lên để thấy Navbar trở lại trong suốt...</p>
      </section>      <section className="h-[1000px] bg-gray-200 flex items-center justify-center">
        <p className="text-gray-400 font-medium">Cuộn lên để thấy Navbar trở lại trong suốt...</p>
      </section>      <section className="h-[1000px] bg-gray-200 flex items-center justify-center">
        <p className="text-gray-400 font-medium">Cuộn lên để thấy Navbar trở lại trong suốt...</p>
      </section>      <section className="h-[1000px] bg-gray-200 flex items-center justify-center">
        <p className="text-gray-400 font-medium">Cuộn lên để thấy Navbar trở lại trong suốt...</p>
      </section>      <section className="h-[1000px] bg-gray-200 flex items-center justify-center">
        <p className="text-gray-400 font-medium">Cuộn lên để thấy Navbar trở lại trong suốt...</p>
      </section>      <section className="h-[1000px] bg-gray-200 flex items-center justify-center">
        <p className="text-gray-400 font-medium">Cuộn lên để thấy Navbar trở lại trong suốt...</p>
      </section>      <section className="h-[1000px] bg-gray-200 flex items-center justify-center">
        <p className="text-gray-400 font-medium">Cuộn lên để thấy Navbar trở lại trong suốt...</p>
      </section>      <section className="h-[1000px] bg-gray-200 flex items-center justify-center">
        <p className="text-gray-400 font-medium">Cuộn lên để thấy Navbar trở lại trong suốt...</p>
      </section>      <section className="h-[1000px] bg-gray-200 flex items-center justify-center">
        <p className="text-gray-400 font-medium">Cuộn lên để thấy Navbar trở lại trong suốt...</p>
      </section>      <section className="h-[1000px] bg-gray-200 flex items-center justify-center">
        <p className="text-gray-400 font-medium">Cuộn lên để thấy Navbar trở lại trong suốt...</p>
      </section>      <section className="h-[1000px] bg-gray-200 flex items-center justify-center">
        <p className="text-gray-400 font-medium">Cuộn lên để thấy Navbar trở lại trong suốt...</p>
      </section>      <section className="h-[1000px] bg-gray-200 flex items-center justify-center">
        <p className="text-gray-400 font-medium">Cuộn lên để thấy Navbar trở lại trong suốt...</p>
      </section>      <section className="h-[1000px] bg-gray-200 flex items-center justify-center">
        <p className="text-gray-400 font-medium">Cuộn lên để thấy Navbar trở lại trong suốt...</p>
      </section>      <section className="h-[1000px] bg-gray-200 flex items-center justify-center">
        <p className="text-gray-400 font-medium">Cuộn lên để thấy Navbar trở lại trong suốt...</p>
      </section>      <section className="h-[1000px] bg-gray-200 flex items-center justify-center">
        <p className="text-gray-400 font-medium">Cuộn lên để thấy Navbar trở lại trong suốt...</p>
      </section>      <section className="h-[1000px] bg-gray-200 flex items-center justify-center">
        <p className="text-gray-400 font-medium">Cuộn lên để thấy Navbar trở lại trong suốt...</p>
      </section>      <section className="h-[1000px] bg-gray-200 flex items-center justify-center">
        <p className="text-gray-400 font-medium">Cuộn lên để thấy Navbar trở lại trong suốt...</p>
      </section>      <section className="h-[1000px] bg-gray-200 flex items-center justify-center">
        <p className="text-gray-400 font-medium">Cuộn lên để thấy Navbar trở lại trong suốt...</p>
      </section>      <section className="h-[1000px] bg-gray-200 flex items-center justify-center">
        <p className="text-gray-400 font-medium">Cuộn lên để thấy Navbar trở lại trong suốt...</p>
      </section>      <section className="h-[1000px] bg-gray-200 flex items-center justify-center">
        <p className="text-gray-400 font-medium">Cuộn lên để thấy Navbar trở lại trong suốt...</p>
      </section>      <section className="h-[1000px] bg-gray-200 flex items-center justify-center">
        <p className="text-gray-400 font-medium">Cuộn lên để thấy Navbar trở lại trong suốt...</p>
      </section>      <section className="h-[1000px] bg-gray-200 flex items-center justify-center">
        <p className="text-gray-400 font-medium">Cuộn lên để thấy Navbar trở lại trong suốt...</p>
      </section>      <section className="h-[1000px] bg-gray-200 flex items-center justify-center">
        <p className="text-gray-400 font-medium">Cuộn lên để thấy Navbar trở lại trong suốt...</p>
      </section>      <section className="h-[1000px] bg-gray-200 flex items-center justify-center">
        <p className="text-gray-400 font-medium">Cuộn lên để thấy Navbar trở lại trong suốt...</p>
      </section>      <section className="h-[1000px] bg-gray-200 flex items-center justify-center">
        <p className="text-gray-400 font-medium">Cuộn lên để thấy Navbar trở lại trong suốt...</p>
      </section>      <section className="h-[1000px] bg-gray-200 flex items-center justify-center">
        <p className="text-gray-400 font-medium">Cuộn lên để thấy Navbar trở lại trong suốt...</p>
      </section>      <section className="h-[1000px] bg-gray-200 flex items-center justify-center">
        <p className="text-gray-400 font-medium">Cuộn lên để thấy Navbar trở lại trong suốt...</p>
      </section>      <section className="h-[1000px] bg-gray-200 flex items-center justify-center">
        <p className="text-gray-400 font-medium">Cuộn lên để thấy Navbar trở lại trong suốt...</p>
      </section>      <section className="h-[1000px] bg-gray-200 flex items-center justify-center">
        <p className="text-gray-400 font-medium">Cuộn lên để thấy Navbar trở lại trong suốt...</p>
      </section>      <section className="h-[1000px] bg-gray-200 flex items-center justify-center">
        <p className="text-gray-400 font-medium">Cuộn lên để thấy Navbar trở lại trong suốt...</p>
      </section>      <section className="h-[1000px] bg-gray-200 flex items-center justify-center">
        <p className="text-gray-400 font-medium">Cuộn lên để thấy Navbar trở lại trong suốt...</p>
      </section>      <section className="h-[1000px] bg-gray-200 flex items-center justify-center">
        <p className="text-gray-400 font-medium">Cuộn lên để thấy Navbar trở lại trong suốt...</p>
      </section>      <section className="h-[1000px] bg-gray-200 flex items-center justify-center">
        <p className="text-gray-400 font-medium">Cuộn lên để thấy Navbar trở lại trong suốt...</p>
      </section>      <section className="h-[1000px] bg-gray-200 flex items-center justify-center">
        <p className="text-gray-400 font-medium">Cuộn lên để thấy Navbar trở lại trong suốt...</p>
      </section>      <section className="h-[1000px] bg-gray-200 flex items-center justify-center">
        <p className="text-gray-400 font-medium">Cuộn lên để thấy Navbar trở lại trong suốt...</p>
      </section>      <section className="h-[1000px] bg-gray-200 flex items-center justify-center">
        <p className="text-gray-400 font-medium">Cuộn lên để thấy Navbar trở lại trong suốt...</p>
      </section>      <section className="h-[1000px] bg-gray-200 flex items-center justify-center">
        <p className="text-gray-400 font-medium">Cuộn lên để thấy Navbar trở lại trong suốt...</p>
      </section>      <section className="h-[1000px] bg-gray-200 flex items-center justify-center">
        <p className="text-gray-400 font-medium">Cuộn lên để thấy Navbar trở lại trong suốt...</p>
      </section>      <section className="h-[1000px] bg-gray-200 flex items-center justify-center">
        <p className="text-gray-400 font-medium">Cuộn lên để thấy Navbar trở lại trong suốt...</p>
      </section>      <section className="h-[1000px] bg-gray-200 flex items-center justify-center">
        <p className="text-gray-400 font-medium">Cuộn lên để thấy Navbar trở lại trong suốt...</p>
      </section>      <section className="h-[1000px] bg-gray-200 flex items-center justify-center">
        <p className="text-gray-400 font-medium">Cuộn lên để thấy Navbar trở lại trong suốt...</p>
      </section>      <section className="h-[1000px] bg-gray-200 flex items-center justify-center">
        <p className="text-gray-400 font-medium">Cuộn lên để thấy Navbar trở lại trong suốt...</p>
      </section>      <section className="h-[1000px] bg-gray-200 flex items-center justify-center">
        <p className="text-gray-400 font-medium">Cuộn lên để thấy Navbar trở lại trong suốt...</p>
      </section>
    </div>
  );
};

export default App;