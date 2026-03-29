// script.js

document.addEventListener('DOMContentLoaded', () => {
    const root = document.getElementById('root');

    // Dummy data for demonstration
    const financialData = {
        totalRevenue: 1250000,
        totalExpenses: 800000,
        netProfit: 450000,
        marketCap: 1234567890,
        stockPrice: 150.75,
        peRatio: 25.3,
    };

    const renderDashboard = () => {
        root.innerHTML = `
            <h1>Financial Analytics Dashboard</h1>

            <div class="dashboard-section">
                <h2>Overall Performance</h2>
                <div class="data-display">
                    <div class="data-item">
                        <span>Total Revenue</span>
                        <strong>$${financialData.totalRevenue.toLocaleString()}</strong>
                    </div>
                    <div class="data-item">
                        <span>Total Expenses</span>
                        <strong>$${financialData.totalExpenses.toLocaleString()}</strong>
                    </div>
                    <div class="data-item">
                        <span>Net Profit</span>
                        <strong>$${financialData.netProfit.toLocaleString()}</strong>
                    </div>
                </div>
            </div>

            <div class="dashboard-section">
                <h2>Market Overview</h2>
                <div class="data-display">
                    <div class="data-item">
                        <span>Market Cap</span>
                        <strong>$${financialData.marketCap.toLocaleString()}</strong>
                    </div>
                    <div class="data-item">
                        <span>Stock Price</span>
                        <strong>$${financialData.stockPrice.toFixed(2)}</strong>
                    </div>
                    <div class="data-item">
                        <span>P/E Ratio</span>
                        <strong>${financialData.peRatio.toFixed(2)}</strong>
                    </div>
                </div>
            </div>

            <!-- Add more sections and interactive elements here -->

        `;
    };

    renderDashboard();
});
