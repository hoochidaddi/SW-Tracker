export default function Home() {
  return (
    <div style={{
      padding: '40px',
      fontFamily: 'Arial, sans-serif',
      maxWidth: '600px',
      margin: '0 auto'
    }}>
      <h1 style={{
        color: '#333',
        fontSize: '28px',
        marginBottom: '20px'
      }}>
        🎯 Smart Wallet Tracker
      </h1>
      
      <div style={{
        backgroundColor: '#f0f8ff',
        padding: '20px',
        borderRadius: '8px',
        marginBottom: '20px'
      }}>
        <p style={{ fontSize: '18px', color: '#333' }}>
          ✅ Site is working correctly!
        </p>
        <p style={{ color: '#666', marginTop: '10px' }}>
          Ready to add the full dashboard functionality.
        </p>
      </div>
      
      <div style={{
        backgroundColor: 'white',
        padding: '20px',
        borderRadius: '8px',
        boxShadow: '0 2px 4px rgba(0,0,0,0.1)'
      }}>
        <h2 style={{ color: '#555', marginBottom: '10px' }}>
          Next Steps:
        </h2>
        <ul style={{ color: '#666', lineHeight: '1.6' }}>
          <li>✅ Deployment successful</li>
          <li>✅ Basic routing working</li>
          <li>🚀 Ready to add smart wallet tracking</li>
        </ul>
      </div>
    </div>
  );
}
