import './App.css'
import Card from './componet/card';



function App() {
const products = [
  { name: "iPhone 15 Pro", brand: "Apple", category: "Smartphone", price: "$999", image: "https://images-cdn.ubuy.qa/659128abf0df90466e35ee90-straight-talk-apple-iphone-15-pro-max.jpg" },
  { name: "Galaxy S24", brand: "Samsung", category: "Smartphone", price: "$899", image: "https://mini-io-api.texnomart.uz/catalog/product/3568/356805/195759/4057900e-ef1d-4372-97fc-730a0368c951.webp" },
  { name: "MacBook Air M3", brand: "Apple", category: "Laptop", price: "$1299", image: "https://www.apple.com/newsroom/images/product/mac/standard/Apple_new-macbookair-wallpaper-screen_11102020_big.jpg.large.jpg" },
  { name: "Dell XPS 15", brand: "Dell", category: "Laptop", price: "$1499", image: "https://images-cdn.ubuy.co.in/633ff21b5d48c108465c3e35-dell-xps-15-9520-latest-model-intel.jpg" },
  { name: "iPad Pro", brand: "Apple", category: "Tablet", price: "$1099", image: "https://i5.walmartimages.com/seo/2021-Apple-11-inch-iPad-Pro-Wi-Fi-128GB-Space-Gray-3rd-Generation_31d1b67b-be21-4492-b6c3-4533a7997005.9cc9dc004bf1c91226b2d54ff1a4b042.jpeg" },
  { name: "Galaxy Tab S9", brand: "Samsung", category: "Tablet", price: "$799", image: "https://www.finucaneselectrical.com/cdn/shop/files/Samsung_S9_PLSUS_Graphite_IMG_1_157k-tw.jpg?v=1708091373-" },
  { name: "Sony WH-1000XM5", brand: "Sony", category: "Headphones", price: "$349", image: "https://www.moon-audio.com/cdn/shop/files/sony-wh-1000xm5-main-02__79373.1669671666.1280.1280.jpg?v=1719253283 " },
  { name: "AirPods Pro 2", brand: "Apple", category: "Earbuds", price: "$249", image: "https://www.apple.com/v/airpods-pro/n/images/meta/og__eui2mpgzwyaa_overview.png" },
  { name: "Canon EOS R7", brand: "Canon", category: "Camera", price: "$1799", image: "https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcR2S2CiPxCqTainpmhp2XV9JpvvgACDNnT11w&s" },
  { name: "Nikon Z6 II", brand: "Nikon", category: "Camera", price: "$1999", image: "https://www.nikon.com/company/news/2020/img/pic_201014_02_01.jpg" },
  { name: "Apple Watch Ultra", brand: "Apple", category: "Smartwatch", price: "$799", image: "https://store.storeimages.cdn-apple.com/1/as-images.apple.com/is/MYPD3ref_VW_34FR+watch-case-49-titanium-black-ultra3_VW_34FR+watch-face-49-ocean-ultra3_VW_34FR_GEO_US?wid=752&hei=720&bgc=fafafa&trim=1&fmt=p-jpg&qlt=80&.v=VEREVGFsQzRDQXZXemdUckh4dmo3M2pDV2hhem5qNnpDenFtKzI1OXdzWjRaeVR4RW9XWXhWVHRHeXZEa3AwcDZpTzZlS09Bd0x4ZHpLanhpRFM3bEpiVmVXUVJPYnV1S0FZc3FMLzd3SDRjOUJ3L2xvMzd3UE9qbmZuSVYvRTJNSW0vMmlDUGt4Mi90SVZIcUVEM3draVFLdTFzYmxUaFFDNm1xa01lM2lVOFBQS2x2VWhqZG9GTVZlWWZiMG9CMEFOOTk2REk1TmtlVWE1WWZZSVQzZHlQais3RytGWWJ0Nm83bWZDUVNRRQ" },
  { name: "Galaxy Watch 6", brand: "Samsung", category: "Smartwatch", price: "$399", image: "https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcR5vqJZ5LOh6JdgSn3sb1f6IDZ-E7N8nJGh4w&s" },
  { name: "GoPro Hero 12", brand: "GoPro", category: "Action Camera", price: "$499", image: "https://media.wired.com/photos/653acaab8ccf6086f40686d4/1:1/w_1352,h_1352,c_limit/GoPro-Hero-12-Featured-Gear.jpg" },
  { name: "Logitech MX Master 3S", brand: "Logitech", category: "Mouse", price: "$119", image: "https://resource.logitech.com/c_fill,q_auto,f_auto,dpr_1.0/d_transparent.gif/content/dam/logitech/en/products/mice/mx-master-3s/migration-assets-for-delorean-2025/gallery/mx-master-3s-top-view-pale-grey.png" },
  { name: "Razer Huntsman", brand: "Razer", category: "Keyboard", price: "$179", image: "https://assets2.razerzone.com/images/pnx.assets/46dd328448c8f7ecadf9bb8c249b7f95/razer-huntsman-v3-pro-500x500.webp" },
  { name: "LG UltraFine 4K", brand: "LG", category: "Monitor", price: "$699", image: "https://www.lg.com/content/dam/channel/wcms/ph/images/monitors/27us500-w(gallery)/ultrafine-27us500-gallery-01-2010.jpg/jcr:content/renditions/thum-1600x1062.jpeg" },
  { name: "ASUS ROG Strix", brand: "ASUS", category: "Laptop", price: "$1999", image: "https://nout.uz/wp-content/uploads/2025/07/68E55D05-BB23-4998-B3D4-7A389DFE58DA.png" },
  { name: "Beats Studio Pro", brand: "Beats", category: "Headphones", price: "$349", image: "https://store.storeimages.cdn-apple.com/1/as-images.apple.com/is/MQTQ3?wid=2754&hei=4115&fmt=jpeg&qlt=90&.v=1741643688229" },
  { name: "DJI Mini 4 Pro", brand: "DJI", category: "Drone", price: "$999", image: "https://media.foto-erhardt.de/images/product_images/original_images/372/dji-mini-4-pro-smart-controller-dji-goggles-3-rc-motion-3-171377782037220304.jpg" },
  { name: "HP Envy 13", brand: "HP", category: "Laptop", price: "$1099", image: "https://ssl-product-images.www8-hp.com/digmedialib/prodimg/lowres/c07968696.png?imdensity=1&impolicy=Png_Res" },
  { name: "Microsoft Surface Pro 9", brand: "Microsoft", category: "Tablet", price: "$1299", image: "https://i.pcmag.com/imagery/reviews/04oXeqT4MuFbMo7fc7QSrAx-2.fit_lim.size_1200x630.v1680110421.jpg" },
  { name: "OnePlus 12", brand: "OnePlus", category: "Smartphone", price: "$799", image: "https://m.media-amazon.com/images/I/71LU67YFerL._AC_SL1500_.jpg" },
  { name: "Acer Predator", brand: "Acer", category: "Laptop", price: "$1599", image: "https://m.media-amazon.com/images/I/71sS7G5ZpQL._AC_SL1500_.jpg" },
  { name: "Lenovo ThinkPad X1", brand: "Lenovo", category: "Laptop", price: "$1499", image: "https://neostar.uz/upload/iblock/909/p516o94tnrroh5ldmovpimtuqa70cj6l.jpg" },
  { name: "Amazon Echo", brand: "Amazon", category: "Smart Speaker", price: "$99", image: "https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcRxwzFqVaEj9cyByM6PMwPFEda4r1hcF_TTJQ&s" },
];
 

  return (
    <>
      <Card products={products} />
    <div className="app">
      <h1>Electronic Store</h1>
      <div className="card-container">
        {products.map((item, index) => (
          <div className="card" key={index}>
            <img src={item.image} alt={item.name} />
            <h3>{item.name}</h3>
            <p>{item.brand}</p>
            <p className="category">{item.category}</p>
            <p className="price">{item.price}</p>
            <button>Buy Now</button>
          </div>
        ))}
      </div>
    </div>
    </>
  )
}

export default App;