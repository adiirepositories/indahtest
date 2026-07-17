import React from 'react';

/**
 * IndahMall - Payment & Shipping Methods Section
 * 
 * A high-fidelity Next.js + Tailwind CSS component based on the provided reference.
 * Features a clean layout for payment methods (banks, e-wallets) and shipping services,
 * styled to fit the "Warm Petcare Modern" design system.
 */

const PaymentShippingSection = () => {
  const paymentMethods = [
    { name: "BCA", logo: "https://upload.wikimedia.org/wikipedia/commons/5/5c/Bank_Central_Asia.svg" },
    { name: "BNI", logo: "https://pix.toco.id/resize/fit:contain,f:webp,q:85/static/icon/payment_hd/bni.webp?s=94e6ff780fe79ca24b7509260445498938f869be173d847080edf5ce268bbaf3" },
    { name: "BRI", logo: "https://pix.toco.id/resize/fit:contain,f:webp,q:85/static/icon/payment_hd/bri.webp?s=93795fcfcdc21bd88cfa307453e1e7924d48c6743fd08d6a2c57429ff003000c" },
    { name: "BSI", logo: "https://pix.toco.id/resize/fit:contain,f:webp,q:85/static/icon/payment_hd/bsi.webp?s=51efc4a8ed38338f1ff970cbaa71775cbd201cc88a30a3b35b5322e246124f33" },
      { name: "Jenius", logo: "https://pix.toco.id/resize/fit:contain,f:webp,q:85/static/icon/payment_hd/jenius.webp?s=e4abd3c8259f0267439ac564ea5b9c01aab1d22dbf17b9dc4b3ad2791ff34d94" },
    { name: "Mandiri", logo: "https://upload.wikimedia.org/wikipedia/commons/a/ad/Bank_Mandiri_logo_2016.svg" },
     { name: "DANA", logo: "https://pix.toco.id/resize/fit:contain,f:webp,q:85/static/icon/payment_hd/dana.webp?s=a99dbc26ed817373a344ff58d726ba33a5c8f6e765ba3f8f7922a1bbf4953f72" },
    { name: "LinkAja", logo: "https://upload.wikimedia.org/wikipedia/commons/8/85/LinkAja.svg" },
    { name: "OVO", logo: "https://pix.toco.id/resize/fit:contain,f:webp,q:85/static/icon/payment_hd/ovo.webp?s=27f38e6e55df9071293c0477a423f1680f749cb64608a9c91d978e8472f508bb" },
    { name: "ShopeePay", logo: "https://pix.toco.id/resize/fit:contain,f:webp,q:85/static/icon/payment_hd/shopeepay.webp?s=6a4631a6e2534226092fe4e9f4c730166f5ff6780fe791bafc1c5d90f41f13cc" },
    { name: "QRIS", logo: "https://upload.wikimedia.org/wikipedia/commons/a/a2/Logo_QRIS.svg" }
  ];

  const shippingMethods = [
    { name: "Anteraja", logo: "https://pix.toco.id/resize/fit:contain,f:webp,q:85/static/icon/logistic_hd/anteraja.webp?s=d1ad8dcbe241e0c4bf65d2c75d32f65dda15593757037be22684ebc14d4c0b53" },
    { name: "GoSend", logo: "https://pix.toco.id/resize/fit:contain,f:webp,q:85/static/icon/logistic_hd/gosend.webp?s=76d9e498a6eef9f3197a0b2bf0f067460b3c26494b7857febf76ec8cc850cab5" },
    { name: "JNE", logo: "https://pix.toco.id/resize/fit:contain,f:webp,q:85/static/icon/logistic_hd/jne.webp?s=7f5ed0e65dd0a21590e4feee341726a2e93f1e51757f5ec109aad178efe89108" },
    { name: "Indah Cargo", logo: "https://download.bloguna.com/uploads/236184/Indah-Cargo.svg" },
    { name: "SiCepat", logo: "https://pix.toco.id/resize/fit:contain,f:webp,q:85/static/icon/logistic_hd/sicepat.webp?s=f6af733c4157b42490fdaadc3159a4263e37adf0dbf8b97735faf2781718a050" },
    { name: "Pos Indonesia", logo: "https://pix.toco.id/resize/fit:contain,f:webp,q:85/static/icon/logistic_hd/posaja.webp?s=9a77b0bab5fd3721f029220310af2f553e791019fe3b31ff22f16625bb5f62e6" },
    { name: "J&T Express", logo: "https://pix.toco.id/resize/fit:contain,f:webp,q:85/static/icon/logistic_hd/jnt.webp?s=36d4016e223ad4edad308844d434046f22bccf5072eecedbc0eebb6e5fdfba14" },
    { name: "Lion Parcel", logo: "https://pix.toco.id/resize/fit:contain,f:webp,q:85/static/icon/logistic_hd/lionparcel.png?s=ab5eb3db76a74ce6a00c36b6c2cb6986fb0dbd8231b9db66dc02d3f6ec4a1c67" }
  ];

  return (
    <section className="bg-white font-['Be_Vietnam_Pro',sans-serif] text-[#4a3a35] py-12 border-t border-[#f0ebe7]">
      <div className="max-w-7xl mx-auto px-6">
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-16">
          
          {/* Payment Methods */}
          <div>
            <h3 className="text-sm font-bold text-[#8d7a74] mb-8 uppercase tracking-widest">Metode Pembayaran</h3>
            <div className="flex flex-wrap gap-x-8 gap-y-6 items-center">
              {paymentMethods.map((method, idx) => (
                <div key={idx} className="h-6 w-auto flex items-center justify-center grayscale hover:grayscale-0 transition-all cursor-pointer opacity-70 hover:opacity-100" title={method.name}>
                  <img 
                    src={method.logo} 
                    alt={method.name} 
                    className="max-h-full max-w-[80px] object-contain"
                  />
                </div>
              ))}
            </div>
          </div>

          {/* Shipping Methods */}
          <div>
            <h3 className="text-sm font-bold text-[#8d7a74] mb-8 uppercase tracking-widest">Jasa Pengiriman</h3>
            <div className="flex flex-wrap gap-x-8 gap-y-6 items-center">
              {shippingMethods.map((method, idx) => (
                <div key={idx} className="h-8 w-auto flex items-center justify-center grayscale hover:grayscale-0 transition-all cursor-pointer opacity-70 hover:opacity-100" title={method.name}>
                  <img 
                    src={method.logo} 
                    alt={method.name} 
                    className="max-h-full max-w-[100px] object-contain"
                  />
                </div>
              ))}
            </div>
          </div>

        </div>
      </div>
    </section>
  );
};

export default PaymentShippingSection;
