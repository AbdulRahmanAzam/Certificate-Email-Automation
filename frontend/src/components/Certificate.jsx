import { useRef } from 'react';
import MLLogo from './MLLogo';
import { NeuralNetworkIcon, DataChartIcon, AlgorithmIcon } from './MLIcons';

// A4 dimensions in pixels at 96 DPI - Landscape orientation
// A4 is 297mm × 210mm or 11.69in × 8.27in in landscape
// At 96 DPI, A4 landscape is approximately 1123px × 900px
const A4_WIDTH = 1123;
const A4_HEIGHT = 820;

// Define styles for the certificate
const certificateStyles = {
  container: {
    display: 'flex',
    flexDirection: 'column',
    alignItems: 'center',
    justifyContent: 'center',
    padding: '20px',
    fontFamily: 'Arial, sans-serif',
  },
  button: {
    padding: '10px 20px',
    backgroundColor: '#007bff',
    color: 'white',
    border: 'none',
    borderRadius: '5px',
    cursor: 'pointer',
    fontSize: '16px',
    marginRight: '10px',
  },
  certificate: {
    width: `${A4_WIDTH}px`,
    height: `${A4_HEIGHT}px`,
    padding: '40px',
    position: 'relative',
    background: `
      radial-gradient(circle at 20% 30%, rgba(0, 255, 255, 0.1) 0%, transparent 40%),
      radial-gradient(circle at 80% 70%, rgba(255, 0, 255, 0.1) 0%, transparent 40%),
      linear-gradient(135deg, #0a0a0a 0%, #1a1a2e 25%, #16213e 50%, #0f3460 75%, #1a1a2e 100%)
    `,
    border: '3px solid transparent',
    borderImage: 'linear-gradient(45deg, #00ffff) 1',
    boxShadow: `
      0 0 30px rgba(0, 255, 255, 0.3),
      0 0 60px rgba(255, 0, 255, 0.2),
      inset 0 0 30px rgba(0, 255, 255, 0.05)
    `,
    display: 'flex',
    flexDirection: 'column',
    alignItems: 'center',
    justifyContent: 'space-between',
    color: '#ffffff',
    marginBottom: '30px',
    overflow: 'hidden',
  },
  header: {
    display: 'flex',
    alignItems: 'center',
    justifyContent: 'center',
    width: '100%',
    marginBottom: '15px',
    paddingTop: '10px',
  },
  logo: {
    width: '120px',
    height: '120px',
    marginRight: '25px',
  },
  headerText: {
    fontSize: '37px',
    fontWeight: 'bold',
    color: '#00ffff',
    textAlign: 'center',
    letterSpacing: '4px',
    textTransform: 'uppercase',
    textShadow: `
      0 0 10px #00ffff,
      0 0 20px #00ffff,
      0 0 30px #00ffff
    `,
    fontFamily: 'Orbitron, monospace',
  },
  title: {
    fontSize: '42px',
    fontWeight: 'bold',
    color: '#00ffff',
    marginBottom: '15px',
    textAlign: 'center',
    fontFamily: 'Orbitron, monospace',
    letterSpacing: '2px',
    textTransform: 'uppercase',
    textShadow: '0 0 15px rgba(0, 255, 255, 0.8), 0 0 30px rgba(255, 0, 255, 0.4)',
    position: 'relative',
  },
  content: {
    fontSize: '22px',
    textAlign: 'center',
    lineHeight: '1.6',
    marginBottom: '0px',
    color: '#e0e0e0',
    fontFamily: 'Roboto, sans-serif',
    fontWeight: '300',
    textShadow: '0 0 5px rgba(224, 224, 224, 0.3)',
  },
  recipientName: {
    fontSize: '38px',
    fontWeight: 'bold',
    color: '#ffffff',
    margin: '20px 0',
    padding: '15px 50px',
    background: 'linear-gradient(90deg, transparent, rgba(0, 255, 255, 0.1), transparent)',
    border: '1px solid #00ffff',
    borderRadius: '10px',
    letterSpacing: '3px',
    textShadow: `
      0 0 0px #ffffff,
      0 0 0px #00ffff,
      0 0 0px #00ffff
    `,
    fontFamily: 'Orbitron, monospace',
    textTransform: 'uppercase',
    boxShadow: '0 0 20px rgba(0, 255, 255, 0.3)',
  },
  dates: {
    position: 'absolute',
    top: '20px',
    left: '20px',
    fontSize: '14px',
    color: '#00ffff',
    fontFamily: 'Roboto Mono, monospace',
    background: 'rgba(0, 0, 0, 0.3)',
    padding: '8px 12px',
    borderRadius: '6px',
    border: '1px solid rgba(0, 255, 255, 0.3)',
    textShadow: '0 0 5px rgba(0, 255, 255, 0.5)',
    zIndex: 10,
  },
  signatures: {
    display: 'flex',
    justifyContent: 'space-around',
    width: '100%',
    marginTop: '10px',
  },
  signature: {
    display: 'flex',
    flexDirection: 'column',
    alignItems: 'center',
    margin: '0 60px',
    cursor: 'pointer',
  },
  signatureLine: {
    width: '180px',
    borderBottom: '2px solid #333',
    marginBottom: '12px',
  },
  signatureName: {
    fontWeight: 'bold',
    fontSize: '23px',
    color: '#00ffff',
    fontFamily: 'Roboto Mono, monospace',
    textShadow: '0 0 5px rgba(0, 255, 255, 0.5)',
    
    textDecoration: 'none',
  },
  signatureNameHover: {
    color: '#ffffff',
    textShadow: '0 0 10px rgba(255, 255, 255, 0.8)',
    transform: 'scale(1.05)',
  },
  signatureTitle: {
    fontSize: '14px',
    color: '#a0a0a0',
    fontWeight: '400',
    fontFamily: 'Roboto, sans-serif',
    textTransform: 'uppercase',
    letterSpacing: '1px',
  },
  aiGraphics: {
    position: 'absolute',
    width: '100%',
    height: '100%',
    opacity: '0.05',
    pointerEvents: 'none',
    background: 'url("data:image/svg+xml,%3Csvg xmlns=\'http://www.w3.org/2000/svg\' viewBox=\'0 0 200 200\'%3E%3Cpath fill=\'%233498db\' d=\'M45.5,30.2c-0.7,0.7-1.3,1.6-1.9,2.6c-2.9,4.9-3.9,10.7-2.8,16.3c1.1,5.5,4.2,10.5,8.7,14c9.1,7.2,22.3,7.6,31.8,1.1c4.7-3.2,8.2-7.9,9.9-13.2c1.7-5.3,1.5-11.1-0.5-16.3c-3.3-8.5-10.9-15-19.9-16.8c-9-1.8-18.5,0.6-25.3,6.3M140.8,30.2c-0.7,0.7-1.3,1.6-1.9,2.6c-2.9,4.9-3.9,10.7-2.8,16.3c1.1,5.5,4.2,10.5,8.7,14c9.1,7.2,22.3,7.6,31.8,1.1c4.7-3.2,8.2-7.9,9.9-13.2c1.7-5.3,1.5-11.1-0.5-16.3c-3.3-8.5-10.9-15-19.9-16.8c-9-1.8-18.5,0.6-25.3,6.3\'/%3E%3C/svg%3E") center/cover no-repeat',
  },
  circuitPattern: {
    position: 'absolute',
    top: '0',
    left: '0',
    width: '100%',
    height: '100%',
    opacity: '0.1',
    pointerEvents: 'none',
    backgroundImage: `
      radial-gradient(circle at 25% 25%, #00ffff 1px, transparent 1px),
      radial-gradient(circle at 75% 75%, #ff00ff 1px, transparent 1px),
      linear-gradient(90deg, rgba(0, 255, 255, 0.3) 1px, transparent 1px),
      linear-gradient(0deg, rgba(255, 0, 255, 0.3) 1px, transparent 1px),
      linear-gradient(45deg, rgba(255, 255, 0, 0.2) 1px, transparent 1px),
      linear-gradient(-45deg, rgba(0, 255, 0, 0.2) 1px, transparent 1px)
    `,
    backgroundSize: '100px 100px, 120px 120px, 30px 30px, 40px 40px, 60px 60px, 80px 80px',
  },
  aiNodes: {
    position: 'absolute',
    width: '100%',
    height: '100%',
    opacity: '0.08',
    pointerEvents: 'none',
    background: `
      radial-gradient(circle at 10% 20%, rgba(0, 255, 255, 0.4) 2px, transparent 2px),
      radial-gradient(circle at 90% 80%, rgba(255, 0, 255, 0.4) 2px, transparent 2px),
      radial-gradient(circle at 50% 10%, rgba(255, 255, 0, 0.4) 2px, transparent 2px),
      radial-gradient(circle at 20% 90%, rgba(0, 255, 0, 0.4) 2px, transparent 2px)
    `,
    backgroundSize: '200px 200px, 180px 180px, 220px 220px, 160px 160px',
  },
  techDecoration: {
    position: 'absolute',
    top: '10px',
    right: '10px',
    fontSize: '12px',
    color: '#00ffff',
    fontFamily: 'Roboto Mono, monospace',
    opacity: '0.6',
    transform: 'rotate(90deg)',
    transformOrigin: 'center',
  },
  dataStream: {
    position: 'absolute',
    bottom: '10px',
    left: '10px',
    fontSize: '10px',
    color: '#00ff00',
    fontFamily: 'Roboto Mono, monospace',
    opacity: '0.4',
    lineHeight: '1.2',
  },
  mlIconsSection: {
    display: 'flex',
    justifyContent: 'center',
    alignItems: 'center',
    gap: '40px',
    margin: '20px 0',
    padding: '15px',
    background: 'rgba(0, 255, 255, 0.05)',
    borderRadius: '10px',
    border: '1px solid rgba(0, 255, 255, 0.2)',
  },
  iconContainer: {
    display: 'flex',
    flexDirection: 'column',
    alignItems: 'center',
    gap: '8px',
  },
  iconLabel: {
    fontSize: '12px',
    color: '#a0a0a0',
    fontFamily: 'Roboto Mono, monospace',
    textAlign: 'center',
    textTransform: 'uppercase',
    letterSpacing: '1px',
  },
  buttonContainer: {
    marginTop: '20px',
    display: 'flex',
    gap: '10px',
  }
};

// Certificate component
function Certificate({ studentName = "Abdul Rahman Azam" }) {
  const certificateRef = useRef(null);
  const certificateDate = new Date().toLocaleDateString('en-US', {
    year: 'numeric',
    month: 'short',
    day: 'numeric'
  });
  
  const handlePrint = () => {
    window.print();
  };

  // LinkedIn profile URLs
  const linkedInProfiles = {
    'Abdul Rahman Azam': 'https://www.linkedin.com/in/abdulrahmanazam/',
    'Ali Sharjeel': 'https://www.linkedin.com/in/ali-sharjeel-6317b5123/',
    'Sidhart Sami': 'https://www.linkedin.com/in/sidhart-sami/'
  };

  const handleLinkedInClick = (founderName) => {
    const url = linkedInProfiles[founderName];
    if (url) {
      window.open(url, '_blank');
    }
  };

  return (
    <div style={certificateStyles.container}>
      <h1>ML Toppers Certificate</h1>
      
      <div>
        <div id="certificate-to-print" ref={certificateRef} style={certificateStyles.certificate}>
          {/* AI/ML Design Elements */}
          <div style={certificateStyles.circuitPattern}></div>
          <div style={certificateStyles.aiGraphics}></div>
          <div style={certificateStyles.aiNodes}></div>
          
          {/* Date in top left corner */}
          <div style={certificateStyles.dates}>
            Issued on: {certificateDate}
          </div>
          
          
          
          <div style={certificateStyles.header}>
            <div style={{ width: '120px', height: '110px', marginRight: '25px' }}>
              <MLLogo size={130} />
            </div>
            <div style={certificateStyles.headerText}>
              ML Toppers
              <div style={{ fontSize: '15px', marginTop: '5px', letterSpacing: '1px', opacity: '0.8' }}>
                MACHINE LEARNING INITIATIVE
              </div>
            </div>
          </div>
          
          <div style={certificateStyles.title}>
            Certificate of Achievement
          </div>
          
          <div style={certificateStyles.content}>
            This digital certification validates that
          </div>
          
          <div style={certificateStyles.recipientName}>{studentName}</div>
          
          <div style={certificateStyles.content}>
            has successfully completed training in
            <br />
            <strong style={{ color: '#00ffff' }}>Data Analysis & Machine Learning </strong>
            <br />
            and demonstrated mastery of AI algorithms and data science methodologies
          </div>
          
          {/* ML Course Icons */}
          <div style={certificateStyles.mlIconsSection}>
            <div style={certificateStyles.iconContainer}>
              <NeuralNetworkIcon size={60} color="#00ffff" />
              <div style={certificateStyles.iconLabel}>Neural Networks</div>
            </div>
            <div style={certificateStyles.iconContainer}>
              <DataChartIcon size={60} color="#ff00ff" />
              <div style={certificateStyles.iconLabel}>Data Analysis</div>
            </div>
            <div style={certificateStyles.iconContainer}>
              <AlgorithmIcon size={60} color="#ffff00" />
              <div style={certificateStyles.iconLabel}>ML Algorithms</div>
            </div>
          </div>
          
          <div onClick={() => handleLinkedInClick('Ali Sharjeel')} style={certificateStyles.signatures}>
                <div style={certificateStyles.signature}>
                  <div style={certificateStyles.signatureLine}></div>
                  <div 
                    style={certificateStyles.signatureName}
                    
                    
                  >
                    Ali Sharjeel
                  </div>
                  <div style={certificateStyles.signatureTitle}>Co-Founder</div>
                </div>
              

              <div onClick={() => handleLinkedInClick('Abdul Rahman Azam')} style={certificateStyles.signature}>
                <div style={certificateStyles.signatureLine}></div>
                <div 
                  style={certificateStyles.signatureName}
                  
                >
                  Abdul Rahman Azam
                </div>
                <div style={certificateStyles.signatureTitle}>Founder</div>
              </div>
            
            
            
                
                <div onClick={() => handleLinkedInClick('Sidhart Sami')} style={certificateStyles.signature}>
                  <div style={certificateStyles.signatureLine}></div>
                  <div 
                    style={certificateStyles.signatureName}
                    
                    
                  >
                    Sidhart Sami
                  </div>
                  <div style={certificateStyles.signatureTitle}>Co-Founder</div>
                </div>
              
            
          </div>
        </div>
        
        <div style={certificateStyles.buttonContainer}>
          <button onClick={handlePrint} style={certificateStyles.button}>
            Print Certificate
          </button>
        </div>
      </div>
    </div>
  );
}

export default Certificate;