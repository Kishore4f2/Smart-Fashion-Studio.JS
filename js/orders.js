// Orders Logic
// Protocol Fix: Global Scope

// Status Flow
const STATUS_FLOW = ['Placed', 'Shipped', 'Out for Delivery', 'Delivered'];
const SIMULATION_DELAY_MS = 15000; // 15 seconds per stage for demo

const updateOrderStatus = (order) => {
    // Check time passed
    const now = Date.now();
    const orderTime = new Date(order.date).getTime();
    const diff = now - orderTime;

    // Calculate expected stage
    let stageIndex = Math.floor(diff / SIMULATION_DELAY_MS);
    if (stageIndex >= STATUS_FLOW.length) stageIndex = STATUS_FLOW.length - 1;

    const newStatus = STATUS_FLOW[stageIndex];
    if (order.status !== newStatus) {
        order.status = newStatus;
        // Update history if not present
        if (!order.statusHistory.some(h => h.status === newStatus)) {
            order.statusHistory.push({
                status: newStatus,
                time: new Date().toISOString(),
                completed: true
            });
        }
        return true; // value changed
    }
    return false;
};

window.renderOrders = () => {
    let orders = window.storage.get('orders') || [];
    const container = document.querySelector('#orders-container');

    if (orders.length === 0) {
        container.innerHTML = '<div class="text-center p-5">You have no orders yet.</div>';
        return;
    }

    // Process Simulation Updates
    let hasUpdates = false;
    orders = orders.map(o => {
        if (updateOrderStatus(o)) hasUpdates = true;
        return o;
    });

    if (hasUpdates) {
        window.storage.set('orders', orders);
    }

    // Render
    container.innerHTML = orders.map(order => `
        <div class="order-card p-4 mb-4 bg-white border rounded">
            <div class="d-flex justify-content-between mb-3 border-bottom pb-2">
                 <div>
                    <span class="fw-bold">Order #${order.id}</span>
                    <span class="text-muted ms-2" style="font-size:12px;">${new Date(order.date).toLocaleString()}</span>
                 </div>
                 <div class="fw-bold text-success">${order.status}</div>
            </div>
            
            <div class="mb-3">
                ${order.items.map(item => `
                    <div class="d-flex align-items-center gap-3 mb-2">
                        <img src="${item.image}" style="width:50px; height:50px; object-fit:cover; border-radius:4px;">
                        <div>
                             <div style="font-size:14px; font-weight:600;">${item.name}</div>
                             <div style="font-size:12px;">Qty: ${item.quantity} | Size: ${item.selectedSize}</div>
                        </div>
                    </div>
                `).join('')}
            </div>
            
            <!-- Progress Bar -->
            <div class="order-progress mt-4">
                <div class="d-flex justify-content-between position-relative">
                     <!-- Line -->
                     <div style="position:absolute; top:12px; left:0; width:100%; height:2px; background:#e0e0e0; z-index:0;"></div>
                     
                     ${STATUS_FLOW.map((status, index) => {
        const currentStage = STATUS_FLOW.indexOf(order.status);
        const isCompleted = index <= currentStage;
        return `
                            <div class="text-center position-relative" style="z-index:1; flex:1;">
                                <div style="width:24px; height:24px; background:${isCompleted ? 'var(--secondary)' : '#e0e0e0'}; border-radius:50%; margin:0 auto 8px; color:white; font-size:12px; display:flex; align-items:center; justify-content:center;">
                                    ${isCompleted ? '✓' : index + 1}
                                </div>
                                <div style="font-size:11px; font-weight:${isCompleted ? '700' : '400'}; color:${isCompleted ? 'var(--text-main)' : 'var(--text-muted)'};">${status}</div>
                            </div>
                         `;
    }).join('')}
                </div>
            </div>
            
            <div class="text-end mt-3 pt-2 border-top">
                <strong>Total Paid: ${window.formatPrice(order.total)}</strong>
            </div>
        </div>
    `).join('');
};

document.addEventListener('DOMContentLoaded', () => {
    window.renderOrders();
    // Auto refresh every 5s to show progress
    setInterval(window.renderOrders, 5000);
});
