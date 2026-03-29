// script.js

document.addEventListener('DOMContentLoaded', () => {
    const root = document.getElementById('root');

    // Function to simulate fetching financial data from an API
    const fetchFinancialData = async () => {
        // In a real application, you would make an actual API call here.
        // For demonstration, we'll return a promise that resolves with dummy data.
        return new Promise(resolve => {
            setTimeout(() => {
                resolve({
                    companyName: "Global Investments Inc.",
                    totalRevenue: (Math.random() * 10000000 + 5000000).toFixed(2),
                    totalExpenses: (Math.random() * 5000000 + 3000000).toFixed(2),
                    netProfit: (Math.random() * 3000000 + 1000000).toFixed(2),
                    profitMargin: (Math.random() * 20 + 10).toFixed(2),
                    marketCap: (Math.random() * 5000000000 + 1000000000).toFixed(2),
                    stockPrice: (Math.random() * 200 + 50).toFixed(2),
                    peRatio: (Math.random() * 30 + 15).toFixed(2),
                    dividendYield: (Math.random() * 5).toFixed(2),
                    eps: (Math.random() * 10 + 2).toFixed(2),
                    roe: (Math.random() * 25 + 10).toFixed(2), // Return on Equity
                    debtToEquity: (Math.random() * 2).toFixed(2), // Debt to Equity Ratio
                });
            }, 1000); // Simulate network delay
        });
    };

    const formatCurrency = (value) => {
        return `$${parseFloat(value).toLocaleString(undefined, { minimumFractionDigits: 2, maximumFractionDigits: 2 })}`;
    };

    const formatPercentage = (value) => {
        return `${parseFloat(value).toFixed(2)}%`;
    };

    const renderDashboard = async () => {
        root.innerHTML = '<div class="dashboard-section"><h1>Loading Financial Data...</h1></div>';
        const data = await fetchFinancialData();

        root.innerHTML = `
            <div class="dashboard-section">
                <h1>${data.companyName} - Financial Overview</h1>
                <button id="refreshData" style="display: block; margin: 0 auto 20px auto; padding: 10px 20px; background-color: #007bff; color: white; border: none; border-radius: 5px; cursor: pointer;">Refresh Data</button>

                <h2>Key Performance Indicators</h2>
                <div class="data-grid">
                    <div class="data-item">
                        <span class="label">Total Revenue</span>
                        <strong class="value">${formatCurrency(data.totalRevenue)}</strong>
                    </div>
                    <div class="data-item">
                        <span class="label">Total Expenses</span>
                        <strong class="value">${formatCurrency(data.totalExpenses)}</strong>
                    </div>
                    <div class="data-item ${data.netProfit > 0 ? 'positive' : 'negative'}">
                        <span class="label">Net Profit</span>
                        <strong class="value">${formatCurrency(data.netProfit)}</strong>
                    </div>
                    <div class="data-item ${data.profitMargin > 0 ? 'positive' : 'negative'}">
                        <span class="label">Profit Margin</span>
                        <strong class="value">${formatPercentage(data.profitMargin)}</strong>
                    </div>
                </div>
            </div>

            <div class="dashboard-section">
                <h2>Market Data</h2>
                <div class="data-grid">
                    <div class="data-item">
                        <span class="label">Market Cap</span>
                        <strong class="value">${formatCurrency(data.marketCap)}</strong>
                    </div>
                    <div class="data-item">
                        <span class="label">Stock Price</span>
                        <strong class="value">${formatCurrency(data.stockPrice)}</strong>
                    </div>
                    <div class="data-item">
                        <span class="label">P/E Ratio</span>
                        <strong class="value">${data.peRatio}</strong>
                    </div>
                    <div class="data-item ${data.dividendYield > 0 ? 'positive' : 'negative'}">
                        <span class="label">Dividend Yield</span>
                        <strong class="value">${formatPercentage(data.dividendYield)}</strong>
                    </div>
                    <div class="data-item ${data.eps > 0 ? 'positive' : 'negative'}">
                        <span class="label">EPS</span>
                        <strong class="value">${formatCurrency(data.eps)}</strong>
                    </div>
                </div>
            </div>

            <div class="dashboard-section">
                <h2>Financial Health</h2>
                <div class="data-grid">
                    <div class="data-item ${data.roe > 0 ? 'positive' : 'negative'}">
                        <span class="label">Return on Equity (ROE)</span>
                        <strong class="value">${formatPercentage(data.roe)}</strong>
                    </div>
                    <div class="data-item ${data.debtToEquity < 1 ? 'positive' : 'negative'}">
                        <span class="label">Debt to Equity Ratio</span>
                        <strong class="value">${data.debtToEquity}</strong>
                    </div>
                </div>
            </div>
        `;
        document.getElementById('refreshData').addEventListener('click', renderDashboard);
    };

    renderDashboard();
});
