document.addEventListener('DOMContentLoaded', () => {
    const productContainer = document.getElementById('product-container');
    const chartContext = document.getElementById('priceChart').getContext('2d');

    // ฟังก์ชันสำหรับเรียกข้อมูลจาก API และแสดงผล
    async function fetchProducts() {
        try {
            const response = await fetch('https://fakestoreapi.com/products');
            const products = await response.json();
            
            displayProducts(products);
            createPriceChart(products);

        } catch (error) {
            console.error('Error fetching products:', error);
            productContainer.innerHTML = '<p>ไม่สามารถดึงข้อมูลได้ โปรดลองอีกครั้ง</p>';
        }
    }

    // ฟังก์ชันสำหรับแสดงรายการสินค้า
    function displayProducts(products) {
        products.forEach(product => {
            const productCard = document.createElement('div');
            productCard.className = 'product-card';
            productCard.innerHTML = `
                <img src="${product.image}" alt="${product.title}">
                <h3>${product.title}</h3>
                <p>หมวดหมู่: ${product.category}</p>
                <p class="price">ราคา: $${product.price.toFixed(2)}</p>
            `;
            productContainer.appendChild(productCard);
        });
    }

    // ฟังก์ชันสำหรับสร้างกราฟด้วย Chart.js
    function createPriceChart(products) {
        // จัดกลุ่มราคาสินค้าตามหมวดหมู่
        const categoryPrices = products.reduce((acc, product) => {
            if (!acc[product.category]) {
                acc[product.category] = [];
            }
            acc[product.category].push(product.price);
            return acc;
        }, {});

        // คำนวณราคาเฉลี่ยของแต่ละหมวดหมู่
        const categories = Object.keys(categoryPrices);
        const avgPrices = categories.map(category => {
            const sum = categoryPrices[category].reduce((a, b) => a + b, 0);
            return (sum / categoryPrices[category].length).toFixed(2);
        });

        // สร้างกราฟแท่ง
        new Chart(chartContext, {
            type: 'bar',
            data: {
                labels: categories,
                datasets: [{
                    label: 'ราคาเฉลี่ยต่อหมวดหมู่ (USD)',
                    data: avgPrices,
                    backgroundColor: [
                        'rgba(255, 99, 132, 0.6)',
                        'rgba(54, 162, 235, 0.6)',
                        'rgba(255, 206, 86, 0.6)',
                        'rgba(75, 192, 192, 0.6)'
                    ],
                    borderColor: [
                        'rgba(255, 99, 132, 1)',
                        'rgba(54, 162, 235, 1)',
                        'rgba(255, 206, 86, 1)',
                        'rgba(75, 192, 192, 1)'
                    ],
                    borderWidth: 1
                }]
            },
            options: {
                scales: {
                    y: {
                        beginAtZero: true,
                        title: {
                            display: true,
                            text: 'ราคาเฉลี่ย (USD)'
                        }
                    },
                    x: {
                        title: {
                            display: true,
                            text: 'หมวดหมู่สินค้า'
                        }
                    }
                }
            }
        });
    }

    // เรียกฟังก์ชันหลักเมื่อหน้าเว็บโหลดเสร็จ
    fetchProducts();
});