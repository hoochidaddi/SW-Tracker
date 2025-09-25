import React, { useState, useEffect } from 'react';

// Simple icon components (since we can't import lucide-react yet)
const PlusIcon = () => <span style={{fontSize: '18px'}}>➕</span>;
const SearchIcon = () => <span style={{fontSize: '16px'}}>🔍</span>;
const TrendingUpIcon = () => <span style={{color: '#10b981'}}>📈</span>;
const TrendingDownIcon = () => <span style={{color: '#ef4444'}}>📉</span>;
const EyeIcon = () => <span style={{fontSize: '20px'}}>👁️</span>;
const DollarIcon = () => <span style={{fontSize: '20px'}}>💰</span>;
const ActivityIcon = () => <span style={{fontSize: '20px'}}>⚡</span>;
const PercentIcon = () => <span style={{fontSize: '20px'}}>📊</span>;

export default function SmartWalletTracker() {
  const [wallets, setWallets] = useState([
    {
      id: 1,
      address: '0x742d35cc6af4e5f29eaabf506eab942b3f35b9f4',
      shortAddress: '0x742d...35b9',
      profit7d: 45230,
      profitChange: 12.5,
      winRate: 78,
      totalTrades: 23,
      recentBuys: ['PEPE', 'ARB', 'OP'],
      lastActive: '2 hours ago',
      status: 'active',
      tags: ['defi', 'momentum'],
      dateAdded: '2025-01-05',
      notes: 'Consistent DeFi positions, early mover on Layer 2 tokens'
    },
    {
      id: 2,
      address: '0x891a72c4e28ef88e712b8b03e18deade1c5b76c9',
      shortAddress: '0x891a...72c4',
      profit7d: 32100,
      profitChange: -3.2,
      winRate: 65,
      totalTrades: 31,
      recentBuys: ['LINK', 'UNI', 'AAVE'],
      lastActive: '5 hours ago',
      status: 'watching',
      tags: ['bluechip', 'swing'],
      dateAdded: '2025-01-04',
      notes: 'Large positions in established DeFi protocols'
    },
    {
      id: 3,
      address: '0x1f3c8a9d2e5b7c4f8a1e6d9c3b5a8f2e7c4d1a9b',
      shortAddress: '0x1f3c...8a9d',
      profit7d: 28750,
      profitChange: 8.9,
      winRate: 82,
      totalTrades: 15,
      recentBuys: ['SOL', 'BONK', 'JUP'],
      lastActive: '1 hour ago',
      status: 'active',
      tags: ['solana', 'memecoin'],
      dateAdded: '2025-01-05',
      notes: 'Solana ecosystem specialist with high win rate'
    }
  ]);

  const [newWallet, setNewWallet] = useState({
    address: '',
    notes: '',
    tags: []
  });

  const [showAddForm, setShowAddForm] = useState(false);
  const [filterStatus, setFilterStatus] = useState('all');
  const [searchTerm, setSearchTerm] = useState('');

  // Load from localStorage on mount
  useEffect(() => {
    const saved = localStorage.getItem('smartWallets');
    if (saved) {
      try {
        const parsed = JSON.parse(saved);
        if (Array.isArray(parsed) && parsed.length > 0) {
          setWallets(parsed);
        }
      } catch (e) {
        console.log('Error loading saved wallets');
      }
    }
  }, []);

  // Save to localStorage when wallets change
  useEffect(() => {
    localStorage.setItem('smartWallets', JSON.stringify(wallets));
  }, [wallets]);

  const addWallet = () => {
    if (newWallet.address.trim()) {
      const wallet = {
        id: Date.now(),
        address: newWallet.address,
        shortAddress: newWallet.address.slice(0, 6) + '...' + newWallet.address.slice(-4),
        profit7d: 0,
        profitChange: 0,
        winRate: 0,
        totalTrades: 0,
        recentBuys: [],
        lastActive: 'Just added',
        status: 'watching',
        tags: newWallet.tags,
        dateAdded: new Date().toISOString().split('T')[0],
        notes: newWallet.notes
      };
      setWallets([...wallets, wallet]);
      setNewWallet({ address: '', notes: '', tags: [] });
      setShowAddForm(false);
    }
  };

  const removeWallet = (id) => {
    setWallets(wallets.filter(w => w.id !== id));
  };

  const filteredWallets = wallets.filter(wallet => {
    const matchesStatus = filterStatus === 'all' || wallet.status === filterStatus;
    const matchesSearch = wallet.address.toLowerCase().includes(searchTerm.toLowerCase()) ||
                         wallet.tags.some(tag => tag.toLowerCase().includes(searchTerm.toLowerCase()));
    return matchesStatus && matchesSearch;
  });

  const totalProfit = wallets.reduce((sum, wallet) => sum + wallet.profit7d, 0);
  const avgWinRate = wallets.length > 0 ? wallets.reduce((sum, wallet) => sum + wallet.winRate, 0) / wallets.length : 0;

  const cardStyle = {
    backgroundColor: 'white',
    borderRadius: '8px',
    padding: '20px',
    boxShadow: '0 2px 4px rgba(0,0,0,0.1)',
    border: '1px solid #e5e7eb'
  };

  const buttonStyle = {
    padding: '8px 16px',
    borderRadius: '6px',
    border: '1px solid #d1d5db',
    backgroundColor: 'white',
    cursor: 'pointer',
    fontSize: '14px'
  };

  const primaryButtonStyle = {
    ...buttonStyle,
    backgroundColor: '#3b82f6',
    color: 'white',
    border: '1px solid #3b82f6'
  };

  return (
    <div style={{ padding: '24px', maxWidth: '1200px', margin: '0 auto', backgroundColor: '#f9fafb', minHeight: '100vh' }}>
      {/* Header */}
      <div style={{ marginBottom: '32px' }}>
        <h1 style={{ fontSize: '32px', fontWeight: 'bold', color: '#111827', marginBottom: '8px' }}>
          🎯 Smart Wallet Tracker
        </h1>
        <p style={{ color: '#6b7280', marginBottom: '24px' }}>
          Track and analyze profitable wallet behavior from Dune Analytics
        </p>
        
        {/* Quick Stats */}
        <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(200px, 1fr))', gap: '16px', marginBottom: '24px' }}>
          <div style={cardStyle}>
            <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center' }}>
              <div>
                <p style={{ fontSize: '14px', color: '#6b7280' }}>Tracked Wallets</p>
                <p style={{ fontSize: '24px', fontWeight: 'bold', color: '#111827' }}>{wallets.length}</p>
              </div>
              <EyeIcon />
            </div>
          </div>
          
          <div style={cardStyle}>
            <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center' }}>
              <div>
                <p style={{ fontSize: '14px', color: '#6b7280' }}>Total 7d Profit</p>
                <p style={{ fontSize: '24px', fontWeight: 'bold', color: '#059669' }}>
                  ${totalProfit.toLocaleString()}
                </p>
              </div>
              <DollarIcon />
            </div>
          </div>
          
          <div style={cardStyle}>
            <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center' }}>
              <div>
                <p style={{ fontSize: '14px', color: '#6b7280' }}>Avg Win Rate</p>
                <p style={{ fontSize: '24px', fontWeight: 'bold', color: '#3b82f6' }}>
                  {avgWinRate.toFixed(1)}%
                </p>
              </div>
              <PercentIcon />
            </div>
          </div>
          
          <div style={cardStyle}>
            <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center' }}>
              <div>
                <p style={{ fontSize: '14px', color: '#6b7280' }}>Active Wallets</p>
                <p style={{ fontSize: '24px', fontWeight: 'bold', color: '#f59e0b' }}>
                  {wallets.filter(w => w.status === 'active').length}
                </p>
              </div>
              <ActivityIcon />
            </div>
          </div>
        </div>
      </div>

      {/* How to Use Guide */}
      <div style={{
        ...cardStyle,
        backgroundColor: '#eff6ff',
        border: '1px solid #3b82f6',
        marginBottom: '32px'
      }}>
        <h2 style={{ fontSize: '20px', fontWeight: '600', color: '#1e40af', marginBottom: '16px' }}>
          📊 How to Use Smart Wallet Finder Dashboard
        </h2>
        <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(300px, 1fr))', gap: '24px' }}>
          <div>
            <h3 style={{ fontWeight: '600', color: '#1e40af', marginBottom: '8px' }}>
              Step 1: Access the Dashboard
            </h3>
            <p style={{ color: '#1e40af', fontSize: '14px', marginBottom: '12px' }}>
              Go to <code style={{ backgroundColor: '#dbeafe', padding: '2px 6px', borderRadius: '4px' }}>
                dune.com/chimpy/smart-wallet-finder
              </code> and use the filters:
            </p>
            <ul style={{ color: '#1e40af', fontSize: '14px', paddingLeft: '16px' }}>
              <li><strong>Time Range</strong>: Set to 7d for weekly profits</li>
              <li><strong>Min Profit</strong>: Filter for $1000+ to avoid noise</li>
              <li><strong>Min Trades</strong>: Set to 5+ for active wallets</li>
              <li><strong>Chain</strong>: Ethereum for main analysis</li>
            </ul>
          </div>
          <div>
            <h3 style={{ fontWeight: '600', color: '#1e40af', marginBottom: '8px' }}>
              Step 2: Daily Routine (5 minutes)
            </h3>
            <ol style={{ color: '#1e40af', fontSize: '14px', paddingLeft: '16px' }}>
              <li>Check top 10 most profitable wallets</li>
              <li>Note any new wallets in rankings</li>
              <li>Track recent token purchases</li>
              <li>Add promising wallets below</li>
            </ol>
          </div>
        </div>
      </div>

      {/* Controls */}
      <div style={{ ...cardStyle, marginBottom: '24px' }}>
        <div style={{ display: 'flex', flexWrap: 'wrap', gap: '16px', alignItems: 'center', justifyContent: 'space-between' }}>
          <div style={{ display: 'flex', gap: '16px', alignItems: 'center' }}>
            <div style={{ position: 'relative' }}>
              <input
                type="text"
                placeholder="Search wallets or tags..."
                value={searchTerm}
                onChange={(e) => setSearchTerm(e.target.value)}
                style={{
                  ...buttonStyle,
                  paddingLeft: '36px',
                  width: '250px'
                }}
              />
              <SearchIcon />
            </div>
            
            <select
              value={filterStatus}
              onChange={(e) => setFilterStatus(e.target.value)}
              style={buttonStyle}
            >
              <option value="all">All Status</option>
              <option value="active">Active</option>
              <option value="watching">Watching</option>
              <option value="inactive">Inactive</option>
            </select>
          </div>
          
          <button
            onClick={() => setShowAddForm(!showAddForm)}
            style={primaryButtonStyle}
          >
            <PlusIcon /> Add Wallet
          </button>
        </div>
      </div>

      {/* Add Wallet Form */}
      {showAddForm && (
        <div style={{ ...cardStyle, marginBottom: '24px' }}>
          <h3 style={{ fontSize: '18px', fontWeight: '600', marginBottom: '16px' }}>Add New Wallet to Track</h3>
          <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(250px, 1fr))', gap: '16px' }}>
            <div>
              <label style={{ display: 'block', fontSize: '14px', fontWeight: '500', color: '#374151', marginBottom: '8px' }}>
                Wallet Address
              </label>
              <input
                type="text"
                placeholder="0x742d35cc6af4e5f29eaabf506eab942b3f35b9f4"
                value={newWallet.address}
                onChange={(e) => setNewWallet({...newWallet, address: e.target.value})}
                style={{ ...buttonStyle, width: '100%' }}
              />
            </div>
            <div>
              <label style={{ display: 'block', fontSize: '14px', fontWeight: '500', color: '#374151', marginBottom: '8px' }}>
                Tags (comma separated)
              </label>
              <input
                type="text"
                placeholder="defi, arbitrage, momentum"
                value={newWallet.tags.join(', ')}
                onChange={(e) => setNewWallet({...newWallet, tags: e.target.value.split(',').map(t => t.trim()).filter(t => t)})}
                style={{ ...buttonStyle, width: '100%' }}
              />
            </div>
          </div>
          <div style={{ marginTop: '16px' }}>
            <label style={{ display: 'block', fontSize: '14px', fontWeight: '500', color: '#374151', marginBottom: '8px' }}>
              Notes
            </label>
            <textarea
              placeholder="Why are you tracking this wallet? Trading style, sector focus, etc."
              value={newWallet.notes}
              onChange={(e) => setNewWallet({...newWallet, notes: e.target.value})}
              style={{ ...buttonStyle, width: '100%', minHeight: '80px', resize: 'vertical' }}
            />
          </div>
          <div style={{ display: 'flex', gap: '12px', marginTop: '16px' }}>
            <button
              onClick={addWallet}
              style={{ ...primaryButtonStyle, backgroundColor: '#059669', borderColor: '#059669' }}
            >
              Add Wallet
            </button>
            <button
              onClick={() => setShowAddForm(false)}
              style={buttonStyle}
            >
              Cancel
            </button>
          </div>
        </div>
      )}

      {/* Wallet List */}
      <div style={cardStyle}>
        <div style={{ padding: '16px 0', borderBottom: '1px solid #e5e7eb', marginBottom: '16px' }}>
          <h2 style={{ fontSize: '18px', fontWeight: '600', color: '#111827' }}>
            Tracked Wallets ({filteredWallets.length})
          </h2>
        </div>
        
        <div style={{ overflowX: 'auto' }}>
          {filteredWallets.length === 0 ? (
            <div style={{ textAlign: 'center', padding: '40px', color: '#6b7280' }}>
              <p>No wallets match your current filters.</p>
              <p style={{ fontSize: '14px', marginTop: '8px' }}>
                Try adjusting your search terms or add a new wallet to get started.
              </p>
            </div>
          ) : (
            <div style={{ display: 'grid', gap: '12px' }}>
              {filteredWallets.map((wallet) => (
                <div key={wallet.id} style={{
                  padding: '16px',
                  backgroundColor: '#f9fafb',
                  borderRadius: '6px',
                  border: '1px solid #e5e7eb'
                }}>
                  <div style={{ display: 'grid', gridTemplateColumns: 'auto 1fr auto', gap: '16px', alignItems: 'start' }}>
                    {/* Wallet Info */}
                    <div style={{ minWidth: '180px' }}>
                      <p style={{ fontSize: '14px', fontFamily: 'monospace', color: '#111827', fontWeight: '600' }}>
                        {wallet.shortAddress}
                      </p>
                      <div style={{ display: 'flex', gap: '4px', marginTop: '4px', flexWrap: 'wrap' }}>
                        {wallet.tags.map(tag => (
                          <span key={tag} style={{
                            padding: '2px 8px',
                            fontSize: '12px',
                            backgroundColor: '#dbeafe',
                            color: '#1e40af',
                            borderRadius: '12px'
                          }}>
                            {tag}
                          </span>
                        ))}
                      </div>
                    </div>

                    {/* Stats */}
                    <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(120px, 1fr))', gap: '16px' }}>
                      <div>
                        <p style={{ fontSize: '12px', color: '#6b7280' }}>7d Profit</p>
                        <div style={{ display: 'flex', alignItems: 'center', gap: '4px' }}>
                          <p style={{
                            fontSize: '16px',
                            fontWeight: '600',
                            color: wallet.profit7d >= 0 ? '#059669' : '#dc2626'
                          }}>
                            ${wallet.profit7d.toLocaleString()}
                          </p>
                          {wallet.profitChange >= 0 ? <TrendingUpIcon /> : <TrendingDownIcon />}
                          <span style={{
                            fontSize: '12px',
                            color: wallet.profitChange >= 0 ? '#059669' : '#dc2626'
                          }}>
                            {wallet.profitChange >= 0 ? '+' : ''}{wallet.profitChange}%
                          </span>
                        </div>
                      </div>

                      <div>
                        <p style={{ fontSize: '12px', color: '#6b7280' }}>Win Rate</p>
                        <div style={{ display: 'flex', alignItems: 'center', gap: '8px' }}>
                          <div style={{
                            width: '40px',
                            height: '6px',
                            backgroundColor: '#e5e7eb',
                            borderRadius: '3px',
                            overflow: 'hidden'
                          }}>
                            <div style={{
                              width: `${wallet.winRate}%`,
                              height: '100%',
                              backgroundColor: wallet.winRate >= 70 ? '#059669' : wallet.winRate >= 60 ? '#f59e0b' : '#dc2626'
                            }} />
                          </div>
                          <span style={{ fontSize: '14px', color: '#111827' }}>{wallet.winRate}%</span>
                        </div>
                        <p style={{ fontSize: '12px', color: '#6b7280' }}>{wallet.totalTrades} trades</p>
                      </div>

                      <div>
                        <p style={{ fontSize: '12px', color: '#6b7280' }}>Recent Buys</p>
                        <div style={{ display: 'flex', gap: '4px', flexWrap: 'wrap' }}>
                          {wallet.recentBuys.slice(0, 3).map(token => (
                            <span key={token} style={{
                              padding: '2px 6px',
                              fontSize: '11px',
                              backgroundColor: '#dcfce7',
                              color: '#166534',
                              borderRadius: '4px',
                              fontFamily: 'monospace'
                            }}>
                              {token}
                            </span>
                          ))}
                        </div>
                      </div>

                      <div>
                        <p style={{ fontSize: '12px', color: '#6b7280' }}>Status</p>
                        <span style={{
                          padding: '4px 8px',
                          fontSize: '12px',
                          fontWeight: '500',
                          borderRadius: '12px',
                          backgroundColor: 
                            wallet.status === 'active' ? '#dcfce7' :
                            wallet.status === 'watching' ? '#fef3c7' : '#f3f4f6',
                          color:
                            wallet.status === 'active' ? '#166534' :
                            wallet.status === 'watching' ? '#92400e' : '#374151'
                        }}>
                          {wallet.status}
                        </span>
                        <p style={{ fontSize: '12px', color: '#6b7280', marginTop: '4px' }}>
                          {wallet.lastActive}
                        </p>
                      </div>
                    </div>

                    {/* Actions */}
                    <button
                      onClick={() => removeWallet(wallet.id)}
                      style={{
                        padding: '6px 12px',
                        fontSize: '12px',
                        color: '#dc2626',
                        backgroundColor: '#fef2f2',
                        border: '1px solid #fecaca',
                        borderRadius: '4px',
                        cursor: 'pointer'
                      }}
                    >
                      Remove
                    </button>
                  </div>

                  {/* Notes */}
                  {wallet.notes && (
                    <div style={{ marginTop: '12px', paddingTop: '12px', borderTop: '1px solid #e5e7eb' }}>
                      <p style={{ fontSize: '14px', color: '#6b7280', fontStyle: 'italic' }}>
                        {wallet.notes}
                      </p>
                    </div>
                  )}
                </div>
              ))}
            </div>
          )}
        </div>
      </div>
    </div>
  );
}
