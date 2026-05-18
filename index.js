const [, , method, endpoint, ...args] = process.argv;

const BASE_URL = 'https://fakestoreapi.com';

// ======================================
// Helper Functions
// ======================================

// Get product ID from endpoint
const getProductId = (path) => {
    const parts = path.split('/');
    return Number(parts[1]);
};

// ======================================
// Main Function
// ======================================

const main = async () => {

    try {

        // ======================================
        // Basic Validation
        // ======================================

        if (!method || !endpoint) {

            console.log('\nMissing command parameters.\n');

            console.log('Examples:\n');

            console.log('npm run start GET products');
            console.log('npm run start GET products/5');
            console.log('npm run start POST products "LED Headlight" 15000 electronics');
            console.log('npm run start DELETE products/3\n');

            return;
        }

        // ======================================
        // GET
        // ======================================

        switch (method.toUpperCase()) {

            case 'GET': {

                // GET ALL PRODUCTS
                if (endpoint === 'products') {

                    const response = await fetch(
                        `${BASE_URL}/products`
                    );

                    const products = await response.json();

                    console.log('\nAll Products:\n');

                    console.table(products);

                    return;
                }

                // GET PRODUCT BY ID
                if (endpoint.startsWith('products/')) {

                    const productId = getProductId(endpoint);

                    const response = await fetch(
                        `${BASE_URL}/products/${productId}`
                    );

                    const product = await response.json();

                    console.log('\nProduct Found:\n');

                    console.log(product);

                    return;
                }

                break;
            }

            // ======================================
            // POST
            // ======================================

            case 'POST': {

                if (endpoint !== 'products') {

                    console.log('\nInvalid endpoint.\n');

                    return;
                }

                // Destructuring
                const [title, price, category] = args;

                if (!title || !price || !category) {

                    console.log('\nMissing product data.\n');

                    console.log(
                        'Example:\n'
                    );

                    console.log(
                        'npm run start POST products "Turbo Charger" 350000 automotive\n'
                    );

                    return;
                }

                // New product object
                const newProduct = {
                    title,
                    price: Number(price),
                    category
                };

                // POST request
                const response = await fetch(
                    `${BASE_URL}/products`,
                    {
                        method: 'POST',
                        headers: {
                            'Content-Type': 'application/json'
                        },

                        // Spread operator
                        body: JSON.stringify({
                            ...newProduct
                        })
                    }
                );

                const createdProduct = await response.json();

                console.log('\nProduct Created:\n');

                console.log(createdProduct);

                return;
            }

            // ======================================
            // DELETE
            // ======================================

            case 'DELETE': {

                if (!endpoint.startsWith('products/')) {

                    console.log('\nInvalid endpoint.\n');

                    return;
                }

                const productId = getProductId(endpoint);

                const response = await fetch(
                    `${BASE_URL}/products/${productId}`,
                    {
                        method: 'DELETE'
                    }
                );

                const deletedProduct = await response.json();

                console.log('\nProduct Deleted:\n');

                console.log(deletedProduct);

                return;
            }

            // ======================================
            // DEFAULT
            // ======================================

            default:

                console.log('\nUnsupported HTTP method.\n');
        }

    } catch (error) {

        console.error('\nApplication Error:\n');

        console.error(error.message);

    }

};

// ======================================
// Run Application
// ======================================

main();