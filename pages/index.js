import React, { useState, useEffect } from 'react';

// Simple icon components
const PlusIcon = () => <span style={{fontSize: '18px'}}>➕</span>;
const SearchIcon = () => <span style={{fontSize: '16px'}}>🔍</span>;
const TrendingUpIcon = () => <span style={{color: '#10b981'}}>📈</span>;
const TrendingDownIcon = () => <span style={{color: '#ef4444'}}>📉</span>;
const EyeIcon = () => <span style={{fontSize: '20px'}}>👁️</span>;
const DollarIcon = () => <span style={{fontSize: '20px'}}>💰</span>;
const ActivityIcon = () => <span style={{fontSize: '20px'}}>⚡</span>;
const PercentIcon = () => <span style={{fontSize: '20px'}}>📊</span>;
const ClockIcon = () => <span style={{fontSize: '16px'}}>🕒</span>;
const EditIcon = () => <span style={{fontSize: '14px'}}>✏️</span>;

export default function SmartWalletTracker() {
  const [wallets, setWallets] = useState([
    {
      id: 1,
      address: '0xae637bf6cad373bfabc32159b4b8af84ceae2984',
      shortAddress: '0xae63...e2984',
      profit7d: 182854,
      profitChange: 25.3,
      winRate: 78,
      totalTrades: 23,
      recentBuys: ['PEPE', 'ARB', 'OP'],
      lastActive: '2 hours ago',
      status: 'active',
      tags: ['high-profit', 'momentum', 'scalper'],
      dateAdded: '2025-01-05',
      notes: '$182k profit from Dune finder. $1.4k→$18k pattern. Active trader.',
      recentActivity: [
        { time: '2 hours ago', action: 'Bought', token: 'PEPE', amount: '50,000', value: '$1,240' },
        { time: '4 hours ago', action: 'Sold', token: 'ARB', amount: '2,500', value: '$4,850' },
        { time: '6 hours ago', action: 'Bought', token: 'OP', amount: '1,200', value: '$2,100' }
      ]
    },
    {
      id: 2,
      address: '0x567103a9d4ba9d6fd4a19b47533119b884cf3d53',
      shortAddress: '0x5671...3d53',
      profit7d: 33324,
      profitChange: 8.7,
      winRate: 65,
      totalTrades: 31,
      recentBuys: ['LINK', 'UNI', 'AAVE'],
      lastActive: '5 hours ago',
      status: 'watching',
      tags: ['consistent', 'mid-volume', 'profitable'],
      dateAdded: '2025-01-04',
      notes: '$33k profit. Good risk/reward. $1.1k→$15k pattern.',
      recentActivity: [
        { time: '5 hours ago', action: 'Bought', token: 'LINK', amount: '500', value: '$8,250' },
        { time: '8 hours ago', action: 'Bought', token: 'UNI', amount: '1,000', value: '$6,400' },
        { time: '12 hours ago', action: 'Sold', token: 'AAVE', amount: '50', value: '$12,500' }
      ]
    },
    {
      id: 3,
      address: '0x274d67520d4680c0683f113df5f06cf6d56c089',
      shortAddress: '0x274d...6c089',
      profit7d: 407106,
      profitChange: 15.2,
      winRate: 82,
      totalTrades: 15,
      recentBuys: ['SOL', 'BONK', 'JUP'],
      lastActive: '30 minutes ago',
      status: 'active',
      tags: ['whale', 'massive-profits', 'momentum'],
      dateAdded: '2025-01-05',
      notes: '$407k profit! Huge winner. $1.3k→$14k. Major volume player.',
      recentActivity: [
        { time: '30 minutes ago', action: 'Bought', token: 'SOL', amount: '100', value: '$22,000' },
        { time: '1 hour ago', action: 'Bought', token: 'BONK', amount: '5M', value: '$8,500' },
        { time: '3 hours ago', action: 'Sold', token: 'JUP', amount: '10,000', value: '$45,200' }
      ]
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
  const [expandedWallet, setExpandedWallet] = useState(null);
  const [editingWallet, setEditingWallet] = useState(null);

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
        notes: newWallet.notes,
        recentActivity: []
      };
      setWallets([...wallets, wallet]);
      setNewWallet({ address: '', notes: '', tags: [] });
      setShowAddForm(false);
    }
  };

  const updateWalletActivity = (walletId, newActivity) => {
    setWallets(wallets.map(wallet => 
      wallet.id === walletId 
        ? {
            ...wallet, 
            recentActivity: [newActivity, ...wallet.recentActivity.slice(0, 4)], // Keep last 5
            lastActive: newActivity.time,
            recentBuys: newActivity.action === 'Bought' 
              ? [newActivity.token, ...wallet.recentBuys.slice(0, 2)]
              : wallet.recentBuys
          }
        : wallet
    ));
  };

  const updateWalletNotes = (walletId, newNotes) => {
    setWallets(wallets.map(wallet => 
      wallet.id === walletId ? { ...wallet, notes: newNotes } : wallet
    ));
    setEditingWallet(null);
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
    <div style={{ padding: '24px', maxWidth: '1400px', margin: '0 auto', backgroundColor: '#f9fafb', minHeight: '100vh' }}>
      {/* Header */}
      <div style={{ marginBottom: '32px' }}>
        <h1 style={{ fontSize: '32px', fontWeight: 'bold', color: '#111827', marginBottom: '8px' }}>
          🎯 Smart Wallet Tracker
        </h1>
        <p style={{ color: '#6b7280', marginBottom: '24px' }}>
          Track and analyze profitable wallet behavior from Dune Analytics with real-time activity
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
        
        <div style={{ display: 'grid', gap: '16px' }}>
          {filteredWallets.length === 0 ? (
            <div style={{ textAlign: 'center', padding: '40px', color: '#6b7280' }}>
              <p>No wallets match your current filters.</p>
              <p style={{ fontSize: '14px', marginTop: '8px' }}>
                Try adjusting your search terms or add a new wallet to get started.
              </p>
            </div>
          ) : (
            filteredWallets.map((wallet) => (
              <div key={wallet.id} style={{
                padding: '20px',
                backgroundColor: '#f9fafb',
                borderRadius: '8px',
                border: '1px solid #e5e7eb'
              }}>
                {/* Main Wallet Info */}
                <div style={{ display: 'grid', gridTemplateColumns: 'auto 1fr auto auto', gap: '20px', alignItems: 'start', marginBottom: '16px' }}>
                  {/* Wallet Address & Tags */}
                  <div style={{ minWidth: '200px' }}>
                    <div style={{ display: 'flex', alignItems: 'center', gap: '8px', marginBottom: '8px' }}>
                      <p style={{ fontSize: '14px', fontFamily: 'monospace', color: '#111827', fontWeight: '600' }}>
                        {wallet.shortAddress}
                      </p>
                      <span style={{
                        padding: '2px 6px',
                        fontSize: '10px',
                        backgroundColor: wallet.status === 'active' ? '#dcfce7' : '#fef3c7',
                        color: wallet.status === 'active' ? '#166534' : '#92400e',
                        borderRadius: '8px',
                        fontWeight: '500'
                      }}>
                        {wallet.status}
                      </span>
                    </div>
                    <div style={{ display: 'flex', gap: '4px', flexWrap: 'wrap', marginBottom: '8px' }}>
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
                    <div style={{ display: 'flex', alignItems: 'center', gap: '4px', fontSize: '12px', color: '#6b7280' }}>
                      <ClockIcon />
                      <span>Last active: {wallet.lastActive}</span>
                    </div>
                  </div>

                  {/* Stats Grid */}
                  <div style={{ display: 'grid', gridTemplateColumns: 'repeat(3, 1fr)', gap: '16px' }}>
                    <div>
                      <p style={{ fontSize: '12px', color: '#6b7280' }}>7d Profit</p>
                      <div style={{ display: 'flex', alignItems: 'center', gap: '4px' }}>
                        <p style={{
                          fontSize: '18px',
                          fontWeight: '700',
                          color: wallet.profit7d >= 0 ? '#059669' : '#dc2626'
                        }}>
                          ${wallet.profit7d.toLocaleString()}
                        </p>
                        {wallet.profitChange >= 0 ? <TrendingUpIcon /> : <TrendingDownIcon />}
                      </div>
                      <span style={{
                        fontSize: '12px',
                        color: wallet.profitChange >= 0 ? '#059669' : '#dc2626'
                      }}>
                        {wallet.profitChange >= 0 ? '+' : ''}{wallet.profitChange}%
                      </span>
                    </div>

                    <div>
                      <p style={{ fontSize: '12px', color: '#6b7280' }}>Win Rate</p>
                      <p style={{ fontSize: '18px', fontWeight: '700', color: '#111827' }}>{wallet.winRate}%</p>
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
                  </div>

                  {/* Action Buttons */}
                  <div style={{ display: 'flex', flexDirection: 'column', gap: '8px' }}>
                    <button
                      onClick={() => setExpandedWallet(expandedWallet === wallet.id ? null : wallet.id)}
                      style={{
                        ...buttonStyle,
                        backgroundColor: '#3b82f6',
                        color: 'white',
                        fontSize: '12px',
                        padding: '6px 12px'
                      }}
                    >
                      {expandedWallet === wallet.id ? 'Hide Activity' : 'Show Activity'}
                    </button>
                    <button
                      onClick={() => removeWallet(wallet.id)}
                      style={{
                        ...buttonStyle,
                        backgroundColor: '#fef2f2',
                        color: '#dc2626',
                        border: '1px solid #fecaca',
                        fontSize: '12px',
                        padding: '6px 12px'
                      }}
                    >
                      Remove
                    </button>
                  </div>
                </div>

                {/* Recent Activity (Expandable) */}
                {expandedWallet === wallet.id && wallet.recentActivity && (
                  <div style={{
                    marginTop: '16px',
                    padding: '16px',
                    backgroundColor: 'white',
                    borderRadius: '6px',
                    border: '1px solid #e5e7eb'
                  }}>
                    <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginBottom: '12px' }}>
                      <h4 style={{ fontSize: '16px', fontWeight: '600', color: '#111827' }}>Recent Activity</h4>
                      <a 
                        href={`https://etherscan.io/address/${wallet.address}`}
                        target="_blank"
                        rel="noopener noreferrer"
                        style={{
                          fontSize: '12px',
                          color: '#3b82f6',
                          textDecoration: 'none'
                        }}
                      >
                        View on Etherscan →
                      </a>
                    </div>
                    
                    {wallet.recentActivity.length === 0 ? (
                      <p style={{ color: '#6b7280', fontSize: '14px', textAlign: 'center', padding: '20px' }}>
                        No recent activity recorded. Check Etherscan for latest transactions.
                      </p>
                    ) : (
                      <div style={{ display: 'grid', gap: '8px' }}>
                        {wallet.recentActivity.map((activity, index) => (
                          <div key={index} style={{
                            display: 'grid',
                            gridTemplateColumns: '80px 60px 80px 100px 80px',
                            gap: '12px',
                            padding: '12px',
                            backgroundColor: '#f9fafb',
                            borderRadius: '4px',
                            alignItems: 'center'
                          }}>
                            <span style={{ fontSize: '12px', color: '#6b7280' }}>{activity.time}</span>
                            <span style={{
                              fontSize: '12px',
                              fontWeight: '600',
                              color: activity.action === 'Bought' ? '#059669' : '#dc2626'
                            }}>
                              {activity.action}
                            </span>
                            <span style={{
                              fontSize: '12px',
                              fontFamily: 'monospace',
                              backgroundColor: '#dbeafe',
                              color: '#1e40af',
                              padding: '2px 6px',
                              borderRadius: '4px'
                            }}>
                              {activity.token}
                            </span>
                            <span style={{ fontSize: '12px', color: '#374151' }}>{activity.amount}</span>
                            <span style={{ fontSize: '12px', fontWeight: '600', color: '#111827' }}>
                              {activity.value}
                            </span>
                          </div>
                        ))}
                      </div>
                    )}
                    
                    {/* Add Activity Button */}
                    <button
                      onClick={() => {
                        const time = prompt('Time (e.g. "1 hour ago"):');
                        const action = prompt('Action (Bought/Sold):');
                        const token = prompt('Token symbol:');
                        const amount = prompt('Amount:');
                        const value = prompt('Value (e.g. $1,200):');
                        
                        if (time && action && token && amount && value) {
                          updateWalletActivity(wallet.id, { time, action, token, amount, value });
                        }
                      }}
                      style={{
                        ...buttonStyle,
                        marginTop: '12px',
                        backgroundColor: '#f3f4f6',
                        fontSize: '12px'
                      }}
                    >
                      + Add Manual Activity
                    </button>
                  </div>
                )}

                {/* Notes Section */}
                <div style={{ marginTop: '16px', paddingTop: '16px', borderTop: '1px solid #e5e7eb' }}>
                  <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'start' }}>
                    {editingWallet === wallet.id ? (
                      <div style={{ flex: 1, marginRight: '12px' }}>
                        <textarea
                          value={wallet.notes}
                          onChange={(e) => setWallets(wallets.map(w => 
                            w.id === wallet.id ? { ...w, notes: e.target.value } : w
                          ))}
                          style={{
                            width: '100%',
                            minHeight: '60px',
                            padding: '8px',
                            border: '1px solid #d1d5db',
                            borderRadius: '4px',
                            fontSize: '14px'
                          }}
                        />
                        <div style={{ marginTop: '8px', display: 'flex', gap: '8px' }}>
                          <button
                            onClick={() => updateWalletNotes(wallet.id, wallet.notes)}
                            style={{
                              ...buttonStyle,
                              backgroundColor: '#059669',
                              color: 'white',
                              fontSize: '12px',
                              padding: '4px 8px'
                            }}
                          >
                            Save
                          </button>
                          <button
                            onClick={() => setEditingWallet(null)}
                            style={{
                              ...buttonStyle,
                              fontSize: '12px',
                              padding: '4px 8px'
                            }}
                          >
                            Cancel
                          </button>
                        </div>
                      </div>
                    ) : (
                      <>
                        <p style={{ fontSize: '14px', color: '#6b7280', fontStyle: 'italic', flex: 1 }}>
                          {wallet.notes || 'No notes added yet...'}
                        </p>
                        <button
                          onClick={() => setEditingWallet(wallet.id)}
                          style={{
                            background: 'none',
                            border: 'none',
                            color: '#6b7280',
                            cursor: 'pointer',
                            padding: '4px'
                          }}
                        >
                          <EditIcon />
                        </button>
                      </>
                    )}
                  </div>
                </div>
              </div>
            ))
          )}
        </div>
      </div>
    </div>
  );
}
