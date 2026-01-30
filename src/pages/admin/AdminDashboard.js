import React from 'react';

const AdminDashboard = () => {
  return (
    <div className="container-fluid">
      <div className="row mb-4">
        <div className="col-md-3 mb-3 card-animate">
          <div className="card shadow-sm stat-card stat-card--primary">
            <div className="card-body py-3">
              <h6 className="text-muted mb-1">Total Orders</h6>
              <h3 className="mb-0 stat-value">0</h3>
            </div>
          </div>
        </div>
        <div className="col-md-3 mb-3 card-animate">
          <div className="card shadow-sm stat-card stat-card--warning">
            <div className="card-body py-3">
              <h6 className="text-muted mb-1">Revenue</h6>
              <h3 className="mb-0 stat-value">₹0</h3>
            </div>
          </div>
        </div>
        <div className="col-md-3 mb-3 card-animate">
          <div className="card shadow-sm stat-card stat-card--info">
            <div className="card-body py-3">
              <h6 className="text-muted mb-1">Products</h6>
              <h3 className="mb-0 stat-value">0</h3>
            </div>
          </div>
        </div>
        <div className="col-md-3 mb-3 card-animate">
          <div className="card shadow-sm stat-card stat-card--danger">
            <div className="card-body py-3">
              <h6 className="text-muted mb-1">Customers</h6>
              <h3 className="mb-0 stat-value">0</h3>
            </div>
          </div>
        </div>
      </div>

      <div className="row">
        <div className="col-lg-8 mb-3">
          <div className="card shadow-sm h-100">
            <div className="card-body">
              <h5 className="card-title mb-3">Sales Overview</h5>
              <p className="text-muted mb-0">Chart placeholder (integrate later).</p>
            </div>
          </div>
        </div>
        <div className="col-lg-4 mb-3">
          <div className="card shadow-sm h-100">
            <div className="card-body">
              <h5 className="card-title mb-3">Recent Orders</h5>
              <p className="text-muted mb-0">Recent orders list placeholder.</p>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};

export default AdminDashboard;
