// public/workers/cartWorker.js
self.onmessage = function(e) {
  const { type, payload } = e.data;
  
  switch(type) {
    case 'CALCULATE_CART_SUMMARY':
      const { items, shipping } = payload;
      const subtotal = items.reduce((sum, item) => sum + (item.price * item.quantity), 0);
      const total = subtotal + (shipping || 0);
      postMessage({
        type: 'SUMMARY_RESULT',
        payload: { subtotal, total, items }
      });
      break;
      
    case 'UPDATE_CART_ITEMS':
      const { cartItems, updates } = payload;
      const updatedItems = cartItems.map(item => {
        const update = updates.find(u => u.id === item.id);
        return update ? { ...item, ...update } : item;
      });
      postMessage({
        type: 'UPDATED_ITEMS',
        payload: updatedItems
      });
      break;
      
    case 'FILTER_DELETED_ITEM':
      const { allItems, deletedId } = payload;
      const filteredItems = allItems.filter(item => item.id !== deletedId);
      postMessage({
        type: 'FILTERED_ITEMS',
        payload: filteredItems
      });
      break;
  }
};