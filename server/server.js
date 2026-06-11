import http from 'http';

const PORT = process.env.PORT || 5000;

const products = [
    {
        id: 1,
        name: "Wool Cashmere Sweater",
        price: 89.00,
        category: "Clothing",
        image: "https://unsplash.com/photos/39xFOyKjrhU/download?force=true&w=640"
    },
    {
        id: 2,
        name: "Leather Everyday Backpack",
        price: 129.00,
        category: "Accessories",
        image: "https://unsplash.com/photos/9JHClkc2X8Q/download?force=true&w=640"
    },
    {
        id: 3,
        name: "Digital Fan",
        price: 45.00,
        category: "Home",
        image: "https://unsplash.com/photos/zCLJFos5GWs/download?force=true&w=640"
    },
    {
        id: 4,
        name: "Minimalist Wall Clock",
        price: 59.00,
        category: "Home",
        image: "https://unsplash.com/photos/Ki8zTDuIOqg/download?force=true&w=640"
    },
    {
        id: 5,
        name: "Organic Cotton Tee",
        price: 29.00,
        category: "Clothing",
        image: "https://unsplash.com/photos/JpsMdVr41yE/download?force=true&w=640"
    },
    {
        id: 6,
        name: "Stainless Steel Water Bottle",
        price: 24.00,
        category: "Accessories",
        image: "https://unsplash.com/photos/VGR9VKIrSPE/download?force=true&w=640"
    },
    {
        id: 7,
        name: "Handmade Ceramic Mug",
        price: 19.00,
        category: "Home",
        image: "https://unsplash.com/photos/Wj1BRmYmGaQ/download?force=true&w=640"
    },
    {
        id: 8,
        name: "Linen Blend Blazer",
        price: 149.00,
        category: "Clothing",
        image: "https://unsplash.com/photos/xFFQ5B0Bojg/download?force=true&w=640"
    }
];

const server = http.createServer((req, res) => {
    // Enable CORS
    res.setHeader('Access-Control-Allow-Origin', '*');
    res.setHeader('Access-Control-Allow-Methods', 'GET, POST, OPTIONS');
    res.setHeader('Access-Control-Allow-Headers', 'Content-Type');

    // Handle preflight OPTIONS request
    if (req.method === 'OPTIONS') {
        res.writeHead(204);
        res.end();
        return;
    }

    console.log(`[${new Date().toISOString()}] ${req.method} ${req.url}`);

    // GET /api/products
    if (req.url === '/api/products' && req.method === 'GET') {
        res.writeHead(200, { 'Content-Type': 'application/json' });
        res.end(JSON.stringify(products));
        return;
    }

    // GET /api/products/:id
    const productMatch = req.url.match(/^\/api\/products\/(\d+)$/);
    if (productMatch && req.method === 'GET') {
        const id = parseInt(productMatch[1]);
        const product = products.find(p => p.id === id);
        if (product) {
            res.writeHead(200, { 'Content-Type': 'application/json' });
            res.end(JSON.stringify(product));
        } else {
            res.writeHead(404, { 'Content-Type': 'application/json' });
            res.end(JSON.stringify({ message: "Product not found" }));
        }
        return;
    }

    // POST /api/orders
    if (req.url === '/api/orders' && req.method === 'POST') {
        let body = '';
        req.on('data', chunk => {
            body += chunk.toString();
        });
        req.on('end', () => {
            try {
                const orderData = JSON.parse(body);
                const { name, address, card, cart, totalPrice } = orderData;

                if (!name || !address || !card || !cart || cart.length === 0) {
                    res.writeHead(400, { 'Content-Type': 'application/json' });
                    res.end(JSON.stringify({ error: "Invalid order details" }));
                    return;
                }

                console.log(`[Order Placed] Customer: ${name}, Total: $${totalPrice.toFixed(2)}, Items Count: ${cart.length}`);

                const orderId = `ORD-${Math.floor(100000 + Math.random() * 900000)}`;
                res.writeHead(201, { 'Content-Type': 'application/json' });
                res.end(JSON.stringify({
                    success: true,
                    message: "Order placed successfully!",
                    orderId,
                    order: { name, address, totalPrice, items: cart }
                }));
            } catch (error) {
                res.writeHead(400, { 'Content-Type': 'application/json' });
                res.end(JSON.stringify({ error: "Invalid JSON format" }));
            }
        });
        return;
    }

    // Not Found
    res.writeHead(404, { 'Content-Type': 'application/json' });
    res.end(JSON.stringify({ message: "Route not found" }));
});

server.listen(PORT, () => {
    console.log(`Simulated backend server is running on http://localhost:${PORT}`);
});
