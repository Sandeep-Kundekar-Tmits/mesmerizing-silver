// Base fetch function
async function fetchApi({ url, method = 'GET', data = null, headers = {} }) {
  try {
    const config = {
      method,
      headers: {
        'Content-Type': 'application/json',
        ...headers
      },
    };

    if (data && (method === 'POST' || method === 'PUT' || method === 'PATCH')) {
      config.body = JSON.stringify(data);
    }

    const res = await fetch(url, config);

    if (!res.ok) {
      // throw new Error(`HTTP error! status: ${res.status}`);
      console.log(`HTTP error! status: ${res.status}`)
    }

    return res.status === 204 ? null : await res.json();
  } catch (error) {
    console.error(`Fetch error for ${method} ${url}:`, error);
    // throw error;
  }
}

// GET method
export async function get(url, headers = {}) {
  return fetchApi({ url, method: 'GET', headers });
}

// POST method
export async function post(url, data, headers = {}) {
  return fetchApi({ url, method: 'POST', data, headers });
}

// PUT method
export async function put(url, data, headers = {}) {
  return fetchApi({ url, method: 'PUT', data, headers });
}

// DELETE method
export async function del(url, headers = {}) {
  return fetchApi({ url, method: 'DELETE', headers});
}

// PATCH method
export async function patch(url, data, headers = {}) {
  return fetchApi({ url, method: 'PATCH', data, headers });
}

// Example usage:
/*
// GET
const products = await get('http://api.example.com/products');

// POST
const newProduct = await post('http://api.example.com/products', { 
  name: 'New Product', 
  price: 99.99 
});

// PUT
const updatedProduct = await put('http://api.example.com/products/123', { 
  name: 'Updated Product' 
});

// DELETE
await del('http://api.example.com/products/123');

// PATCH
const partialUpdate = await patch('http://api.example.com/products/123', {
  price: 89.99
});
*/